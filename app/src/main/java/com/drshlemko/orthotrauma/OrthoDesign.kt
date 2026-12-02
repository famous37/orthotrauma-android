package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.*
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
    val NavigationIcon = 24.dp
    val MedicalIcon = 30.dp
    val ListIconSlot = 40.dp
    val SmallIcon = 20.dp
    val Chevron = SmallIcon
    val Radio = ActionIcon
    val TouchTarget = 48.dp
    val ListMinHeight = 64.dp
    val ListIconGap = 12.dp
    val ListHorizontalPadding = 8.dp
    val ListVerticalPadding = 10.dp
    val ListDividerInset = ListHorizontalPadding + ListIconSlot + ListIconGap
    val NavigationIndicator = 40.dp
    val BrandSize = 40.dp
    val ScreenPadding = 20.dp
    val FieldRadius = 12.dp
    const val LightChromeAlpha = .76f
    const val DarkChromeAlpha = .80f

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

/** One layout and optical icon slot for every clinical and home list entry. */
@Composable
internal fun OrthoListRow(
    icon: Int,
    title: String,
    subtitle: String? = null,
    highlighted: Boolean = false,
    onClick: () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(OrthoUi.FieldRadius),
        color = if (highlighted) colors.primaryContainer.copy(alpha = .55f) else Color.Transparent,
        contentColor = colors.onSurface
    ) {
        Row(
            Modifier.fillMaxWidth().heightIn(min = OrthoUi.ListMinHeight)
                .padding(horizontal = OrthoUi.ListHorizontalPadding, vertical = OrthoUi.ListVerticalPadding),
            verticalAlignment = Alignment.CenterVertically
        ) {
            OrthoListIcon(icon, colors.primary)
            Spacer(Modifier.width(OrthoUi.ListIconGap))
            Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(title, style = MaterialTheme.typography.titleMedium)
                if (subtitle != null) Text(subtitle, style = MaterialTheme.typography.bodySmall, color = colors.onSurfaceVariant)
            }
            OrthoIcon(R.drawable.ic_chevron, null, tint = colors.onSurfaceVariant, size = OrthoUi.Chevron)
        }
    }
}

@Composable
internal fun OrthoListDivider() {
    HorizontalDivider(
        modifier = Modifier.padding(start = OrthoUi.ListDividerInset),
        color = MaterialTheme.colorScheme.outline.copy(alpha = .24f)
    )
}

@Composable
internal fun OrthoChoiceChip(selected: Boolean, onClick: () -> Unit, label: @Composable () -> Unit) {
    FilterChip(selected = selected, onClick = onClick,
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
