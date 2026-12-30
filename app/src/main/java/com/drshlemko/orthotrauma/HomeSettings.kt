package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.*
import androidx.compose.ui.unit.dp

@Composable
internal fun HomeSettings(lang: String) {
    val access = LocalAccess.current
    val order = access.homeOrder
    var expanded by rememberSaveable { mutableStateOf(false) }
    fun t(a: String, b: String) = if (lang == "uk") a else b
    @Composable fun option(text: String, value: Boolean, update: (Boolean) -> Unit) {
        Row(Modifier.fillMaxWidth().toggleable(value, role = Role.Switch, onValueChange = update)
            .heightIn(min = 52.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(text, Modifier.weight(1f).padding(end = 12.dp))
            Switch(checked = value, onCheckedChange = null)
        }
    }
    OrthoCard {
        Text(t("Головний екран", "Home screen"), Modifier.semantics { heading() },
            style = MaterialTheme.typography.titleMedium, color = MaterialTheme.colorScheme.primary)
        option(t("Лише назви розділів", "Section titles only"), access.compactHome, access::changeCompact)
        option(t("Продовження читання під пошуком", "Resume reading below search"),
            access.resumeFirst, access::changeResume)
        HorizontalDivider()
        TextButton(onClick = { expanded = !expanded }, modifier = Modifier.fillMaxWidth().semantics {
            stateDescription = if (expanded) t("Розгорнуто", "Expanded") else t("Згорнуто", "Collapsed")
        }) {
            Text(t("Порядок розділів", "Section order"), Modifier.weight(1f))
            OrthoIcon(if (expanded) R.drawable.ic_up else R.drawable.ic_down, null)
        }
        if (expanded) {
            Text(t("Під час активного огляду «Чергування» тимчасово стоїть першим.",
                "On call moves to the top while an assessment is active."),
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            order.forEachIndexed { index, section ->
                key(section) {
                    val name = section.title(lang)
                    HorizontalDivider()
                    HandedRow(Modifier.fillMaxWidth().heightIn(min = OrthoUi.TouchTarget)) {
                        Text("${index+1}. $name", Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium)
                        for (delta in listOf(-1, 1)) {
                            val direction = if (delta == -1) t("Вище", "Move up") else t("Нижче", "Move down")
                            IconButton(enabled = index + delta in order.indices,
                                onClick = { access.changeOrder(access.homeOrder.moved(section, delta)) },
                                modifier = Modifier.size(OrthoUi.TouchTarget)) {
                                OrthoIcon(if (delta == -1) R.drawable.ic_up else R.drawable.ic_down,
                                    "$direction · $name · ${index+1} / ${order.size}")
                            }
                        }
                    }
                }
            }
            OutlinedButton(onClick = { access.changeOrder(HomeSection.entries.toList()) },
                enabled = order != HomeSection.entries, modifier = Modifier.fillMaxWidth()) {
                Text(t("Відновити початковий порядок", "Restore default order"))
            }
        }
    }
}

@Composable
internal fun ContinueGuideRow(lang: String, item: LibraryItem, open: () -> Unit) {
    val guide = item.guide ?: return
    val uk = lang == "uk"
    val last = guide.parts.size
    val count = last + guide.sources.size + 2 + (if (guide.example == null) 0 else 1)
    val index = LocalAccess.current.mark(item.key, count)?.index ?: return
    val part = when {
        index == 0 -> null
        index <= last -> guide.parts[index - 1].title.get(lang)
        guide.example != null && index == last + 1 -> if (uk) "Клінічний випадок" else "Clinical case"
        else -> if (uk) "Першоджерела" else "References"
    }
    OrthoListRow(R.drawable.ic_library, if (uk) "Продовжити читання" else "Continue reading",
        listOfNotNull(item.title.get(lang), part).joinToString(" · "), highlighted = true, onClick = open)
}
