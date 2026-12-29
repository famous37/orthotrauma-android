package com.drshlemko.orthotrauma

/**
 * Parvizi et al., J Arthroplasty 2018, Fig. 1 and Table 4 (chronic column).
 * This is the published, validated definition, not its subsequent ICM revision.
 * The paired markers occupy one field each, so the OR groups cannot double count.
 */
internal object PeriprostheticInfection {
    private val alternatives = listOf(
        InfectionOption("y", "Хоч один відповідає критерію", "At least one meets its criterion"),
        InfectionOption("n", "Обидва перевірено, жоден не відповідає", "Both tested, neither meets its criterion"),
        InfectionOption("u", "Немає позитивного, дані неповні", "No positive result, data incomplete")
    )

    private val fields = listOf(
        InfectionField(
            "Дорослий, підозра на хронічну інфекцію ендопротеза кульшового чи колінного суглоба, понад 90 діб після операції",
            "Adult with suspected chronic hip or knee prosthetic joint infection, more than 90 days after surgery"),
        InfectionField(
            "Нориця зі сполученням із суглобом або видимий через рану ендопротез",
            "Sinus communicating with the joint or prosthesis visible through the wound"),
        InfectionField(
            "Той самий мікроорганізм у посівах щонайменше двох окремих перипротезних зразків",
            "Same organism cultured from at least two separate periprosthetic specimens"),
        InfectionField("Етап оцінювання", "Assessment stage", listOf(
            InfectionOption("pre", "До операції", "Preoperative"),
            InfectionOption("or", "З операційними даними", "Including operative findings"),
            InfectionOption("dry", "З операційними даними після сухої пункції", "Including operative findings after a dry tap"),
            InfectionOption("u", "Етап невідомий", "Stage unknown"))),
        InfectionField(
            "Сироватка · СРБ >10 мг/л або D-димер >860 нг/мл FEU (+2)",
            "Serum · CRP >10 mg/L or D-dimer >860 ng/mL FEU (+2)", alternatives),
        InfectionField("Кров · ШОЕ >30 мм/год (+1)", "Blood · ESR >30 mm/h (+1)"),
        InfectionField(
            "Синовіяльна рідина · лейкоцити >3000/мкл або лейкоцитарна естераза ++ (+3)",
            "Synovial fluid · WBC >3000/µL or leucocyte esterase ++ (+3)", alternatives),
        InfectionField(
            "Синовіяльна рідина · α-дефензин, відношення сиґналу до порога >1 (+3)",
            "Synovial fluid · α-defensin signal-to-cutoff ratio >1 (+3)"),
        InfectionField("Синовіяльна рідина · нейтрофіли >80 % (+2)", "Synovial fluid · PMN >80% (+2)"),
        InfectionField("Синовіяльна рідина · СРБ >6,9 мг/л (+1)", "Synovial fluid · CRP >6.9 mg/L (+1)"),
        InfectionField(
            "Операція · гістологічно підтверджене гостре запалення перипротезної тканини (+3)",
            "Operative · histology positive for acute inflammation in periprosthetic tissue (+3)"),
        InfectionField(
            "Операція · видимий гній навколо ендопротеза без іншого пояснення (+3)",
            "Operative · gross periprosthetic purulence without another explanation (+3)"),
        InfectionField("Операція · один позитивний посів (+2)", "Operative · single positive culture (+2)")
    )

    val form = InfectionForm(
        "pji", "PJI · Parvizi 2018",
        "Перипротезна інфекція кульшового й колінного суглобів",
        "Hip and knee periprosthetic joint infection",
        fields,
        "Ориґінальна шкала Parvizi 2018 для хронічної інфекції. Парні показники дають бали лише раз. Після сухої пункції враховано кров та операційні дані. Для D-димеру перевірте метод і одиниці FEU. Значення DDU не підставляйте. Реакція тканин на імплантат, кристалічна артропатія та повільний ріст збудника можуть спотворити оцінку.",
        "Original Parvizi 2018 score for chronic infection. Each pair of alternative markers scores only once. After a dry tap only blood and operative findings contribute. Verify D-dimer assay and FEU units. Do not enter DDU values. Adverse local tissue reactions, crystal arthropathy and slow-growing organisms can confound classification.",
        listOf(
            "Parvizi et al. · 2018 · Fig. 1, Table 4" to "https://doi.org/10.1016/j.arth.2018.02.078",
            "PubMed · PMID 29551303" to "https://pubmed.ncbi.nlm.nih.gov/29551303/",
            "Shohat & Parvizi · 2020 · FEU" to "https://doi.org/10.1016/j.arth.2020.05.003",
            "D-dimer · assay variability" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC7451938/"
        ),
        ::evaluate
    )

    private val weights = listOf(2, 1, 3, 3, 2, 1, 3, 3, 2)

    private fun incomplete(uk: String, en: String) = InfectionFinding(
        "incomplete", "PJI · недостатньо даних", "PJI · insufficient data", uk, en
    )

    private fun evaluate(v: List<String>): InfectionFinding {
        if (v[0] != "y") return InfectionFinding(
            "scope", "PJI · поза межами оцінювання", "PJI · outside scope",
            "Не підтверджено умов застосування хронічних порогів. Для гострої інфекції ця форма непридатна.",
            "Eligibility for chronic thresholds is unconfirmed. This form does not apply to acute infection."
        )
        val major = (1..2).filter { v[it] == "y" }
        if (major.isNotEmpty()) return InfectionFinding(
            "confirmed", "PJI · великий критерій виконано", "PJI · major criterion met",
            "Для відповідности визначенню Parvizi 2018 достатньо одного великого критерію. Бали не потрібні.",
            "One major criterion satisfies the Parvizi 2018 definition. No point score is needed.", major
        )

        val pre = v[3] == "pre"
        val dry = v[3] == "dry"
        if (v[3] == "u") return incomplete(
            "Уточніть, чи доступні операційні дані.", "Specify whether operative findings are available."
        )
        if (pre && (10..12).any { v[it] != "u" }) return incomplete(
            "До операції позначте всі три операційні критерії як невідомі або змініть етап.",
            "Mark all three operative criteria as unknown before surgery or change the assessment stage."
        )
        if (dry && (6..9).any { v[it] != "u" }) return incomplete(
            "Після сухої пункції позначте всі синовіяльні тести як невідомі. За наявности аспірату змініть етап.",
            "Mark all synovial tests as unknown after a dry tap. If fluid was obtained, change the stage."
        )

        // A lower bound reaching six is sufficient. Never assign zero to a missing test.
        val before = if (dry) 4..5 else 4..9
        val preMatches = before.filter { v[it] == "y" }
        val preScore = preMatches.sumOf { weights[it - 4] }
        val includeOp = !pre && (dry || preScore in 2..5)
        if (!pre && !dry && preScore < 2) return incomplete(
            "Сумарний підрахунок передбачено для передопераційних 2–5 балів або сухої пункції. Перевірте відсутні дані та етап.",
            "Combined scoring requires a preoperative score of 2–5 or a dry tap. Check missing data and stage."
        )
        val operativeMatches = if (includeOp) (10..12).filter { v[it] == "y" } else emptyList()
        val matched = preMatches + operativeMatches
        val opScore = operativeMatches.sumOf { weights[it - 4] }
        val total = preScore + opScore
        val missingTests = before.any { v[it] == "u" } || (includeOp && (10..12).any { v[it] == "u" })
        val lowerBound = if (missingTests) "≥" else ""
        val scoreText = when {
            missingTests -> "$lowerBound$total"
            includeOp -> "$preScore + $opScore = $total"
            else -> total.toString()
        }
        val lineUk = when {
            dry -> "Суха пункція. Кров і операційні дані · $scoreText. Синовіяльних даних немає."
            includeOp -> "До операції й під час неї · $scoreText."
            else -> "До операції · $scoreText."
        }
        val lineEn = when {
            dry -> "Dry tap. Blood and operative findings · $scoreText. No synovial results."
            includeOp -> "Preoperative and operative · $scoreText."
            else -> "Preoperative · $scoreText."
        }
        if (total >= 6) return InfectionFinding(
            "confirmed", "PJI · бальне визначення виконано", "PJI · score criterion met",
            "$lineUk Досягнуто порога 6 балів за Parvizi 2018.",
            "$lineEn The Parvizi 2018 threshold of 6 points is met.", matched
        )
        if (missingTests || v[1] == "u" || v[2] == "u") return InfectionFinding(
            "incomplete", "PJI · недостатньо даних", "PJI · insufficient data",
            "Не всі потрібні критерії оцінено. Невідомі результати не дають підстав виключити інфекцію.",
            "Required criteria are missing. Unknown findings cannot rule out infection.", matched
        )
        if (!includeOp && total >= 2) return InfectionFinding(
            "possible", "PJI · можлива інфекція", "PJI · possible infection",
            "$lineUk За 2–5 балів остаточна класифікація потребує операційних даних.",
            "$lineEn A score of 2–5 requires operative findings for final classification.", matched
        )
        if (includeOp && total >= 4) return InfectionFinding(
            "inconclusive", "PJI · невизначений результат", "PJI · inconclusive",
            "$lineUk Сумарні 4–5 балів не дають однозначної відповіді.",
            "$lineEn A combined score of 4–5 is inconclusive.", matched
        )
        return InfectionFinding(
            "below", "PJI · порога не досягнуто", "PJI · below threshold",
            "$lineUk Критерії Parvizi 2018 не виконано. Низький бал сам по собі не виключає інфекції.",
            "$lineEn Parvizi 2018 criteria are not met. A low score alone cannot exclude infection.", matched
        )
    }
}
