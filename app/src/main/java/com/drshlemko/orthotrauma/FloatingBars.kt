package com.drshlemko.orthotrauma

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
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
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
internal fun FloatingPanel(
    glass: Color, modifier: Modifier = Modifier, content: @Composable () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    Surface(modifier = modifier, shape = RoundedCornerShape(50), color = glass,
        contentColor = colors.onSurface, border = BorderStroke(1.dp, colors.onSurface.copy(alpha = .13f)),
        shadowElevation = 3.dp, content = content)
}

@Composable
internal fun FloatingDock(
    page: String, lang: String, glass: Color,
    home: () -> Unit, browser: () -> Unit, saved: () -> Unit, tools: () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    val uk = lang == "uk"
    val scale = LocalDensity.current.fontScale
    BoxWithConstraints(
        Modifier.fillMaxWidth()
            .background(Brush.verticalGradient(listOf(Color.Transparent, colors.background.copy(alpha = .85f))))
            .windowInsetsPadding(WindowInsets.navigationBars.union(WindowInsets.displayCutout)
                .only(WindowInsetsSides.Bottom + WindowInsetsSides.Horizontal))
            .padding(horizontal = 12.dp, vertical = OrthoUi.DockGap),
        contentAlignment = Alignment.Center
    ) {
        val width = (maxWidth * .87f).coerceAtLeast(312.dp).coerceAtMost(maxWidth).coerceAtMost(420.dp)
        val labels = width >= (276 * scale.coerceAtLeast(1f)).dp
        FloatingPanel(glass, Modifier.width(width).height(OrthoUi.DockHeight)) {
            Row(Modifier.fillMaxSize().padding(4.dp).selectableGroup(),
                horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                @Composable
                fun RowScope.tab(icon: Int, title: String, active: Boolean, action: () -> Unit) {
                    val tint by animateColorAsState(if (active) colors.primary else colors.onSurfaceVariant,
                        tween(150), label = "tab icon")
                    val fill by animateColorAsState(if (active) colors.primaryContainer else Color.Transparent,
                        tween(150), label = "tab surface")
                    Column(Modifier.weight(1f).fillMaxHeight().clip(RoundedCornerShape(50))
                        .background(fill).selectable(active, role = Role.Tab, onClick = action),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(2.dp, Alignment.CenterVertically)) {
                        OrthoIcon(icon, if (labels) null else title, size = OrthoUi.NavigationIcon, tint = tint)
                        if (labels) Text(title, maxLines = 1, color = tint,
                            fontSize = if (width >= (330 * scale).dp) 12.sp else 11.sp,
                            fontWeight = if (active) FontWeight.Bold else FontWeight.SemiBold,
                            lineHeight = 14.sp, letterSpacing = 0.sp)
                    }
                }
                tab(R.drawable.nav_bottom_home, if (uk) "Головна" else "Home",
                    page in setOf("home", "articles", "reading", "duty", "exam", "atlas"), home)
                tab(R.drawable.nav_bottom_web, if (uk) "Браузер" else "Browser",
                    page in setOf("browser", "web", "history"), browser)
                tab(R.drawable.nav_bottom_saved, if (uk) "Обране" else "Saved", page == "saved", saved)
                tab(R.drawable.nav_bottom_calc, if (uk) "Шкали" else "Scores", page == "calculators", tools)
            }
        }
    }
}
