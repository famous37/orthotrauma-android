package com.drshlemko.orthotrauma

/**
 * EBJIS 2021, Fig. 1 including footnotes a–j. The three EBJIS levels are
 * distinct from app states "outside" and "indeterminate". No score or sum.
 * d = optional test not done, u = unknown, pending or uninterpretable.
 */
internal object Ebjis {
    private val unknown = InfectionOption("u", "Невідомо або результат ненадійний", "Unknown or unreliable")
    private val omitted = InfectionOption("d", "Не досліджували", "Not performed")
    private val negative = InfectionOption("n", "Негативний", "Negative")
    private fun range(code: String, label: String) = InfectionOption(code, label, label)

    private val items = listOf(
        InfectionField("Підозра на інфекцію ендопротеза кульшового чи колінного суглоба?",
            "Suspected infection of a hip or knee replacement?"),
        InfectionField("Нориця з доведеним сполученням із суглобом або оголений ендопротез?",
            "Sinus shown to reach the joint, or exposed implant?"),
        InfectionField("Ранній післяопераційний період, перипротезний перелом, металоз, місцева реакція на імплантат, кристалічна артропатія чи активний запальний артрит?",
            "Early postoperative phase, periprosthetic fracture, metallosis, adverse local tissue reaction, crystal disease or active inflammatory arthritis?"),
        InfectionField("На знимку є розхитування в перші 5 років після імплянтації, рана погано гоїлася або нещодавно була гарячка чи бактеріємія?",
            "Any radiographic loosening in the first 5 years, prior wound healing problems, recent fever or bacteraemia?"),
        InfectionField("Гній навколо протеза під час операції?", "Pus around the implant at surgery?",
            listOf(InfectionOption("y", "Так", "Yes"), InfectionOption("n", "Ні", "No"),
                InfectionOption("d", "До операції", "Preoperative assessment"), unknown)),
        InfectionField("Сироватковий С-реактивний білок понад 10 мг/л без іншої причини підвищення?",
            "Serum CRP above 10 mg/L without another cause for the rise?",
            listOf(InfectionOption("y", "Так, >10 мг/л", "Yes, >10 mg/L"),
                InfectionOption("n", "≤10 мг/л", "≤10 mg/L"),
                InfectionOption("u", "Немає даних або інша причина підвищення", "Unavailable or another cause for elevation"))),
        InfectionField("Лейкоцити в синовіяльній рідині, клітин/мкл", "Synovial leukocytes, cells/µL",
            listOf(range("n", "≤1500"), range("s", ">1500 – ≤3000"), range("c", ">3000"), unknown)),
        InfectionField("Нейтрофіли синовіяльної рідини, %", "Synovial PMN, %",
            listOf(range("n", "≤65%"), range("s", ">65% – ≤80%"), range("c", ">80%"), unknown)),
        InfectionField("Синовіяльний α-дефензин, імуноаналіз чи експрес-тест. За гематоми результат ненадійний.",
            "Synovial alpha-defensin by immunoassay or lateral flow. Mark unreliable with a haematoma.",
            listOf(InfectionOption("y", "Позитивний, тест придатний", "Valid positive"), negative, omitted, unknown)),
        InfectionField("Посіви аспірату й окремих глибоких зразків. Зважте на попереднє лікування антибіотиками.",
            "Cultures of aspirate and separate deep samples. Consider prior antibiotic treatment.",
            listOf(
                InfectionOption("c", "Той самий мікроорганізм із однаковою чутливістю у ≥2 зразках, у т. ч. в парі аспірат + операційний матеріял",
                    "Same organism and susceptibility in ≥2 samples, an aspirate and operative sample can count as a pair"),
                InfectionOption("s", "Один позитивний посів аспірату чи глибокого зразка",
                    "One positive aspirate or deep culture"),
                InfectionOption("n", "Усі остаточні посіви негативні, включно з аспіратом", "All final cultures negative, including aspirate"),
                InfectionOption("u", "Неповні, суперечливі або ненадійні дані", "Incomplete, discordant or unreliable cultures"))),
        InfectionField("Посів рідини після сонікації без концентрування, КУО/мл",
            "Sonication fluid culture without concentration, CFU/mL",
            listOf(range("c", ">50"), range("s", ">1 – ≤50"),
                InfectionOption("n", "Росту немає", "No growth"), omitted,
                InfectionOption("u", "Ріст ≤1, інший протокол або невідомо", "Growth ≤1, other protocol or unknown"))),
        InfectionField("Гістологія перипротезної тканини, ×400. Виберіть першу відповідну ознаку.",
            "Periprosthetic tissue histology, ×400. Select the first applicable finding.",
            listOf(
                InfectionOption("m", "Видно мікроорганізми за спеціяльного забарвлення", "Microorganisms seen with appropriate stains"),
                InfectionOption("c", "≥5 нейтрофілів у кожному з ≥5 полів зору", "≥5 neutrophils per field in at least 5 fields"),
                InfectionOption("s", "≥5 нейтрофілів у кожному з 1–4 полів зору", "≥5 neutrophils per field in 1–4 fields"),
                InfectionOption("n", "Ознак немає", "Neither finding"), omitted, unknown)),
        InfectionField("Радіонуклідна діягностика", "Nuclear imaging",
            listOf(
                InfectionOption("s", "Накопичення мічених лейкоцитів зросло через 20 год проти раннього знимка",
                    "Labelled leukocyte uptake increased at 20 h versus earlier imaging"),
                InfectionOption("n", "Негативна трифазна остеосцинтиграфія через ≥2 роки для кульші або ≥5 років для коліна",
                    "Negative three-phase bone scan ≥2 years after hip or ≥5 years after knee replacement"),
                omitted, InfectionOption("u", "Інші або непевні дані", "Other or uncertain findings"))),
        InfectionField("Інша причина дисфункції протеза чітко встановлена, наприклад злам компонента чи хибне положення?",
            "Clear alternative cause for implant dysfunction, such as component breakage or malposition?")
    )

    val form = InfectionForm(
        id = "ebjis", title = "EBJIS 2021",
        uk = "Перипротезна інфекція · кульшовий і колінний суглоби",
        en = "Periprosthetic joint infection · hip and knee",
        fields = items,
        noteUk = "Для підрахунку клітин потрібна прозора рідина без промивання, >250 мкл в ЕДТА, аналіз до 1 год. За домішки крови лейкоцити потребують корекції. Непридатні дані позначте як ненадійні. Після центрифуґування перевірте поріг лабораторії. Критерії не визначають лікування.",
        noteEn = "For cell counts use clear fluid without lavage, >250 µL in EDTA, analysed within 1 h. Bloody aspirates require a corrected count. Mark unusable results as unreliable. Check the laboratory threshold after centrifugation. No category dictates treatment.",
        sources = listOf(
            "McNally et al. · EBJIS 2021, Fig. 1" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC7954183/",
            "EBJIS 2021 · Fig. 1 (PDF)" to "https://ebjis2023.org/fileadmin/user_upload/EBJIS/EBJIS2021/EBJIS_PJI_Def_2021.pdf#page=3",
            "EFORT Open Reviews · 2023" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC10233812/"
        ),
        evaluate = ::assess
    )

    private fun assess(v: List<String>): InfectionFinding {
        if (v[0] != "y") return InfectionFinding("outside", "Поза межами форми", "Outside this form",
            "Потрібна підозра на інфекцію ендопротеза кульшового чи колінного суглоба.",
            "Use only for suspected hip or knee prosthetic joint infection.")
        // Conservative app guard. Where inflammation confounds interpretation,
        // retain independent high-specificity signs and microbiology.
        val clear = v[2] == "n"
        val confirmed = buildList {
            if (v[1] == "y") add(1)
            if (clear && v[6] == "c") add(6)
            if (clear && v[7] == "c") add(7)
            if (clear && v[8] == "y") add(8)
            if (v[9] == "c") add(9)
            if (v[10] == "c") add(10)
            if (v[11] == "m" || (clear && v[11] == "c")) add(11)
        }
        if (confirmed.isNotEmpty()) return InfectionFinding("confirmed",
            "PJI підтверджено за EBJIS", "PJI confirmed by EBJIS criteria",
            "Досить однієї підтверджувальної ознаки. Звірте придатність дослідження.",
            "One valid confirmatory finding is sufficient. Verify test conditions.", confirmed)

        // Fig. 1 footnote a: two findings in the same group cannot satisfy both arms.
        val gate = buildList {
            if (v[3] == "y") add(3)
            if (clear && v[4] == "y") add(4)
            if (clear && v[5] == "y") add(5)
        }
        val support = listOf(6, 7, 9, 10, 11, 12).filter {
            v[it] == "s" && (clear || it == 9 || it == 10 || it == 12)
        }
        val ukCaution = when {
            !clear -> " Через можливе супутнє запалення форма не враховує гною, СРБ, цитозу, PMN, α-дефензину й тканинних нейтрофілів. Потрібна фахова оцінка."
            v[9] == "s" || v[10] == "s" -> " Зважте на вид збудника й можливу контамінацію."
            else -> ""
        }
        val enCaution = when {
            !clear -> " Possible confounding inflammation. This form omits pus, CRP, cell counts, PMN, alpha-defensin and tissue neutrophils. Seek specialist review."
            v[9] == "s" || v[10] == "s" -> " Consider the organism and possible contamination."
            else -> ""
        }
        if (gate.isNotEmpty() && support.isNotEmpty()) return InfectionFinding("likely",
            "PJI імовірна за EBJIS", "PJI likely by EBJIS criteria",
            "Є клінічна ознака або підвищений СРБ та окремий позитивний тест. Перевірте можливість підтвердження.$ukCaution",
            "A clinical feature or raised CRP is accompanied by a separate positive test. Investigate for confirmation.$enCaution",
            gate + support)

        // Guard for the negative branch, not a new mandatory EBJIS test set.
        // Require a credible alternative, documented core preoperative negatives
        // and no positive or unresolved test. Optional investigations can be absent.
        if (clear && v[13] == "y" && (1..12).all { v[it] == "n" || v[it] == "d" }) {
            return InfectionFinding("unlikely", "PJI малоймовірна за EBJIS", "PJI unlikely by EBJIS criteria",
                "Є інше пояснення, обстеження не виявило ознак PJI. Інфекцію цілком виключити не можна.",
                "An alternative cause is known and available findings are negative. Infection is not excluded.")
        }
        val (uk, en) = when {
            support.isNotEmpty() -> "Бракує клінічної ознаки або СРБ >10 мг/л." to
                "A qualifying clinical feature or CRP >10 mg/L is missing."
            gate.isNotEmpty() -> "Бракує окремого позитивного тесту синовіяльної рідини, мікробіології, гістології чи сцинтиграфії." to
                "An additional positive synovial, microbiological, histological or nuclear test is missing."
            else -> "Для висновку про малу ймовірність форма вимагає іншої причини й достатніх негативних даних огляду, знимків, СРБ, цитології та посівів." to
                "For an unlikely result this form requires an alternative cause and sufficient negative clinical, radiographic, CRP, cytology and culture findings."
        }
        return InfectionFinding("indeterminate", "PJI · висновок невизначений", "PJI · indeterminate",
            "$uk Інфекцію не виключено.$ukCaution", "$en Infection is not excluded.$enCaution", gate + support)
    }
}
