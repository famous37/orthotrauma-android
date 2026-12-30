package com.drshlemko.orthotrauma

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import org.json.JSONObject

// Activity lifetime, including rotation. Only read-only bundled reference data belongs here.
// Keep initialization lazy and off the main thread. Never retain a screen, query or examination.
internal class ReferenceData(app: Application) : AndroidViewModel(app) {
    val search = lazy { readSearchAssist(app) }
    val library = lazy { loadLibrary(app) }
    val medications = lazy {
        app.assets.open("meds/catalog.js").bufferedReader(Charsets.UTF_8).use {
            medicationDirectory(it.readText())
        }
    }
    val atlas = lazy {
        val raw = app.assets.open("atlas.json").bufferedReader(Charsets.UTF_8).use { it.readText() }
        parseAtlas(JSONObject(raw))
    }
}

internal fun <T> Lazy<T>.loadedOrNull(): T? = if (isInitialized()) value else null

private fun medicationSection(key: String, title: LibraryText, subtitle: LibraryText,
                              aliases: List<String>, keywords: String) = LibraryItem(
    key, title, subtitle, normalizeLibraryText("${title.both()} ${aliases.joinToString(" ")} $keywords"),
    aliases = aliases
)

internal val orthoEntry = medicationSection(
    "meds/ortho", LibraryText("Ортопедія і травма", "Orthopaedics & trauma"),
    LibraryText("Невідкладна допомога, операція, відділення", "Emergencies, surgery and ward care"),
    listOf("ортопедія", "травма", "травматологія", "ортопедія та травматологія", "orthopaedics",
        "orthopedics", "orthopaedic trauma", "orthopedic trauma", "ortho", "trauma"),
    "невідкладна допомога операція операційна відділення чергування стаціонар дорослі переломи протоколи " +
        "emergency emergencies surgery ward care on call inpatient adult fractures protocols"
)
internal val diabetesEntry = medicationSection(
    "meds/diabetes", LibraryText("Діабет і стопа", "Diabetes & foot care"),
    LibraryText("Виразка, інфекція, ішемія та глікемія", "Ulcers, infection, ischaemia and glucose"),
    listOf("діабетична стопа", "діабет", "цукровий діабет", "diabetic foot", "diabetes", "цд"),
    "діабетичної стопи iwgdf"
)
internal val medicationSections = listOf(orthoEntry, diabetesEntry)

// These tools are defined in tools.js, separately from the protocol and medicine data.
// Keep their routes searchable without adding more permanent rows to the home screen.
private val scoreLabel = LibraryText("Клінічна шкала", "Clinical score")
private fun doseTool(id: String, uk: String, en: String, subtitle: LibraryText,
                     aliases: List<String>, keywords: String) =
    medicationSection("meds/t/$id", LibraryText(uk, en), subtitle, aliases,
        "$id $keywords калькулятор розрахунок calculator")

internal val medicationSearchTools = listOf(
    medicationSection("meds/t/wells-dvt",
        LibraryText("Wells · тромбоз глибоких вен", "Wells · deep vein thrombosis"), scoreLabel,
        listOf("Wells DVT", "ТГВ", "DVT", "тромбоз глибоких вен"),
        "Веллс Веллса Велс Велса Уеллс Уеллса Уелс Уелса шкала ймовірність венозний тромбоз " +
            "нижніх кінцівок score probability leg deep venous thrombosis"),
    medicationSection("meds/t/wells-pe",
        LibraryText("Wells · тромбоемболія легеневої артерії", "Wells · pulmonary embolism"), scoreLabel,
        listOf("Wells PE", "ТЕЛА", "PE", "тромбоемболія легеневої артерії"),
        "Веллс Веллса Велс Велса Уеллс Уеллса Уелс Уелса шкала ймовірність легенева емболія " +
            "score probability pulmonary thromboembolism"),
    medicationSection("meds/t/trip-cast",
        LibraryText("TRiP(cast) · іммобілізація ноги", "TRiP(cast) · leg immobilisation"), scoreLabel,
        listOf("TRiP(cast)", "TRiP cast", "tripcast", "TRiP"),
        "шкала гіпс ґіпс ортез іммобілізація ризик тромбозу ВТЕ brace immobilization VTE risk score"),
    medicationSection("meds/t/four-ts",
        LibraryText("4Ts · імовірність ГІТ", "4Ts · probability of HIT"), scoreLabel,
        listOf("4Ts", "4T", "4Т", "ГІТ", "HIT", "PF4"),
        "шкала гепарин тромбоцити тромбоцитопенія heparin platelet fall thrombocytopenia score"),
    medicationSection("meds/t/iv-iron",
        LibraryText("Залізо в/в · перша інфузія", "IV iron · first infusion"),
        LibraryText("Потреба в залізі й межа дози", "Iron requirement and infusion limit"),
        listOf("IV iron", "залізо в/в", "залізо в в", "Fe IV"),
        "Hb Fe Ferinject Monofer карбоксимальтоза деризомальтоза анемія розрахунок " +
            "заліза ферінжект монофер anaemia anemia ferric carboxymaltose derisomaltose calculator"),
    medicationSection("meds/t/apfel",
        LibraryText("Apfel · післяопераційна нудота й блювання", "Apfel · postoperative nausea and vomiting"), scoreLabel,
        listOf("Apfel", "Апфель", "Апфеля", "PONV", "ПОНБ", "ПНБ"),
        "шкала ризик блювота після операції score risk post operative nausea vomiting"),
    medicationSection("meds/t/dfi",
        LibraryText("Інфекція стопи · IWGDF/IDSA", "Foot infection · IWGDF/IDSA"),
        LibraryText("Ступінь інфекції", "Infection grade"),
        listOf("IWGDF/IDSA", "DFI", "ступінь інфекції"),
        "діабетична стопа інфекція діабетичної стопи тяжкість класифікація шкала " +
            "diabetic foot infection grade severity classification score SIRS"),
    medicationSection("meds/t/ulcer",
        LibraryText("Площа виразки · 4 тижні", "Ulcer area · 4 weeks"),
        LibraryText("Динаміка загоєння", "Healing progress"),
        listOf("площа виразки", "площа рани", "ulcer area", "wound area"),
        "виразка рана діабетична стопа динаміка загоєння зменшення розміру " +
            "diabetic foot wound healing reduction change size calculator"),
    doseTool("single", "Разова доза за масою", "Single weight-based dose",
        LibraryText("Маса й межа разової дози", "Weight and per-dose limit"),
        listOf("мг/кг разово", "mg/kg per dose"),
        "одна доза маса вага разової дози single dose max maximum weight"),
    doseTool("daily", "Добова доза в дітей", "Paediatric daily dose",
        LibraryText("Дитячі дози за 24 години", "Divided doses over 24 hours"),
        listOf("мг/кг/добу", "mg/kg/day"),
        "педіатрія діти дитяча добова доза pediatric paediatric children divided doses 24h"),
    doseTool("renal", "Кліренс і доза еноксапарину", "Clearance and enoxaparin dose",
        LibraryText("Профілактика після ендопротезування", "Prophylaxis after hip or knee replacement"),
        listOf("еноксапарин кліренс", "enoxaparin CrCl"),
        "renal dose enoxaparin lovenox clexane клексан еноксапарин доза дозування профілактика ендопротезування нирки"),
    doseTool("local", "Лідокаїн без адреналіну", "Plain lidocaine",
        LibraryText("Інфільтраційна анестезія в дорослих", "Adult infiltration anaesthesia"),
        listOf("ліміт лідокаїну", "lidocaine limit"),
        "local anesthesia lignocaine plain максимальна доза лідокаїн інфільтрація місцева анестезія infiltration ceiling maximum"),
    doseTool("infusion", "Швидкість інфузії", "Infusion rate",
        LibraryText("Від мкг/кг/хв до мл/год", "From mcg/kg/min to mL/h"),
        listOf("інфузомат", "infusion pump"),
        "швидкість інфузія мкг кг хв мл год інфузійна помпа mcg kg min ml h hour rate syringe driver"),
    doseTool("dilute", "Розведення розчину", "Solution dilution",
        LibraryText("Початкова й кінцева концентрації", "Stock and target concentrations"),
        listOf("розведення", "dilution"),
        "dilute solution concentration stock diluent C1V1 C2V2 розчинник концентрація розчину мг мл"),
    doseTool("mme", "Морфіновий еквівалент", "Morphine equivalent",
        LibraryText("Добова експозиція перорального опіоїду", "Daily oral opioid exposure"),
        listOf("ММЕ", "MME"),
        "морфін морфіну еквівалент опіоїди опіоїдів morphine equivalent opioid oral OME"),
    doseTool("redose", "Повторна антибіотикопрофілактика", "Antibiotic redosing",
        LibraryText("Час наступної профілактичної дози", "Timing of the next prophylactic dose"),
        listOf("повторна профілактика", "redose"),
        "антибіотики повторне введення антибіотика повторна доза інтраопераційна профілактика antibiotic prophylaxis surgical intraoperative repeat"),
    doseTool("xa", "Перерва в прийомі інгібіторів Xa", "Factor Xa inhibitor interruption",
        LibraryText("Планова операція в дорослих", "Elective adult surgery"),
        listOf("перерва Xa", "DOAC interruption"),
        "апіксабан ривароксабан едоксабан антикоагулянти ПОАК перерва операція Xa DOAC interruption apixaban rivaroxaban edoxaban surgery hold"),
    doseTool("steroid", "Еквіваленти глюкокортикоїдів", "Glucocorticoid equivalence",
        LibraryText("Системна протизапальна дія", "Systemic anti-inflammatory potency"),
        listOf("еквівалент стероїдів", "steroid conversion"),
        "стероїди глюкокортикоїди кортикостероїди перерахунок дози glucocorticoids steroids corticosteroid equivalence conversion")
)

private val medicationId = Regex("[a-z0-9-]+")
internal fun medicationEntry(id: String, title: LibraryText, protocol: Boolean, keywords: String): LibraryItem {
    require(medicationId.matches(id))
    val path = if (protocol) "meds/p/" else "meds/d/"
    val type = if (protocol) LibraryText("Протокол", "Protocol") else LibraryText("Препарат", "Medicine")
    return LibraryItem(path + id, title, type, normalizeLibraryText("$id ${title.both()} $keywords"))
}

// The shared bundle is a single JSON assignment. Never execute it for native search.
// Keep only the names, routes and keywords. The reader owns all doses and bookmarks.
private fun medicationDirectory(source: String): List<LibraryItem> {
    val text = source.trim()
    val prefix = "globalThis.medCatalog="
    require(text.startsWith(prefix) && text.endsWith(';'))
    val data = JSONObject(text.substring(prefix.length, text.length - 1))
    fun entries(key: String, field: String) = data.getJSONArray(key).mapObjects { row ->
        val pair = row.getJSONArray(field)
        medicationEntry(row.getString("id"), LibraryText(pair.getString(0), pair.getString(1)),
            key == "protocols", row.optString("keywords"))
    }
    return medicationSections + entries("protocols", "title") + entries("drugs", "name") + medicationSearchTools
}
