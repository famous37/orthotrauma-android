package com.drshlemko.orthotrauma

import android.content.Context
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import org.json.JSONArray
import org.json.JSONObject
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.time.format.FormatStyle
import java.util.Locale

internal data class LibraryText(val uk: String, val en: String) {
    fun get(lang: String) = if (lang == "uk") uk else en
    fun both() = "$uk $en"
}
internal data class GuidePlate(val drawable: Int, val title: LibraryText, val alt: LibraryText, val legend: List<LibraryText>)
internal data class GuideCase(val question: LibraryText, val answer: LibraryText)
internal data class GuideSection(
    val title: LibraryText,
    val body: LibraryText,
    val figure: GuidePlate? = null,
    val emphasis: List<LibraryText> = emptyList()
) {
    fun annotatedBody(lang: String) = buildAnnotatedString {
        val raw = body.get(lang)
        append(raw)
        emphasis.forEach { key ->
            val phrase = key.get(lang)
            val start = raw.indexOf(phrase)
            if (start >= 0 && phrase.isNotEmpty()) {
                addStyle(SpanStyle(fontWeight = FontWeight.Bold), start, start + phrase.length)
            }
        }
    }
}

private fun JSONObject.plate(): GuidePlate? {
    val resource = when (optString("id")) {
        "guide_open" -> R.drawable.guide_open
        "guide_leg" -> R.drawable.guide_leg
        "guide_elbow" -> R.drawable.guide_elbow
        "guide_radius" -> R.drawable.guide_radius
        "guide_ankle" -> R.drawable.guide_ankle
        "guide_shoulder" -> R.drawable.guide_shoulder
        "guide_bleed" -> R.drawable.guide_bleed
        "guide_binder" -> R.drawable.guide_binder
        "guide_cord" -> R.drawable.guide_cord
        "guide_crush" -> R.drawable.guide_crush
        "guide_pack" -> R.drawable.guide_pack
        "guide_fri" -> R.drawable.guide_fri
        "guide_recess" -> R.drawable.guide_recess
        "guide_fascia" -> R.drawable.guide_fascia
        "guide_rust" -> R.drawable.guide_rust
        "guide_shunt" -> R.drawable.guide_shunt
        else -> return null
    }
    return GuidePlate(resource, localized("title"), localized("alt"),
        getJSONArray("legend").mapObjects { LibraryText(it.getString("uk"), it.getString("en")) })
}
internal data class GuideSource(val label: String, val url: String)
internal data class Guide(
    val sections: List<GuideSection>,
    val sources: List<GuideSource>,
    val reviewed: String,
    val example: GuideCase? = null
)
internal data class LibraryItem(
    val key: String,
    val title: LibraryText,
    val subtitle: LibraryText?,
    val index: String,
    val guide: Guide? = null
) {
    val atlasId get() = key.takeIf { it.startsWith("atlas:") }?.substringAfter(':')
    val icon get() = when {
        atlasId != null -> R.drawable.ic_atlas
        guide != null -> R.drawable.ic_library
        else -> clinicalToolIcon(key)
    }
}

internal fun JSONArray.strings() = List(length()) { getString(it) }
internal fun <T> JSONArray.mapObjects(transform: (JSONObject) -> T) =
    List(length()) { transform(getJSONObject(it)) }
internal fun JSONObject.localized(key: String) = getJSONObject(key).let {
    LibraryText(it.getString("uk"), it.getString("en"))
}

private val xrayPattern = Regex("""(?<![\p{L}\p{N}])(?:рентген[а-яіїє]*|пулю[йї][а-яіїє]*|x[\s-]*rays?|radiograph[a-z]*)(?![\p{L}\p{N}])""")
private val punctuation = Regex("""[^\p{L}\p{N}]+""")
internal fun normalizeLibraryText(value: String): String {
    val text = value.lowercase(Locale.ROOT).replace('ґ', 'г')
        .replace("’", "").replace("ʼ", "").replace("'", "")
    // Add a common search token while retaining the spelling for partial queries.
    return xrayPattern.replace(punctuation.replace(text, " ").trim()) { "${it.value} xray" }
}

internal fun List<LibraryItem>.matching(query: String): List<LibraryItem> {
    val normalized = normalizeLibraryText(query)
    if (normalized.isEmpty()) return emptyList()
    val words = xrayPattern.replace(normalized, "xray").split(' ').distinct()
    return filter { entry -> words.all { entry.index.contains(it) } }
        .sortedBy { entry ->
            val title = normalizeLibraryText(entry.title.both())
            when {
                entry.key.equals(query.trim(), ignoreCase = true) -> 0
                words.all { title.contains(it) } -> 1
                entry.guide == null -> 2
                else -> 3
            }
        }
}

internal data class ClinicalLibrary(val entries: List<LibraryItem>, val duty: DutyConfig)
internal fun loadLibrary(context: Context): ClinicalLibrary {
    val root = context.assets.open("library.json").bufferedReader(Charsets.UTF_8).use {
        JSONObject(it.readText())
    }
    val aliases = root.getJSONObject("tools")
    val enTools = clinicalToolList("en").associateBy { it.first }
    val tools = clinicalToolList("uk").map { (id, ukName, ukSub) ->
        val en = enTools.getValue(id)
        val title = LibraryText(ukName, en.second)
        val subtitle = LibraryText(ukSub, en.third)
        val keywords = aliases.optJSONArray(id)?.strings().orEmpty().joinToString(" ")
        LibraryItem(id, title, subtitle, normalizeLibraryText("$id ${title.both()} ${subtitle.both()} $keywords"))
    }
    val articles = root.getJSONArray("articles").mapObjects { obj ->
        val title = obj.localized("title")
        val sections = obj.getJSONArray("sections").mapObjects {
            GuideSection(
                it.localized("title"), it.localized("body"), it.optJSONObject("figure")?.plate(),
                it.optJSONArray("emphasis")?.mapObjects { pair ->
                    LibraryText(pair.getString("uk"), pair.getString("en"))
                }.orEmpty()
            )
        }
        val sources = obj.getJSONArray("sources").mapObjects {
            GuideSource(it.getString("label"), it.getString("url"))
        }.filter { it.url.startsWith("https://") }
        val keywords = obj.getJSONArray("keywords").strings().joinToString(" ")
        val example = obj.optJSONObject("case")?.let { GuideCase(it.localized("question"), it.localized("answer")) }
        val body = buildString {
            for (section in sections) {
                append(" ").append(section.title.both()).append(" ").append(section.body.both())
                section.figure?.let { fig ->
                    append(" ").append(fig.title.both()).append(" ").append(fig.alt.both())
                    fig.legend.forEach { append(" ").append(it.both()) }
                }
            }
            example?.let { append(" ").append(it.question.both()).append(" ").append(it.answer.both()) }
        }
        LibraryItem("article:" + obj.getString("id"), title, null,
            normalizeLibraryText("${title.both()} $keywords $body"),
            Guide(sections, sources, obj.getString("reviewed"), example))
    }
    val systems = context.assets.open("atlas.json").bufferedReader(Charsets.UTF_8).use { reader ->
        val atlas = JSONObject(reader.readText())
        val regions = atlas.getJSONArray("regions").mapObjects { region ->
            region.getString("id") to (region.getString("uk")+" "+region.getString("en"))
        }.toMap()
        atlas.getJSONArray("systems").mapObjects { system ->
            val id = system.getString("id")
            val name = system.getString("name")
            val title = system.localized("title")
            val keywords = system.getJSONArray("keywords").strings().joinToString(" ")
            val region = regions.getValue(system.getString("region"))
            val age = if (system.getString("population") == "child") "child pediatric paediatric діти дитячий" else "adult дорослі"
            LibraryItem("atlas:$id", LibraryText(name, name), title,
                normalizeLibraryText("$id $name ${title.both()} $region $age $keywords"))
        }
    }
    return ClinicalLibrary(tools + articles + systems, parseDuty(root.getJSONObject("duty")))
}

internal fun readFavoriteIds(raw: String?): List<String> =
    runCatching { JSONArray(raw ?: "[]").strings().distinct() }.getOrDefault(emptyList())

@Composable
internal fun FavoriteButton(title: String, active: Boolean, lang: String, toggle: () -> Unit) {
    val action = when {
        active && lang == "uk" -> "Вилучити з обраного"
        active -> "Remove from favorites"
        lang == "uk" -> "Додати до обраного"
        else -> "Add to favorites"
    }
    IconToggleButton(checked = active, onCheckedChange = { toggle() }) {
        OrthoIcon(if (active) R.drawable.ic_bookmark_on else R.drawable.ic_bookmark,
            "$action · $title")
    }
}

internal fun LazyListScope.libraryRows(
    entries: List<LibraryItem>,
    saved: List<String>,
    lang: String,
    onOpen: (LibraryItem) -> Unit,
    toggle: (String) -> Unit
) {
    items(entries, key = { it.key }) { entry ->
        val label = entry.title.get(lang)
        val subtitle = entry.subtitle?.get(lang)
            ?: if (lang == "uk") "Стаття · офлайн" else "Article · offline"
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.weight(1f)) {
                OrthoListRow(entry.icon, label, subtitle) { onOpen(entry) }
            }
            FavoriteButton(label, entry.key in saved, lang) { toggle(entry.key) }
        }
        OrthoListDivider()
    }
}

@Composable
internal fun OfflineReader(
    entry: LibraryItem, lang: String, insets: PaddingValues, favorite: Boolean,
    onBack: () -> Unit, onToggle: () -> Unit, onSource: (String) -> Unit
) {
    val guide = entry.guide ?: return
    val title = entry.title.get(lang)
    val uk = lang == "uk"
    val date = runCatching {
        LocalDate.parse(guide.reviewed).format(DateTimeFormatter.ofLocalizedDate(FormatStyle.MEDIUM)
            .withLocale(Locale.forLanguageTag(if (uk) "uk-UA" else "en-GB")))
    }.getOrDefault(guide.reviewed)
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    LazyColumn(Modifier.fillMaxHeight().widthIn(max = 760.dp).fillMaxWidth(),
        contentPadding = OrthoScrollPadding(insets),
        verticalArrangement = Arrangement.spacedBy(12.dp)) {
        item {
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                TextButton(onClick = onBack) {
                    OrthoIcon(R.drawable.ic_back, null)
                    Text(if (uk) "Назад" else "Back")
                }
                Spacer(Modifier.weight(1f))
                FavoriteButton(title, favorite, lang, onToggle)
            }
            Text(title, style = type.headlineSmall)
            Spacer(Modifier.height(6.dp))
            Text((if (uk) "Офлайн · Переглянуто " else "Offline · Reviewed ") + date,
                style = type.bodySmall, color = colors.onSurfaceVariant)
        }
        items(guide.sections) { section ->
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(section.title.get(lang), Modifier.semantics { heading() }, style = type.titleMedium, color = colors.primary)
                SelectionContainer { Text(section.annotatedBody(lang), style = type.bodyLarge) }
                section.figure?.let { figure ->
                    Spacer(Modifier.height(2.dp))
                    Text(figure.title.get(lang), style = type.titleSmall)
                    val illustration = painterResource(figure.drawable)
                    Image(illustration, null,
                        modifier = Modifier.align(Alignment.CenterHorizontally)
                            .widthIn(max = 480.dp).fillMaxWidth()
                            .aspectRatio(illustration.intrinsicSize.width / illustration.intrinsicSize.height)
                            .clip(MaterialTheme.shapes.medium))
                    figure.legend.forEachIndexed { i, label ->
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text((i + 1).toString(), color = colors.primary, style = type.titleSmall)
                            Text(label.get(lang), style = type.bodyMedium)
                        }
                    }
                    Text(figure.alt.get(lang), color = colors.onSurfaceVariant, style = type.bodyMedium)
                }
            }
        }
        guide.example?.let { example ->
            item(key = "case:" + entry.key) {
                var expanded by rememberSaveable(entry.key) { mutableStateOf(false) }
                Surface(shape = MaterialTheme.shapes.medium, color = colors.surfaceVariant) {
                    Column(Modifier.fillMaxWidth().padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text(if (uk) "Клінічний випадок" else "Clinical case", style = type.titleSmall)
                        Text(example.question.get(lang), style = type.bodyLarge)
                        TextButton(onClick = { expanded = !expanded }) {
                            Text(if (expanded) (if (uk) "Сховати відповідь" else "Hide answer")
                                else (if (uk) "Показати відповідь" else "Show answer"))
                        }
                        if (expanded) Text(example.answer.get(lang), style = type.bodyLarge)
                    }
                }
            }
        }
        item {
            HorizontalDivider()
            Spacer(Modifier.height(12.dp))
            Text(if (uk) "Джерела онлайн" else "Online references", style = type.titleMedium)
        }
        items(guide.sources) { source ->
            TextButton(onClick = { onSource(source.url) }) {
                OrthoIcon(R.drawable.ic_external, null, size = OrthoUi.SmallIcon)
                Spacer(Modifier.width(8.dp))
                Text(source.label, modifier = Modifier.weight(1f))
            }
        }
    }
}
