package com.drshlemko.orthotrauma

/**
 * Secondary prevention after a fragility fracture. NOGG 2024 (UK), sections 4, 7 and 9.
 * The result identifies actions and reasons for review. It is neither a validated
 * additive score nor a probability model. No FRAX inputs or results are sent.
 */
internal object RepeatFracture {
    private val unknown = AssessmentOption("u", "Невідомо", "Unknown")
    private val binary = listOf(AssessmentOption("y", "Так", "Yes"), AssessmentOption("n", "Ні", "No"), unknown)
    private val timing = listOf(
        AssessmentOption("recent", "Упродовж останніх 2 років", "Within the last 2 years"),
        AssessmentOption("old", "Понад 2 роки тому", "More than 2 years ago"),
        AssessmentOption("undated", "Підтверджено, строк невідомий", "Confirmed, timing unknown"),
        AssessmentOption("n", "Такого перелому не було", "No such fracture"),
        unknown
    )
    private val fields = listOf(
        AssessmentField("Жінка після менопавзи або чоловік віком ≥50 років?",
            "Postmenopausal woman or man aged ≥50?", binary),
        AssessmentField("Останній низькоенерґетичний перелом будь-якої локалізації, включно з хребцями",
            "Most recent fragility fracture at any site, including the spine", timing),
        AssessmentField("Останній низькоенерґетичний перелом хребця, включно з підтвердженим на знимках безсимптомним",
            "Most recent vertebral fragility fracture, including an asymptomatic fracture confirmed on imaging", timing),
        AssessmentField("Загалом ≥2 низькоенерґетичні переломи хребців незалежно від давности?",
            "At least 2 vertebral fragility fractures at any time?", binary),
        AssessmentField("T-показник за DXA ≤−3,5? За відсутности DXA виберіть «Невідомо».",
            "DXA T-score ≤−3.5? Select unknown if DXA is unavailable.", binary),
        AssessmentField("Призначено пероральні глюкокортикоїди в дозі, еквівалентній ≥7,5 мг преднізолону на добу впродовж 3 місяців? Врахуйте й запланований курс.",
            "Oral glucocorticoids prescribed at ≥7.5 mg/day prednisolone equivalent over 3 months? Include a planned course.", binary),
        AssessmentField("За клінічною оцінкою є поєднання істотних чинників ризику перелому?",
            "Does clinical review identify multiple significant fracture risk factors?", binary),
        AssessmentField("Попередня фахова оцінка засвідчила дуже високий ризик перелому за чинними місцевими критеріями?",
            "Has a formal assessment identified very high fracture risk under applicable local criteria?", binary)
    )

    val form = Assessment(
        "refracture", "NOGG 2024",
        "Повторний перелом · вторинна профілактика", "Repeat fracture · secondary prevention",
        fields,
        "Після перелому внаслідок малої травми, наприклад падіння з висоти власного зросту. Оцініть потребу в консультації фахівця з остеопорозу. Врахуйте й теперішній перелом.",
        "After a low-energy fracture, for example a fall from standing height, assess the need for osteoporosis specialist review. Include the current fracture.",
        "Перелом хребця 18 місяців тому дає підставу розглянути скерування до фахівця, навіть якщо DXA недоступна.",
        "A vertebral fracture 18 months ago warrants consideration of specialist referral, even without DXA.",
        "Орієнтири NOGG для Великої Британії. Форма не визначає відсотка ризику чи лікування. Для 10-річної ймовірности перелому у віці 40–90 років відкрийте офіційний FRAX® і виберіть відповідну модель країни. Мова інтерфейсу не визначає моделі. Пороги лікування звірте з місцевими настановами.",
        "UK NOGG guidance. This form does not calculate a probability or prescribe treatment. For 10-year probability at ages 40–90, open the official FRAX® calculator and select the appropriate country model independently of the interface language. Use local intervention thresholds.",
        listOf(
            "NOGG 2024 · §4" to "https://www.nogg.org.uk/full-guideline/section-4-intervention-thresholds-and-strategy",
            "NOGG 2024 · §7" to "https://www.nogg.org.uk/full-guideline/section-7-strategies-management-osteoporosis-and-fracture-risk",
            "NOGG 2024 · §9" to "https://www.nogg.org.uk/full-guideline/section-9-models-care-fracture-prevention",
            "WHO · Fragility fractures" to "https://www.who.int/news-room/fact-sheets/detail/fragility-fractures",
            "FRAX® · Українська" to "https://fraxplus.org/uk/calculation-tool",
            "FRAX® · English" to "https://fraxplus.org/en/calculation-tool"
        ),
        ::assess
    )

    private fun assess(v: List<String>): AssessmentReport {
        if (v[0] != "y") return AssessmentReport(
            "scope", "NOGG · поза межами форми", "NOGG · outside scope",
            "Форма стосується жінок після менопавзи та чоловіків віком ≥50 років. В інших випадках потрібна індивідуальна оцінка.",
            "Confirm postmenopausal status in women or age ≥50 in men. Other patients require individual assessment.", true
        )
        val any = v[1]
        val spine = v[2]
        val multiple = v[3] == "y"
        val vertebral = spine in listOf("recent", "old", "undated") || multiple
        if ((any == "n" && vertebral) || (spine == "n" && multiple) || (any == "old" && spine == "recent")) {
            return AssessmentReport(
                "conflict", "NOGG · суперечливі дані", "NOGG · conflicting history",
                "Звірте кількість і давність переломів. Перелом хребця також належить до загального переліку.",
                "Recheck fracture count and timing. The history of fractures at any site includes vertebral fractures.", true
            )
        }
        if (any == "n" || (any == "u" && !vertebral)) return AssessmentReport(
            "scope", "NOGG · перелом не підтверджено", "NOGG · qualifying fracture unconfirmed",
            "Для вторинної профілактики потрібен підтверджений низькоенерґетичний перелом. Оцініть ризик окремо.",
            "This secondary prevention pathway requires a confirmed fragility fracture. Assess risk separately.", true
        )

        val recent = any == "recent" || spine == "recent"
        val urgent = v[5] == "y"
        val markers = buildList {
            if (urgent) add("висока доза глюкокортикоїдів" to "high-dose glucocorticoids")
            if (spine == "recent") add("перелом хребця впродовж 2 років" to "vertebral fracture within 2 years")
            if (multiple) add("≥2 переломи хребців" to "≥2 vertebral fractures")
            if (v[4] == "y") add("T-показник ≤−3,5" to "T-score ≤−3.5")
            if (v[6] == "y") add("поєднання клінічних чинників ризику" to "multiple clinical risk factors")
            if (v[7] == "y") add("раніше визначений дуже високий ризик" to "previously identified very high risk")
        }
        val gaps = buildList {
            if (!recent && any != "old") add("давність останнього перелому" to "time since last fracture")
            if (spine == "u" || (spine == "undated" && any != "old") || (v[3] == "u" && spine != "n"))
                add("переломи хребців" to "vertebral history")
            if (v[4] == "u") add("DXA" to "DXA")
            if (v[5] == "u") add("глюкокортикоїди" to "glucocorticoid exposure")
            if (v[6] == "u") add("інші чинники ризику" to "other risk factors")
            if (v[7] == "u") add("попередня оцінка" to "prior assessment")
        }
        val (status, uk, en) = when {
            urgent -> Triple("urgent", "Термінова консультація фахівця", "Urgent specialist review")
            markers.isNotEmpty() -> Triple("refer", "Розгляньте скерування до фахівця", "Consider specialist referral")
            recent -> Triple("recent", "Підвищений ризик найближчим часом", "Elevated imminent risk")
            gaps.isNotEmpty() -> Triple("incomplete", "Потрібне уточнення даних", "Further assessment needed")
            else -> Triple("prevention", "Вторинна профілактика", "Secondary prevention")
        }
        val detail = buildList {
            if (markers.isNotEmpty()) add(
                "Ознаки можливого дуже високого ризику — " + markers.joinToString { it.first } + "." to
                    "Indicators of possible very high risk — " + markers.joinToString { it.second } + "."
            )
            if (urgent) add("Оцініть захист кісток уже на початку курсу. Не чекайте DXA чи завершення курсу." to
                "Review bone protection at the start of the course. Do not wait for DXA or completion of therapy.")
            if (recent) add("Ризик повторного перелому найвищий відразу після травми й поступово спадає впродовж 2 років." to
                "Repeat fracture risk peaks immediately after the fracture and declines over 2 years.")
            if (gaps.isNotEmpty()) add(
                "Уточніть за можливости — " + gaps.joinToString { it.first } + "." to
                    "Clarify where possible — " + gaps.joinToString { it.second } + "."
            )
            if (markers.isEmpty()) add("Відсутність підтверджених ознак дуже високого ризику не означає низького ризику." to
                "Lack of confirmed very-high-risk indicators does not establish low risk.")
            if (recent) add("За NOGG почніть вторинну профілактику якнайшвидше, щонайпізніше через 16 тижнів після перелому. Якщо строк минув, дійте тепер." to
                "Start secondary prevention promptly and by 16 weeks after fracture under NOGG guidance. If overdue, act now.")
            else add("Організуйте вторинну профілактику якнайшвидше." to "Arrange secondary prevention promptly.")
            add("Оцініть ризик падінь, вторинні причини остеопорозу та потребу в DXA." to
                "Assess falls risk, secondary causes of osteoporosis and the need for DXA.")
        }
        return AssessmentReport(status, "NOGG · $uk", "NOGG · $en",
            detail.joinToString("\n") { it.first }, detail.joinToString("\n") { it.second })
    }
}
