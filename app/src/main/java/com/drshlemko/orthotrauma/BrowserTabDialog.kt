package com.drshlemko.orthotrauma

import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties

@Composable
internal fun BrowserTabCounter(count: Int, lang: String, onClick: () -> Unit) {
    val name = if (lang == "uk") "Вкладки" else "Tabs"
    IconButton(onClick = onClick, modifier = Modifier.semantics { contentDescription = "$name · $count" }) {
        val scale = LocalDensity.current.fontScale
        Box(Modifier.size(24.dp).border(1.8.dp, LocalContentColor.current, RoundedCornerShape(6.dp)),
            contentAlignment = Alignment.Center) {
            Text(count.toString(), fontSize = (12f / scale).sp, lineHeight = (15f / scale).sp,
                fontWeight = FontWeight.Bold, maxLines = 1)
        }
    }
}

/** One list for both the browser directory and the reader, including large fonts and landscape. */
@Composable
internal fun BrowserTabDialog(
    tabs: BrowserTabs, lang: String, initialAddress: String, dismiss: () -> Unit,
    select: (Int) -> Unit, close: (Int) -> Unit, clear: () -> Unit,
    open: (String) -> Unit, external: (String) -> Unit
) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    var address by remember { mutableStateOf(initialAddress) }
    var invalid by remember { mutableStateOf(false) }
    var confirm by remember { mutableStateOf(false) }
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    val state = rememberLazyListState()
    fun launch() {
        if (tabs.full) return
        val input = BrowserInput.resolve(address)
        when {
            address.isBlank() -> open(SITE)
            input.action == BrowserInput.Action.OPEN -> open(input.value)
            input.action == BrowserInput.Action.SEARCH -> {
                val search = SITE + "search?q=" + android.net.Uri.encode(input.value)
                if (BrowserPolicy.embedded(search)) open(search) else invalid = true
            }
            input.action == BrowserInput.Action.CONFIRM_EXTERNAL -> external(input.value)
            else -> invalid = true
        }
    }
    Dialog(onDismissRequest = dismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(Modifier.widthIn(max = 560.dp).fillMaxWidth().padding(12.dp).imePadding(),
            shape = MaterialTheme.shapes.extraLarge, color = colors.surface) {
            LazyColumn(Modifier.fillMaxWidth(), state = state, contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)) {
                item("heading") {
                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                        Text(t("Вкладки", "Tabs") + " · " + tabs.entries.size, Modifier.weight(1f),
                            style = type.titleLarge)
                        IconButton(onClick = dismiss) {
                            OrthoIcon(R.drawable.ic_close, t("Закрити вікно", "Dismiss"))
                        }
                    }
                }
                if (!tabs.full) item("new") {
                    OrthoSearchField(address, { address = it; invalid = false },
                        t("Пошук на сайті або адреса", "Search site or enter URL"), lang, submit = ::launch)
                    if (invalid) Text(t("Перевірте адресу.", "Check the address."), color = colors.error)
                    Button(onClick = ::launch, modifier = Modifier.fillMaxWidth()) {
                        Text(if (address.isBlank()) t("Нова вкладка", "New tab")
                            else t("Відкрити в новій вкладці", "Open in new tab"))
                    }
                } else item("limit") {
                    Text(t("Щоб відкрити нову вкладку, закрийте одну з наявних.",
                        "Close a tab to open another."), style = type.bodyMedium)
                }
                items(tabs.entries.sortedByDescending { it.id == tabs.activeId }, key = { it.id }) { tab ->
                    val active = tab.id == tabs.activeId
                    Surface(shape = MaterialTheme.shapes.large,
                        color = if (active) colors.primaryContainer else colors.surfaceContainer) {
                        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                            Surface(onClick = { select(tab.id) }, modifier = Modifier.weight(1f),
                                color = androidx.compose.ui.graphics.Color.Transparent) {
                                Column(Modifier.padding(horizontal = 12.dp, vertical = 10.dp)) {
                                    if (active) Text(t("Поточна", "Current"), style = type.labelSmall,
                                        color = colors.onPrimaryContainer)
                                    Text(tab.title, maxLines = 2, overflow = TextOverflow.Ellipsis,
                                        style = type.titleSmall)
                                    if (tab.title != tab.url) Text(tab.url, maxLines = 1,
                                        overflow = TextOverflow.Ellipsis, style = type.bodySmall)
                                }
                            }
                            IconButton(onClick = { close(tab.id) }) {
                                OrthoIcon(R.drawable.ic_close, t("Закрити вкладку", "Close tab") + " · " + tab.title)
                            }
                        }
                    }
                }
                if (tabs.entries.isNotEmpty()) item("clear") {
                    TextButton(onClick = { confirm = true }) {
                        Text(t("Закрити всі вкладки", "Close all tabs"), color = colors.error)
                    }
                }
            }
        }
    }
    if (confirm) AlertDialog(onDismissRequest = { confirm = false },
        title = { Text(t("Закрити всі вкладки?", "Close all tabs?")) },
        text = { Text(t("Історія та закладки залишаться.", "History and bookmarks will be kept.")) },
        confirmButton = { TextButton(onClick = clear) { Text(t("Закрити всі", "Close all")) } },
        dismissButton = { TextButton(onClick = { confirm = false }) { Text(t("Скасувати", "Cancel")) } })
}

/** Never submit typed addresses to autocomplete or to a search provider while editing. */
@Composable
internal fun BrowserAddressDialog(url: String, lang: String, dismiss: () -> Unit,
    go: (String) -> Unit, external: (String) -> Unit) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    var value by remember { mutableStateOf(url) }
    var invalid by remember { mutableStateOf(false) }
    fun submit() {
        val target = BrowserInput.resolve(value)
        when (target.action) {
            BrowserInput.Action.OPEN -> go(target.value)
            BrowserInput.Action.CONFIRM_EXTERNAL -> external(target.value)
            BrowserInput.Action.SEARCH -> {
                val search = SITE + "search?q=" + android.net.Uri.encode(target.value)
                if (BrowserPolicy.embedded(search)) go(search) else invalid = true
            }
            BrowserInput.Action.INVALID -> invalid = true
        }
    }
    AlertDialog(onDismissRequest = dismiss,
        title = { Text(t("Адреса або пошук на сайті", "Address or site search")) },
        text = {
            Column {
                OrthoSearchField(value, { value = it; invalid = false }, t("Адреса або запит", "Address or query"),
                    lang, submit = ::submit)
                if (invalid) Text(t("Перевірте адресу або скоротіть запит.", "Check the URL or shorten the query."),
                    color = MaterialTheme.colorScheme.error)
                if (value.isNotEmpty()) TextButton(onClick = { value = ""; invalid = false }) {
                    Text(t("Очистити поле", "Clear field"))
                }
            }
        },
        confirmButton = { TextButton(enabled = value.isNotBlank(), onClick = ::submit) {
            Text(t("Перейти", "Go"))
        } },
        dismissButton = { TextButton(onClick = dismiss) { Text(t("Скасувати", "Cancel")) } })
}
