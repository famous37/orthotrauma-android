package com.drshlemko.orthotrauma

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalDensity
import kotlinx.coroutines.flow.collect
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp

// Menus, site search and archive pages are destinations, not reading surfaces.
internal fun isReadingPath(path: String): Boolean {
    val page = path.trim('/').lowercase()
    return page.isNotEmpty() && page !in setOf("index.html", "search", "p/dr.html",
        "p/blog-page_23.html", "p/human-anatomy-atlas-muscles-vessels.html", "p/blog-page_19.html") &&
        !page.startsWith("search/") && !page.startsWith("label/") &&
        !page.endsWith("_archive.html") && !page.matches(Regex("""\d{4}(/\d{1,2})?"""))
}

@Composable
internal fun rememberBarPosition(visible: Boolean): State<Float> =
    animateFloatAsState(if (visible) 1f else 0f,
        animationSpec = tween(if (visible) 210 else 260), label = "reading controls")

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

@Composable
internal fun ObserveDockScroll(state: LazyListState, setVisible: (Boolean) -> Unit) {
    val send by rememberUpdatedState(setVisible)
    val density = LocalDensity.current.density
    LaunchedEffect(state, density) {
        val motion = DockMotion(density)
        var index = state.firstVisibleItemIndex
        var offset = state.firstVisibleItemScrollOffset
        var extent = 0
        snapshotFlow { state.firstVisibleItemIndex to state.firstVisibleItemScrollOffset }.collect { (i, y) ->
            val layout = state.layoutInfo
            val size = (layout.visibleItemsInfo.firstOrNull { it.index == i }?.size ?: 0) + layout.mainAxisItemSpacing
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

internal fun edgeShade(base: Color, atTop: Boolean): Brush {
    val dark = base.luminance() < .5f
    val outer = androidx.compose.ui.graphics.lerp(base, Color.Black, if (dark) .29f else .065f)
    val stops = listOf(outer, base.copy(alpha = .87f), base.copy(alpha = .46f), base.copy(alpha = 0f))
    return Brush.verticalGradient(if (atTop) stops else stops.reversed())
}

@Composable
internal fun FloatingPanel(
    glass: Color, modifier: Modifier = Modifier, content: @Composable () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    Surface(modifier = modifier, shape = RoundedCornerShape(50), color = glass,
        contentColor = colors.onSurface, border = BorderStroke(1.dp, colors.onSurface.copy(alpha = .10f)),
        shadowElevation = 2.dp, content = content)
}

@Composable
internal fun FloatingDock(
    page: String, lang: String, glass: Color, progress: State<Float>,
    home: () -> Unit, browser: () -> Unit, saved: () -> Unit, tools: () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    val uk = lang == "uk"
    val gone by remember(progress) { derivedStateOf { progress.value == 0f } }
    BoxWithConstraints(
        Modifier.fillMaxWidth()
            .background(edgeShade(colors.background, atTop = false))
            .windowInsetsPadding(WindowInsets.navigationBars.union(WindowInsets.displayCutout)
                .only(WindowInsetsSides.Bottom + WindowInsetsSides.Horizontal))
            .padding(horizontal = 12.dp, vertical = OrthoUi.DockGap),
        contentAlignment = Alignment.Center
    ) {
        val width = ((maxWidth + 24.dp) * .72f).coerceIn(240.dp, 336.dp).coerceAtMost(maxWidth)
        if (gone) {
            Spacer(Modifier.height(OrthoUi.DockHeight))
            return@BoxWithConstraints
        }
        FloatingPanel(glass, Modifier.width(width).height(OrthoUi.DockHeight).graphicsLayer {
            val position = progress.value
            alpha = position
            translationY = (1f - position) * (size.height + 28.dp.toPx())
            scaleX = .95f + .05f * position
            scaleY = scaleX
        }) {
            Row(Modifier.fillMaxSize().padding(4.dp).selectableGroup(),
                horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                @Composable
                fun RowScope.tab(icon: Int, selectedIcon: Int, title: String, active: Boolean, action: () -> Unit) {
                    val tint = if (active) colors.primary else colors.onSurfaceVariant
                    val highlight by animateFloatAsState(if (active) 1f else 0f,
                        tween(150), label = "tab selection")
                    val fill = colors.primaryContainer.copy(alpha = highlight)
                    Box(Modifier.weight(1f).fillMaxHeight().clip(RoundedCornerShape(50))
                        .background(fill).selectable(active, role = Role.Tab, onClick = action),
                        contentAlignment = Alignment.Center) {
                        OrthoIcon(if (active) selectedIcon else icon, title,
                            size = OrthoUi.NavigationIcon, tint = tint)
                    }
                }
                tab(R.drawable.nav_bottom_home, R.drawable.nav_selected_home,
                    if (uk) "Головна" else "Home",
                    page in setOf("home", "articles", "reading", "duty", "exam", "atlas"), home)
                tab(R.drawable.nav_bottom_web, R.drawable.nav_selected_web,
                    if (uk) "Браузер" else "Browser",
                    page in setOf("browser", "web", "history"), browser)
                tab(R.drawable.nav_bottom_saved, R.drawable.nav_selected_saved,
                    if (uk) "Обране" else "Saved", page == "saved", saved)
                tab(R.drawable.nav_bottom_calc, R.drawable.nav_selected_calc,
                    if (uk) "Шкали й калькулятори" else "Scores and calculators",
                    page == "calculators", tools)
            }
        }
    }
}
