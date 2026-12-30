package com.drshlemko.orthotrauma

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.ui.layout.layout
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Shared visual tokens for native screens. System font scaling remains enabled. */
internal object OrthoUi {
    val ActionIcon = 24.dp
    val NavigationIcon = 26.dp
    val MedicalIcon = 26.dp
    val ListIconSlot = 42.dp
    val SmallIcon = 20.dp
    val Chevron = SmallIcon
    val Radio = ActionIcon
    val TouchTarget = 48.dp
    val ListMinHeight = 68.dp
    val ListIconGap = 12.dp
    val ListHorizontalPadding = 12.dp
    val ListVerticalPadding = 12.dp
    val ListDividerInset = ListHorizontalPadding + ListIconSlot + ListIconGap
    val HeaderGap = 8.dp
    val HeaderHeight = TouchTarget + HeaderGap * 2
    val DockHeight = 58.dp
    val DockGap = 12.dp
    val DockClearance = DockHeight + DockGap * 2
    val BrandSize = 38.dp
    val ScreenPadding = 16.dp
    val CardRadius = 16.dp
    val CardGap = 10.dp
    val ContentWidth = 820.dp
    val FieldRadius = 14.dp
    const val LightChromeAlpha = .74f
    const val DarkChromeAlpha = .78f

    // Keep these tokens paired with the medication WebView and offline browser.
    val DayBackground = Color(0xFFF4F7FA)
    val NightBackground = Color(0xFF0C1721)
    val DayHighlight = Color(0xFFDCF3EE)
    val NightHighlight = Color(0xFF16443F)

    fun colors(dark: Boolean, amoled: Boolean): ColorScheme {
        if (!dark) return lightColorScheme(
            primary = Color(0xFF006C67), onPrimary = Color.White,
            primaryContainer = DayHighlight, onPrimaryContainer = Color(0xFF074944),
            secondary = Color(0xFF006C67), onSecondary = Color.White,
            secondaryContainer = DayHighlight, onSecondaryContainer = Color(0xFF074944),
            background = DayBackground, onBackground = Color(0xFF12283B),
            surface = Color.White, onSurface = Color(0xFF12283B),
            surfaceVariant = Color(0xFFE7EFF4), onSurfaceVariant = Color(0xFF476174),
            surfaceContainerLowest = Color.White, surfaceContainerLow = Color.White,
            surfaceContainer = DayBackground, surfaceContainerHigh = Color(0xFFEDF5F5),
            surfaceContainerHighest = Color(0xFFE7EFF4), surfaceTint = Color(0xFF006C67),
            outline = Color(0xFF728D9C), outlineVariant = Color(0xFFD9E4EB),
            error = Color(0xFFA42C35), onError = Color.White,
            errorContainer = Color(0xFFFFEDEF), onErrorContainer = Color(0xFF89212B)
        )
        val base = if (amoled) Color.Black else NightBackground
        val surface = if (amoled) Color(0xFF0A1219) else Color(0xFF142531)
        val panel = if (amoled) Color(0xFF13242E) else Color(0xFF1D3342)
        val highlight = if (amoled) Color(0xFF103731) else NightHighlight
        return darkColorScheme(
            primary = Color(0xFF72DCCE), onPrimary = Color(0xFF002F30),
            primaryContainer = highlight, onPrimaryContainer = Color(0xFFC4F4EC),
            secondary = Color(0xFF72DCCE), onSecondary = Color(0xFF002F30),
            secondaryContainer = highlight, onSecondaryContainer = Color(0xFFC4F4EC),
            background = base, onBackground = Color(0xFFEEF5FA),
            surface = surface, onSurface = Color(0xFFEEF5FA),
            surfaceVariant = panel, onSurfaceVariant = Color(0xFFB3C8D7),
            surfaceContainerLowest = base, surfaceContainerLow = surface,
            surfaceContainer = surface, surfaceContainerHigh = panel,
            surfaceContainerHighest = panel, surfaceTint = Color(0xFF72DCCE),
            outline = Color(0xFF64889A),
            outlineVariant = if (amoled) Color(0xFF263942) else Color(0xFF2E4655),
            error = Color(0xFFFFB4AF), onError = Color(0xFF5A1015),
            errorContainer = Color(0xFF412127), onErrorContainer = Color(0xFFFFC8C2)
        )
    }

    fun typography(fontPercent: Int): Typography {
        val factor = fontPercent.coerceIn(85, 130) / 100f
        val base = Typography()
        fun type(style: TextStyle, size: Int, line: Int, weight: FontWeight) =
            style.copy(
                fontFamily = FontFamily.SansSerif,
                fontSize = (size * factor).sp,
                lineHeight = (line * factor).sp,
                fontWeight = weight,
                letterSpacing = 0.sp
            )
        val normal = FontWeight.Normal
        val medium = FontWeight.Medium
        val semibold = FontWeight.SemiBold
        return base.copy(
            displayLarge = type(base.displayLarge, 40, 48, medium),
            displayMedium = type(base.displayMedium, 36, 44, medium),
            displaySmall = type(base.displaySmall, 32, 40, medium),
            headlineLarge = type(base.headlineLarge, 28, 36, semibold),
            headlineMedium = type(base.headlineMedium, 25, 32, semibold),
            headlineSmall = type(base.headlineSmall, 23, 30, semibold),
            titleLarge = type(base.titleLarge, 21, 28, semibold),
            titleMedium = type(base.titleMedium, 17, 24, semibold),
            titleSmall = type(base.titleSmall, 16, 22, semibold),
            bodyLarge = type(base.bodyLarge, 16, 24, normal),
            bodyMedium = type(base.bodyMedium, 16, 24, normal),
            bodySmall = type(base.bodySmall, 14, 20, normal),
            labelLarge = type(base.labelLarge, 15, 21, medium),
            labelMedium = type(base.labelMedium, 15, 21, medium),
            labelSmall = type(base.labelSmall, 14, 20, medium)
        )
    }
}

@Composable
internal fun OrthoIcon(
    resource: Int,
    description: String?,
    modifier: Modifier = Modifier,
    tint: Color = LocalContentColor.current,
    size: Dp = OrthoUi.ActionIcon
) {
    Icon(painter = painterResource(resource), contentDescription = description,
        modifier = modifier.size(size), tint = tint)
}

@Composable
internal fun OrthoListIcon(resource: Int, tint: Color) {
    Box(Modifier.size(OrthoUi.ListIconSlot), contentAlignment = Alignment.Center) {
        OrthoIcon(resource, null, tint = tint, size = OrthoUi.MedicalIcon)
    }
}

/** Shared surface for forms, menus and illustration panels. */
@Composable
internal fun OrthoCard(
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit
) {
    val colors = MaterialTheme.colorScheme
    val shape = RoundedCornerShape(OrthoUi.CardRadius)
    // Static, inset card content cannot intersect the corners. Avoid
    // creating a separate outline clip and pointer handler for each card.
    androidx.compose.runtime.CompositionLocalProvider(LocalContentColor provides colors.onSurface) {
        Column(modifier.fillMaxWidth().background(colors.surface,shape)
            .border(1.dp,colors.outlineVariant,shape).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp), content = content)
    }
}

/** Animate only the incoming layer. The previous WebView and its BackHandler
 * are disposed immediately, even when destinations change rapidly. */
@Composable
internal fun Modifier.screenEntrance(destination: Any?): Modifier {
    val progress = remember(destination) {
        Animatable(if (android.animation.ValueAnimator.areAnimatorsEnabled()) 0f else 1f)
    }
    LaunchedEffect(progress) {
        if (progress.value < 1f) progress.animateTo(1f, tween(160, easing = LinearOutSlowInEasing))
    }
    // Release the full-screen layer once the entrance has settled. Only
    // this Boolean transition triggers composition, not animation frames.
    val settled = remember(progress) { androidx.compose.runtime.derivedStateOf { progress.value >= 1f } }
    if (settled.value) return this
    return graphicsLayer {
        // Keep opaque cards and text opaque while moving the destination.
        translationY = 9.dp.toPx() * (1f - progress.value)
    }
}

@Composable
internal fun OrthoBack(lang: String, back: () -> Unit, embedded: Boolean = false) {
    val colors = MaterialTheme.colorScheme
    Surface(onClick = back, shape = RoundedCornerShape(50),
        modifier = Modifier.size(OrthoUi.TouchTarget),
        color = if (embedded) Color.Transparent else colors.surface,
        border = if (embedded) null else BorderStroke(1.dp, colors.outlineVariant)) {
        Box(contentAlignment = Alignment.Center) {
            OrthoIcon(R.drawable.ic_back, if (lang == "uk") "Назад" else "Back", tint = colors.primary)
        }
    }
}

@Composable
internal fun DirectoryHeading(
    title: String, lang: String, back: () -> Unit, action: (@Composable () -> Unit)? = null
) {
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        OrthoBack(lang, back)
        Text(title, Modifier.weight(1f).semantics { heading() },
            style = MaterialTheme.typography.headlineSmall)
        action?.invoke()
    }
}

@Composable
internal fun OrthoSectionHeading(title: String, modifier: Modifier = Modifier) {
    Text(title, modifier.padding(top = 6.dp).semantics { heading() },
        style = MaterialTheme.typography.titleSmall, color = MaterialTheme.colorScheme.primary)
}

/** All local directories filter as the user types. Only the browser submits a query. */
@Composable
internal fun OrthoSearchField(
    query: String, onQuery: (String) -> Unit, hint: String, lang: String,
    voice: Boolean = false, submit: (() -> Unit)? = null
) {
    val colors = MaterialTheme.colorScheme
    val keyboard = LocalSoftwareKeyboardController.current
    val clear = if (lang == "uk") "Очистити пошук" else "Clear search"
    val search = if (lang == "uk") "Шукати на сайті" else "Search website"
    fun runSearch() {
        keyboard?.hide()
        if (query.isNotBlank()) submit?.invoke()
    }
    val trailing: (@Composable () -> Unit)? = if (submit == null && query.isEmpty()) null else {
        {
            if (submit != null) {
                IconButton(onClick = ::runSearch, enabled = query.isNotBlank()) {
                    OrthoIcon(R.drawable.ic_forward, search)
                }
            } else {
                IconButton(onClick = { onQuery("") }) { OrthoIcon(R.drawable.ic_close, clear) }
            }
        }
    }
    OutlinedTextField(
        value = query, onValueChange = onQuery, singleLine = true,
        modifier = Modifier.fillMaxWidth().semantics { contentDescription = hint },
        shape = RoundedCornerShape(OrthoUi.FieldRadius),
        textStyle = MaterialTheme.typography.bodyLarge,
        colors = OutlinedTextFieldDefaults.colors(
            focusedContainerColor = colors.surface, unfocusedContainerColor = colors.surface,
            focusedBorderColor = colors.primary, unfocusedBorderColor = colors.outline,
            focusedLeadingIconColor = colors.primary, unfocusedLeadingIconColor = colors.onSurfaceVariant,
            focusedTrailingIconColor = colors.primary, unfocusedTrailingIconColor = colors.onSurfaceVariant
        ),
        placeholder = { Text(hint, maxLines = 1, overflow = TextOverflow.Ellipsis) },
        leadingIcon = {
            if (voice) VoiceSearchButton(lang, query, onQuery)
            else OrthoIcon(R.drawable.ic_search, null)
        },
        trailingIcon = trailing,
        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
        keyboardActions = KeyboardActions(onSearch = { runSearch() })
    )
}

@Composable
private fun ModuleIcon(icon: Int, highlighted: Boolean) {
    val colors = MaterialTheme.colorScheme
    Box(Modifier.background(if (highlighted) colors.primary else colors.surfaceVariant, RoundedCornerShape(12.dp))) {
        OrthoListIcon(icon, if (highlighted) colors.onPrimary else colors.primary)
    }
}

@Composable
private fun RowScope.ModuleLabel(title: String, subtitle: String?) {
    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
        Text(title, style = MaterialTheme.typography.titleMedium)
        if (!subtitle.isNullOrBlank()) Text(subtitle, style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

@Composable
internal fun OrthoListRow(
    icon: Int,
    title: String,
    subtitle: String? = null,
    highlighted: Boolean = false,
    accessory: (@Composable () -> Unit)? = null,
    onClick: () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    val titleSize = MaterialTheme.typography.titleMedium.fontSize
    val labelSize = with(LocalDensity.current) { titleSize.toDp() }
    Surface(shape = RoundedCornerShape(OrthoUi.CardRadius),
        color = if (highlighted) colors.primaryContainer else colors.surface,
        border = BorderStroke(1.dp, if (highlighted) colors.primary.copy(alpha = .24f) else colors.outlineVariant),
        contentColor = colors.onSurface) {
        Row(Modifier.fillMaxWidth().padding(end = 4.dp), verticalAlignment = Alignment.CenterVertically) {
            Row(Modifier.weight(1f).clickable(onClick = onClick).heightIn(min = OrthoUi.ListMinHeight)
                .padding(start = OrthoUi.ListHorizontalPadding, end = 8.dp,
                    top = OrthoUi.ListVerticalPadding, bottom = OrthoUi.ListVerticalPadding),
                verticalAlignment = Alignment.CenterVertically) {
                // The weighted row already excludes the real accessory width.
                // Decide while measuring, without subcomposing every visible row.
                val required = OrthoUi.ListIconSlot + OrthoUi.ListIconGap + labelSize * 8f +
                    if (accessory == null) OrthoUi.Chevron + OrthoUi.ListIconGap else 0.dp
                Box(Modifier.layout { measurable, constraints ->
                    if (constraints.maxWidth < required.roundToPx()) layout(0,0) {}
                    else {
                        val p = measurable.measure(constraints)
                        layout(p.width,p.height) { p.placeRelative(0,0) }
                    }
                }.padding(end=OrthoUi.ListIconGap)) { ModuleIcon(icon, highlighted) }
                ModuleLabel(title, subtitle)
                if (accessory == null) OrthoIcon(R.drawable.ic_chevron, null,
                    modifier=Modifier.padding(start=OrthoUi.ListIconGap),
                    tint = colors.onSurfaceVariant, size = OrthoUi.Chevron)
            }
            accessory?.invoke()
        }
    }
}

@Composable
internal fun OrthoChoiceChip(selected: Boolean, onClick: () -> Unit, label: @Composable () -> Unit) {
    FilterChip(selected = selected, onClick = onClick, shape = RoundedCornerShape(OrthoUi.CardRadius),
        colors = FilterChipDefaults.filterChipColors(
            containerColor = MaterialTheme.colorScheme.surface,
            labelColor = MaterialTheme.colorScheme.onSurfaceVariant,
            selectedContainerColor = MaterialTheme.colorScheme.primaryContainer,
            selectedLabelColor = MaterialTheme.colorScheme.primary),
        label = { ProvideTextStyle(MaterialTheme.typography.labelLarge) { label() } })
}

/** Content padding reserves safe resting positions but lets lazy items scroll behind chrome. */
@Composable
internal fun orthoScrollPadding(
    insets: PaddingValues,
    topGap: Dp = 12.dp,
    bottomGap: Dp = 12.dp,
    includeTop: Boolean = true,
    includeBottom: Boolean = true
): PaddingValues {
    val direction = LocalLayoutDirection.current
    return PaddingValues(
        start = OrthoUi.ScreenPadding + insets.calculateStartPadding(direction),
        end = OrthoUi.ScreenPadding + insets.calculateEndPadding(direction),
        top = topGap + if (includeTop) insets.calculateTopPadding() else 0.dp,
        bottom = bottomGap + if (includeBottom) insets.calculateBottomPadding() else 0.dp
    )
}


private data class StartDestination(
    val icon: Int, val title: String, val detail: String?, val action: () -> Unit,
    val highlighted: Boolean = false
)

/** Plain ordered rows on phones. Wider layouts keep the same traversal order. */
@Composable
private fun StartGroup(title: String, destinations: List<StartDestination>) {
    val colors = MaterialTheme.colorScheme
    val scale = LocalDensity.current.fontScale * MaterialTheme.typography.bodyLarge.fontSize.value / 16f
    val shape = RoundedCornerShape(OrthoUi.CardRadius)
    val stroke = BorderStroke(1.dp, colors.outlineVariant)

    @Composable
    fun entry(item: StartDestination, modifier: Modifier = Modifier) {
        Row(modifier.fillMaxWidth()
            .background(if (item.highlighted) colors.primaryContainer else colors.surface)
            .clickable(onClick = item.action)
            .heightIn(min = OrthoUi.ListMinHeight)
            .padding(horizontal = OrthoUi.ListHorizontalPadding, vertical = OrthoUi.ListVerticalPadding),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(OrthoUi.ListIconGap)) {
            ModuleIcon(item.icon, item.highlighted)
            ModuleLabel(item.title, item.detail)
            OrthoIcon(R.drawable.ic_chevron, null, tint = colors.onSurfaceVariant, size = OrthoUi.Chevron)
        }
    }
    Column(verticalArrangement = Arrangement.spacedBy(OrthoUi.CardGap)) {
        OrthoSectionHeading(title)
        BoxWithConstraints(Modifier.fillMaxWidth()) {
            if (maxWidth >= (648 * scale.coerceAtLeast(1f)).dp) {
                Column(verticalArrangement = Arrangement.spacedBy(OrthoUi.CardGap)) {
                    val lead = destinations.size % 2
                    if (lead == 1) Surface(shape = shape, border = stroke) { entry(destinations.first()) }
                    for (pair in destinations.drop(lead).chunked(2)) {
                        Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min),
                            horizontalArrangement = Arrangement.spacedBy(OrthoUi.CardGap)) {
                            for (item in pair) {
                                Surface(Modifier.weight(1f).fillMaxHeight(), shape = shape, border = stroke) {
                                    entry(item, Modifier.fillMaxHeight())
                                }
                            }
                        }
                    }
                }
            } else {
                Surface(shape = shape, border = stroke) {
                    Column {
                        destinations.forEachIndexed { index, item ->
                            if (index > 0 && !destinations[index-1].highlighted) {
                                HorizontalDivider(Modifier.padding(start = OrthoUi.ListDividerInset),
                                    color = colors.outlineVariant)
                            }
                            entry(item)
                        }
                    }
                }
            }
        }
    }
}

@Composable
internal fun StartModules(
    lang: String, activeExam: Boolean, onDuty: () -> Unit, onAtlas: () -> Unit, onRadiology: () -> Unit,
    onNotes: () -> Unit, onTools: () -> Unit, onLibrary: () -> Unit
) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val access = LocalAccess.current
    val items = access.homeOrder.forHome(activeExam).mapIndexed { i, section ->
        val title = section.title(lang)
        val item = when (section) {
            HomeSection.DUTY -> StartDestination(R.drawable.ic_heart, title,
                if (activeExam) t("Продовжити огляд кінцівок", "Continue limb assessment")
                else t("Невідкладні стани й огляд кінцівок", "Emergencies and limb assessment"), onDuty)
            HomeSection.ATLAS -> StartDestination(R.drawable.ic_atlas, title,
                t("Переломи в дорослих і дітей", "Adult and paediatric fractures"), onAtlas)
            HomeSection.RADIOLOGY -> StartDestination(R.drawable.ic_compare, title, radiologyDetail(lang), onRadiology)
            HomeSection.NOTES -> StartDestination(R.drawable.ic_exam, title, notesDetail(lang), onNotes)
            HomeSection.TOOLS -> StartDestination(R.drawable.nav_calc, title,
                t("Шкали, індекси й розрахунки", "Scores, indices and calculations"), onTools)
            HomeSection.GUIDES -> StartDestination(R.drawable.ic_library, title,
                t("Техніка операцій і реабілітація", "Surgical techniques and rehabilitation"), onLibrary)
        }
        val essential = activeExam && section == HomeSection.DUTY
        item.copy(detail = item.detail.takeIf { essential || !access.compactHome }, highlighted = i == 0)
    }
    StartGroup(t("Клінічна практика", "Clinical practice"), items)
}

@Composable
internal fun StartProtocols(lang: String, onMedications: () -> Unit, onSection: (LibraryItem) -> Unit) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    StartGroup(t("Протоколи й дози", "Protocols and doses"),
        listOf(StartDestination(R.drawable.nav_bottom_meds, t("Медикаменти", "Medications"),
            t("Дози, протоколи й розрахунки", "Doses, protocols and calculations"), onMedications)) +
            medicationSections.map { section ->
                StartDestination(section.icon, section.title.get(lang), section.rowSubtitle(lang),
                    { onSection(section) })
            }
    )
}
