package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.*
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
    val ListHorizontalPadding = 10.dp
    val ListVerticalPadding = 11.dp
    val ListDividerInset = ListHorizontalPadding + ListIconSlot + ListIconGap
    val HeaderGap = 8.dp
    val HeaderHeight = TouchTarget + HeaderGap * 2
    val DockHeight = 58.dp
    val DockGap = 12.dp
    val DockClearance = DockHeight + DockGap * 2
    val BrandSize = 38.dp
    val ScreenPadding = 16.dp
    val CardRadius = 18.dp
    val CardGap = 10.dp
    val ContentWidth = 820.dp
    val FieldRadius = 16.dp
    const val LightChromeAlpha = .91f
    const val DarkChromeAlpha = .92f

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
            titleMedium = type(base.titleMedium, 17, 24, medium),
            titleSmall = type(base.titleSmall, 15, 21, medium),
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
    Surface(modifier = modifier.fillMaxWidth(), shape = RoundedCornerShape(OrthoUi.CardRadius),
        color = colors.surface, contentColor = colors.onSurface,
        border = BorderStroke(1.dp, colors.outline.copy(alpha = .25f))) {
        Column(Modifier.padding(15.dp), verticalArrangement = Arrangement.spacedBy(8.dp),
            content = content)
    }
}

@Composable
internal fun DirectoryHeading(
    title: String, lang: String, back: () -> Unit, action: (@Composable () -> Unit)? = null
) {
    val colors = MaterialTheme.colorScheme
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        Surface(onClick = back, shape = RoundedCornerShape(50),
            modifier = Modifier.size(OrthoUi.TouchTarget), color = colors.surface,
            border = BorderStroke(1.dp, colors.outline.copy(alpha = .25f))) {
            Box(contentAlignment = Alignment.Center) {
                OrthoIcon(R.drawable.ic_back, if (lang == "uk") "Назад" else "Back", tint = colors.primary)
            }
        }
        Text(title, Modifier.weight(1f).semantics { heading() },
            style = MaterialTheme.typography.headlineSmall)
        action?.invoke()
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
    Surface(shape = RoundedCornerShape(OrthoUi.CardRadius),
        color = if (highlighted) colors.primaryContainer else colors.surface,
        border = BorderStroke(1.dp, if (highlighted) colors.primary.copy(alpha = .24f) else colors.outline.copy(alpha = .21f)), contentColor = colors.onSurface) {
        Row(Modifier.fillMaxWidth().padding(end = 4.dp), verticalAlignment = Alignment.CenterVertically) {
            Row(Modifier.weight(1f).clickable(onClick = onClick).heightIn(min = OrthoUi.ListMinHeight)
                .padding(start = OrthoUi.ListHorizontalPadding, end = 7.dp,
                    top = OrthoUi.ListVerticalPadding, bottom = OrthoUi.ListVerticalPadding),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Surface(shape = RoundedCornerShape(14.dp),
                    color = if (highlighted) colors.primary else colors.surfaceVariant) {
                    OrthoListIcon(icon, if (highlighted) colors.onPrimary else colors.primary)
                }
                Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    Text(title, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                    if (!subtitle.isNullOrBlank()) Text(subtitle, style = MaterialTheme.typography.bodySmall,
                        color = colors.onSurfaceVariant)
                }
                if (accessory == null) OrthoIcon(R.drawable.ic_chevron, null,
                    tint = colors.primary.copy(alpha = .8f), size = OrthoUi.Chevron)
            }
            accessory?.invoke()
        }
    }
}

@Composable
internal fun OrthoChoiceChip(selected: Boolean, onClick: () -> Unit, label: @Composable () -> Unit) {
    FilterChip(selected = selected, onClick = onClick, shape = RoundedCornerShape(OrthoUi.CardRadius),
        label = { ProvideTextStyle(MaterialTheme.typography.labelLarge) { label() } })
}

/** Content padding reserves safe resting positions but lets lazy items scroll behind chrome. */
@Composable
internal fun OrthoScrollPadding(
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


/** Preserve reading order and generous touch targets even with enlarged system text. */
@Composable
internal fun StartModules(
    lang: String, activeExam: Boolean, onDuty: () -> Unit, onAtlas: () -> Unit,
    onTools: () -> Unit, onLibrary: () -> Unit
) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    @Composable
    fun module(i: Int, modifier: Modifier = Modifier) {
        val icon = when(i) {
            0 -> R.drawable.ic_heart
            1 -> R.drawable.ic_atlas
            2 -> R.drawable.nav_calc
            else -> R.drawable.ic_library
        }
        val title = when(i) {
            0 -> t("Чергування","On call")
            1 -> t("Атлас класифікацій","Classification atlas")
            2 -> t("Клінічні калькулятори","Clinical calculators")
            else -> t("Статті","Articles")
        }
        val detail = when(i) {
            0 -> if (activeExam) t("Продовжити огляд кінцівок","Continue limb assessment")
                 else t("Невідкладні стани й огляд кінцівок","Emergencies and limb assessment")
            1 -> t("Переломи в дорослих і дітей","Adult and paediatric fractures")
            2 -> t("Шкали, індекси й розрахунки","Scores, indices and calculations")
            else -> t("Техніка операцій і реабілітація","Surgical techniques and rehabilitation")
        }
        val action = when(i) { 0 -> onDuty; 1 -> onAtlas; 2 -> onTools; else -> onLibrary }
        Surface(
            modifier = modifier,
            shape = RoundedCornerShape(OrthoUi.CardRadius),
            color = if (i == 0) colors.primaryContainer else colors.surface,
            border = BorderStroke(1.dp, if (i == 0) colors.primaryContainer else colors.outline.copy(alpha=.26f)),
            onClick = action
        ) {
            Row(Modifier.fillMaxWidth().heightIn(min=80.dp).padding(12.dp),
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement=Arrangement.spacedBy(12.dp)) {
                Surface(shape=RoundedCornerShape(14.dp),color=if(i==0) colors.primary else colors.surfaceVariant) {
                    Box(Modifier.size(44.dp),contentAlignment=Alignment.Center) {
                        OrthoIcon(icon, null, tint=if(i==0) colors.onPrimary else colors.primary, size=27.dp)
                    }
                }
                Column(Modifier.weight(1f),verticalArrangement=Arrangement.spacedBy(2.dp)) {
                    Text(title,style=type.titleMedium,fontWeight=FontWeight.SemiBold,color=colors.onSurface)
                    Text(detail,style=type.bodySmall,color=colors.onSurfaceVariant)
                }
                OrthoIcon(R.drawable.ic_chevron,null,tint=colors.onSurfaceVariant.copy(alpha=.78f),size=17.dp)
            }
        }
    }
    val scale=androidx.compose.ui.platform.LocalDensity.current.fontScale * type.bodyLarge.fontSize.value / 16f
    BoxWithConstraints(Modifier.fillMaxWidth()) {
        val twoColumns=maxWidth >= (648*scale.coerceAtLeast(1f)).dp
        Column(verticalArrangement=Arrangement.spacedBy(10.dp)) {
            if(twoColumns) {
                for (start in listOf(0,2)) {
                    Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min),horizontalArrangement=Arrangement.spacedBy(12.dp)) {
                        module(start, Modifier.weight(1f).fillMaxHeight())
                        module(start+1, Modifier.weight(1f).fillMaxHeight())
                    }
                }
            } else for (i in 0..3) module(i)
        }
    }
}
