package com.drshlemko.orthotrauma

import androidx.compose.animation.core.animateFloatAsState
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
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp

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
    BoxWithConstraints(
        Modifier.fillMaxWidth()
            .background(Brush.verticalGradient(listOf(Color.Transparent, colors.background.copy(alpha = .85f))))
            .windowInsetsPadding(WindowInsets.navigationBars.union(WindowInsets.displayCutout)
                .only(WindowInsetsSides.Bottom + WindowInsetsSides.Horizontal))
            .padding(horizontal = 12.dp, vertical = OrthoUi.DockGap),
        contentAlignment = Alignment.Center
    ) {
        val width = ((maxWidth + 24.dp) * .72f).coerceIn(240.dp, 336.dp).coerceAtMost(maxWidth)
        FloatingPanel(glass, Modifier.width(width).height(OrthoUi.DockHeight)) {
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
