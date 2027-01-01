package com.drshlemko.orthotrauma

import android.content.Context
import androidx.core.content.edit
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject

/** Remember at the app level, reset on a new visit and retain on browser /
 * local guide return. Neither queries nor reading histories go to disk here. */
internal class ConnectionsState : ViewModel() {
    var query by mutableStateOf("")
    var source by mutableStateOf("all")
    var allGuides by mutableStateOf(false)
    var expanded by mutableStateOf("")
    var managing by mutableStateOf(false)
    var originPosition: ReadingMark? = null
    var resumeArticle by mutableStateOf<ReadingMark?>(null)
    var data by mutableStateOf<ConnectionData?>(null)
        private set
    var busy by mutableStateOf(false)
        private set
    var error by mutableStateOf(false)
        private set

    // An initial home search and the directory share one request. Rotation
    // or leaving the page during a preference write must not lose the result.
    fun load(context: Context, retry: Boolean = false, change: DictionaryPack? = null) {
        if (busy || (data != null && !retry && change == null)) return
        val app = context.applicationContext
        busy = true
        error = false
        viewModelScope.launch {
            try {
                val updated = withContext(Dispatchers.IO) {
                    if (change == null) loadConnections(app) else changePack(app, change)
                }
                error = updated == null
                if (updated != null) data = updated
            } finally {
                busy = false
            }
        }
    }

    fun reset() {
        query = ""
        source = "all"
        allGuides = false
        expanded = ""
        managing = false
    }
}

@Composable
internal fun ConnectionsScreen(
    lang: String, padding: PaddingValues, state: LazyListState, guides: List<LibraryItem>,
    guideId: String, onBack: () -> Unit, onGuide: (LibraryItem) -> Unit, onOnline: (String) -> Unit,
    filters: ConnectionsState
) {
    val context = LocalContext.current.applicationContext
    val keyboard = LocalSoftwareKeyboardController.current
    val colors = MaterialTheme.colorScheme
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val dictionary = t("Словники", "Dictionaries")
    val site = t("Сайт", "Website")
    val origin = guideId.removePrefix("article:")
    val current = if (filters.allGuides) "" else origin
    val byId = remember(guides) { guides.associateBy { it.key.removePrefix("article:") } }
    var confirm by remember { mutableStateOf<DictionaryPack?>(null) }
    val busy = filters.busy
    val error = filters.error
    LaunchedEffect(filters) { filters.load(context) }
    val data = filters.data
    val sources = remember(data, lang) {
        buildMap {
            put("all", t("Усі", "All"))
            put("terms", dictionary)
            data?.sources?.forEach { (key, title) ->
                val name = when (key) {
                    "ao" -> t("АО · Переломи", "AO · Fractures")
                    "pediatric" -> t("АО · Діти", "AO · Children")
                    "site" -> site
                    "campbell" -> t("Кемпбелл", "Campbell")
                    else -> title.get(lang)
                }
                put(key, name)
            }
        }
    }
    val source = filters.source.takeIf { it in sources } ?: "all"
    val query = filters.query
    val entries = remember(data, current, byId, source, query, lang) {
        val search = CatalogSearch(query)
        val results = data?.items.orEmpty().filter { entry ->
            (source == "all" || entry.source == source) &&
                (current.isEmpty() || current in entry.guides) &&
                (search.matches(entry.index) || (!entry.isTerm && entry.guides.any {
                    byId[it]?.titleIndex?.let(search::matches) == true
                }))
        }
        // Surface exact bilingual terms and abbreviations ahead of partial hits.
        val exact = foldSearchText(query)
        val collation = java.text.Collator.getInstance(java.util.Locale.forLanguageTag(lang))
        results.sortedWith(compareBy<ConnectionEntry>(
            { if (exact.isNotEmpty() && exact in it.exact) 0 else 1 },
            { if (it.isTerm && query.isBlank()) 1 else 0 }
        ).thenComparator { a, b ->
            if (a.isTerm && b.isTerm) collation.compare(a.name.get(lang), b.name.get(lang))
            else a.isTerm.compareTo(b.isTerm)
        })
    }
    fun top() {
        filters.expanded = ""
        state.requestScrollToItem(0)
    }
    fun choose(value: String) {
        keyboard?.hide()
        filters.source = value
        filters.managing = value == "terms" && data?.packs?.none { it.active } == true
        top()
    }
    fun reset() {
        keyboard?.hide()
        filters.reset()
        filters.allGuides = true
        top()
    }
    fun openGuide(item: LibraryItem) {
        keyboard?.hide()
        onGuide(item)
    }
    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        TrackList(state)
        LazyColumn(
            Modifier.fillMaxHeight().widthIn(max = OrthoUi.ContentWidth).fillMaxWidth().imePadding(),
            state = state, contentPadding = orthoScrollPadding(padding),
            verticalArrangement = Arrangement.spacedBy(OrthoUi.CardGap)
        ) {
            item {
                DirectoryHeading(t("Статті й книжки", "Articles and books"), lang, onBack)
            }
            if (data == null) {
                item { LinearProgressIndicator(Modifier.fillMaxWidth()) }
                return@LazyColumn
            }
            if (origin.isNotEmpty()) item {
                if (current.isNotEmpty()) {
                    OrthoCard {
                        Text(t("За темою", "Related to"), style = MaterialTheme.typography.labelLarge, color = colors.primary)
                        Text(byId[current]?.title?.get(lang) ?: t("Поточна стаття", "Current guide"),
                            style = MaterialTheme.typography.titleMedium)
                        TextButton(onClick = ::reset) { Text(t("Весь каталог", "Full catalogue")) }
                    }
                } else TextButton(onClick = { filters.reset(); top() }) {
                    Text(t("Тільки за темою статті", "Show only related items"))
                }
            }
            item { OrthoSearchField(query, { filters.query = it; top() },
                t("Стаття, розділ, термін", "Article, chapter or term"), lang) }
            item {
                LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    sources.forEach { (key, label) ->
                        item(key = key) {
                            OrthoChoiceChip(source == key, { choose(key) }) { Text(label) }
                        }
                    }
                }
            }
            if (data.failed) item {
                OrthoCard {
                    Text(t("Частина каталогу або словників недоступна.",
                        "Some links or dictionaries are unavailable."), color = colors.error)
                    TextButton(onClick = { filters.load(context, retry = true) }, enabled = !busy) { Text(t("Спробувати знову", "Retry")) }
                }
            }
            if (source == "terms" || source == "all") {
                item {
                    val active = data.packs.count { it.active }
                    val outdated = data.packs.count { it.outdated }
                    val subtitle = if (outdated > 0) t("Доступні оновлення", "Updates available")
                    else t("Увімкнено $active із ${data.packs.size} · на пристрої",
                        "$active of ${data.packs.size} enabled · on device")
                    OrthoListRow(R.drawable.ic_library,
                        if (filters.managing) t("Згорнути словники", "Hide dictionaries")
                        else t("Офлайн-словники", "Offline dictionaries"), subtitle,
                        highlighted = outdated > 0) {
                        keyboard?.hide()
                        filters.managing = !filters.managing
                    }
                }
                if (filters.managing) {
                    item {
                        Text(t("Словники вже в застосунку. Увімкніть потрібні для пошуку двома мовами.",
                            "Dictionaries are bundled. Enable them to search in both languages."),
                            color = colors.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
                    }
                    items(data.packs, key = { "pack-" + it.spec.id }) { pack ->
                        DictionaryCard(pack, lang, !busy) { confirm = pack }
                    }
                }
            }
            if (error) item {
                Text(t("Зміну не збережено. Спробуйте ще раз.", "Change not saved. Please try again."),
                    color = colors.error, modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite })
            }
            if (source != "terms") item {
                Text(t("Сайт і книжки відкриваються через інтернет. Статті довідника доступні офлайн.",
                    "The website and books need internet access. Local guides work offline."),
                    color = colors.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
            }
            item {
                val waitingForSelection = source == "terms" && data.packs.none { it.active }
                OrthoSectionHeading(if (waitingForSelection)
                    t("Доступно словників", "Available dictionaries") + " · " + data.packs.size
                    else t("Знайдено", "Results") + " · " + entries.size,
                    Modifier.semantics { liveRegion = LiveRegionMode.Polite })
            }
            if (entries.isEmpty() && (source != "terms" || data.packs.any { it.active })) item {
                Text(t("Нічого не знайдено", "No matches"), color = colors.onSurfaceVariant)
                if (source != "all" || current.isNotEmpty() || query.isNotEmpty())
                    TextButton(onClick = ::reset) { Text(t("Скинути фільтри", "Reset filters")) }
            }
            items(entries, key = { it.id }) { entry ->
                val related = entry.guides.mapNotNull { byId[it] }
                ConnectionCard(entry, lang, current, related, filters.expanded == entry.id,
                    onExpand = { filters.expanded = if (filters.expanded == entry.id) "" else entry.id },
                    onGuide = ::openGuide, onOnline = { keyboard?.hide(); onOnline(it) })
            }
        }
    }
    confirm?.let { pack ->
        val label = pack.action(lang)
        AlertDialog(
            onDismissRequest = { confirm = null },
            title = { Text(pack.name.get(lang)) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(pack.details(lang))
                    Text(if (pack.active) t("Терміни зникнуть із пошуку. Статті залишаться доступними.",
                        "Terms will leave search. Local guides will remain available.")
                    else t("Перевірити словник і додати його терміни до пошуку на пристрої?",
                        "Verify this dictionary and include its terms in local search?"))
                }
            },
            confirmButton = {
                TextButton(onClick = {
                    confirm = null
                    filters.load(context, change = pack)
                }) { Text(label) }
            },
            dismissButton = { TextButton(onClick = { confirm = null }) { Text(t("Скасувати", "Cancel")) } }
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ConnectionCard(
    entry: ConnectionEntry, lang: String, current: String, related: List<LibraryItem>, expanded: Boolean,
    onExpand: () -> Unit, onGuide: (LibraryItem) -> Unit, onOnline: (String) -> Unit
) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val colors = MaterialTheme.colorScheme
    val target = entry.url(lang, current)
    val description = buildList {
        add(entry.sourceLabel.get(lang))
        if (entry.chapter.isNotBlank()) add(t("розд. ", "ch. ") + entry.chapter)
        if (entry.printed.isNotBlank()) add(t("с. ", "p. ") + entry.printed)
        if (!entry.isTerm && "en" !in entry.urls) add(t("українською", "Ukrainian only"))
    }.joinToString(" · ")
    OrthoCard {
        Text(description, style = MaterialTheme.typography.labelLarge, color = colors.primary)
        Text(entry.name.get(lang), style = MaterialTheme.typography.titleMedium)
        if (entry.isTerm) {
            Text(entry.name.get(if (lang == "uk") "en" else "uk"), color = colors.onSurfaceVariant)
            if (entry.aliases.isNotEmpty()) Text(t("Пошукові слова — ", "Search terms — ") + entry.aliases.joinToString(" · "),
                style = MaterialTheme.typography.bodySmall, color = colors.onSurfaceVariant)
        }
        FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)) {
            if (target != null) {
                val label = when (entry.source) {
                    "site" -> t("На сайті", "Open website")
                    "pediatric" -> t("До атласу", "Open atlas")
                    else -> t("До розділу", "Open chapter")
                }
                FilledTonalButton(onClick = { onOnline(target) }) {
                    OrthoIcon(R.drawable.nav_web, null, size = 18.dp)
                    Spacer(Modifier.width(6.dp))
                    Text(label)
                }
            }
            if (related.isNotEmpty()) {
                val label = if (expanded) t("Згорнути", "Collapse")
                    else t("У довіднику", "Local guides") + " · " + related.size
                TextButton(onClick = onExpand) {
                    OrthoIcon(R.drawable.ic_library, null, size = 18.dp)
                    Spacer(Modifier.width(6.dp))
                    Text(label)
                }
            }
        }
        if (expanded) related.forEach { item ->
            HorizontalDivider()
            TextButton(onClick = { onGuide(item) }, modifier = Modifier.fillMaxWidth()) {
                Text(item.title.get(lang), Modifier.weight(1f))
                OrthoIcon(R.drawable.ic_chevron, null, size = 18.dp)
            }
        }
    }
}

@Composable
private fun DictionaryCard(pack: DictionaryPack, lang: String, enabled: Boolean, action: () -> Unit) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val colors = MaterialTheme.colorScheme
    OrthoCard {
        val status = when {
            !pack.valid -> t("Помилка перевірки", "Verification failed")
            pack.outdated -> t("Доступне оновлення", "Update available")
            pack.active -> t("Увімкнено", "Enabled")
            else -> t("Вимкнено", "Disabled")
        }
        Text(status, color = if (pack.valid) colors.primary else colors.error,
            style = MaterialTheme.typography.labelLarge)
        Text(pack.name.get(lang), style = MaterialTheme.typography.titleMedium)
        Text(pack.details(lang), color = colors.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        OutlinedButton(onClick = action, enabled = enabled && pack.valid) { Text(pack.action(lang)) }
    }
}

internal data class ConnectionEntry(
    val id: String, val source: String, val sourceLabel: LibraryText, val name: LibraryText,
    val guides: List<String>, val urls: Map<String, String> = emptyMap(),
    val anchors: Map<String, String> = emptyMap(), val chapter: String = "", val printed: String = "",
    val aliases: List<String> = emptyList()
) {
    val isTerm = source == "terms"
    val index = normalizeLibraryText(listOf(name.both(), sourceLabel.both(), chapter, printed,
        aliases.joinToString(" ")).joinToString(" "))
    val exact = (listOf(name.uk, name.en) + aliases).map(::foldSearchText)
    fun url(lang: String, guideId: String): String? {
        val choice = if (lang in urls) lang else "uk"
        val address = urls[choice] ?: return null
        return ConnectionRoutes.resolve(source, address, choice, anchors[guideId])
    }
}

internal data class DictionaryPack(
    val spec: DictionaryVersion, val name: LibraryText, val stamp: String?, val valid: Boolean
) {
    val active get() = valid && stamp == spec.stamp
    val outdated get() = stamp != null && stamp != spec.stamp
    fun action(lang: String) = when {
        active -> if (lang == "uk") "Вимкнути" else "Disable"
        outdated -> if (lang == "uk") "Оновити" else "Update"
        else -> if (lang == "uk") "Увімкнути" else "Enable"
    }
    fun details(lang: String): String {
        val kb = (spec.size * 10L + 512) / 1024
        val size = if (lang == "uk") "${kb / 10},${kb % 10} КіБ" else "${kb / 10}.${kb % 10} KiB"
        val terms = if (lang == "uk") "Терміни" else "Terms"
        return "$terms · ${spec.count}   $size   v${spec.version}"
    }
}

internal data class ConnectionData(
    val sources: Map<String, LibraryText>, val items: List<ConnectionEntry>,
    val packs: List<DictionaryPack>, val failed: Boolean
)

private fun JSONArray.stringList() = List(length()) { getString(it).also { s -> require(s.isNotBlank()) } }.distinct()
private fun JSONObject.textPair() = LibraryText(getString("uk"), getString("en")).also {
    require(it.uk.isNotBlank() && it.en.isNotBlank())
}
private fun JSONObject.pairs() = keys().asSequence().associateWith { getString(it) }
private fun Context.connectionJson(name: String): JSONObject =
    assets.open("connections/$name.json").bufferedReader().use { JSONObject(it.readText()) }
        .also { require(it.getInt("schema") == 1) }

private fun connectionFromJson(row: JSONObject, sources: Map<String, LibraryText>): ConnectionEntry {
    val id = row.getString("id")
    val source = row.getString("source")
    val guides = row.getJSONArray("guides").stringList()
    val urls = row.getJSONObject("urls").pairs()
    val anchors = row.optJSONObject("anchors")?.pairs().orEmpty()
    require(id.matches(Regex("[a-z0-9-]+")) && guides.isNotEmpty() && "uk" in urls)
    require(anchors.keys.all { it in guides })
    urls.forEach { (lang, address) ->
        require(ConnectionRoutes.resolve(source, address, lang) != null)
        require(anchors.values.all { ConnectionRoutes.resolve(source, address, lang, it) != null })
    }
    return ConnectionEntry("link-$id", source, sources.getValue(source), row.textPair(), guides,
        urls, anchors, row.optString("chapter"), row.optString("printed"))
}

private fun Context.packPrefs() = getSharedPreferences("connection_packs", Context.MODE_PRIVATE)

private fun Context.readTerms(spec: DictionaryVersion, title: LibraryText): List<ConnectionEntry> {
    val bytes = assets.open("connections/packs/${spec.id}.json").use { it.readBytes() }
    require(spec.accepts(bytes))
    val root = JSONObject(bytes.decodeToString(throwOnInvalidSequence = true))
    require(root.getInt("schema") == 1 && root.getString("id") == spec.id && root.getInt("version") == spec.version)
    val terms = root.getJSONArray("terms")
    require(terms.length() == spec.count)
    return List(terms.length()) { i ->
        val term = terms.getJSONObject(i)
        val guides = term.getJSONArray("guides").stringList()
        require(guides.isNotEmpty())
        ConnectionEntry("word-${spec.id}-$i", "terms", title, term.textPair(), guides,
            aliases = term.getJSONArray("aka").stringList())
    }
}

// Each local asset fails independently. A missing or damaged dictionary
// cannot hide the website catalogue or disable other validated packs.
private fun loadConnections(context: Context): ConnectionData {
    var failed = false
    val sources = linkedMapOf<String, LibraryText>()
    val entries = mutableListOf<ConnectionEntry>()
    val packs = mutableListOf<DictionaryPack>()
    val ids = mutableSetOf<String>()
    val destinations = mutableSetOf<String>()
    val words = mutableSetOf<String>()
    runCatching {
        val root = context.connectionJson("catalog")
        val labels = root.getJSONObject("sources")
        labels.keys().forEach { key -> sources[key] = labels.getJSONObject(key).textPair() }
        val items = root.getJSONArray("items")
        repeat(items.length()) { i ->
            runCatching {
                val entry = connectionFromJson(items.getJSONObject(i), sources)
                require(entry.id !in ids && entry.urls.values.none { it in destinations })
                ids.add(entry.id)
                destinations.addAll(entry.urls.values)
                entries.add(entry)
            }.onFailure { failed = true }
        }
    }.onFailure { failed = true }
    runCatching {
        val manifest = context.connectionJson("manifest").getJSONArray("packs")
        if (manifest.length() != 3) failed = true
        val prefs = context.packPrefs()
        repeat(manifest.length()) { i ->
            runCatching {
                val row = manifest.getJSONObject(i)
                val spec = DictionaryVersion(row.getString("id"), row.getInt("version"),
                    row.getInt("bytes"), row.getString("sha256"), row.getInt("count"))
                require(packs.none { it.spec.id == spec.id })
                val name = row.textPair()
                val stamp = prefs.getString(spec.id, null)
                val terms = runCatching { context.readTerms(spec, name) }.getOrNull()
                val valid = terms != null
                if (!valid) failed = true
                val pack = DictionaryPack(spec, name, stamp, valid)
                packs.add(pack)
                if (pack.active && terms != null) {
                    for (term in terms) if (words.add(term.exact.first())) entries.add(term)
                }
            }.onFailure { failed = true }
        }
    }.onFailure { failed = true }
    return ConnectionData(sources, entries, packs, failed)
}

private fun changePack(context: Context, pack: DictionaryPack): ConnectionData? = runCatching {
    val prefs = context.packPrefs()
    val spec = pack.spec
    require(prefs.getString(spec.id, null) == pack.stamp)
    if (!pack.active) context.readTerms(spec, pack.name)
    // The KTX edit block discards commit's Boolean result. We need it for rollback.
    val saved = prefs.edit().run {
        if (pack.active) remove(spec.id) else putString(spec.id, spec.stamp)
        commit()
    }
    if (!saved) {
        // A failed disk write may already have replaced the in-memory value.
        prefs.edit { putString(spec.id, pack.stamp) }
        error("Pack preference unavailable")
    }
    loadConnections(context)
}.getOrNull()
