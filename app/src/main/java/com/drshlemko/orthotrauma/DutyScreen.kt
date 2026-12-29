package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.Locale

internal data class DutyChoice(val id: String, val text: LibraryText)
internal data class ExamField(val choice: DutyChoice, val options: List<DutyChoice>)
internal data class ExamRegion(val choice: DutyChoice, val fields: List<ExamField>)
internal data class DutyConfig(
    val articles: List<String>, val tools: List<String>, val caution: LibraryText,
    val note: LibraryText, val stages: List<DutyChoice>, val sides: List<DutyChoice>,
    val regions: List<ExamRegion>, val sources: List<GuideSource>
)

internal fun parseDuty(root: JSONObject): DutyConfig {
    fun choice(o: JSONObject) = DutyChoice(o.getString("id"), LibraryText(o.getString("uk"), o.getString("en")))
    val nv = root.getJSONObject("nv")
    val options = nv.getJSONObject("options")
    val choices = options.keys().asSequence().associateWith { options.getJSONArray(it).mapObjects(::choice) }
    return DutyConfig(
        root.getJSONArray("articles").strings().map { "article:$it" },
        root.getJSONArray("tools").strings(), root.localized("caution"), nv.localized("note"),
        nv.getJSONArray("stages").mapObjects(::choice), nv.getJSONArray("sides").mapObjects(::choice),
        nv.getJSONArray("regions").mapObjects { region ->
            ExamRegion(choice(region), region.getJSONArray("fields").mapObjects {
                ExamField(choice(it), choices.getValue(it.getString("type")))
            })
        },
        nv.getJSONArray("sources").mapObjects { GuideSource(it.getString("label"), it.getString("url")) }
            .filter { it.url.startsWith("https://") }
    )
}

internal data class ExamKey(val side: String, val field: String)
internal data class ExamSnapshot(
    val at: LocalDateTime, val stage: DutyChoice, val entries: Map<ExamKey, DutyChoice>
)

// A single case lives in the Activity's memory across rotation and tab switches.
// No identifiers, SavedStateHandle, SharedPreferences, network or clipboard.
internal class DutySession : ViewModel() {
    var region by mutableStateOf<ExamRegion?>(null)
        private set
    var affected by mutableStateOf<DutyChoice?>(null)
        private set
    var stage by mutableStateOf<DutyChoice?>(null)
    var side by mutableStateOf<DutyChoice?>(null)
    val marks = mutableStateMapOf<String, Boolean>()
    var checklistId by mutableStateOf<String?>(null)
    var listsOpen by mutableStateOf(false)
    val timers = mutableStateMapOf<DutyEvent, DutyTimer>()
    var backgroundReminders by mutableStateOf(false)
    var alarmIssue by mutableStateOf<DutyAlarmIssue?>(null)
    var alarms: DutyAlarmController? = null
    override fun onCleared() {
        alarms?.cancelAll()
        alarms = null
        super.onCleared()
    }
    val entries = mutableStateMapOf<ExamKey, DutyChoice>()
    val history = mutableStateListOf<ExamSnapshot>()
    var reviewIndex by mutableIntStateOf(-1)
    val reviewMode = mutableStateOf(false)
    val locked get() = history.isNotEmpty() || entries.isNotEmpty()
    val active get() = marks.isNotEmpty() || timers.isNotEmpty() || locked || region != null || affected != null || stage != null
    fun chooseRegion(new: ExamRegion) { if (!locked) region = new }
    fun chooseSide(new: DutyChoice) { if (!locked) { affected = new; side = new } }
    fun record() {
        val current = stage ?: return
        if (entries.isEmpty() || region == null || affected == null) return
        history.add(ExamSnapshot(LocalDateTime.now(), current, entries.toMap()))
        reviewIndex = history.lastIndex
        entries.clear()
        stage = null
        side = affected
    }
    fun clear() {
        alarms?.cancelAll()
        marks.clear()
        checklistId = null
        listsOpen = false
        timers.clear()
        entries.clear()
        history.clear()
        region = null
        affected = null
        side = null
        stage = null
        reviewIndex = -1
        reviewMode.value = false
    }
}

private fun String.local(uk: String, en: String): String = if (this == "uk") uk else en

@Composable
private fun DutyHeader(lang: String, title: String, onBack: () -> Unit, reset: (() -> Unit)? = null) {
    DirectoryHeading(title, lang, onBack) {
        if (reset != null) IconButton(onClick = reset) {
            OrthoIcon(R.drawable.ic_reload, lang.local("Новий випадок", "New case"),
                tint = MaterialTheme.colorScheme.error)
        }
    }
}

@Composable
private fun SafetyNote(message: String) {
    Surface(color = MaterialTheme.colorScheme.errorContainer,
        contentColor = MaterialTheme.colorScheme.onErrorContainer, shape = RoundedCornerShape(OrthoUi.CardRadius)) {
        Text(message, Modifier.fillMaxWidth().padding(12.dp), style = MaterialTheme.typography.bodyMedium)
    }
}

@Composable
private fun NewDutyCaseDialog(lang: String, dismiss: () -> Unit, confirm: () -> Unit) {
    AlertDialog(
        onDismissRequest = dismiss,
        title = { Text(lang.local("Новий випадок", "New case")) },
        text = { Text(lang.local("Очистити всі огляди, таймери й позначки в усіх списках? Відновити їх буде неможливо.",
            "Clear all exams, timers and all checklist marks? This cannot be undone.")) },
        confirmButton = { TextButton(onClick = confirm) {
            Text(lang.local("Очистити", "Clear"), color = MaterialTheme.colorScheme.error)
        } },
        dismissButton = { TextButton(onClick = dismiss) { Text(lang.local("Скасувати", "Cancel")) } }
    )
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun DutyScreen(
    config: DutyConfig, library: List<LibraryItem>, lang: String, insets: PaddingValues,
    state: LazyListState, query: String, onQuery: (String) -> Unit, onBack: () -> Unit,
    onBlocks: () -> Unit, onTourniquet: () -> Unit, onExam: () -> Unit, onOpen: (LibraryItem) -> Unit, onSource: (String) -> Unit, session: DutySession
) {
    fun t(uk: String, en: String) = lang.local(uk, en)
    val type = MaterialTheme.typography
    var confirmClear by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    if (confirmClear) NewDutyCaseDialog(lang, { confirmClear = false }) {
        session.clear()
        confirmClear = false
        scope.launch { state.scrollToItem(0) }
    }
    val byKey = remember(library, query) {
        (if (query.isBlank()) library else library.matching(query)).associateBy { it.key }
    }
    val showBlock = remember(query) { blockMatch(query) }
    val showTq = remember(query) { matchesTourniquet(query) }
    val tools = remember(config, byKey) { config.tools.mapNotNull(byKey::get) }
    val articles = remember(config, byKey) { groupArticles(config.articles.mapNotNull(byKey::get)) }
    TrackList(state)
    LazyColumn(Modifier.fillMaxHeight().widthIn(max = OrthoUi.ContentWidth).fillMaxWidth().imePadding(),
        state = state, contentPadding = orthoScrollPadding(insets),
        verticalArrangement = Arrangement.spacedBy(OrthoUi.CardGap)) {
        item {
            DutyHeader(lang, t("Чергування", "On call"), onBack,
                if (session.active) ({ confirmClear = true }) else null)
        }
        item(key="duty-find") {
            OrthoSearchField(query, onQuery, t("Алгоритми та шкали", "Pathways and scores"), lang)
        }
        if (showTq) item(key="duty-bleed",contentType="shortcut") { TourniquetRow(lang, onTourniquet) }
        if (showBlock) item(key="duty-pain",contentType="shortcut") { BlockRow(lang,onBlocks) }
        item(key="duty-exam",contentType="shortcut") {
            OrthoListRow(R.drawable.ic_exam, t("Нейроваскулярний огляд", "Neurovascular exam"),
                if (session.active) t("Продовжити поточний випадок", "Continue current case")
                else t("Обидві кінцівки · повторні огляди", "Both limbs · serial examinations"), highlighted = true, onClick = onExam)
        }
        item(key="duty-timers") { DutyTimerPanel(session, lang) }
        item(key="duty-checklists") { DutyChecklists(session, lang, library, onOpen, onSource) }
        item { SafetyNote(config.caution.get(lang)) }
        if (tools.isNotEmpty()) item {
            OrthoSectionHeading(t("Швидкі розрахунки", "Quick calculations"))
            FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                tools.forEach { entry ->
                    OutlinedButton(onClick = { onOpen(entry) }, shape = RoundedCornerShape(OrthoUi.CardRadius)) {
                        OrthoIcon(entry.icon, null, size = OrthoUi.SmallIcon)
                        Spacer(Modifier.width(8.dp))
                        Text(entry.title.get(lang))
                    }
                }
            }
        }
        articles.forEach { (category, entries) ->
            item(key=category.name,contentType="heading") {
                OrthoSectionHeading(category.label.get(lang) + " · " + entries.size)
            }
            items(entries, key = { it.key },contentType={"article"}) { entry ->
                OrthoListRow(entry.icon, entry.title.get(lang)) { onOpen(entry) }
            }
        }
        if (tools.isEmpty() && articles.isEmpty() && !showTq && !showBlock) item {
            Text(t("Збігів немає", "No matches"), style = type.bodyLarge)
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ChoiceGroup(
    title: String, options: List<DutyChoice>, selected: DutyChoice?, lang: String,
    name: (DutyChoice) -> String = { it.text.get(lang) }, choose: (DutyChoice) -> Unit
) {
    Text(title, style = MaterialTheme.typography.titleMedium)
    FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        options.forEach { option ->
            OrthoChoiceChip(option.id == selected?.id, { choose(option) }) { Text(name(option)) }
        }
    }
}

@Composable
private fun FieldMenu(field: ExamField, side: DutyChoice, session: DutySession, lang: String) {
    val label = field.choice.text.get(lang)
    val key = ExamKey(side.id, field.choice.id)
    val selected = session.entries[key]
    var expanded by remember(key) { mutableStateOf(false) }
    val none = lang.local("Не заповнено", "Not recorded")
    val value = selected?.text?.get(lang) ?: none
    Box {
        OutlinedButton(onClick = { expanded = true }, shape = RoundedCornerShape(OrthoUi.CardRadius),
            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 8.dp),
            modifier = Modifier.fillMaxWidth().semantics { contentDescription = "$label · $value" }) {
            Column(Modifier.weight(1f)) {
                Text(label, style = MaterialTheme.typography.titleMedium, color = MaterialTheme.colorScheme.onSurface)
                Text(value, style = MaterialTheme.typography.bodyMedium,
                    color = if (selected == null) MaterialTheme.colorScheme.onSurfaceVariant else MaterialTheme.colorScheme.primary)
            }
            OrthoIcon(R.drawable.ic_down, null)
        }
        DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
            field.options.forEach { option ->
                DropdownMenuItem(
                    text = { Text(option.text.get(lang)) },
                    onClick = { session.entries[key] = option; expanded = false })
            }
            if (selected != null) {
                HorizontalDivider()
                DropdownMenuItem(text = { Text(lang.local("Прибрати значення", "Clear value")) },
                    onClick = { session.entries.remove(key); expanded = false })
            }
        }
    }
}

@Composable
private fun ExamHistory(
    config: DutyConfig, session: DutySession, region: ExamRegion, lang: String
) {
    fun t(uk: String, en: String) = lang.local(uk, en)
    val index = session.reviewIndex
    val record = session.history.getOrNull(index) ?: return
    val prior = session.history.getOrNull(index - 1)
    val style = MaterialTheme.typography
    val colors = MaterialTheme.colorScheme
    val date = remember { DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm:ss", Locale.ROOT) }
    val total = region.fields.size * config.sides.size
    fun display(row: ExamSnapshot): String =
        row.at.format(date) + " · " + row.stage.text.get(lang) + " · " + row.entries.size + "/" + total
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = { session.reviewIndex-- }, enabled = index > 0) {
                OrthoIcon(R.drawable.ic_back, t("Попередній огляд", "Previous exam"))
            }
            Text(t("Огляд", "Exam") + " " + (index + 1) + " / " + session.history.size,
                Modifier.weight(1f).historySwipe { step ->
                    val next = session.reviewIndex + step
                    if (next in session.history.indices) session.reviewIndex = next
                }.heightIn(min = 44.dp).wrapContentHeight(Alignment.CenterVertically),
                style = style.titleMedium)
            IconButton(onClick = { session.reviewIndex++ }, enabled = index < session.history.lastIndex) {
                OrthoIcon(R.drawable.ic_forward, t("Наступний огляд", "Next exam"))
            }
        }
        if (prior != null) {
            Text(t("Попередній", "Previous") + " · " + display(prior), style = style.bodySmall)
            Text(t("Обраний", "Selected") + " · " + display(record), style = style.bodyMedium)
            Text(t("Зміни позначено лише за наявности обох значень.",
                "Changes are marked only where both values were recorded."), style = style.bodySmall)
        } else Text(display(record), style = style.bodyMedium)
        Text(t("Тире означає, що значення не введено.", "A dash means no entry."), style = style.bodySmall)
        config.sides.forEach { side ->
            HorizontalDivider()
            Text(side.text.get(lang), style = style.titleMedium)
            region.fields.forEach { field ->
                val key = ExamKey(side.id, field.choice.id)
                val old = prior?.entries?.get(key)
                val new = record.entries[key]
                val changed = old != null && new != null && old.id != new.id
                val prefix = if (changed) t("Зміна · ", "Changed · ") else ""
                val before = if (prior == null) "" else (old?.text?.get(lang) ?: "—") + " → "
                Column {
                    Text(prefix + field.choice.text.get(lang), style = style.bodySmall,
                        color = if (changed) colors.primary else colors.onSurfaceVariant)
                    Text(before + (new?.text?.get(lang) ?: "—"),
                        style = if (changed) style.titleMedium else style.bodyMedium)
                }
            }
        }
    }
}

@OptIn(androidx.compose.ui.ExperimentalComposeUiApi::class)
@Composable
internal fun ExamScreen(
    config: DutyConfig, session: DutySession, lang: String, insets: PaddingValues,
    state: LazyListState, onBack: () -> Unit, onSource: (String) -> Unit
) {
    fun t(uk: String, en: String) = lang.local(uk, en)
    val type = MaterialTheme.typography
    val scope = rememberCoroutineScope()
    var confirmClear by remember { mutableStateOf(false) }
    var reviewing by session.reviewMode
    val region = session.region
    val affected = session.affected
    val current = session.side
    val count = session.entries.size
    val expected = (region?.fields?.size ?: 0) * config.sides.size
    fun resetScroll() { scope.launch { state.scrollToItem(0) } }
    fun saveExam() {
        session.record()
        reviewing = true
        resetScroll()
    }
    val saveTitle = if (count < expected) t("Записати неповний огляд", "Record partial exam")
        else t("Записати огляд", "Record exam")
    if (confirmClear) NewDutyCaseDialog(lang, { confirmClear = false }) {
        session.clear()
        confirmClear = false
        resetScroll()
    }
    val recording = !reviewing && current != null && region != null && session.stage != null
    val stageIndex = if (session.history.isEmpty()) 4 else 5
    val density = androidx.compose.ui.platform.LocalDensity.current
    val window = androidx.compose.ui.platform.LocalWindowInfo.current.containerSize
    val available = with(density) { window.height.toDp() } -
        insets.calculateTopPadding() - insets.calculateBottomPadding()
    val inlineSave = available < 340.dp || density.fontScale * type.bodyLarge.fontSize.value > 21f
    val recordPanel: @Composable () -> Unit = {
        if (recording) {
            Column(Modifier.fillMaxWidth().padding(vertical = 6.dp)) {
                Text(current.text.get(lang) + " · " + region.choice.text.get(lang) + " · " +
                    t("Заповнено", "Recorded") + " $count/$expected", style = type.bodySmall)
                Button(onClick = ::saveExam, enabled = count > 0, modifier = Modifier.fillMaxWidth()) {
                    Text(saveTitle)
                }
            }
        }
    }
    val pinnedSave = !inlineSave && recording
    Column(Modifier.fillMaxHeight().widthIn(max = 760.dp).fillMaxWidth()
        .padding(bottom = if (pinnedSave) insets.calculateBottomPadding() else 0.dp)) {
    TrackList(state)
    LazyColumn(Modifier.weight(1f).fillMaxWidth(), state = state,
        contentPadding = orthoScrollPadding(insets, includeBottom = !pinnedSave),
        verticalArrangement = Arrangement.spacedBy(12.dp)) {
        item {
            DutyHeader(lang, t("Нейроваскулярний огляд", "Neurovascular exam"), onBack,
                if (session.active) ({ confirmClear = true }) else null)
        }
        item { SafetyNote(config.caution.get(lang)) }
        item {
            Text(config.note.get(lang), style = type.bodySmall)
            Text(t("Дані лише в пам’яті цього сеансу. Перенесіть результати до медичної документації й очистіть перед наступним випадком.",
                "Held in memory for this session only. Document in the clinical record and clear before the next case."),
                style = type.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        item {
            if (!session.locked) {
                OrthoCard {
                ChoiceGroup(t("Ділянка", "Region"), config.regions.map { it.choice }, region?.choice, lang) { chosen ->
                    session.chooseRegion(config.regions.first { it.choice.id == chosen.id })
                }
                ChoiceGroup(t("Уражений бік", "Affected side"), config.sides, affected, lang) {
                    session.chooseSide(it)
                    if (session.region != null) scope.launch { state.animateScrollToItem(3) }
                }
                }
            } else if (region != null && affected != null) {
                Text(region.choice.text.get(lang) + " · " + t("Уражений бік", "Affected side") + " · " +
                    affected.text.get(lang), style = type.titleMedium)
            }
        }
        if (session.history.isNotEmpty() && region != null) {
            item {
                FilledTonalButton(onClick = {
                    reviewing = !reviewing
                    if (reviewing) session.reviewIndex = session.history.lastIndex
                    scope.launch { state.scrollToItem(4) }
                }, modifier = Modifier.fillMaxWidth()) {
                    Text(if (!reviewing) t("Переглянути огляди", "Review exams") + " · " + session.history.size
                        else if (session.stage == null) t("Повторний огляд", "Repeat exam")
                        else t("Повернутися до огляду", "Resume exam"))
                }
            }
            if (reviewing) item { ExamHistory(config, session, region, lang) }
        }
        if (!reviewing && region != null && affected != null && current != null) {
            item {
                ChoiceGroup(t("Етап огляду", "Exam stage"), config.stages, session.stage, lang) {
                    session.stage = it
                    scope.launch { state.animateScrollToItem(stageIndex) }
                }
            }
            if (session.stage != null) {
                item {
                    ChoiceGroup(t("Бік огляду", "Side examined"), config.sides, current, lang, name = { side ->
                        val n = session.entries.keys.count { it.side == side.id }
                        side.text.get(lang) + " · " + n + "/" + region.fields.size
                    }) { session.side = it }
                    Text(t("Час фіксується під час запису. Порожні поля залишаються незаповненими.",
                        "Time is captured when you record the exam. Empty fields stay unrecorded."), style = type.bodySmall)
                }
                items(region.fields, key = { it.choice.id }) { field ->
                    FieldMenu(field, current, session, lang)
                }
                item {
                    val opposite = config.sides.first { it.id != current.id }
                    OutlinedButton(onClick = {
                        session.side = opposite
                        scope.launch { state.animateScrollToItem(stageIndex + 1) }
                    }, modifier = Modifier.fillMaxWidth()) {
                        Text(t("Інший бік", "Other side") + " · " + opposite.text.get(lang))
                    }
                }
            }
        }
        if (inlineSave && recording) item { recordPanel() }
        item {
            HorizontalDivider()
            Text(t("Першоджерела", "References"), style = type.titleMedium)
            config.sources.forEach { source ->
                TextButton(onClick = { onSource(source.url) }) {
                    OrthoIcon(R.drawable.ic_external, null, size = OrthoUi.SmallIcon)
                    Spacer(Modifier.width(8.dp))
                    Text(source.label, Modifier.weight(1f))
                }
            }
        }
    }
    if (pinnedSave) {
        HorizontalDivider()
        Box(Modifier.padding(orthoScrollPadding(insets, topGap = 0.dp, bottomGap = 0.dp,
            includeTop = false, includeBottom = false))) { recordPanel() }
    }
    }
}
