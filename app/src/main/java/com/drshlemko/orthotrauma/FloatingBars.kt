package com.drshlemko.orthotrauma

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.LocalWindowInfo
import kotlin.math.abs
import androidx.core.view.ViewCompat
import kotlinx.coroutines.flow.collect
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.layout
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp

internal enum class BarMode { NORMAL, READING, FULLSCREEN }

internal fun barMode(fullscreen: Boolean, article: Boolean, visible: Boolean, menu: Boolean): BarMode =
    when {
        fullscreen -> BarMode.FULLSCREEN
        article && !visible && !menu -> BarMode.READING
        else -> BarMode.NORMAL
    }

/** Only an actual obstruction may displace the compact controls. A centered
 * camera fits between the two groups, a corner camera beside the full row.
 * Dimensions are in dp in the current window, independent of status visibility.
 */
internal data class ReaderEdge(
    val top: Dp = 0.dp, val gap: Dp = 0.dp,
    val start: Dp = 0.dp, val end: Dp = 0.dp
)

internal fun readerEdge(width: Dp, safeTop: Dp, left: Dp?, right: Dp?): ReaderEdge {
    if (safeTop <= 0.dp) return ReaderEdge()
    if (left == null || right == null || left >= right)
        return ReaderEdge(top = safeTop)
    val offset = (safeTop - 56.dp).coerceAtLeast(0.dp)
    val guard = 6.dp
    val half = width / 2f
    // Leave a full 48 dp hit target for each arrow and the bookmark.
    val gap = (maxOf(half - left, right - half) + guard) * 2f
    // The reader is capped on tablets. Enforce the minimum on the actual
    // panel, including its outer margins and each group's inner padding.
    if (minOf(width - 16.dp, 560.dp) - gap >= 296.dp) return ReaderEdge(gap = gap, top = offset)
    if (width - right - guard >= 284.dp) return ReaderEdge(start = right + guard, top = offset)
    if (left - guard >= 284.dp) return ReaderEdge(end = width - left + guard, top = offset)
    // No room beside a wide notch. Keep all five actions accessible below it.
    return ReaderEdge(top = safeTop)
}

@Composable
@OptIn(androidx.compose.ui.ExperimentalComposeUiApi::class)
internal fun currentReaderEdge(): ReaderEdge {
    val density = LocalDensity.current
    val view = LocalView.current
    val windowWidth = LocalWindowInfo.current.containerSize.width
    val safe = WindowInsets.displayCutout.getTop(density)
    if (safe == 0) return ReaderEdge()
    val bounds = ViewCompat.getRootWindowInsets(view)?.displayCutout?.boundingRects.orEmpty()
        .filter { it.top < safe && it.bottom > 0 && !it.isEmpty }
    val width = if (windowWidth > 0) windowWidth else view.rootView.width
    // A side navigation bar can shift the centre of the available column.
    // Keep the compact bar below the top cutout in that mixed case.
    if (WindowInsets.safeDrawing.getLeft(density, androidx.compose.ui.unit.LayoutDirection.Ltr) > 0 ||
        WindowInsets.safeDrawing.getRight(density, androidx.compose.ui.unit.LayoutDirection.Ltr) > 0) {
        return with(density) { ReaderEdge(top = safe.toDp()) }
    }
    return with(density) {
        readerEdge(width.toDp(), safe.toDp(),
            bounds.minOfOrNull { it.left }?.toDp(), bounds.maxOfOrNull { it.right }?.toDp())
    }
}

// Menus, site search and archive pages are destinations, not reading surfaces.
private val archivePath = Regex("""\d{4}(/\d{1,2})?""")
private val directoryPaths = setOf("index.html", "search", "label", "p/dr.html",
    "p/blog-page_23.html", "p/human-anatomy-atlas-muscles-vessels.html", "p/blog-page_19.html")

internal fun isReadingPath(path: String): Boolean {
    val page = path.trim('/').lowercase()
    return page.isNotEmpty() && page !in directoryPaths &&
        !page.startsWith("search/") && !page.startsWith("label/") &&
        !page.endsWith("_archive.html") && !archivePath.matches(page)
}

@Composable
internal fun rememberBarPosition(visible: Boolean): State<Float> =
    animateFloatAsState(if (visible) 1f else 0f,
        animationSpec = tween(if (visible) 210 else 230, easing = androidx.compose.animation.core.FastOutSlowInEasing), label = "reading controls")

/** Changing the dock must not resize a WebView or change the scroll position. */
internal class DockMotion(density: Float) {
    private val hide = 32f * density
    private val reveal = 14f * density
    val top = 40f * density
    private var travel = 0f
    fun reset() { travel = 0f }
    fun change(delta: Float, nearStart: Boolean): Boolean? {
        if (nearStart) { reset(); return true }
        if (delta * travel < 0f) reset()
        travel += delta
        val visible = when {
            travel >= hide -> false
            travel <= -reveal -> true
            else -> return null
        }
        reset()
        return visible
    }
}

/** WebView can deliver the first scroll callback well after the finger lifts.
 * Track the drag itself and let actual page movement finish a short fling.
 * Ignore opposite layout corrections while the system bars are animating.
 */
internal class WebDockMotion(private val density: Float) {
    private var originX = 0f
    private var anchorY = 0f
    private var previousY = 0f
    private var initialScroll = 0
    private var tracking = false
    private var direction = 0

    fun reset() {
        tracking = false
        direction = 0
    }

    fun down(x: Float, y: Float, scrollY: Int) {
        originX = x
        anchorY = y
        previousY = y
        initialScroll = scrollY
        direction = 0
        tracking = true
    }

    fun move(x: Float, y: Float, canAdvance: Boolean): Boolean? {
        if (!tracking) return null
        val dy = previousY - y
        if (dy * (anchorY - previousY) < 0f) anchorY = previousY
        previousY = y
        val distance = anchorY - y
        if (abs(distance) < 8f * density) return null
        if (direction == 0 && abs(x - originX) > abs(distance)) {
            reset()
            return null
        }
        direction = if (distance > 0) 1 else -1
        return when {
            distance <= -14f * density -> true
            canAdvance && distance >= 32f * density && initialScroll + distance > 40f * density -> false
            else -> null
        }
    }

    fun scrolled(y: Int): Boolean? {
        if (!tracking) return null
        return when {
            direction > 0 && y > 40f * density && y - initialScroll >= 32f * density -> false
            direction < 0 && (y <= 40f * density || initialScroll - y >= 14f * density) -> true
            y <= 0 && initialScroll > 0 -> true
            else -> null
        }
    }
}

@Composable
internal fun ObserveDockScroll(state: LazyListState, setVisible: (Boolean) -> Unit) {
    val send by rememberUpdatedState(setVisible)
    val density = LocalDensity.current.density
    LaunchedEffect(state, density) {
        val motion = DockMotion(density)
        var index = state.firstVisibleItemIndex
        var offset = state.firstVisibleItemScrollOffset
        var extent = 0
        // No Pair or per-pixel layout traversal. Resolve the first item size
        // on a boundary change only. Same-row deltas need offsets alone.
        snapshotFlow {
            (state.firstVisibleItemIndex.toLong() shl 32) or (state.firstVisibleItemScrollOffset.toLong() and 0xffffffffL)
        }.collect { position ->
            val i = (position ushr 32).toInt()
            val y = position.toInt()
            val size = if (i == index && extent > 0) extent else {
                val layout = state.layoutInfo
                (layout.visibleItemsInfo.firstOrNull { it.index == i }?.size ?: 0) + layout.mainAxisItemSpacing
            }
            val delta = when (i - index) {
                0 -> y - offset
                1 -> extent - offset + y
                -1 -> y - size - offset
                else -> if (i > index) Int.MAX_VALUE else Int.MIN_VALUE
            }
            // A direct contents or arrow jump already selected the appropriate bar state.
            if (!state.isScrollInProgress && i != index && y == 0) {
                motion.reset()
                send(i == 0)
            } else {
                motion.change(delta.toFloat(), i == 0 && y <= motion.top)?.let { send(it) }
            }
            index = i
            offset = y
            extent = size
        }
    }
}

/** Full-width shading, strongest at the glass edge and feathered toward the page.
 * The reader draws this behind its moving toolbar, the dock fades it with the tabs.
 */
internal fun Modifier.panelShade(
    base: Color, atTop: Boolean, progress: State<Float>? = null,
    readerTravel: Dp = 0.dp, cutout: Dp = 0.dp, compactHeight: Dp = 0.dp
): Modifier = drawWithCache {
    val dark = base.luminance() < .5f
    val outer = lerp(base, Color.Black, if (dark) .32f else .065f)
    val cool = lerp(base, if (dark) Color.Black else Color(0xFF25516D), if (dark) .16f else .048f)
    val reader = readerTravel > 0.dp
    val travel = readerTravel.toPx()
    val inset = if (reader) cutout.toPx() else 0f
    val tail = if (reader) 10.dp.toPx() else 15.dp.toPx()
    val compact = compactHeight.toPx()
    val stops = if (atTop) listOf(outer.copy(alpha = .78f), cool.copy(alpha = .58f),
        base.copy(alpha = .28f), base.copy(alpha = 0f))
    else listOf(outer.copy(alpha = .34f), cool.copy(alpha = .24f),
        base.copy(alpha = .12f), base.copy(alpha = 0f))
    // Use one shader at the expanded height. Read the animation in the draw
    // callback so that this cache and its colour stops survive every frame.
    val full = Size(size.width, size.height + inset + travel + tail)
    val tint = Brush.verticalGradient(if (atTop) stops else stops.asReversed(), endY = full.height)
    onDrawBehind {
        val fraction = progress?.value ?: 1f
        val alpha = if (reader || compact > 0f) .62f + .38f * fraction else fraction
        val extra = inset + travel * fraction
        val start = if (atTop) -extra else -tail
        // Keep the same translucent shade above articles and calculator forms.
        if (alpha > 0f) {
            val height = if (compact > 0f) compact + (size.height - compact) * fraction else size.height
            val ratio = (height + extra + tail) / full.height
            withTransform({
                translate(top = start)
                if (ratio != 1f) scale(1f, ratio, Offset.Zero)
            }) {
                drawRect(tint, size = full, alpha = alpha)
            }
        }
    }
}

@Composable
internal fun FloatingPanel(
    glass: Color, modifier: Modifier = Modifier, content: @Composable () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    val dark = glass.luminance() < .5f
    // A single translucent fill. The full-width edge shade already provides
    // separation from the scrolling content, so no blurred hardware shadows.
    val rim = colors.onSurface.copy(alpha = if (dark) .18f else .12f)
    Surface(modifier = modifier, shape = RoundedCornerShape(50), color = glass,
        contentColor = colors.onSurface, border = BorderStroke(1.dp, rim)) {
        content()
    }
}

/** Measure only the inline heading and its actions. In guides the rest of
 * item zero may occupy several screens. The list index must stay stable for
 * saved reading positions and jumps from the contents sheet.
 */
@Composable
internal fun DetailHeading(
    height: MutableIntState, compact: Boolean, title: String, lang: String, back: () -> Unit,
    bookmark: @Composable () -> Unit, actions: @Composable () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    // Keep the original height for scroll restoration. Do not place the old
    // controls under their replacements, even for a partially visible row.
    Column(Modifier.fillMaxWidth().layout { child, constraints ->
        val measured = child.measure(constraints)
        layout(measured.width, measured.height) {
            if (!compact) measured.placeRelative(0, 0)
        }
    }.onSizeChanged { height.intValue = it.height },
        verticalArrangement = Arrangement.spacedBy(10.dp)) {
        DirectoryHeading(title, lang, back) {
            Surface(shape = RoundedCornerShape(50), color = colors.surface,
                border = BorderStroke(1.dp, colors.outlineVariant),
                modifier = Modifier.size(OrthoUi.TouchTarget), content = bookmark)
        }
        actions()
    }
}

internal fun needsCompactActions(index: Int, bottom: Int, height: Int, limit: Float): Boolean =
    index > 0 || (height > 0 && bottom <= limit)

@Composable
internal fun rememberCompactActions(
    list: LazyListState, height: IntState, insets: PaddingValues, bars: State<Float>, edge: ReaderEdge
): State<Boolean> {
    val density = LocalDensity.current
    val top = insets.calculateTopPadding()
    // Switch when the centre of the last action row meets the 61 dp toolbar.
    // Waiting for the last pixels of that row loses Back on a partial gesture.
    val threshold = with(density) { (edge.top + 61.dp + OrthoUi.TouchTarget / 2f).toPx() }
    val travel = with(density) { (top - edge.top).toPx() }
    return remember(list, height, bars, threshold, travel) {
        derivedStateOf {
            val layout = list.layoutInfo
            val first = layout.visibleItemsInfo.firstOrNull()
            first != null && needsCompactActions(first.index,
                first.offset + height.intValue - layout.viewportStartOffset,
                height.intValue, threshold + travel * bars.value)
        }
    }
}

@Composable
internal fun CompactActions(
    compact: Boolean, insets: PaddingValues, bars: State<Float>, edge: ReaderEdge,
    leading: @Composable RowScope.() -> Unit, trailing: @Composable RowScope.() -> Unit
) {
    val reveal = animateFloatAsState(if (compact) 1f else 0f, tween(160), label = "detail controls")
    // Remove the hit targets immediately on return. The natural heading now owns them.
    if (!compact) return
    val dir = androidx.compose.ui.platform.LocalLayoutDirection.current
    val top = insets.calculateTopPadding()
    Box(Modifier.fillMaxWidth().padding(top = edge.top)
        .graphicsLayer {
            translationY = (top - edge.top).toPx() * bars.value - (1f - reveal.value) * 8.dp.toPx()
            alpha = reveal.value
        }
        .panelShade(MaterialTheme.colorScheme.background, atTop = true, compactHeight = 61.dp)
        .padding(start = insets.calculateStartPadding(dir) + edge.start + 8.dp,
            end = insets.calculateEndPadding(dir) + edge.end + 8.dp, top = 4.dp, bottom = 5.dp),
        contentAlignment = Alignment.Center) {
        ReadingPanels(edge, leading, trailing)
    }
}

/** Split around a centred camera without changing the order of the controls. */
@Composable
internal fun ReadingPanels(
    edge: ReaderEdge, leading: @Composable RowScope.() -> Unit,
    trailing: @Composable RowScope.() -> Unit
) {
    val surface = MaterialTheme.colorScheme.surface
    val glass = surface.copy(alpha = if (surface.luminance() < .5f) OrthoUi.DarkChromeAlpha else OrthoUi.LightChromeAlpha)
    val panel = Modifier.widthIn(max = 560.dp).fillMaxWidth()
    val row = Modifier.fillMaxWidth().padding(2.dp)
    if (edge.gap > 0.dp) {
        Row(panel, verticalAlignment = Alignment.CenterVertically) {
            FloatingPanel(glass, Modifier.weight(1f)) {
                Row(row, verticalAlignment = Alignment.CenterVertically, content = leading)
            }
            Spacer(Modifier.width(edge.gap))
            FloatingPanel(glass, Modifier.weight(1f)) {
                Row(row, horizontalArrangement = Arrangement.SpaceEvenly,
                    verticalAlignment = Alignment.CenterVertically, content = trailing)
            }
        }
    } else {
        FloatingPanel(glass, panel) {
            Row(row, verticalAlignment = Alignment.CenterVertically) {
                leading()
                trailing()
            }
        }
    }
}

@Composable
internal fun FloatingDock(
    page: String, lang: String, glass: Color, progress: State<Float>,
    showTop: Boolean, toTop: () -> Unit, home: () -> Unit, browser: () -> Unit, saved: () -> Unit, meds: () -> Unit, tools: () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    val uk = lang == "uk"
    val gone by remember(progress) { derivedStateOf { progress.value == 0f } }
    BoxWithConstraints(
        Modifier.fillMaxWidth()
            .then(if (page == "web") Modifier else Modifier.panelShade(colors.background, atTop = false, progress = progress))
            .windowInsetsPadding(WindowInsets.navigationBars.union(WindowInsets.displayCutout)
                .only(WindowInsetsSides.Bottom + WindowInsetsSides.Horizontal))
            .padding(horizontal = 12.dp, vertical = OrthoUi.DockGap),
        contentAlignment = Alignment.Center
    ) {
        val pulse = LocalPulse.current
        val narrowDock = maxWidth < 306.dp
        val separate = maxWidth >= 366.dp
        val width = if (separate) (maxWidth-112.dp).coerceAtMost(360.dp)
            else minOf(306.dp,maxWidth)
        val topAlpha = animateFloatAsState(if (showTop) 1f else 0f, tween(150), label = "scroll action")
        val label = if (uk) "На початок" else "Back to top"
        val side = if (LocalAccess.current.left) Alignment.CenterStart else Alignment.CenterEnd
        if (gone) {
            Spacer(Modifier.height(OrthoUi.DockHeight))
            return@BoxWithConstraints
        }
        if (separate && showTop) {
            FloatingPanel(glass, Modifier.align(side).size(OrthoUi.TouchTarget).graphicsLayer {
                alpha = topAlpha.value * progress.value
                translationY = (1f - progress.value) * (size.height + 28.dp.toPx())
            }) {
                IconButton(onClick = { pulse(); toTop() }) {
                    OrthoIcon(R.drawable.ic_top, label, tint = colors.primary)
                }
            }
        }
        FloatingPanel(glass, Modifier.width(width).height(OrthoUi.DockHeight).graphicsLayer {
            val position = progress.value
            // Slide the dock as one unit without resampling the icon glyphs.
            alpha = position
            translationY = (1f - position) * (size.height + 28.dp.toPx())
        }) {
            HandedRow(Modifier.fillMaxSize().padding(4.dp).selectableGroup(),
                arrangement = Arrangement.spacedBy(if (narrowDock) 0.dp else 2.dp)) {
                @Composable
                fun RowScope.tab(icon: Int, selectedIcon: Int, title: String, active: Boolean, action: () -> Unit) {
                    val tint = if (active) colors.primary else colors.onSurfaceVariant
                    val highlight = animateFloatAsState(if (active) 1f else 0f,
                        tween(150), label = "tab selection")
                    val fill = colors.primaryContainer
                    Box(Modifier.weight(1f).fillMaxHeight().clip(RoundedCornerShape(50))
                        .drawBehind { if (highlight.value > 0f) drawRect(fill, alpha = highlight.value) }
                        .selectable(active, role = Role.Tab, onClick = { pulse(); action() }),
                        contentAlignment = Alignment.Center) {
                        OrthoIcon(if (active) selectedIcon else icon, title,
                            size = OrthoUi.NavigationIcon, tint = tint)
                    }
                }
                tab(R.drawable.nav_bottom_home, R.drawable.nav_selected_home,
                    if (uk) "Головна" else "Home",
                    page in setOf("home", "articles", "reading", "duty", "exam", "atlas", "radiology", "tourniquet", "blocks"), home)
                tab(R.drawable.nav_bottom_web, R.drawable.nav_selected_web,
                    if (uk) "Браузер" else "Browser",
                    page in setOf("browser", "web", "history"), browser)
                tab(R.drawable.nav_bottom_saved, R.drawable.nav_selected_saved,
                    if (uk) "Обране" else "Saved", page == "saved", saved)
                tab(R.drawable.nav_bottom_meds, R.drawable.nav_selected_meds,
                    if (uk) "Медикаменти" else "Medications", page == "meds", meds)
                tab(R.drawable.nav_bottom_calc, R.drawable.nav_selected_calc,
                    if (uk) "Шкали й калькулятори" else "Scores and calculators",
                    page == "calculators", tools)
                if (!separate && showTop) {
                    IconButton(onClick = { pulse(); toTop() }, enabled = showTop,
                        modifier = Modifier.weight(1f).fillMaxHeight().graphicsLayer { alpha = topAlpha.value }) {
                        OrthoIcon(R.drawable.ic_top, if (uk) "На початок" else "Back to top", tint = colors.primary)
                    }
                }
            }
        }
    }
}
