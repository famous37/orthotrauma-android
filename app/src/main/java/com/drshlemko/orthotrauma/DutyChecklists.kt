package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject

private data class DutyList(
    val id: String, val guide: String, val title: LibraryText, val caution: LibraryText,
    val items: List<DutyChoice>, val sources: List<GuideSource>
)

private fun readLists(raw: String): List<DutyList> {
    val root = JSONObject(raw)
    require(root.getInt("version") == 1)
    return root.getJSONArray("checklists").mapObjects { obj ->
        DutyList(obj.getString("id"), "article:" + obj.getString("article"),
            obj.localized("title"), obj.localized("caution"),
            obj.getJSONArray("items").mapObjects {
                DutyChoice(it.getString("id"), LibraryText(it.getString("uk"), it.getString("en")))
            },
            obj.getJSONArray("sources").mapObjects {
                GuideSource(it.getString("label"), it.getString("url"))
            }.filter { it.url.startsWith("https://") })
    }
}

@Composable
internal fun DutyChecklists(
    session: DutySession, lang: String, library: List<LibraryItem>,
    onOpen: (LibraryItem) -> Unit, onSource: (String) -> Unit
) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val context = LocalContext.current
    val lists by produceState<List<DutyList>?>(null, context) {
        value = withContext(Dispatchers.IO) {
            runCatching {
                context.assets.open("duty_checklists.json").bufferedReader().use { readLists(it.readText()) }
            }.getOrDefault(emptyList())
        }
    }
    val available = lists ?: return
    if (available.isEmpty()) {
        Text(t("Не вдалося відкрити контрольні списки.", "Unable to load checklists."))
        return
    }
    val current = available.find { it.id == session.checklistId }
    fun count(list: DutyList) = list.items.count { session.marks.containsKey(list.id + "/" + it.id) }
    val used = available.count { count(it) > 0 }
    val status = t("Розпочато ", "Started ") + used + " / " + available.size
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        OrthoListRow(R.drawable.ic_library, t("Контрольні списки", "Checklists"),
            current?.title?.get(lang) ?: status, accessory = {
                OrthoIcon(if (session.listsOpen) R.drawable.ic_up else R.drawable.ic_down, null)
            }) { session.listsOpen = !session.listsOpen }
        if (!session.listsOpen) return@Column
        if (current == null) {
            available.forEach { list ->
                OutlinedButton(onClick = { session.checklistId = list.id },
                    modifier = Modifier.fillMaxWidth(), shape = MaterialTheme.shapes.medium) {
                    Text(list.title.get(lang), Modifier.weight(1f))
                    Text("  " + count(list) + " / " + list.items.size)
                }
            }
        } else {
            var sourcesOpen by remember(current.id) { mutableStateOf(false) }
            OrthoCard {
                TextButton(onClick = { session.checklistId = null }) {
                    Text(t("Усі списки", "All checklists") + " · " + status)
                }
                Text(current.caution.get(lang), color = MaterialTheme.colorScheme.error,
                    style = MaterialTheme.typography.bodyMedium)
                Text(t("Позначено ", "Marked ") + count(current) + " / " + current.items.size,
                    style = MaterialTheme.typography.titleSmall)
                current.items.forEach { item ->
                    val key = current.id + "/" + item.id
                    val checked = session.marks.containsKey(key)
                    Row(Modifier.fillMaxWidth().heightIn(min = 48.dp)
                        .toggleable(value = checked, role = Role.Checkbox) {
                            if (it) session.marks[key] = true else session.marks.remove(key)
                        }.padding(vertical = 10.dp),
                        verticalAlignment = Alignment.Top, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        Checkbox(checked = checked, onCheckedChange = null)
                        Text(item.text.get(lang), Modifier.weight(1f))
                    }
                    HorizontalDivider()
                }
                library.find { it.key == current.guide }?.let { entry ->
                    OutlinedButton(onClick = { onOpen(entry) }) { Text(entry.title.get(lang)) }
                }
                TextButton(onClick = { sourcesOpen = !sourcesOpen }) {
                    Text(if (sourcesOpen) t("Сховати джерела", "Hide sources") else t("Джерела", "Sources"))
                }
                if (sourcesOpen) current.sources.forEach { source ->
                    TextButton(onClick = { onSource(source.url) }) { Text(source.label) }
                }
            }
        }
    }
}
