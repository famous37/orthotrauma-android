package com.drshlemko.orthotrauma

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject

internal data class AtlasRegion(val id: String, val title: LibraryText, val icon: Int)
internal data class AtlasSystem(
    val id: String, val population: String, val region: AtlasRegion, val name: String,
    val title: LibraryText, val scope: LibraryText, val imaging: LibraryText,
    val pitfall: LibraryText, val safety: LibraryText,
    val reviewed: String, val sources: List<GuideSource>, val index: String,
    val steps: Map<String, AtlasStep>, val results: Map<String, AtlasResult>
)
internal data class AtlasStep(
    val question: LibraryText, val hint: LibraryText, val options: List<AtlasOption>
)
internal data class AtlasOption(val label: LibraryText, val to: String)
internal data class AtlasResult(
    val code: String, val title: LibraryText, val why: LibraryText, val check: LibraryText
)
internal data class AtlasAnswer(val step: AtlasStep, val option: AtlasOption?)
internal data class AtlasPath(
    val answers: List<AtlasAnswer>, val pending: AtlasStep?, val result: AtlasResult?
)

// Replay only the current prefix. Revising a finding removes every dependent answer.
// A missing or indeterminate observation must never resolve to a grade.
internal fun atlasPath(
    steps: Map<String, AtlasStep>, results: Map<String, AtlasResult>, indices: List<Int>
): AtlasPath {
    var node = "start"
    val answers = mutableListOf<AtlasAnswer>()
    for (index in indices) {
        val step = steps[node] ?: return AtlasPath(answers, null, null)
        val option = step.options.getOrNull(index)
        answers.add(AtlasAnswer(step, option))
        node = option?.to ?: return AtlasPath(answers, null, null)
    }
    return AtlasPath(answers, steps[node], results[node])
}

internal fun parseAtlas(root: JSONObject): List<AtlasSystem> {
    val regions = root.getJSONArray("regions").mapObjects {
        val id = it.getString("id")
        val icon = when (id) {
            "shoulder" -> R.drawable.ic_shoulder
            "elbow" -> R.drawable.ic_elbow
            "wrist" -> R.drawable.ic_wrist
            "hip" -> R.drawable.ic_hip
            "knee" -> R.drawable.ic_knee
            "ankle" -> R.drawable.ic_ankle
            else -> R.drawable.ic_atlas
        }
        AtlasRegion(id, LibraryText(it.getString("uk"), it.getString("en")), icon)
    }.associateBy { it.id }
    return root.getJSONArray("systems").mapObjects { entry ->
        val region = regions.getValue(entry.getString("region"))
        val name = entry.getString("name")
        val title = entry.localized("title")
        val aliases = entry.getJSONArray("keywords").strings().joinToString(" ")
        val age = populationKeywords(entry.getString("population"))
        val index = normalizeLibraryText("${entry.getString("id")} $name ${title.both()} ${region.title.both()} $age $aliases")
        val steps = entry.getJSONArray("steps").mapObjects { step ->
            step.getString("id") to AtlasStep(step.localized("question"), step.localized("hint"),
                step.getJSONArray("options").mapObjects {
                    AtlasOption(it.localized("label"), it.getString("to"))
                })
        }.toMap()
        val results = entry.getJSONArray("results").mapObjects {
            it.getString("id") to AtlasResult(it.getString("code"), it.localized("title"),
                it.localized("why"), it.localized("check"))
        }.toMap()
        AtlasSystem(entry.getString("id"), entry.getString("population"), region, name, title,
            entry.localized("scope"), entry.localized("imaging"), entry.localized("pitfall"),
            entry.localized("safety"), entry.getString("reviewed"), entry.getJSONArray("sources").mapObjects {
                GuideSource(it.getString("label"), it.getString("url"))
            }.filter { it.url.startsWith("https://") }, index, steps, results)
    }.sortedBy { regions.keys.indexOf(it.region.id) }
}

private fun String.atlasText(uk: String, en: String) = if (this == "uk") uk else en

private fun populationLabel(value: String, lang: String) = when (value) {
    "adult" -> lang.atlasText("Дорослі", "Adults")
    "child" -> lang.atlasText("Діти", "Children")
    else -> lang.atlasText("Усі", "All")
}

@Composable
internal fun AtlasScreen(
    references: ReferenceData, lang: String, insets: PaddingValues, onBack: () -> Unit,
    search: MutableState<String>, initialSystemId: String? = null, favoriteIds: Set<String> = emptySet(),
    onFavorite: (String) -> Unit = {}, onSource: (String) -> Unit
) {
    var catalog by remember(references) { mutableStateOf(references.atlas.loadedOrNull()) }
    LaunchedEffect(references) {
        if (catalog != null) return@LaunchedEffect
        catalog = try {
            withContext(Dispatchers.IO) { references.atlas.value }
        } catch (cancelled: CancellationException) { throw cancelled }
        catch (_: Exception) { emptyList() }
    }
    val keyboard = LocalSoftwareKeyboardController.current
    var population by rememberSaveable { mutableStateOf("all") }
    var region by rememberSaveable { mutableStateOf("") }
    var query by search
    var currentId by rememberSaveable(initialSystemId) { mutableStateOf(initialSystemId.orEmpty()) }
    var path by rememberSaveable(currentId) { mutableStateOf<List<Int>>(arrayListOf()) }
    val directoryState = rememberLazyListState()
    val prefix = path
    val systems = catalog
    val current = systems?.firstOrNull { it.id == currentId }
    fun back() {
        keyboard?.hide()
        when {
            path.isNotEmpty() -> path = ArrayList(path.dropLast(1))
            currentId.isNotEmpty() && currentId == initialSystemId -> onBack()
            currentId.isNotEmpty() -> currentId = ""
            query.isNotEmpty() -> query = ""
            region.isNotEmpty() -> region = ""
            else -> onBack()
        }
    }
    BackHandler { back() }
    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        val frame = Modifier.widthIn(max = OrthoUi.ContentWidth).fillMaxSize()
        when {
            systems == null -> LinearProgressIndicator(Modifier.padding(insets).fillMaxWidth())
            systems.isEmpty() -> Column(frame.padding(insets).padding(20.dp)) {
                Text(lang.atlasText("Не вдалося відкрити атлас.", "Unable to open the atlas."))
                TextButton(onClick = onBack) { Text(lang.atlasText("Назад", "Back")) }
            }
            current != null -> key(current.id, path) {
                AtlasGuide(current, lang, frame, insets, atlasPath(current.steps, current.results, path),
                    onBack = ::back, onClose = { currentId = "" }, onSource = onSource,
                    favorite = "atlas:${current.id}" in favoriteIds,
                    onFavorite = { onFavorite("atlas:${current.id}") },
                    onChoose = { path = ArrayList(prefix + it) },
                    onRevise = { path = ArrayList(prefix.take(it)) })
            }
            else -> AtlasDirectory(
                systems, lang, frame, insets, directoryState, population, region, query, ::back, favoriteIds, onFavorite,
                onPopulation = { population = it; region = ""; directoryState.requestScrollToItem(0) },
                onRegion = { keyboard?.hide(); directoryState.requestScrollToItem(0); region = it },
                onQuery = { query = it; if (it.isNotEmpty()) region = "" },
                onOpen = { keyboard?.hide(); currentId = it }
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AtlasDirectory(
    systems: List<AtlasSystem>, lang: String, modifier: Modifier, insets: PaddingValues,
    state: LazyListState, population: String, region: String, query: String,
    onBack: () -> Unit, favoriteIds: Set<String>, onFavorite: (String) -> Unit,
    onPopulation: (String) -> Unit, onRegion: (String) -> Unit,
    onQuery: (String) -> Unit, onOpen: (String) -> Unit
) {
    fun t(uk: String, en: String) = lang.atlasText(uk, en)
    val keyboard = LocalSoftwareKeyboardController.current
    val type = MaterialTheme.typography
    val colors = MaterialTheme.colorScheme
    val groups = remember(systems, population, region, query) {
        val search = CatalogSearch(query)
        systems.filter { item ->
            (population == "all" || population == item.population) &&
                (region.isEmpty() || region == item.region.id) && search.matches(item.index)
        }.groupBy { it.region }
    }
    BoxWithConstraints(modifier.imePadding()) {
        val scale = LocalDensity.current.fontScale * type.bodyLarge.fontSize.value / 16f
        val usable = maxWidth - insets.calculateLeftPadding(androidx.compose.ui.unit.LayoutDirection.Ltr) -
            insets.calculateRightPadding(androidx.compose.ui.unit.LayoutDirection.Ltr)
        val columns = ((usable.value - 22) / (146 * scale.coerceAtLeast(1f))).toInt().coerceIn(1, 4)
        TrackList(state)
        LazyColumn(Modifier.fillMaxSize(), state = state, contentPadding = OrthoScrollPadding(insets),
            verticalArrangement = Arrangement.spacedBy(10.dp)) {
            item {
                DirectoryHeading(t("Атлас класифікацій", "Classification atlas"), lang, onBack)
            }
            item {
                OutlinedTextField(value = query, onValueChange = onQuery, modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(OrthoUi.FieldRadius), singleLine = true,
                    placeholder = { Text(t("Назва або ділянка", "Name or region")) },
                    leadingIcon = { OrthoIcon(R.drawable.ic_search, null) },
                    trailingIcon = {
                        if (query.isNotEmpty()) IconButton(onClick = { onQuery("") }) {
                            OrthoIcon(R.drawable.ic_close, t("Очистити пошук", "Clear search"))
                        }
                    },
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                    keyboardActions = KeyboardActions(onSearch = { keyboard?.hide() }))
                FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf("all", "adult", "child").forEach { age ->
                        OrthoChoiceChip(age == population, { onPopulation(age) }) {
                            Text(populationLabel(age, lang))
                        }
                    }
                }
            }
            if (query.isBlank() && region.isEmpty()) {
                item {
                    Text(t("Класифікації", "Systems") + " · " + groups.values.sumOf { it.size },
                        style = type.titleSmall, color = colors.onSurfaceVariant)
                }
                items(groups.entries.chunked(columns)) { row ->
                    Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        row.forEach { (area, entries) ->
                            Surface(onClick = { onRegion(area.id) }, modifier = Modifier.weight(1f).fillMaxHeight(),
                                shape = RoundedCornerShape(OrthoUi.CardRadius), color = colors.surface,
                                border = BorderStroke(1.dp, colors.outline.copy(alpha = .25f)),
                                contentColor = colors.onSurface) {
                                Column(Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                                        OrthoIcon(area.icon, null, size = 30.dp, tint = colors.primary)
                                        Spacer(Modifier.weight(1f))
                                        Surface(shape = RoundedCornerShape(16.dp), color = colors.primaryContainer) {
                                            Text(entries.size.toString(), Modifier.padding(horizontal = 9.dp, vertical = 3.dp),
                                                color = colors.primary, style = type.titleSmall)
                                        }
                                    }
                                    Text(area.title.get(lang), style = type.titleMedium)
                                }
                            }
                        }
                        repeat(columns - row.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
            } else {
                if (groups.isEmpty()) item {
                    Text(t("Нічого не знайдено. Змініть запит або вікову групу.",
                        "No matches. Change the search or age group."), style = type.bodyMedium)
                }
                groups.forEach { (area, entries) ->
                    item {
                        Text(area.title.get(lang) + " · " + entries.size,
                            Modifier.semantics { heading() }, style = type.titleMedium, color = colors.primary)
                    }
                    items(entries, key = { it.id }) { item ->
                        val id = "atlas:${item.id}"
                        OrthoListRow(area.icon, item.name,
                            populationLabel(item.population, lang) + " · " + item.title.get(lang),
                            accessory = { FavoriteButton(item.name, id in favoriteIds, lang) { onFavorite(id) } }
                        ) { onOpen(item.id) }
                    }
                }
            }
        }
    }
}

@Composable
private fun AtlasNote(title: String, value: String, alert: Boolean = false) {
    val colors = MaterialTheme.colorScheme
    Surface(
        modifier = Modifier.fillMaxWidth(), shape = MaterialTheme.shapes.medium,
        color = if (alert) colors.errorContainer else colors.surfaceVariant,
        contentColor = if (alert) colors.onErrorContainer else colors.onSurface
    ) {
        Column(Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(title, style = MaterialTheme.typography.titleSmall)
            Text(value, style = MaterialTheme.typography.bodyMedium)
        }
    }
}

@Composable
private fun AtlasGuide(
    system: AtlasSystem, lang: String, modifier: Modifier, insets: PaddingValues,
    path: AtlasPath, favorite: Boolean, onFavorite: () -> Unit,
    onBack: () -> Unit, onClose: () -> Unit, onSource: (String) -> Unit,
    onChoose: (Int) -> Unit, onRevise: (Int) -> Unit
) {
    fun t(uk: String, en: String) = lang.atlasText(uk, en)
    val type = MaterialTheme.typography
    val colors = MaterialTheme.colorScheme
    val unknown = t("Не можу визначити", "Cannot determine")
    val step = path.pending
    val result = path.result
    // Limit the swipe to the text panel. Answers, references and vertical scrolling
    // use their own gestures. key(current.id, path) recreates this callback on revision.
    val panel = if (path.answers.isNotEmpty()) Modifier.historySwipe {
        if (it < 0) onBack()
    } else Modifier
    val scopeTitle = t("Коли застосовувати", "When to use")
    val imagingTitle = t("Візуалізація", "Imaging")
    val access = LocalAccess.current
    LaunchedEffect(system.id) { access.visit("atlas:" + system.id) }
    val state = rememberLazyListState()
    TrackList(state)
    LazyColumn(modifier, state = state, contentPadding = OrthoScrollPadding(insets, topGap = 4.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)) {
        item {
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                TextButton(onClick = onBack, contentPadding = PaddingValues(4.dp)) {
                    OrthoIcon(R.drawable.ic_back, null)
                    Text(t("Назад", "Back"))
                }
                Spacer(Modifier.weight(1f))
                TextButton(onClick = onClose, contentPadding = PaddingValues(4.dp)) {
                    Text(t("До атласу", "Atlas"))
                }
                FavoriteButton(system.name, favorite, lang, onFavorite)
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
                OrthoIcon(system.region.icon, null, tint = colors.primary, size = 36.dp)
                Spacer(Modifier.width(10.dp))
                Column {
                    Text(system.name, Modifier.semantics { heading() }, style = type.headlineSmall)
                    Text(populationLabel(system.population, lang) + " · " + system.title.get(lang),
                        style = type.bodySmall, color = colors.onSurfaceVariant)
                }
            }
        }
        if (step != null) {
            if (path.answers.isEmpty()) item {
                Text(system.scope.get(lang), style = type.bodySmall)
            }
            item {
                Surface(modifier = panel, color = colors.primaryContainer, contentColor = colors.onPrimaryContainer,
                    shape = MaterialTheme.shapes.large) {
                    Column(Modifier.fillMaxWidth().padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text(t("Крок", "Step") + " " + (path.answers.size + 1), style = type.labelMedium)
                        Text(step.question.get(lang), Modifier.semantics { heading() }, style = type.titleLarge)
                        Text(step.hint.get(lang), style = type.bodySmall)
                    }
                }
            }
            items(step.options.size) { index ->
                OutlinedButton(
                    onClick = { onChoose(index) }, modifier = Modifier.fillMaxWidth().heightIn(min = 50.dp),
                    shape = RoundedCornerShape(16.dp),
                    border = BorderStroke(1.dp, colors.outline.copy(alpha = .28f)),
                    contentPadding = PaddingValues(horizontal = 14.dp, vertical = 12.dp)
                ) {
                    Surface(shape = RoundedCornerShape(50), color = colors.primaryContainer) {
                        Box(Modifier.sizeIn(minWidth = 30.dp, minHeight = 30.dp), contentAlignment = Alignment.Center) {
                            Text((index+1).toString(), style = type.labelLarge, color = colors.primary)
                        }
                    }
                    Spacer(Modifier.width(10.dp))
                    Text(step.options[index].label.get(lang), Modifier.weight(1f),
                        color = colors.onSurface, style = type.titleMedium)
                    OrthoIcon(R.drawable.ic_chevron, null, size = OrthoUi.SmallIcon)
                }
            }
            item {
                FilledTonalButton(onClick = { onChoose(-1) }, modifier = Modifier.fillMaxWidth(),
                    shape = MaterialTheme.shapes.medium) { Text(unknown) }
            }
        } else {
            val canClassify = result != null && result.code != "?"
            item {
                Surface(modifier = panel, color = if (canClassify) colors.primary else colors.surfaceVariant,
                    contentColor = if (canClassify) colors.onPrimary else colors.onSurface,
                    shape = MaterialTheme.shapes.large) {
                    Column(Modifier.fillMaxWidth().padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text(if (canClassify) system.name + " · " + result?.code
                            else t("Клас не визначено", "Unclassified"),
                            Modifier.semantics { heading() }, style = type.headlineSmall)
                        val label = result?.title ?: path.answers.lastOrNull()?.step?.question
                        if (label != null) Text(label.get(lang), style = type.titleMedium)
                    }
                }
            }
            if (result != null) {
                item { AtlasNote(t("Обґрунтування", "Rationale"), result.why.get(lang)) }
                item { AtlasNote(t("Що перевірити далі", "Next check"), result.check.get(lang)) }
            } else {
                path.answers.lastOrNull()?.let {
                    item { AtlasNote(t("Що уточнити", "What to verify"), it.step.hint.get(lang)) }
                }
                item { AtlasNote(imagingTitle, system.imaging.get(lang)) }
            }
        }
        item { AtlasNote(t("Безпека", "Safety"), system.safety.get(lang), alert = true) }
        if (path.answers.isNotEmpty()) {
            item {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(t("Ваші відповіді", "Your answers"), Modifier.weight(1f), style = type.titleMedium)
                    TextButton(onClick = { onRevise(0) }) {
                        OrthoIcon(R.drawable.ic_reload, null, size = OrthoUi.SmallIcon)
                        Spacer(Modifier.width(6.dp))
                        Text(t("Спочатку", "Restart"))
                    }
                }
            }
            item {
                Text(t("Проведіть праворуч по запитанню або висновку, щоб повернутися на крок.",
                    "Swipe right on the question or result to go back one step."),
                    style = type.bodySmall, color = colors.onSurfaceVariant)
            }
            items(path.answers.size) { index ->
                val answer = path.answers[index]
                Surface(onClick = { onRevise(index) }, shape = MaterialTheme.shapes.medium,
                    color = colors.primaryContainer.copy(alpha = .45f), contentColor = colors.onSurface) {
                    Column(Modifier.fillMaxWidth().padding(12.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text("${index + 1}. " + answer.step.question.get(lang), style = type.bodySmall)
                        Text(answer.option?.label?.get(lang) ?: unknown, style = type.titleMedium)
                        Text(t("Змінити відповідь", "Change answer"), style = type.labelMedium, color = colors.primary)
                    }
                }
            }
        }
        item { AtlasNote(t("Типова помилка", "Common pitfall"), system.pitfall.get(lang)) }
        if (step != null || result != null) item { AtlasNote(imagingTitle, system.imaging.get(lang)) }
        if (path.answers.isNotEmpty()) item { AtlasNote(scopeTitle, system.scope.get(lang)) }
        item {
            HorizontalDivider()
            Text(t("Першоджерела", "References"), Modifier.padding(top = 12.dp), style = type.titleMedium)
            Text(t("Перевірено", "Reviewed") + " · " + system.reviewed, style = type.bodySmall)
        }
        items(system.sources) { source ->
            TextButton(onClick = { onSource(source.url) }, modifier = Modifier.fillMaxWidth()) {
                OrthoIcon(R.drawable.ic_external, null, size = OrthoUi.SmallIcon)
                Spacer(Modifier.width(8.dp))
                Text(source.label, Modifier.weight(1f))
            }
        }
    }
}
