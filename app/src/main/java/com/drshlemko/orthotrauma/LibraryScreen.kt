package com.drshlemko.orthotrauma

import android.content.Context
import android.graphics.BitmapFactory
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.produceState
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalContext
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import androidx.compose.foundation.Image
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.runtime.remember
import androidx.compose.runtime.key
import androidx.compose.runtime.derivedStateOf
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.semantics.Role
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.State
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.ui.unit.sp
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.runtime.rememberCoroutineScope
import kotlinx.coroutines.launch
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
internal data class GuidePlate(val drawable: Int, val title: LibraryText, val alt: LibraryText, val legend: List<LibraryText>,
                               val markers: List<Offset> = emptyList())
internal sealed interface GuidePart { val title: LibraryText }

internal data class GuideStudy(
    val drawable: Int,
    override val title: LibraryText, val technique: LibraryText, val findings: LibraryText,
    val impression: LibraryText, val changes: LibraryText,
    val source: GuideSource, val licence: GuideSource,
    val afterStep: Int = 0, val operative: Boolean = false
) : GuidePart

internal fun studyResource(id: String): Int? =
    when (id) {
        "study_ole_fracture" -> R.drawable.study_ole_fracture
        "study_ole_plate" -> R.drawable.study_ole_plate
        "study_ole_position" -> R.drawable.study_ole_position
        "study_ole_wire" -> R.drawable.study_ole_wire
        "study_ole_follow" -> R.drawable.study_ole_follow
        "study_calc_in" -> R.drawable.study_calc_in
        "study_calc_lift" -> R.drawable.study_calc_lift
        "study_calc_lag" -> R.drawable.study_calc_lag
        "study_calc_plate" -> R.drawable.study_calc_plate
        "study_calc_out" -> R.drawable.study_calc_out
        "study_ben_base" -> R.drawable.study_ben_base
        "study_ben_step" -> R.drawable.study_ben_step
        "study_ben_pins" -> R.drawable.study_ben_pins
        "study_ben_check" -> R.drawable.study_ben_check
        "study_elbow" -> R.drawable.study_elbow
        "study_radius" -> R.drawable.study_radius
        "study_ankle" -> R.drawable.study_ankle
        "study_pelvis" -> R.drawable.study_pelvis
        "study_chest" -> R.drawable.study_chest
        "study_shoulder" -> R.drawable.study_shoulder
        "study_cervical" -> R.drawable.study_cervical
        "study_fascia" -> R.drawable.study_fascia
        "study_popliteal" -> R.drawable.study_popliteal
        "study_neck_ap" -> R.drawable.study_neck_ap
        "study_neck_ct" -> R.drawable.study_neck_ct
        "study_neck_fix" -> R.drawable.study_neck_fix
        "study_troch_ap" -> R.drawable.study_troch_ap
        "study_troch_body" -> R.drawable.study_troch_body
        "study_troch_ct" -> R.drawable.study_troch_ct
        "study_clav_left" -> R.drawable.study_clav_left
        "study_clav_plate" -> R.drawable.study_clav_plate
        "study_clav_fixed" -> R.drawable.study_clav_fixed
        "study_scaph_ap" -> R.drawable.study_scaph_ap
        "study_scaph_late" -> R.drawable.study_scaph_late
        "study_scaph_arrow" -> R.drawable.study_scaph_arrow
        "study_pat_step" -> R.drawable.study_pat_step
        "study_pat_reduce" -> R.drawable.study_pat_reduce
        "study_pat_bend" -> R.drawable.study_pat_bend
        "study_pat_loop" -> R.drawable.study_pat_loop
        "study_pat_fix" -> R.drawable.study_pat_fix
        "study_shaft_in" -> R.drawable.study_shaft_in
        "study_shaft_map" -> R.drawable.study_shaft_map
        "study_shaft_nerve" -> R.drawable.study_shaft_nerve
        "study_shaft_out" -> R.drawable.study_shaft_out
        "study_ph_ct" -> R.drawable.study_ph_ct
        "study_ph_tag" -> R.drawable.study_ph_tag
        "study_ph_med" -> R.drawable.study_ph_med
        "study_ph_lat" -> R.drawable.study_ph_lat
        "study_ph_fix" -> R.drawable.study_ph_fix
        "study_ph_avn" -> R.drawable.study_ph_avn
        "study_plat_ct" -> R.drawable.study_plat_ct
        "study_plat_map" -> R.drawable.study_plat_map
        "study_plat_view" -> R.drawable.study_plat_view
        "study_plat_men" -> R.drawable.study_plat_men
        "study_plat_fix" -> R.drawable.study_plat_fix
        else -> null
    }

private fun JSONObject.study(): GuideStudy? {
    val drawable = studyResource(getString("id")) ?: return null
    val source = getString("url").takeIf {
        it.startsWith("https://commons.wikimedia.org/wiki/File:") ||
            it.startsWith("https://link.springer.com/article/") ||
            it.startsWith("https://www.frontiersin.org/journals/surgery/articles/") ||
            it.startsWith("https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/")
    } ?: return null
    val licence = getString("licenseUrl").takeIf { it.startsWith("https://creativecommons.org/") } ?: return null
    return GuideStudy(drawable, localized("title"), localized("technique"), localized("findings"),
        localized("impression"), localized("changes"),
        GuideSource(getString("author"), source), GuideSource(getString("license"), licence),
        optInt("afterStep", 0), optString("kind") == "operative")
}

internal data class GuideCase(val question: LibraryText, val answer: LibraryText, val evidence: List<Int> = emptyList())
internal data class GuideSection(
    override val title: LibraryText,
    val body: LibraryText,
    val figure: GuidePlate? = null,
    val emphasis: List<LibraryText> = emptyList(),
    val target: String = "",
    val step: Int = 0,
    val evidence: List<Int> = emptyList()
) : GuidePart {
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
        "guide_release" -> R.drawable.guide_release
        "guide_pins" -> R.drawable.guide_pins
        "guide_posterior" -> R.drawable.guide_posterior
        "guide_henry" -> R.drawable.guide_henry
        "guide_entry" -> R.drawable.guide_entry
        "guide_portals" -> R.drawable.guide_portals
        "guide_pectoral" -> R.drawable.guide_pectoral
        "guide_neck" -> R.drawable.guide_neck
        "guide_elbow_axis" -> R.drawable.guide_elbow_axis
        "guide_elbow_flex" -> R.drawable.guide_elbow_flex
        "guide_elbow_flow" -> R.drawable.guide_elbow_flow
        "guide_elbow_pull" -> R.drawable.guide_elbow_pull
        "guide_leg_audit" -> R.drawable.guide_leg_audit
        "guide_leg_cover" -> R.drawable.guide_leg_cover
        "guide_leg_deep" -> R.drawable.guide_leg_deep
        "guide_leg_lateral" -> R.drawable.guide_leg_lateral
        "guide_nail_gap" -> R.drawable.guide_nail_gap
        "guide_nail_lock" -> R.drawable.guide_nail_lock
        "guide_nail_ream" -> R.drawable.guide_nail_ream
        "guide_nail_wire" -> R.drawable.guide_nail_wire
        "guide_radius_druj" -> R.drawable.guide_radius_druj
        "guide_radius_plate" -> R.drawable.guide_radius_plate
        "guide_radius_tangent" -> R.drawable.guide_radius_tangent
        "guide_radius_tilt" -> R.drawable.guide_radius_tilt
        "guide_hip_neck" -> R.drawable.guide_hip_neck
        "guide_hip_troch" -> R.drawable.guide_hip_troch
        "guide_clavicle" -> R.drawable.guide_clavicle
        "guide_scaphoid" -> R.drawable.guide_scaphoid
        "guide_olecranon" -> R.drawable.guide_olecranon
        "guide_patella_loop" -> R.drawable.guide_patella_loop
        "guide_humerus_radial" -> R.drawable.guide_humerus_radial
        "guide_humerus_calcar" -> R.drawable.guide_humerus_calcar
        "guide_plateau_raft" -> R.drawable.guide_plateau_raft
        "guide_calcaneus_sinus" -> R.drawable.guide_calcaneus_sinus
        "guide_bennett_wires" -> R.drawable.guide_bennett_wires
        "guide_ac_cage" -> R.drawable.guide_ac_cage
        "guide_ac_disc" -> R.drawable.guide_ac_disc
        "guide_ac_gap" -> R.drawable.guide_ac_gap
        "guide_ac_level" -> R.drawable.guide_ac_level
        "guide_ac_plate" -> R.drawable.guide_ac_plate
        "guide_knee_back" -> R.drawable.guide_knee_back
        "guide_knee_gutters" -> R.drawable.guide_knee_gutters
        "guide_knee_notch" -> R.drawable.guide_knee_notch
        "guide_knee_sample" -> R.drawable.guide_knee_sample
        "guide_knee_shaver" -> R.drawable.guide_knee_shaver
        "guide_pm_fibula" -> R.drawable.guide_pm_fibula
        "guide_pm_joint" -> R.drawable.guide_pm_joint
        "guide_pm_map" -> R.drawable.guide_pm_map
        "guide_pm_plate" -> R.drawable.guide_pm_plate
        "guide_pm_test" -> R.drawable.guide_pm_test
        "guide_rh_fix" -> R.drawable.guide_rh_fix
        "guide_rh_free" -> R.drawable.guide_rh_free
        "guide_rh_lock" -> R.drawable.guide_rh_lock
        "guide_rh_transfer" -> R.drawable.guide_rh_transfer
        "guide_rh_tubercle" -> R.drawable.guide_rh_tubercle
        "guide_shunt" -> R.drawable.guide_shunt
        else -> return null
    }
    return GuidePlate(resource, localized("title"), localized("alt"),
        getJSONArray("legend").mapObjects { LibraryText(it.getString("uk"), it.getString("en")) },
        optJSONArray("markers")?.let { points ->
            List(points.length()) { i ->
                val p = points.getJSONArray(i)
                Offset(p.getDouble(0).toFloat(), p.getDouble(1).toFloat())
            }
        }.orEmpty())
}
internal data class GuideSource(val label: String, val url: String)
internal data class SourceReview(
    val url: String, val date: String, val topic: LibraryText, val basis: LibraryText
)
internal data class GuidePivot(
    val trigger: LibraryText, val action: LibraryText, val section: Int, val evidence: List<Int>
)

internal data class OnCallPoint(val action: LibraryText, val section: Int, val source: Int)
internal data class Guide(
    val sections: List<GuideSection>,
    val sources: List<GuideSource>,
    val reviewed: String,
    val example: GuideCase? = null,
    val studies: List<GuideStudy> = emptyList(),
    val decision: List<LibraryText> = emptyList(),
    val pivots: List<GuidePivot> = emptyList(),
    val onCall: List<OnCallPoint> = emptyList(),
    val review: SourceReview? = null
) {
    // The contents, jump buttons and list must use the same item positions.
    val parts: List<GuidePart> = buildList {
        sections.forEach { section ->
            add(section)
            if (section.step > 0) addAll(studies.filter { it.afterStep == section.step })
        }
        addAll(studies.filter { it.afterStep == 0 })
    }

    // A plain section number differs from a list position when images sit between steps.
    fun headingIndex(section: Int): Int? {
        val destination = sections.getOrNull(section) ?: return null
        val index = parts.indexOfFirst { it === destination }
        return if (index < 0) null else index + 1
    }
}
internal data class LibraryItem(
    val key: String,
    val title: LibraryText,
    val subtitle: LibraryText?,
    val index: String,
    val guide: Guide? = null,
    private val aliases: List<String> = emptyList()
) {
    val titleIndex = normalizeLibraryText(title.both())
    val isMedication get() = key.startsWith("meds/")
    val exactTitles = buildList {
        add(foldSearchText(title.uk))
        add(foldSearchText(title.en))
        if (isMedication) add(foldSearchText(key.substringAfterLast('/')))
        aliases.forEach { add(foldSearchText(it)) }
    }
    val atlasId get() = key.takeIf { it.startsWith("atlas:") }?.substringAfter(':')
    val icon get() = when {
        key == "meds/ortho" -> R.drawable.ic_bone
        key == "meds/diabetes" || key == "meds/t/dfi" -> R.drawable.ic_ankle
        key == "meds/t/wells-dvt" || key == "meds/t/wells-pe" || key == "meds/t/trip-cast" -> R.drawable.ic_vte
        key.startsWith("meds/t/") -> R.drawable.ic_score
        isMedication -> R.drawable.nav_bottom_meds
        atlasId != null -> R.drawable.ic_atlas
        guide != null -> R.drawable.ic_library
        else -> clinicalToolIcon(key)
    }
}

private fun JSONObject.evidenceIndices(field: String = "evidence"): List<Int> =
    optJSONArray(field)?.let { indices -> List(indices.length()) { indices.getInt(it) } }.orEmpty()

internal fun JSONArray.strings() = List(length()) { getString(it) }
internal fun <T> JSONArray.mapObjects(transform: (JSONObject) -> T) =
    List(length()) { transform(getJSONObject(it)) }
internal fun JSONObject.localized(key: String) = getJSONObject(key).let {
    LibraryText(it.getString("uk"), it.getString("en"))
}

internal data class ClinicalLibrary(val entries: List<LibraryItem>, val duty: DutyConfig,
    val shortcuts: Map<String, List<String>>)
internal fun loadLibrary(context: Context): ClinicalLibrary {
    val root = context.assets.open("library.json").bufferedReader(Charsets.UTF_8).use {
        JSONObject(it.readText())
    }
    val aliases = root.getJSONObject("tools")
    val reviews = context.assets.open("review.json").bufferedReader(Charsets.UTF_8).use {
        JSONObject(it.readText())
    }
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
                }.orEmpty(),
                it.optString("target"), it.optInt("step", 0), it.evidenceIndices()
            )
        }
        val sources = obj.getJSONArray("sources").mapObjects {
            GuideSource(it.getString("label"), it.getString("url"))
        }.filter { it.url.startsWith("https://") }
        val review = reviews.optJSONObject(obj.getString("id"))?.let {
            SourceReview(it.getString("url"), it.getString("date"), it.localized("topic"), it.localized("basis"))
        }
        val keywords = obj.getJSONArray("keywords").strings().joinToString(" ")
        val studies = obj.optJSONArray("studies")?.mapObjects { it.study() }?.filterNotNull()
            ?: listOfNotNull(obj.optJSONObject("imaging")?.study())
        val decision = obj.getJSONArray("decision").mapObjects {
            LibraryText(it.getString("uk"), it.getString("en"))
        }
        val onCall = obj.optJSONArray("onCall")?.mapObjects {
            OnCallPoint(LibraryText(it.getString("uk"), it.getString("en")),
                it.getInt("section"), it.getInt("source"))
        }.orEmpty().takeIf { points -> points.size == 4 && points.all {
            it.section in sections.indices && it.source in sources.indices
        } }.orEmpty()
        val pivots = obj.optJSONArray("pivot")?.mapObjects {
            GuidePivot(it.localized("trigger"), it.localized("action"), it.getInt("section"), it.evidenceIndices())
        }.orEmpty()
        val example = obj.optJSONObject("case")?.let { GuideCase(it.localized("question"), it.localized("answer"), obj.evidenceIndices("caseEvidence")) }
        val body = buildString {
            onCall.forEach { append(" ").append(it.action.both()) }
            decision.forEach { append(" ").append(it.both()) }
            pivots.forEach { append(" ").append(it.trigger.both()).append(" ").append(it.action.both()) }
            for (section in sections) {
                append(" ").append(section.title.both()).append(" ").append(section.body.both())
                section.figure?.let { fig ->
                    append(" ").append(fig.title.both()).append(" ").append(fig.alt.both())
                    fig.legend.forEach { append(" ").append(it.both()) }
                }
            }
            studies.forEach { im ->
                append(" ").append(im.title.both()).append(" ").append(im.technique.both())
                append(" ").append(im.findings.both()).append(" ").append(im.impression.both())
            }
            example?.let { append(" ").append(it.question.both()).append(" ").append(it.answer.both()) }
        }
        LibraryItem("article:" + obj.getString("id"), title, null,
            normalizeLibraryText("${obj.getString("id")} ${title.both()} $keywords $body"),
            Guide(sections, sources, obj.getString("reviewed"), example, studies, decision, pivots, onCall, review))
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
            val age = populationKeywords(system.getString("population"))
            LibraryItem("atlas:$id", LibraryText(name, name), title,
                normalizeLibraryText("$id $name ${title.both()} $region $age $keywords"))
        }
    }
    val links = context.assets.open("shortcuts.json").bufferedReader().use { JSONObject(it.readText()) }
    val destinations = (tools + systems).map { it.key }.toSet() + "exam"
    val shortcuts = articles.associate { article ->
        article.key to links.optJSONArray(article.key.substringAfter(':'))?.strings().orEmpty().filter { it in destinations }
    }
    return ClinicalLibrary(tools + articles + systems, parseDuty(root.getJSONObject("duty")), shortcuts)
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
    IconToggleButton(checked = active, onCheckedChange = { toggle() },
        colors = IconButtonDefaults.iconToggleButtonColors(
            contentColor = MaterialTheme.colorScheme.primary,
            checkedContainerColor = MaterialTheme.colorScheme.primaryContainer,
            checkedContentColor = MaterialTheme.colorScheme.primary)) {
        OrthoIcon(if (active) R.drawable.ic_bookmark_on else R.drawable.ic_bookmark,
            "$action · $title")
    }
}

internal fun LibraryItem.rowSubtitle(lang: String): String? {
    val content = guide ?: return subtitle?.get(lang)
    val figures = content.sections.count { it.figure != null } + content.studies.size
    val count = content.sections.size.toString() + if (lang == "uk") " розд." else " sections"
    return if (figures == 0) count else count + (if (lang == "uk") "  /  Ілюстрації · " else "  /  Figures · ") + figures
}

internal fun LazyListScope.libraryRows(
    entries: List<LibraryItem>,
    saved: List<String>,
    lang: String,
    onOpen: (LibraryItem) -> Unit,
    toggle: (String) -> Unit
) {
    items(entries, key = { it.key }, contentType = { if (it.isMedication) "rx" else "library" }) { entry ->
        val label = entry.title.get(lang)
        val subtitle = remember(entry, lang) { entry.rowSubtitle(lang) }
        if (entry.isMedication) {
            OrthoListRow(entry.icon, label, subtitle) { onOpen(entry) }
        } else OrthoListRow(entry.icon, label, subtitle, accessory = {
            FavoriteButton(label, entry.key in saved, lang) { toggle(entry.key) }
        }) { onOpen(entry) }
    }
}

// Keep the native reader's shortcuts aligned with medCatalog.articleLinks.
internal fun medicationProtocolFor(articleId: String): String = when (articleId) {
    "open-fracture", "septic-joint", "crush", "nsti", "fri" -> articleId
    "polytrauma", "pelvis" -> "haemorrhage"
    "acute-compartment-syndrome" -> "compartment"
    "limb-arterial-injury" -> "arterial-injury"
    "femoral-neck", "trochanteric-fracture" -> "hip-fracture"
    "child-supracondylar-fracture" -> "paediatric-analgesia"
    "ankle-fracture", "distal-radius" -> articleId
    "scaphoid-fracture" -> "scaphoid"
    else -> "multimodal-analgesia"
}

@Composable
private fun ClinicalStart(id: String, guide: Guide, lang: String, jump: (Int) -> Unit, onSource: (String) -> Unit) {
    val uk = lang == "uk"
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    var rapid by rememberSaveable(id) { mutableStateOf(true) }
    if (guide.onCall.isNotEmpty()) {
        Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(8.dp)) {
            OrthoChoiceChip(rapid, { rapid = true }) { Text(if(uk) "Швидкі дії" else "Quick actions") }
            OrthoChoiceChip(!rapid, { rapid = false }) { Text(if(uk) "Огляд" else "Overview") }
        }
        Spacer(Modifier.height(6.dp))
    }
    if (!rapid || guide.onCall.isEmpty()) {
        DecisionSummary(guide.decision,lang)
        return
    }
    val labels = if (uk) listOf("Не пропустіть","Перші дії","Вибір тактики","Контроль")
        else listOf("Do not miss","First steps","Decision","Reassessment")
    val references = remember(guide) { guide.onCall.map { it.source }.distinct() }
    OrthoCard {
        guide.onCall.forEachIndexed { i, point ->
            if(i > 0) HorizontalDivider(color=colors.outlineVariant)
            val accent = if(i == 0) colors.error else colors.primary
            val target = guide.sections[point.section].title.get(lang)
            Row(Modifier.fillMaxWidth().clickable(role=Role.Button, onClickLabel=target) {
                guide.headingIndex(point.section)?.let(jump)
            }.heightIn(min=OrthoUi.TouchTarget).padding(vertical=3.dp),
                verticalAlignment=Alignment.CenterVertically, horizontalArrangement=Arrangement.spacedBy(8.dp)) {
                Column(Modifier.weight(1f), verticalArrangement=Arrangement.spacedBy(3.dp)) {
                    Row(verticalAlignment=Alignment.CenterVertically) {
                        Text(labels[i], Modifier.weight(1f), style=type.titleSmall, color=accent)
                        Text("[${point.source+1}]", style=type.labelMedium, color=colors.onSurfaceVariant)
                    }
                    Text(point.action.get(lang), style=type.bodyMedium)
                }
                OrthoIcon(R.drawable.ic_chevron, null, tint=accent, size=18.dp)
            }
        }
        EvidenceLinks(references,guide,uk,onSource)
    }
}

@Composable
private fun DecisionSummary(rows: List<LibraryText>, lang: String) {
    val type = MaterialTheme.typography
    val colors = MaterialTheme.colorScheme
    val labels = if (lang == "uk") listOf("Первинна оцінка", "Тактика", "Контроль")
        else listOf("Initial assessment", "Management", "Reassessment")
    OrthoCard {
        SelectionContainer {
            Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(9.dp)) {
                labels.zip(rows).forEachIndexed { index, (label, detail) ->
                    if (index > 0) HorizontalDivider(color = colors.outlineVariant)
                    Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Box(Modifier.sizeIn(minWidth = 26.dp, minHeight = 26.dp)
                                .clip(RoundedCornerShape(8.dp)).background(colors.primaryContainer),
                                contentAlignment = Alignment.Center) {
                                Text((index + 1).toString(), style = type.labelMedium,
                                    color = colors.onPrimaryContainer, fontWeight = FontWeight.SemiBold)
                            }
                            Text(label, style = type.labelLarge, color = colors.primary,
                                fontWeight = FontWeight.SemiBold)
                        }
                        Text(detail.get(lang), style = type.bodyLarge)
                    }
                }
            }
        }
    }
}

@Composable
private fun EvidenceLinks(indices: List<Int>, guide: Guide, uk: Boolean, onSource: (String) -> Unit) {
    val valid = remember(guide,indices) { indices.filter { it in guide.sources.indices } }
    if (valid.isEmpty()) return
    var open by rememberSaveable(guide.reviewed, indices) { mutableStateOf(false) }
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    Column(Modifier.fillMaxWidth()) {
        TextButton(onClick = { open = !open }, contentPadding = PaddingValues(horizontal = 4.dp),
            modifier = Modifier.heightIn(min = OrthoUi.TouchTarget)) {
            OrthoIcon(R.drawable.ic_library, null, size = 17.dp)
            Spacer(Modifier.width(7.dp))
            val label = if (open) (if (uk) "Згорнути джерела" else "Hide sources")
                else (if (uk) "Джерела" else "Sources")
            Text("$label · ${valid.size}", style = type.labelLarge, modifier = Modifier.weight(1f, false))
            OrthoIcon(R.drawable.ic_chevron, null, modifier = Modifier.rotate(if (open) 270f else 90f), size = 18.dp)
        }
        if (open) valid.forEach { idx ->
            val source = guide.sources[idx]
            TextButton(onClick = { onSource(source.url) }, modifier = Modifier.fillMaxWidth()) {
                Text("${idx + 1}", style = type.labelLarge, color = colors.onSurfaceVariant)
                Spacer(Modifier.width(10.dp))
                Text(source.label, Modifier.weight(1f), style = type.bodyMedium)
                OrthoIcon(R.drawable.ic_external, null, size = 17.dp)
            }
        }
    }
}

@Composable
private fun ClinicalPivots(entryKey: String, guide: Guide, lang: String,
                           jump: (Int) -> Unit, onSource: (String) -> Unit) {
    if (guide.pivots.isEmpty()) return
    val uk = lang == "uk"
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    Spacer(Modifier.height(8.dp))
    OrthoSectionHeading(if (uk) "Що змінює тактику" else "What changes management")
    Spacer(Modifier.height(6.dp))
    OrthoCard {
        guide.pivots.forEachIndexed { i, pivot ->
            val destination = guide.headingIndex(pivot.section) ?: return@forEachIndexed
            val target = guide.sections[pivot.section]
            var open by rememberSaveable(entryKey, i) { mutableStateOf(false) }
            if (i > 0) HorizontalDivider(color = colors.outlineVariant)
            Row(Modifier.fillMaxWidth().clip(MaterialTheme.shapes.small)
                .semantics {
                    stateDescription = if (open) (if (uk) "Розгорнуто" else "Expanded")
                        else (if (uk) "Згорнуто" else "Collapsed")
                }.clickable(role = Role.Button) { open = !open }
                .heightIn(min = OrthoUi.TouchTarget).padding(vertical = 5.dp),
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Text(pivot.trigger.get(lang), Modifier.weight(1f), style = type.titleSmall)
                OrthoIcon(R.drawable.ic_chevron, null, tint = colors.primary, size = 20.dp,
                    modifier = Modifier.rotate(if (open) 270f else 90f))
            }
            if (open) {
                SelectionContainer { Text(pivot.action.get(lang), style = type.bodyLarge) }
                Surface(onClick = { jump(destination) }, shape = MaterialTheme.shapes.medium,
                    color = colors.primaryContainer, contentColor = colors.onPrimaryContainer) {
                    Row(Modifier.fillMaxWidth().heightIn(min = OrthoUi.TouchTarget).padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(target.title.get(lang), Modifier.weight(1f), style = type.labelLarge)
                        OrthoIcon(R.drawable.ic_chevron, null, size = 18.dp)
                    }
                }
                EvidenceLinks(pivot.evidence, guide, uk, onSource)
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun OfflineReader(
    entry: LibraryItem, lang: String, insets: PaddingValues, favorite: Boolean, bars: State<Float>,
    edge: ReaderEdge, guides: List<LibraryItem>, shortcuts: List<String>,
    entries: Map<String, LibraryItem>, onRelated: (String) -> Unit,
    onBack: () -> Unit, onToggle: () -> Unit, onDock: (Boolean) -> Unit, onSource: (String) -> Unit,
    onConnections: (ReadingMark) -> Unit, resumePosition: ReadingMark?, onResumed: () -> Unit
) {
    val guide = entry.guide ?: return
    val title = entry.title.get(lang)
    val uk = lang == "uk"
    val dateFormat = remember(uk) {
        DateTimeFormatter.ofLocalizedDate(FormatStyle.MEDIUM)
            .withLocale(Locale.forLanguageTag(if (uk) "uk-UA" else "en-GB"))
    }
    fun displayDate(iso: String) = runCatching { LocalDate.parse(iso).format(dateFormat) }.getOrDefault(iso)
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    val pictures = remember(guides, entry.key) { pictureOptions(guides, entry.key) }
    val count = 2 + guide.parts.size + guide.sources.size + (if (guide.example == null) 0 else 1)
    val scroll = rememberArticlePosition(entry.key, count)
    // A short detour to the catalogue also preserves position when the
    // clinician has disabled persistent recent items and reading history.
    LaunchedEffect(scroll, resumePosition) {
        if (resumePosition != null) {
            if (resumePosition.index in 0 until count)
                scroll.requestScrollToItem(resumePosition.index, resumePosition.offset)
            onResumed()
        }
    }
    ObserveDockScroll(scroll, onDock)
    val scope = rememberCoroutineScope()
    // Header, sections interleaved with studies, optional case, then the references heading.
    // Each destination corresponds to one LazyColumn item, including the header.
    val labels = remember(guide, lang) {
        buildList {
            add(if (uk) "На початок" else "Back to top")
            guide.parts.forEach { add(it.title.get(lang)) }
            if (guide.example != null) add(if (uk) "Клінічний випадок" else "Clinical case")
            add(if (uk) "Першоджерела" else "References")
        }
    }
    val current by remember(scroll, labels) {
        derivedStateOf {
            if (!scroll.canScrollForward && scroll.canScrollBackward) labels.lastIndex
            else scroll.firstVisibleItemIndex.coerceAtMost(labels.lastIndex)
        }
    }
    var showIndex by rememberSaveable(entry.key) { mutableStateOf(false) }
    fun jump(index: Int) {
        if (index in labels.indices) scope.launch {
            if (kotlin.math.abs(index - scroll.firstVisibleItemIndex) <= 2)
                scroll.animateScrollToItem(index)
            else scroll.scrollToItem(index)
            onDock(index == 0)
        }
    }
    if (showIndex) {
        ReaderIndex(labels, current, uk, guide, entry.title, pictures, { showIndex = false }) { index ->
            showIndex = false
            jump(index)
        }
    }
    val headingHeight = remember(scroll) { mutableIntStateOf(0) }
    val compactActions by rememberCompactActions(scroll, headingHeight, insets, bars, edge)
    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        val bookmark: @Composable () -> Unit = { FavoriteButton(title, favorite, lang, onToggle) }
        val previous: @Composable () -> Unit = {
            if (current > 0) IconButton(onClick = { jump(current - 1) }) {
                OrthoIcon(R.drawable.ic_chevron, if (uk) "Попередній розділ" else "Previous section",
                    modifier = Modifier.rotate(180f))
            }
        }
        val next: @Composable () -> Unit = {
            if (current < labels.lastIndex) IconButton(onClick = { jump(current + 1) }) {
                OrthoIcon(R.drawable.ic_chevron, if (uk) "Наступний розділ" else "Next section")
            }
        }
        val contents: @Composable RowScope.() -> Unit = {
            BoxWithConstraints(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                val name = if (uk) "Зміст" else "Contents"
                // Resolve scroll state during composition only. The inline button can
                // leave the lazy list while its pinned counterpart is already visible.
                // Its semantics must never observe later scroll changes after detach.
                val sectionIndex = current
                val description = "$name · ${labels[sectionIndex]}"
                val labelWidth = with(LocalDensity.current) { type.labelLarge.fontSize.toDp() } *
                    (if (uk) 3.4f else 4.8f)
                val compact = maxWidth < labelWidth + 6.dp ||
                    with(LocalDensity.current) { type.labelLarge.lineHeight.toDp() + 15.sp.toDp() } > 44.dp
                FilledTonalButton(onClick = { showIndex = true },
                    modifier = Modifier.fillMaxWidth().height(OrthoUi.TouchTarget).semantics {
                        contentDescription = description
                    },
                    shape = RoundedCornerShape(24.dp),
                    colors = ButtonDefaults.filledTonalButtonColors(containerColor = colors.primaryContainer,
                        contentColor = colors.onPrimaryContainer),
                    contentPadding = PaddingValues(horizontal = 3.dp, vertical = 2.dp)) {
                    if (compact) {
                        OrthoIcon(R.drawable.ic_library, null)
                    } else {
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(name, style = type.labelLarge, maxLines = 1)
                            if (sectionIndex > 0) Text("$sectionIndex / ${labels.lastIndex}", style = type.labelSmall.copy(
                                fontSize = 12.sp, lineHeight = 15.sp), maxLines = 1, color = colors.onPrimaryContainer)
                        }
                    }
                }
                if (sectionIndex > 0) Box(Modifier.align(Alignment.BottomCenter).fillMaxWidth()
                    .padding(horizontal = 14.dp).height(2.dp).clip(RoundedCornerShape(50))
                    .background(colors.primary.copy(alpha = .12f))) {
                    Box(Modifier.fillMaxHeight().fillMaxWidth(sectionIndex.toFloat() / labels.lastIndex)
                        .clip(RoundedCornerShape(50)).background(colors.primary))
                }
            }
        }
        LazyColumn(Modifier.widthIn(max = 760.dp).fillMaxSize(),
            state = scroll, contentPadding = orthoScrollPadding(insets),
            verticalArrangement = Arrangement.spacedBy(12.dp)) {
            item {
                DetailHeading(headingHeight, compactActions, title, lang, onBack, bookmark) {
                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                        previous()
                        contents()
                        next()
                    }
                }
                if (guide.decision.isNotEmpty()) {
                    Spacer(Modifier.height(12.dp))
                    ClinicalStart(entry.key,guide,lang, { jump(it) },onSource)
                }
                ClinicalPivots(entry.key, guide, lang, { jump(it) }, onSource)
                Spacer(Modifier.height(12.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    guide.parts.forEachIndexed { index, section ->
                        if (section !is GuideSection) return@forEachIndexed
                        val caption = when (section.target) {
                            "operative" -> if (uk) "Операційна тактика" else "Operative planning"
                            "rehab" -> if (uk) "Реабілітація" else "Rehabilitation"
                            else -> return@forEachIndexed
                        }
                        FilledTonalButton(onClick = { jump(index + 1) },
                            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 8.dp)) {
                            Text(caption, Modifier.weight(1f, fill = false))
                            Spacer(Modifier.width(6.dp))
                            OrthoIcon(R.drawable.ic_chevron, null, size = 17.dp)
                        }
                    }
                }
                if (shortcuts.isNotEmpty()) FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    shortcuts.forEach { id ->
                        val label = if (id == "exam") (if (uk) "Нейроваскулярний огляд" else "Neurovascular exam")
                            else entries[id]?.title?.get(lang) ?: return@forEach
                        OutlinedButton(onClick = { onRelated(id) }, contentPadding = PaddingValues(horizontal = 12.dp)) {
                            OrthoIcon(entries[id]?.icon ?: R.drawable.ic_exam, null, size = 18.dp)
                            Spacer(Modifier.width(6.dp))
                            Text(label, Modifier.weight(1f, fill = false))
                        }
                    }
                }
                if (entry.key in setOf("article:dislocations", "article:distal-radius")) {
                    OutlinedButton(onClick={onRelated("procedure/ketamine")}) {
                        OrthoIcon(R.drawable.ic_exam,null,size=18.dp)
                        Spacer(Modifier.width(6.dp))
                        Text(if (uk) "Кетамін · седація при репозиції" else "Ketamine · sedation for reduction")
                    }
                }
                OutlinedButton(onClick = {
                    onConnections(ReadingMark(scroll.firstVisibleItemIndex, scroll.firstVisibleItemScrollOffset))
                }) {
                    OrthoIcon(R.drawable.ic_library, null, size = 18.dp)
                    Spacer(Modifier.width(6.dp))
                    Text(if (uk) "Дотичні публікації й книжки" else "Related articles and books",
                        Modifier.weight(1f, fill = false))
                }
                val medicationProtocol = medicationProtocolFor(entry.key.removePrefix("article:"))
                OutlinedButton(onClick = { onRelated("meds/p/$medicationProtocol") }) {
                    OrthoIcon(R.drawable.nav_bottom_meds, null, size = 18.dp)
                    Spacer(Modifier.width(6.dp))
                    val linkedTitle = entries["meds/p/$medicationProtocol"]?.title?.get(lang)
                    Text(linkedTitle ?: if (uk) "Протокол" else "Protocol", Modifier.weight(1f, fill = false))
                }
                if (guide.studies.size > 1) {
                    FilledTonalButton(onClick = { jump(guide.parts.indexOfFirst { it is GuideStudy } + 1) }) {
                        OrthoIcon(R.drawable.ic_zoom_in, null, size = 18.dp)
                        Spacer(Modifier.width(6.dp))
                        Text((if (uk) "Клінічні знімки" else "Clinical images") + " · " + guide.studies.size)
                    }
                }
            }
            items(guide.parts, contentType = { when {
                it is GuideStudy -> "study"
                it is GuideSection && it.figure != null -> "illustration"
                else -> "text"
            } }) { section ->
                if (section is GuideStudy) {
                    OrthoCard { StudyPanel(section, lang, pictures, onSource) }
                    return@items
                }
                if (section !is GuideSection) return@items
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(section.title.get(lang), Modifier.semantics { heading() },
                        style = type.titleMedium.copy(fontWeight = FontWeight.SemiBold,
                            fontSize = type.bodyLarge.fontSize * 1.15f, lineHeight = type.bodyLarge.fontSize * 1.5f),
                        color = colors.primary)
                    guideCalculation(entry.key,section.title.en)?.let { id ->
                        ArticleToolButton(listOf(id),uk,onSource)
                    }
                    val annotated = remember(section,lang) { section.annotatedBody(lang) }
                    SelectionContainer { Text(annotated, style = type.bodyLarge.copy(lineHeight = type.bodyLarge.fontSize * 1.63f)) }
                    if (section.evidence.isNotEmpty()) {
                        EvidenceLinks(section.evidence, guide, uk, onSource)
                    }
                    section.figure?.let { figure ->
                        OrthoCard {
                        val illustration = painterResource(figure.drawable)
                        // Null closes the viewer. A negative index opens the unmarked overview.
                        var selection by rememberSaveable(figure.drawable) { mutableStateOf<Int?>(null) }
                        val enlarge = if (uk) "Збільшити схему" else "Enlarge diagram"
                        Row(Modifier.fillMaxWidth().heightIn(min = 48.dp).clip(RoundedCornerShape(12.dp))
                            .clickable(onClickLabel = enlarge) { selection = -1 },
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            Text(figure.title.get(lang), Modifier.weight(1f), style = type.titleSmall)
                            Box(Modifier.size(38.dp).clip(RoundedCornerShape(50)).background(colors.surfaceVariant),
                                contentAlignment = Alignment.Center) {
                                OrthoIcon(R.drawable.ic_zoom_in, null, tint = colors.primary, size = 21.dp)
                            }
                        }
                        Image(illustration, figure.title.get(lang),
                            Modifier.align(Alignment.CenterHorizontally)
                                .widthIn(max = 480.dp).fillMaxWidth()
                                .aspectRatio(illustration.intrinsicSize.width / illustration.intrinsicSize.height)
                                .clip(MaterialTheme.shapes.medium)
                                .clickable(onClickLabel = enlarge) { selection = -1 })
                        PlateKey(figure, lang) { selection = it }
                        selection?.let { start ->
                            StudyViewer(illustration, figure.title.get(lang), uk, figure.drawable, pictures,
                                figure, start) { selection = null }
                        }
                        }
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
                                Text(if (expanded) (if (uk) "Згорнути розбір" else "Collapse discussion")
                                    else (if (uk) "Тактика й обґрунтування" else "Management and rationale"))
                            }
                            if (expanded) {
                                SelectionContainer { Text(example.answer.get(lang), style = type.bodyLarge) }
                                example.evidence.forEach { number ->
                                    val ref = guide.sources.getOrNull(number)
                                    if (ref != null) TextButton(onClick = { onSource(ref.url) },
                                        modifier = Modifier.fillMaxWidth()) {
                                        Text("${number + 1}", color = colors.onSurfaceVariant)
                                        Spacer(Modifier.width(10.dp))
                                        Text(ref.label, Modifier.weight(1f), style = type.bodyMedium)
                                        OrthoIcon(R.drawable.ic_external, null, size = 17.dp)
                                    }
                                }
                            }
                        }
                    }
                }
            }
            item {
                HorizontalDivider()
                Spacer(Modifier.height(12.dp))
                Text(if (uk) "Першоджерела" else "References", style = type.titleMedium)
                Text((if (uk) "Статтю переглянуто " else "Article reviewed ") + displayDate(guide.reviewed),
                    style = type.bodySmall, color = colors.onSurfaceVariant)
            }
            items(guide.sources,contentType={"reference"}) { source ->
                TextButton(onClick = { onSource(source.url) }) {
                    OrthoIcon(R.drawable.ic_external, null, size = OrthoUi.SmallIcon)
                    Spacer(Modifier.width(8.dp))
                    Text("${guide.sources.indexOf(source) + 1} · ${source.label}", modifier = Modifier.weight(1f))
                }
                // Keep the annotation under the exact reference, in the same reader item.
                val review = guide.review
                if (review != null && review.url == source.url) {
                    Column(
                        Modifier.fillMaxWidth().padding(bottom = 12.dp)
                            .background(colors.surfaceVariant, RoundedCornerShape(12.dp)).padding(12.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text((if (uk) "Звірено з джерелом · " else "Checked against source · ") +
                            displayDate(review.date), style = type.labelLarge, color = colors.primary)
                        Text(review.topic.get(lang), style = type.bodyMedium, color = colors.onSurfaceVariant)
                        Text(review.basis.get(lang), style = type.bodySmall, color = colors.onSurfaceVariant)
                    }
                }
                if (source == guide.sources.lastOrNull()) ReportError(lang, entry)
            }
        }
        CompactActions(compactActions, insets, bars, edge, leading = {
            OrthoBack(lang, onBack, embedded = true)
            if (edge.gap == 0.dp) previous()
            contents()
        }, trailing = {
            if (edge.gap > 0.dp) previous()
            next()
            bookmark()
        })
    }
}

@Composable
private fun GalleryPreview(item: GuideDestination) {
    val id = item.image ?: return
    val bounds = Modifier.size(78.dp, 60.dp).clip(RoundedCornerShape(8.dp))
        .background(MaterialTheme.colorScheme.surfaceVariant)
    if (item.plate != null) {
        Image(painterResource(id), null, bounds)
    } else {
        // Decode only a sampled thumbnail, off the UI thread. The viewer still
        // opens the unmodified full study and has its usual zoom and comparison.
        val resources = androidx.compose.ui.platform.LocalResources.current
        val preview by produceState<ImageBitmap?>(null, id, resources) {
            value = withContext(Dispatchers.IO) {
                val options = BitmapFactory.Options().apply { inScaled = false; inSampleSize = 4 }
                BitmapFactory.decodeResource(resources, id, options)?.asImageBitmap()
            }
        }
        val ready = preview
        if (ready == null) Box(bounds) else Image(ready, null, bounds)
    }
}

@Composable
private fun ReaderIndex(labels: List<String>, current: Int, uk: Boolean,
                        guide: Guide, title: LibraryText, pictures: List<PictureOption>,
                        close: () -> Unit, choose: (Int) -> Unit) {
    val colors = MaterialTheme.colorScheme
    val lang = if (uk) "uk" else "en"
    val directory = remember(guide, title) { guide.directory(title) }
    val count = directory.count { it.image != null }
    // Keep free text in memory only, including when the dialog is dismissed.
    var query by remember { mutableStateOf("") }
    var gallery by rememberSaveable { mutableStateOf(false) }
    var preview by rememberSaveable { mutableStateOf<Int?>(null) }
    val matches = remember(directory, query, gallery) { directory.guideMatches(query, gallery) }
    val list = rememberLazyListState(initialFirstVisibleItemIndex = (current - 1).coerceAtLeast(0))
    LaunchedEffect(query, gallery) {
        list.scrollToItem(if (query.isBlank() && !gallery) (current - 1).coerceAtLeast(0) else 0)
    }
    Dialog(onDismissRequest = close, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(Modifier.safeDrawingPadding().padding(12.dp).widthIn(max = 540.dp)
            .fillMaxWidth().fillMaxHeight(.9f), shape = MaterialTheme.shapes.large) {
            Column {
                Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(5.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    Text(if (uk) "Зміст" else "Contents", Modifier.weight(1f),
                        style = MaterialTheme.typography.titleMedium)
                    if (count > 0) OrthoChoiceChip(gallery, { gallery = !gallery }) {
                        Text((if (uk) "Ілюстрації" else "Figures") + " · " + count)
                    }
                    IconButton(onClick = close) {
                        OrthoIcon(R.drawable.ic_close, if (uk) "Закрити" else "Close")
                    }
                }
                Box(Modifier.padding(start = 12.dp, end = 12.dp, bottom = 8.dp)) {
                    OrthoSearchField(query, { query = it }, if (uk) "Пошук у статті" else "Search this guide", lang)
                }
                HorizontalDivider()
                LazyColumn(Modifier.weight(1f), state = list, contentPadding = PaddingValues(6.dp)) {
                    if (matches.isEmpty()) item {
                        Text(if (uk) "Збігів немає" else "No matches", Modifier.padding(12.dp),
                            color = colors.onSurfaceVariant)
                    }
                    items(matches, key = { it.position }) { item ->
                        val index = item.position
                        val active = !gallery && index == current
                        Row(Modifier.fillMaxWidth().clip(MaterialTheme.shapes.medium)
                            .background(if (active) colors.primaryContainer else Color.Transparent)
                            .semantics { selected = active }.clickable(role = Role.Button) {
                                if (gallery) preview = index else choose(index)
                            }.heightIn(min = 48.dp).padding(horizontal = 12.dp, vertical = 10.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            if (gallery) GalleryPreview(item)
                            else if (index == 0) OrthoIcon(R.drawable.ic_up, null, tint = colors.primary)
                            else Text(index.toString().padStart(2, '0'),
                                color = colors.primary, style = MaterialTheme.typography.labelLarge)
                            val label = if (gallery) item.imageTitle?.get(lang) else null
                            Text(label ?: labels[index], modifier = Modifier.weight(1f), style = MaterialTheme.typography.bodyLarge,
                                fontWeight = if (active) FontWeight.SemiBold else FontWeight.Normal)
                            if (gallery) OrthoIcon(R.drawable.ic_zoom_in, null, tint = colors.primary, size = 18.dp)
                        }
                    }
                }
            }
        }
        val selectedImage = preview?.let { directory.getOrNull(it) }
        if (selectedImage?.image != null) {
            val id = selectedImage.image
            StudyViewer(painterResource(id), selectedImage.imageTitle?.get(lang).orEmpty(),
                uk, id, pictures, selectedImage.plate) { preview = null }
        }
    }
}

@Composable
private fun PlateKey(figure: GuidePlate, lang: String, active: Int = -1, choose: (Int) -> Unit) {
    val type = MaterialTheme.typography
    val colors = MaterialTheme.colorScheme
    figure.legend.forEachIndexed { i, label ->
        val current = active == i
        val action = if (lang == "uk") "Показати на схемі" else "Show on diagram"
        Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp))
            .background(if (current) colors.primaryContainer else Color.Transparent)
            .clickable(onClickLabel = action) { choose(i) }.semantics { selected = current }
            .heightIn(min = 48.dp).padding(horizontal = 8.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Box(Modifier.sizeIn(minWidth = 30.dp, minHeight = 30.dp)
                .background(if (current) colors.primary else colors.surfaceVariant, RoundedCornerShape(50))
                .padding(horizontal = 4.dp), contentAlignment = Alignment.Center) {
                Text((i + 1).toString(), color = if (current) colors.onPrimary else colors.primary,
                    style = type.titleSmall)
            }
            Text(label.get(lang), Modifier.weight(1f), style = type.bodyMedium,
                color = if (current) colors.onPrimaryContainer else colors.onSurface)
        }
    }
    Text(figure.alt.get(lang), color = colors.onSurfaceVariant, style = type.bodyMedium)
}

@Composable
private fun StudyPanel(study: GuideStudy, lang: String, pictures: List<PictureOption>, onSource: (String) -> Unit) {
    val uk = lang == "uk"
    val type = MaterialTheme.typography
    val painter = painterResource(study.drawable)
    var open by rememberSaveable(study.drawable) { mutableStateOf(false) }
    val enlarge = if (uk) "Збільшити знімок" else "Enlarge image"
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Text(study.title.get(lang), Modifier.semantics { heading() }, style = type.titleMedium,
            color = MaterialTheme.colorScheme.primary)
        Image(painter, study.technique.get(lang),
            Modifier.align(Alignment.CenterHorizontally).widthIn(max = 560.dp).fillMaxWidth()
                .aspectRatio(painter.intrinsicSize.width / painter.intrinsicSize.height)
                .clickable(onClickLabel = enlarge) { open = true })
        TextButton(onClick = { open = true }) { Text(enlarge) }
        SelectionContainer {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(if (study.operative) (if (uk) "Етап" else "Stage")
                    else (if (uk) "Техніка" else "Technique"), style = type.titleSmall)
                Text(study.technique.get(lang), style = type.bodyLarge)
                Text(if (study.operative) (if (uk) "Орієнтири" else "Landmarks")
                    else (if (uk) "Знахідки" else "Findings"), style = type.titleSmall)
                Text(study.findings.get(lang), style = type.bodyLarge)
                Text(if (study.operative) (if (uk) "Контроль втручання" else "Intraoperative checks")
                    else (if (uk) "Висновок" else "Impression"), style = type.titleSmall)
                Text(study.impression.get(lang), style = type.bodyLarge)
            }
        }
        var credits by rememberSaveable(study.drawable) { mutableStateOf(false) }
        TextButton(onClick = { credits = !credits },
            modifier = Modifier.fillMaxWidth().heightIn(min = 48.dp).semantics { selected = credits }) {
            Text(if (uk) "Джерело ілюстрації" else "Image source",
                modifier = Modifier.weight(1f), style = type.labelLarge)
            OrthoIcon(R.drawable.ic_down, null, modifier = Modifier.rotate(if (credits) 180f else 0f))
        }
        if (credits) {
            TextButton(onClick = { onSource(study.source.url) }) { Text(study.source.label) }
            TextButton(onClick = { onSource(study.licence.url) }) { Text(study.licence.label) }
            Text(study.changes.get(lang), style = type.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
    if (open) StudyViewer(painter, study.title.get(lang), uk, study.drawable, pictures) { open = false }
}

@Composable
internal fun BlockViewer(painter: Painter, description: String, uk: Boolean, drawable: Int, dismiss: () -> Unit) {
    StudyViewer(painter, description, uk, drawable, emptyList(), dismiss = dismiss)
}

@Composable
private fun StudyViewer(painter: Painter, description: String, uk: Boolean, drawable: Int,
                        pictures: List<PictureOption>, figure: GuidePlate? = null, initialMarker: Int = -1, dismiss: () -> Unit) {
    Dialog(onDismissRequest = dismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        val lang = if (uk) "uk" else "en"
        val choices = remember(pictures, drawable) { pictures.filter { it.drawable != drawable } }
        var second by rememberSaveable(drawable) { mutableStateOf<Int?>(null) }
        var choosing by rememberSaveable(drawable) { mutableStateOf(false) }
        val comparison = choices.firstOrNull { it.drawable == second }
        val compare = if (uk) "Порівняти" else "Compare"
        val firstZoom = remember(drawable) { PictureZoom() }
        val secondZoom = remember(comparison?.drawable) { PictureZoom() }
        var active by rememberSaveable(drawable) { mutableIntStateOf(initialMarker) }
        var showLabels by rememberSaveable(drawable) { mutableStateOf(initialMarker >= 0) }
        val selectedPoint = if (showLabels && comparison == null) figure?.markers?.getOrNull(active) else null
        val picture: @Composable (Modifier) -> Unit = { modifier ->
            ZoomPane(painter, description, modifier, firstZoom, selectedPoint)
        }
        val labelsPane: @Composable (Modifier) -> Unit = { modifier ->
            if (showLabels && figure != null) {
                Column(modifier.verticalScroll(rememberScrollState()).padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(description, style = MaterialTheme.typography.titleSmall)
                    PlateKey(figure, lang, active) { index ->
                        active = if (active == index) -1 else index
                        firstZoom.reset()
                    }
                }
            }
        }
        if (choosing) Dialog(onDismissRequest = { choosing = false }) {
            Surface(shape = MaterialTheme.shapes.large) {
                Column(Modifier.fillMaxWidth().heightIn(max = 600.dp).padding(14.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(compare, Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
                        IconButton(onClick = { choosing = false }) {
                            OrthoIcon(R.drawable.ic_close, if (uk) "Закрити" else "Close")
                        }
                    }
                    LazyColumn(Modifier.weight(1f, fill = false)) {
                        items(choices, key = { it.drawable }) { option ->
                            TextButton(onClick = {
                                second = option.drawable
                                showLabels = false
                                choosing = false
                                firstZoom.reset()
                            }, modifier = Modifier.fillMaxWidth()) {
                                Column(Modifier.fillMaxWidth()) {
                                    Text(option.title.get(lang))
                                    Text(option.guide.get(lang), style = MaterialTheme.typography.bodySmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant)
                                }
                            }
                        }
                    }
                }
            }
        }
        Surface(Modifier.fillMaxSize()) {
            Column(Modifier.safeDrawingPadding()) {
                HandedRow(Modifier.fillMaxWidth().padding(horizontal = 8.dp, vertical = 4.dp),
                    Arrangement.SpaceBetween) {
                    ZoomButton(firstZoom, uk, description, selectedPoint)
                    if (choices.isNotEmpty()) IconToggleButton(checked = comparison != null, onCheckedChange = {
                        if (it) choosing = true else second = null
                        firstZoom.reset()
                    }) {
                        OrthoIcon(R.drawable.ic_compare, if (comparison == null) compare
                            else if (uk) "Одне зображення" else "Single image")
                    }
                    if (comparison != null) ZoomButton(secondZoom, uk, comparison.title.get(lang))
                    if (figure != null && comparison == null) FilledTonalButton(onClick = {
                        showLabels = !showLabels
                        firstZoom.reset()
                    }, modifier = Modifier.weight(1f, fill = false).semantics { selected = showLabels }) {
                        Text(if (uk) "Підписи" else "Labels")
                    }
                    IconButton(onClick = dismiss) {
                        OrthoIcon(R.drawable.ic_close, if (uk) "Закрити" else "Close")
                    }
                }
                BoxWithConstraints(Modifier.fillMaxWidth().weight(1f)) {
                    if (comparison != null) {
                        Row(Modifier.fillMaxSize().background(Color.Black), horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                            Column(Modifier.weight(1f).fillMaxHeight()) {
                                PictureTitle(description)
                                key(comparison.drawable) { picture(Modifier.weight(1f).fillMaxWidth()) }
                            }
                            Column(Modifier.weight(1f).fillMaxHeight()) {
                                PictureTitle(comparison.title.get(lang)) { choosing = true }
                                key(comparison.drawable) {
                                    ZoomPane(painterResource(comparison.drawable), comparison.title.get(lang),
                                        Modifier.weight(1f).fillMaxWidth(), secondZoom)
                                }
                            }
                        }
                    } else if (maxWidth > maxHeight && maxWidth >= 540.dp) {
                        Row(Modifier.fillMaxSize()) {
                            picture(Modifier.weight(1f).fillMaxHeight())
                            labelsPane(Modifier.weight(.68f).fillMaxHeight())
                        }
                    } else {
                        Column(Modifier.fillMaxSize()) {
                            picture(Modifier.fillMaxWidth().weight(1f))
                            labelsPane(Modifier.fillMaxWidth().weight(.55f, fill = false))
                        }
                    }
                }
            }
        }
    }
}

private data class PictureOption(val drawable: Int, val title: LibraryText, val guide: LibraryText)

private fun pictureOptions(guides: List<LibraryItem>, current: String) =
    guides.sortedBy { it.key != current }.flatMap { entry ->
        val guide = entry.guide ?: return@flatMap emptyList()
        guide.parts.mapNotNull { part ->
            when (part) {
                is GuideStudy -> PictureOption(part.drawable, part.title, entry.title)
                is GuideSection -> part.figure?.let { PictureOption(it.drawable, it.title, entry.title) }
            }
        }
    }.distinctBy { it.drawable }

@Composable
private fun PictureTitle(text: String, change: (() -> Unit)? = null) {
    Row(Modifier.fillMaxWidth().height(60.dp).background(MaterialTheme.colorScheme.surface)
        .then(if (change == null) Modifier else Modifier.clickable(onClick = change)).padding(horizontal = 6.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Text(text, Modifier.weight(1f), maxLines = 2, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis,
            style = MaterialTheme.typography.bodySmall)
        if (change != null) OrthoIcon(R.drawable.ic_down, null)
    }
}

// Gesture updates go straight to the graphics layer. Keep both transformations
// independent and avoid invalidating the rest of the dialog on every pan.
private class PictureZoom {
    var scale by mutableFloatStateOf(1f)
    var pan by mutableStateOf(Offset.Zero)
    var viewport = IntSize.Zero
    var fitted = Size.Zero
    fun reset() { scale = 1f; pan = Offset.Zero }
}

// Centre the chosen number at 2×, clamping at image edges and ignoring letterboxing.
internal fun landmarkPan(point: Offset, fitted: Size, viewport: IntSize): Offset {
    fun axis(fraction: Float, extent: Float, window: Int): Float {
        val limit = (extent - window / 2f).coerceAtLeast(0f)
        return ((.5f - fraction) * 2f * extent).coerceIn(-limit, limit)
    }
    return Offset(axis(point.x, fitted.width, viewport.width), axis(point.y, fitted.height, viewport.height))
}

@Composable
private fun ZoomButton(state: PictureZoom, uk: Boolean, title: String, marker: Offset? = null) {
    val enlarged by remember(state) { derivedStateOf { state.scale > 1f } }
    val action = if (enlarged) (if (uk) "Умістити" else "Fit") else (if (uk) "Збільшити 2×" else "Zoom 2×")
    IconButton(onClick = {
        if (enlarged) state.reset() else {
            state.scale = 2f
            state.pan = marker?.let { landmarkPan(it, state.fitted, state.viewport) } ?: Offset.Zero
        }
    }) {
        OrthoIcon(if (enlarged) R.drawable.ic_exit_fullscreen else R.drawable.ic_zoom_in, "$action · $title")
    }
}

@Composable
private fun ZoomPane(painter: Painter, description: String, modifier: Modifier, state: PictureZoom, marker: Offset? = null) {
    val image = painter.intrinsicSize
    fun transform(centre: Offset, movement: Offset, factor: Float, width: Int, height: Int) {
        if (width <= 0 || height <= 0 || image.width <= 0 || image.height <= 0) return
        val next = (state.scale * factor).coerceIn(1f, 5f)
        val anchor = centre - Offset(width / 2f, height / 2f)
        val requested = anchor + (state.pan - anchor) * (next / state.scale) + movement
        val fit = minOf(width / image.width, height / image.height)
        val x = ((image.width * fit * next - width) / 2f).coerceAtLeast(0f)
        val y = ((image.height * fit * next - height) / 2f).coerceAtLeast(0f)
        state.scale = next
        state.pan = Offset(requested.x.coerceIn(-x, x), requested.y.coerceIn(-y, y))
    }
    Box(modifier.background(Color.Black).clipToBounds()
        .onSizeChanged { bounds ->
            if (bounds != state.viewport) state.reset()
            state.viewport = bounds
            state.fitted = image * minOf(bounds.width / image.width, bounds.height / image.height)
        }
        .pointerInput(painter, state) {
            detectTapGestures(onDoubleTap = { point ->
                transform(point, Offset.Zero, if (state.scale > 1f) 1f / state.scale else 2f, size.width, size.height)
            })
        }
        .pointerInput(painter, state) {
            detectTransformGestures { centre, movement, factor, _ ->
                transform(centre, movement, factor, size.width, size.height)
            }
        }) {
        Image(painter, description, Modifier.fillMaxSize().graphicsLayer {
            scaleX = state.scale
            scaleY = state.scale
            translationX = state.pan.x
            translationY = state.pan.y
        }.drawWithContent {
            drawContent()
            // ContentScale.Fit letterboxes the vector. Draw inside the transformed layer.
            if (marker != null) {
                val fit = minOf(size.width / image.width, size.height / image.height)
                val width = image.width * fit
                val height = image.height * fit
                val point = center + Offset((marker.x - .5f) * width, (marker.y - .5f) * height)
                drawCircle(Color(0xFF0B3242), width * .047f, point, style = Stroke(width * .014f))
                drawCircle(Color(0xFFFFB940), width * .047f, point, style = Stroke(width * .009f))
            }
        })
    }
}


private val connectionsKeywords = normalizeLibraryText(
    "сайт статті книжки книги бібліотека словники розділи кемпбелл Кемпбел АО " +
        "website articles books library chapters glossary dictionaries dictionary Campbell AO"
)

// A directory keyword opens the full catalogue. Actual matching text keeps
// the local query intact. Home search never sends text to a web provider.
internal fun connectionSearch(query: String, guides: List<LibraryItem>, catalog: ConnectionData?): String? {
    if (query.isBlank()) return null
    val search = CatalogSearch(query)
    if (search.directory) return ""
    if (guides.any { search.matches(it.titleIndex) } || catalog?.items?.any { search.matches(it.index) } == true)
        return query
    return if (search.matches(connectionsKeywords)) "" else null
}

@Composable
internal fun ConnectionsLaunch(lang: String, open: () -> Unit) {
    val uk = lang == "uk"
    OrthoListRow(R.drawable.ic_library,
        if (uk) "Статті й книжки" else "Articles and books",
        if (uk) "Теми, сторінки й офлайн-словники" else "Topics, pages and offline dictionaries",
        onClick = open)
}
