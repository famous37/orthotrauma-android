package com.drshlemko.orthotrauma

/** FRI consensus with the 2020 update (McNally et al., Figure 1).
 * No number of suggestive findings is confirmatory.
 */
internal object FractureInfection {
    private val fields = listOf(
        InfectionField(
            "Нориця або розходження країв рани зі сполученням із кісткою чи імплантатом",
            "Fistula, sinus or wound breakdown communicating with bone or implant"
        ),
        InfectionField(
            "Гнійні виділення з рани або гній у ділянці перелому під час операції",
            "Purulent wound drainage or pus at the fracture site during surgery"
        ),
        InfectionField(
            "Посіви з глибоких тканин або імплантата. Не враховуйте поверхневих мазків і мазків із нориці.",
            "Deep tissue or implant cultures. Exclude superficial and sinus swabs.",
            listOf(
                InfectionOption("pair",
                    "Фенотипово однакові мікроорганізми у ≥2 окремих зразках",
                    "Phenotypically indistinguishable organisms in ≥2 separate specimens"),
                InfectionOption("single",
                    "Збудник в окремому зразку без збігу в іншому",
                    "Pathogen isolated without a matching second specimen"),
                InfectionOption("sonicate",
                    "Лише один позитивний посів рідини після сонікації, >50 КУО/мл",
                    "Single positive sonication fluid culture only, >50 CFU/mL"),
                InfectionOption("n", "Росту немає", "No growth"),
                InfectionOption("u",
                    "Не досліджено, результат невідомий або непридатний для оцінки",
                    "Not tested, pending or uninterpretable")
            )
        ),
        InfectionField(
            "Мікроорганізми в глибоких тканинах при гістологічному дослідженні зі спеціальним забарвленням",
            "Microorganisms demonstrated by special stains on deep tissue histology"
        ),
        InfectionField(
            "На час узяття тканини для гістології минуло понад 8 тижнів від перелому",
            "Tissue for histology obtained more than 8 weeks after the fracture"
        ),
        InfectionField(
            "У глибоких тканинах у середньому >5 нейтрофілів у полі зору (×400)",
            "Mean >5 neutrophils per high-power field (×400) in deep tissue"
        ),
        InfectionField(
            "Почервоніння, набряк, місцеве тепло, новий чи наростальний біль або біль без навантаження",
            "Redness, swelling, local warmth or pain that is new, increasing or present without loading"
        ),
        InfectionField(
            "Температура в ротовій порожнині ≥38,3 °C",
            "Oral temperature ≥38.3 °C"
        ),
        InfectionField(
            "Після перших кількох днів від операції виділення з рани тривають, посилюються або з’являються вперше без іншої очевидної причини",
            "Persistent, increasing or new wound drainage beyond the first few postoperative days without another clear cause"
        ),
        InfectionField(
            "Новий випіт у суміжному суглобі",
            "New effusion in the adjacent joint"
        ),
        InfectionField(
            "Підвищення С-реактивного білка, ШОЕ або кількости лейкоцитів у крові",
            "Elevated blood CRP, ESR or white cell count"
        ),
        InfectionField(
            "Підозрілі ознаки на знимках або при радіонуклідному дослідженні, зокрема остеоліз, розхитування імплантата, секвестр чи незрощення",
            "Suspicious radiological or nuclear imaging findings, e.g. osteolysis, implant loosening, sequestrum or non-union"
        )
    )

    val form = InfectionForm(
        id = "fri-criteria",
        title = "FRI",
        uk = "Інфекція, пов’язана з переломом · консенсус 2020",
        en = "Fracture-related infection · 2020 consensus update",
        fields = fields,
        noteUk = "Для ділянки перелому з фіксацією або без неї. Для ендопротеза застосуйте критерії PJI. " +
            "Для посіву бажано взяти щонайменше 5 глибоких зразків окремими інструментами. " +
            "Якщо даних немає, позначте їх як невідомі. Нормальні маркери запалення не виключають FRI.",
        noteEn = "For a fracture site with or without fixation. Use PJI criteria for a joint prosthesis. " +
            "Ideally collect at least five deep culture specimens with separate instruments. " +
            "Mark unavailable findings as unknown. Normal inflammatory markers do not exclude FRI.",
        sources = listOf(
            "Metsemakers et al. · FRI consensus (2018)" to "https://pubmed.ncbi.nlm.nih.gov/28867644/",
            "Govaert et al. · FRI Consensus Group (2020)" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC6903359/",
            "McNally et al. · Fig. 1 (2020)" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC7608516/",
            "Morgenstern et al. · Quantitative histology (2018)" to "https://pubmed.ncbi.nlm.nih.gov/29954215/"
        ),
        evaluate = ::evaluate
    )

    private fun evaluate(v: List<String>): InfectionFinding {
        val confirmed = buildList {
            if (v[0] == "y") add(0)
            if (v[1] == "y") add(1)
            if (v[2] == "pair") add(2)
            if (v[3] == "y") add(3)
            // Timing refers to the fracture, not the most recent fixation.
            if (v[4] == "y" && v[5] == "y") add(5)
        }
        val suggestive = buildList {
            if (v[2] == "single" || v[2] == "sonicate") add(2)
            for (i in 6..11) if (v[i] == "y") add(i)
        }
        val finding = when {
            confirmed.isNotEmpty() -> InfectionFinding(
                "confirmed", "FRI підтверджено за критеріями", "FRI confirmed by criteria",
                "Досить одного підтверджувального критерію. Результат не визначає лікування.",
                "One confirmatory criterion is sufficient. The result does not determine treatment.",
                confirmed
            )
            suggestive.isNotEmpty() -> InfectionFinding(
                "suggestive", "Є підстави підозрювати FRI", "Findings suggest FRI",
                "Потрібне подальше обстеження. Навіть кілька таких ознак не підтверджують FRI.",
                "Further investigation is needed. Even multiple suggestive findings do not establish FRI.",
                suggestive
            )
            "u" in v -> InfectionFinding(
                "incomplete", "Даних недостатньо", "Insufficient information",
                "Наявні дані не підтверджують і не виключають FRI.",
                "The available findings neither establish nor exclude FRI."
            )
            else -> InfectionFinding(
                "none", "Критерії FRI не виконано", "FRI criteria not met",
                "FRI не виключено. Якщо підозра зберігається, потрібне подальше обстеження.",
                "FRI is not excluded. Investigate further if clinical suspicion persists."
            )
        }
        var uk = finding.detailsUk
        var en = finding.detailsEn
        if (v[5] == "y") {
            uk += if (v[4] == "y") " Кількість нейтрофілів ураховано, бо від перелому минуло понад 8 тижнів."
                else " Кількість нейтрофілів не враховано. Цей критерій чинний лише понад 8 тижнів після перелому."
            en += if (v[4] == "y") " The neutrophil count applies because sampling was more than 8 weeks after the fracture."
                else " The neutrophil count was disregarded. It applies only more than 8 weeks after the fracture."
        }
        if (v[2] == "sonicate") {
            uk += " Такий посів після сонікації вагомо свідчить на користь інфекції, особливо для S. aureus. Потрібна фахова оцінка."
            en += " This sonication result strongly suggests infection, especially with S. aureus. Seek specialist interpretation."
        }
        return finding.copy(detailsUk = uk, detailsEn = en)
    }
}
