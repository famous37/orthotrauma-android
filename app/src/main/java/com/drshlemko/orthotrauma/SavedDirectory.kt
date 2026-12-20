package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp

internal data class SavedPage(val title: String, val url: String)

internal enum class SavedKind(val label: LibraryText) {
    ALL(LibraryText("Усі", "All")),
    ARTICLE(LibraryText("Статті", "Articles")),
    SCORE(LibraryText("Шкали", "Scores")),
    ATLAS(LibraryText("Атлас", "Atlas")),
    WEB(LibraryText("Веб", "Web"))
}

// Position is relative to the original backing list, never to the filtered results.
internal data class SavedResource(
    val key: String, val position: Int, val kind: SavedKind, val title: LibraryText,
    val index: String, val icon: Int, val entry: LibraryItem? = null, val page: SavedPage? = null
) {
    companion object {
        fun local(entry: LibraryItem, position: Int): SavedResource {
            val kind = when {
                entry.atlasId != null -> SavedKind.ATLAS
                entry.guide != null -> SavedKind.ARTICLE
                else -> SavedKind.SCORE
            }
            return SavedResource(entry.key, position, kind, entry.title, entry.index, entry.icon, entry = entry)
        }

        fun web(page: SavedPage, position: Int, title: LibraryText, icon: Int) =
            SavedResource("site:" + page.url, position, SavedKind.WEB, title,
                normalizeLibraryText(title.both() + " drshlemko.com"), icon, page = page)
    }
}

internal fun <T> List<T>.restoreAt(value: T, position: Int): List<T> =
    if (value in this) this else toMutableList().apply { add(position.coerceIn(0, size), value) }

internal fun List<SavedResource>.filterSaved(kind: SavedKind, query: String): List<SavedResource> {
    val search = CatalogSearch(query)
    return filter { (kind == SavedKind.ALL || it.kind == kind) && search.matches(it.index) }
}

// Keep filters when opening an item, but never write searches or undo data to preferences.
internal class SavedFilters {
    var query by mutableStateOf("")
    var kind by mutableStateOf(SavedKind.ALL)
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun SavedDirectory(
    lang: String, padding: PaddingValues, state: LazyListState, filters: SavedFilters,
    resources: List<SavedResource>, loading: Boolean, failed: Boolean,
    onBack: () -> Unit, onBrowse: () -> Unit, onOpen: (SavedResource) -> Unit,
    onRemove: (SavedResource) -> Unit, onRestore: (SavedResource) -> Unit
) {
    val keyboard = LocalSoftwareKeyboardController.current
    val colors = MaterialTheme.colorScheme
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    var removed by remember { mutableStateOf<IndexedValue<SavedResource>?>(null) }
    val rows = remember(resources, removed) {
        removed?.let { resources.restoreAt(it.value, it.index) } ?: resources
    }
    val kinds = remember(rows) { rows.map { it.kind }.toSet() }
    val kind = filters.kind.takeIf { kinds.size > 1 && it in kinds } ?: SavedKind.ALL
    LaunchedEffect(kind, rows.isEmpty(), loading) {
        if (!loading) {
            filters.kind = kind
            if (rows.isEmpty()) filters.query = ""
        }
    }
    val visible = remember(rows, filters.query, kind) { rows.filterSaved(kind, filters.query) }
    fun changeQuery(value: String) {
        filters.query = value
        state.requestScrollToItem(0)
    }
    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        TrackList(state)
        LazyColumn(
            Modifier.fillMaxHeight().widthIn(max = OrthoUi.ContentWidth).fillMaxWidth().imePadding(),
            state = state, contentPadding = OrthoScrollPadding(padding),
            verticalArrangement = Arrangement.spacedBy(OrthoUi.CardGap)
        ) {
            item { DirectoryHeading(t("Обране", "Saved"), lang, onBack) }
            if (loading) {
                item { LinearProgressIndicator(Modifier.fillMaxWidth()) }
                return@LazyColumn
            }
            if (failed) item {
                Text(t("Не вдалося відкрити офлайн-бібліотеку.", "Could not open the offline library."), color = colors.error)
            }
            if (rows.isEmpty()) {
                if (!failed) item {
                    OrthoCard {
                        OrthoIcon(R.drawable.ic_bookmark, null, tint = colors.primary)
                        Text(t("Поки що немає закладок", "No saved resources yet"), style = MaterialTheme.typography.titleMedium)
                        Text(t("Натисніть значок закладки біля статті, шкали або класифікації.",
                            "Tap the bookmark beside an article, score or classification."), color = colors.onSurfaceVariant)
                        FilledTonalButton(onClick = onBrowse) { Text(t("Перейти до статей", "Browse articles")) }
                    }
                }
                return@LazyColumn
            }
            item {
                OutlinedTextField(filters.query, ::changeQuery, modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(OrthoUi.FieldRadius), singleLine = true,
                    placeholder = { Text(t("Пошук в обраному", "Search saved items")) },
                    leadingIcon = { OrthoIcon(R.drawable.ic_search, null) },
                    trailingIcon = {
                        if (filters.query.isNotEmpty()) IconButton(onClick = { changeQuery("") }) {
                            OrthoIcon(R.drawable.ic_close, t("Очистити пошук", "Clear search"))
                        }
                    },
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                    keyboardActions = KeyboardActions(onSearch = { keyboard?.hide() }))
            }
            if (kinds.size > 1) item {
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    for (choice in SavedKind.entries) if (choice == SavedKind.ALL || choice in kinds) {
                        OrthoChoiceChip(choice == kind, onClick = {
                            keyboard?.hide()
                            filters.kind = choice
                            state.requestScrollToItem(0)
                        }) { Text(choice.label.get(lang)) }
                    }
                }
            }
            if (visible.isEmpty()) item { Text(t("Нічого не знайдено", "No matches"), color = colors.onSurfaceVariant) }
            items(visible, key = { it.key }) { item ->
                val label = item.title.get(lang)
                if (removed?.value?.key == item.key) {
                    OrthoCard(Modifier.semantics { liveRegion = LiveRegionMode.Polite }) {
                        Text(label, style = MaterialTheme.typography.titleMedium)
                        FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            Text(t("Закладку вилучено", "Bookmark removed"), Modifier.padding(vertical = 12.dp),
                                color = colors.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
                            TextButton(onClick = { onRestore(item); removed = null }) {
                                Text(t("Повернути", "Undo"))
                            }
                        }
                    }
                } else {
                    val subtitle = if (item.entry != null) item.entry.rowSubtitle(lang) else t("Браузер", "Browser")
                    OrthoListRow(item.icon, label, subtitle, accessory = {
                        FavoriteButton(label, true, lang) {
                            removed = IndexedValue(resources.indexOf(item), item)
                            onRemove(item)
                        }
                    }) { onOpen(item) }
                }
            }
        }
    }
}
