package com.drshlemko.orthotrauma

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.roundToInt

internal fun appearanceColumns(width: Float, labelSize: Float): Int {
    val cell = 45f + labelSize * 4.85f
    return when {
        width >= cell * 4 + 24 -> 4
        width >= cell * 2 + 8 -> 2
        else -> 1
    }
}

internal fun textScaleStep(value: Int, increase: Boolean) =
    (value + if (increase) 5 else -5).coerceIn(85, 130)

@Composable
private fun ThemeSample(value: String) {
    val light = OrthoUi.DayBackground
    val dark = OrthoUi.NightBackground
    val (left, right) = when (value) {
        "light" -> light to OrthoUi.DayHighlight
        "dark" -> dark to OrthoUi.NightHighlight
        "amoled" -> Color.Black to Color.Black
        else -> light to dark
    }
    Row(Modifier.size(22.dp).clip(CircleShape)
        .border(1.dp, MaterialTheme.colorScheme.outline.copy(alpha=.6f), CircleShape)) {
        Spacer(Modifier.weight(1f).fillMaxHeight().background(left))
        Spacer(Modifier.weight(1f).fillMaxHeight().background(right))
    }
}

@Composable
internal fun ThemeChoices(uk: Boolean, current: String, dark: Boolean, onChange: (String) -> Unit) {
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    val choices = listOf(
        "system" to if (uk) "Системна" else "System",
        "light" to if (uk) "Світла" else "Light",
        "dark" to if (uk) "Темна" else "Dark",
        "amoled" to "AMOLED"
    )
    OrthoCard {
        Row(Modifier.heightIn(min=30.dp), verticalAlignment=Alignment.CenterVertically, horizontalArrangement=Arrangement.spacedBy(10.dp)) {
            OrthoIcon(if (dark) R.drawable.ic_moon else R.drawable.ic_sun, null, tint=colors.primary)
            Text(if (uk) "Оформлення" else "Appearance", style=type.titleMedium, color=colors.primary)
        }
        BoxWithConstraints(Modifier.fillMaxWidth()) {
            // Budget for the highest in-app size so dragging the slider never adds a row.
            // System font scaling still changes the column count.
            val size = with(LocalDensity.current) { 19.5.sp.toDp().value }
            val count = appearanceColumns(maxWidth.value, size)
            Column(Modifier.selectableGroup(), verticalArrangement=Arrangement.spacedBy(8.dp)) {
                choices.chunked(count).forEach { options ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement=Arrangement.spacedBy(8.dp)) {
                        for ((id, title) in options) {
                            val active = current == id
                            val shape = RoundedCornerShape(OrthoUi.CardRadius)
                            Row(Modifier.weight(1f).heightIn(min=OrthoUi.TouchTarget)
                                .clip(shape)
                                .background(if (active) colors.primaryContainer else colors.background)
                                .border(if (active) 2.dp else 1.dp,
                                    if (active) colors.primary else colors.outline.copy(alpha=.45f), shape)
                                .selectable(active, role=Role.RadioButton) { onChange(id) }
                                .padding(horizontal=8.dp, vertical=9.dp),
                                verticalAlignment=Alignment.CenterVertically,
                                horizontalArrangement=Arrangement.spacedBy(7.dp)) {
                                ThemeSample(id)
                                Text(title, style=type.labelLarge,
                                    color=if (active) colors.primary else colors.onSurface,
                                    fontWeight=if (active) FontWeight.Bold else FontWeight.Medium)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
internal fun TextScaleControls(uk: Boolean, percent: Int, onChange: (Int) -> Unit) {
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    val label = if (uk) "Розмір тексту" else "Text size"
    val controlSize = minOf(17f, 22f / LocalDensity.current.fontScale).sp
    val adjust: @Composable (Boolean) -> Unit = { increase ->
        val description = if (increase) {
            if (uk) "Збільшити текст" else "Increase text size"
        } else if (uk) "Зменшити текст" else "Decrease text size"
        val next = textScaleStep(percent, increase)
        FilledTonalIconButton(onClick={onChange(next)}, enabled=next!=percent,
            modifier=Modifier.size(OrthoUi.TouchTarget).semantics { contentDescription=description }) {
            Text(if (increase) "A+" else "A−", fontWeight=FontWeight.SemiBold, fontSize=controlSize)
        }
    }
    OrthoCard {
        Row(Modifier.fillMaxWidth().heightIn(min=30.dp), verticalAlignment=Alignment.CenterVertically,
            horizontalArrangement=Arrangement.spacedBy(10.dp)) {
            Text(label, Modifier.weight(1f), style=type.titleMedium, color=colors.primary)
            Text("$percent%", color=colors.primary, style=type.titleMedium)
        }
        Row(Modifier.fillMaxWidth(), verticalAlignment=Alignment.CenterVertically,
            horizontalArrangement=Arrangement.spacedBy(8.dp)) {
            adjust(false)
            Slider(state=rememberSliderState(percent.toFloat(), 8, trackRange=85f..130f),
                onValueChange={onChange(it.roundToInt())},
                modifier=Modifier.weight(1f).semantics {
                    contentDescription=label
                    stateDescription="$percent%"
                })
            adjust(true)
        }
        Text(if (uk) "Оцінка стану пацієнта" else "Patient assessment",
            style=type.bodyLarge, modifier=Modifier.fillMaxWidth()
                .background(colors.surfaceVariant, RoundedCornerShape(12.dp)).padding(12.dp))
        TextButton(enabled=percent!=100, onClick={onChange(100)}) {
            Text(if (uk) "Стандартний розмір" else "Default size")
        }
    }
}
