package com.drshlemko.orthotrauma

/** Original TLICS (2005) and SLIC (2007). One pattern per level, never a sum across levels. */
internal object SpineTrauma {
    private val unknown = AssessmentOption("u", "Бракує надійних даних", "Not reliably assessed")
    private val eligibility = listOf(
        AssessmentOption("y", "Так", "Yes"),
        AssessmentOption("n", "Ні", "No"),
        unknown
    )
    private val guideline = "NICE NG41 · 1.5–1.6" to
        "https://www.nice.org.uk/guidance/ng41/chapter/Recommendations"

    // The displayed weight and the weight added to the total come from the same row.
    private class Grade(val code: String, val points: Int, val uk: String, val en: String) {
        fun option() = AssessmentOption(code, "$points · $uk", "$points · $en")
    }
    private class Domain(val uk: String, val en: String, vararg val grades: Grade) {
        fun field() = AssessmentField(uk, en, grades.map { it.option() } + unknown)
    }
    private val compression = Grade("compression", 1, "Компресійний перелом", "Compression fracture")
    private val burst = Grade("burst", 2, "Вибуховий перелом", "Burst fracture")
    private val normal = Grade("intact", 0, "Дефіциту немає", "Neurologically intact")
    private val complete = Grade("complete", 2, "Повне ушкодження спинного мозку", "Complete cord injury")
    private val incomplete = Grade("incomplete", 3, "Неповне ушкодження спинного мозку", "Incomplete cord injury")
    private val intact = Grade("intact", 0, "Цілість збережено", "Intact")
    private val tlDomains = listOf(
        Domain("Найтяжча підтверджена морфологія", "Highest confirmed injury pattern",
            compression, burst,
            Grade("rotation", 3, "Зсув або ротація", "Translation or rotation"),
            Grade("distraction", 4, "Підтверджена дистракція", "Definite distraction")),
        Domain("Задній зв’язковий комплекс (PLC)", "Posterior ligamentous complex (PLC)",
            intact,
            Grade("suspect", 2, "Після обстеження є підозра на розрив", "Disruption suspected after assessment"),
            Grade("disrupted", 3, "Доведений розрив", "Definite disruption")),
        Domain("Неврологічний стан на цьому рівні", "Neurological findings at this level",
            normal, Grade("root", 2, "Ушкодження корінця", "Nerve root injury"),
            Grade("complete", 2, "Повне ушкодження спинного мозку або конуса", "Complete cord or conus injury"),
            Grade("incomplete", 3, "Неповне ушкодження спинного мозку або конуса", "Incomplete cord or conus injury"),
            Grade("cauda", 3, "Ушкодження кінського хвоста", "Cauda equina injury"))
    )
    private val cervicalDomains = listOf(
        Domain("Найтяжча підтверджена морфологія", "Highest confirmed injury pattern",
            Grade("none", 0, "Морфологічних змін не виявлено", "No morphological abnormality"),
            compression, burst,
            Grade("distraction", 3, "Дистракція", "Distraction"),
            Grade("rotation", 4, "Зсув або ротація", "Translation or rotation")),
        Domain("Диско-зв’язковий комплекс (DLC)", "Discoligamentous complex (DLC)",
            intact,
            Grade("suspect", 1, "Після обстеження цілість сумнівна", "Indeterminate after assessment"),
            Grade("disrupted", 2, "Доведений розрив", "Definite disruption")),
        Domain("Неврологічний стан на цьому рівні", "Neurological findings at this level",
            normal, Grade("root", 1, "Ушкодження корінця", "Nerve root injury"), complete, incomplete),
        Domain("Чи зберігається компресія спинного мозку за наявности дефіциту?",
            "Does cord compression persist in the presence of a neurological deficit?",
            Grade("na", 0, "Дефіциту немає, поправка не застосовується", "No deficit, modifier not applicable"),
            Grade("n", 0, "Є дефіцит без тривалої компресії", "Deficit without persistent cord compression"),
            Grade("y", 1, "Є дефіцит і зберігається компресія спинного мозку", "Deficit with persistent cord compression"))
    )

    val tlics = Assessment(
        "tlics", "TLICS", "Травма грудного й поперекового відділів", "Thoracic and lumbar spine trauma",
        listOf(AssessmentField("Гостра травма грудного або поперекового відділу в дорослого?",
            "Acute thoracic or lumbar injury in an adult?", eligibility)) + tlDomains.map { it.field() },
        "Оцініть один рівень. Виберіть лише найтяжчу підтверджену морфологію. Самої підозри на розрив PLC замало, щоб обрати дистракцію.",
        "Assess one level. Select only the highest confirmed pattern. Suspected PLC disruption alone does not establish distraction.",
        "Вибуховий перелом, підозра на розрив PLC, дефіциту немає. 2 + 2 + 0 = 4.",
        "Burst fracture, suspected PLC disruption, no deficit. 2 + 2 + 0 = 4.",
        "За кількох ушкоджень беріть найтяжчий рівень, без додавання балів інших рівнів. Невідомий стан PLC відрізняється від сумнівної цілости після обстеження. Виражений кіфоз, зниження висоти тіла хребця та супутні травми можуть змінити тактику.",
        "Use the most severely injured level without adding scores across levels. An unassessed PLC differs from suspected injury after assessment. Kyphosis, vertebral collapse and associated injuries can alter management.",
        listOf(
            "Vaccaro et al. · TLICS 2005 · Tables 2–4" to
                "https://cumming.ucalgary.ca/sites/default/files/teams/122/education/neurosurgery/spine-8-vaccaro-tlics-spine.pdf#page=4",
            "Lee et al. · 2005" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC2779435/",
            guideline
        )
    ) { v -> score(v, cervical = false) }

    val slic = Assessment(
        "slic", "SLIC", "Субаксіальна травма шиї · C3–C7", "Subaxial cervical trauma · C3–C7",
        listOf(AssessmentField("Гостра травма шийного відділу на рівні C3–C7 у дорослого?",
            "Acute C3–C7 injury in an adult?", eligibility)) + cervicalDomains.map { it.field() },
        "Оцініть один рівень C3–C7. За поєднання кількох типів ушкодження виберіть один із найбільшим балом. Перевірте дані знимків і неврологічного огляду.",
        "Assess one C3–C7 level. If several patterns coexist, use only the highest scoring one. Review imaging and neurological findings together.",
        "Ротаційне зміщення, розрив DLC, дефіциту немає. Поправку не застосовують. 4 + 2 + 0 + 0 = 6.",
        "Rotational displacement, disrupted DLC, no deficit. The modifier does not apply. 4 + 2 + 0 + 0 = 6.",
        "Поправка стосується тривалої компресії спинного мозку за наявности дефіциту. Самої компресії корінця замало. Ізольована зміна сиґналу на МРТ може відповідати сумнівній цілості DLC.",
        "The modifier requires persistent cord compression with neurological deficit. Root compression alone is insufficient. Isolated MRI signal change may leave DLC integrity indeterminate.",
        listOf(
            "Vaccaro et al. · SLIC 2007 · Table 1" to
                "https://www.spinaldeformity.com/Educational/Spine%20Papers/AO%20Fellows%20Reading%20List/Vaccaro%202007.pdf#page=3",
            "SLIC · 2011" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC3032869/",
            "SLICS · 2020 · Table 2" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC7491911/",
            guideline
        )
    ) { v -> score(v, cervical = true) }

    private fun score(v: List<String>, cervical: Boolean): AssessmentReport {
        val domains = if (cervical) cervicalDomains else tlDomains
        val title = if (cervical) "SLIC" else "TLICS"
        fun stop(status: String, uk: String, en: String) = AssessmentReport(
            status, "$title · оцінка недоступна", "$title · score unavailable", uk, en, blocked = true
        )
        if (v.firstOrNull() != "y") return stop("scope",
            "Перевірте вік, гостроту травми й відділ хребта. Умов застосування цієї форми не підтверджено.",
            "Check age, acute presentation and spinal region. Eligibility for this form is unconfirmed.")
        val selected = domains.mapIndexed { i, domain ->
            domain.grades.firstOrNull { it.code == v[i + 1] } ?: return stop("incomplete",
                "Немає надійних даних щодо поля «${domain.uk}». Не прирівнюйте невідоме до норми.",
                "Insufficient information for “${domain.en}”. Do not assume normal findings.")
        }
        val deficit = v[3] != "intact"
        if (cervical && (v[4] == "na") == deficit) return stop("conflict",
            "Узгодьте поправку з оглядом. Без дефіциту оберіть перший варіянт. За дефіциту уточніть, чи зберігається компресія спинного мозку.",
            "Check the modifier against the examination. Without deficit select the first option. With a deficit assess for persistent cord compression.")
        if (cervical && (v[1] == "rotation" || v[1] == "distraction") && v[2] == "intact") {
            // Conservative consistency check in this form, not an extra scoring rule.
            return stop("conflict",
                "Поєднання такого зміщення зі збереженим DLC нетипове. Повторно перевірте знимки й цілість комплексу з хірургом хребта.",
                "This pattern with an intact DLC is unusual. Reassess the imaging and ligament integrity with a spine surgeon.")
        }
        val score = selected.sumOf { it.points }
        val equation = selected.joinToString(" + ") { it.points.toString() } + " = $score"
        val status = if (score <= 3) "low" else if (score == 4) "equivocal" else "high"
        val uk = when (status) {
            "low" -> "Шкала допускає консервативне лікування за умови клінічної стабільности."
            "high" -> "Шкала підтримує розгляд оперативного лікування."
            else -> "Межовий бал. Вибір між консервативним та оперативним лікуванням індивідуальний."
        }
        val en = when (status) {
            "low" -> "The score favours non-operative care if clinically stable."
            "high" -> "The score supports consideration of surgery."
            else -> "Equivocal score. Individualise the decision between non-operative and operative care."
        }
        val labelsUk = selected.joinToString("\n") { "• ${it.uk} · ${it.points}" }
        val labelsEn = selected.joinToString("\n") { "• ${it.en} · ${it.points}" }
        val priorityUk = if (deficit) "Неврологічний дефіцит потребує невідкладної оцінки хірурга хребта незалежно від бала. " else ""
        val priorityEn = if (deficit) "Neurological deficit requires urgent spine review regardless of the score. " else ""
        val result = "$title = $score"
        return AssessmentReport(status, result, result,
            "$equation\n$labelsUk\n$priorityUk$uk Рішення залежить від огляду та знимків.",
            "$equation\n$labelsEn\n$priorityEn$en Base decisions on examination and imaging.")
    }
}
