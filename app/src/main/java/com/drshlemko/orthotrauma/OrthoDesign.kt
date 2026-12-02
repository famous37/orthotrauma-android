package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Typography
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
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
    val Chevron = 20.dp
    val Radio = 22.dp
    val TouchTarget = 48.dp
    val ListMinHeight = 64.dp
    val ListIconGap = 12.dp
    val ScreenPadding = 20.dp
    val FieldRadius = 12.dp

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
            bodyMedium = type(base.bodyMedium, 15, 22, normal),
            bodySmall = type(base.bodySmall, 14, 20, normal),
            labelLarge = type(base.labelLarge, 14, 20, medium),
            labelMedium = type(base.labelMedium, 14, 20, medium),
            labelSmall = type(base.labelSmall, 13, 19, medium)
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
