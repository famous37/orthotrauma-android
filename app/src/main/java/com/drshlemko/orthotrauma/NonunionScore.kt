package com.drshlemko.orthotrauma

/**
 * NUSS for an established adult long-bone non-union. Calori 2014, Table 1.
 * The publication gives no unique weight for several boundary values. Keep
 * these choices visible, but never invent a weight or a treatment category.
 * Laboratory and medication criteria are additive and are asked separately.
 */
internal object NonunionScore {
    data class Option(val points: Int, val uk: String, val en: String)
    data class Item(val uk: String, val en: String, val choices: List<Option>)

    private fun item(uk: String, en: String, vararg choices: Option) =
        Item(uk, en, choices.toList())

    private fun unavailable(uk: String, en: String) = Option(-1, uk, en)

    private fun binary(uk: String, en: String, weight: Int = 1) =
        item(uk, en, Option(0, "Ні", "No"), Option(weight, "Так", "Yes"))

    val items = listOf(
        item("Якість кістки", "Bone quality",
            Option(0, "Добра", "Good"),
            Option(1, "Помірно знижена, легкий остеопороз", "Fair, mild osteoporosis"),
            Option(2, "Виражений остеопороз чи втрата кісткової тканини", "Severe osteoporosis or bone loss"),
            Option(3, "Некроз, аваскулярна або інфікована кістка", "Necrotic, avascular or infected bone")),
        item("Первинний перелом, ступінь відкритого за Gustilo–Anderson", "Original injury, Gustilo–Anderson grade if open",
            Option(0, "Закритий", "Closed"),
            Option(1, "Відкритий I", "Open I"),
            Option(3, "Відкритий II або IIIA", "Open II or IIIA"),
            Option(5, "Відкритий IIIB або IIIC", "Open IIIB or IIIC")),
        item("Кількість попередніх втручань для зрощення цієї кістки", "Prior procedures to achieve union of this bone",
            Option(1, "Жодного", "None"),
            Option(2, "Одне", "One"),
            Option(3, "Два або три", "Two or three"),
            Option(4, "П’ять чи більше", "Five or more"),
            unavailable("Рівно чотири", "Exactly four")),
        item("Характер попереднього втручання", "Previous operative approach",
            Option(0, "Закрита малоінвазивна фіксація, зокрема спицями чи ґвинтами", "Percutaneous fixation, e.g. wires or screws"),
            Option(1, "Інтрамедулярний остеосинтез", "Intramedullary nailing"),
            Option(2, "Екстрамедулярна внутрішня фіксація", "Extramedullary internal fixation"),
            Option(3, "Остеосинтез із кістковою пластикою", "Fixation with bone grafting"),
            unavailable("Не оперовано або немає однозначної категорії", "No operation or no unique category")),
        // The published direction for both stability and alignment is intentional.
        item("Стабільність після первинної операції", "Stability after the initial operation",
            Option(0, "Недостатня", "Insufficient"),
            Option(1, "Достатня", "Sufficient"),
            unavailable("Операції не було", "No operation")),
        item("Тип незрощення за Weber–Cech", "Weber–Cech non-union type",
            Option(1, "Гіпертрофічне", "Hypertrophic"),
            Option(3, "Оліготрофічне", "Oligotrophic"),
            Option(5, "Атрофічне", "Atrophic")),
        item("Взаємне положення уламків", "Alignment of bone fragments",
            Option(0, "Порушене", "Malaligned"),
            Option(1, "Анатомічне", "Anatomical")),
        item("Міжуламкова щілина, мм", "Fracture gap, mm",
            Option(2, "Від 5 до менш ніж 10 мм", "5 to under 10 mm"),
            Option(3, "Понад 10 до 30 мм включно", "Over 10 up to 30 mm"),
            Option(5, "Понад 30 мм", "Over 30 mm"),
            unavailable("Щілини немає або вона менша за 5 мм", "No gap or under 5 mm"),
            unavailable("Рівно 10 мм", "Exactly 10 mm")),
        item("Стан м’яких тканин", "Soft-tissue envelope",
            Option(0, "Неушкоджені", "Intact"),
            Option(2, "Незначні рубці після операції без ускладнень", "Minor scars after uncomplicated surgery"),
            Option(3, "Лікували дефект, місцевий клапоть, кілька розтинів, перенесений компартмент-синдром чи давня загоєна нориця",
                "Prior defect repair, local flap, multiple incisions, previous compartment syndrome or healed sinus"),
            Option(4, "Складна реконструкція, зокрема вільним клаптем", "Complex reconstruction, e.g. free flap"),
            Option(5, "Порушення кровообігу, зокрема венозна недостатність", "Impaired perfusion or venous insufficiency"),
            Option(6, "Наявний дефект шкіри, виразка, нориця, оголена кістка чи пластина", "Current skin defect, ulcer, sinus, exposed bone or plate"),
            unavailable("Неможливо однозначно вибрати категорію", "No single category can be assigned")),
        item("Фізичний стан за ASA", "ASA physical status",
            Option(0, "I або II", "I or II"),
            Option(1, "III або IV", "III or IV"),
            unavailable("Інший клас", "Other grade")),
        item("Цукровий діабет і HbA1c", "Diabetes and HbA1c",
            Option(0, "Діабету немає", "No diabetes"),
            Option(1, "Діабет, HbA1c < 10%", "Diabetes, HbA1c < 10%"),
            Option(2, "Діабет, HbA1c > 10%", "Diabetes, HbA1c > 10%"),
            unavailable("Діабет, HbA1c рівно 10%", "Diabetes, HbA1c exactly 10%")),
        binary("Лейкоцити > 12 × 10⁹/л", "White cell count > 12 × 10⁹/L"),
        binary("ШОЕ > 20 мм/год", "ESR > 20 mm/h"),
        binary("С-реактивний білок > 20 мг/л", "CRP > 20 mg/L"),
        item("Інфекція в ділянці незрощення", "Infection at the non-union site",
            Option(0, "Ознак та анамнезу інфекції немає", "No evidence or history of infection"),
            Option(1, "Інфекція в анамнезі або підозра на неї", "Past or suspected infection"),
            Option(4, "Інфіковане незрощення", "Infected non-union")),
        binary("Застосування кортикостероїдів", "Corticosteroid use"),
        binary("Застосування НПЗП", "NSAID use"),
        binary("Пацієнт курить", "Current smoking", 5)
    )

    val sources = listOf(
        "Calori et al. · Injury 2014, Table 1" to "https://www.studiocalori.it/images/pdf/pubblicazioni/124.pdf#page=2",
        "Calori et al. · Injury 2008, Table 1" to "https://www.studiocalori.it/images/pdf/pubblicazioni/055.pdf#page=3",
        "Reumann et al. · NUSS, CRP and WBC" to "https://doi.org/10.1055/a-0898-0479",
        "van Basten Batenburg et al. · Interobserver reliability" to "https://pubmed.ncbi.nlm.nih.gov/28577203/"
    )

    /** Accept one zero-based option index per field, never a list of raw points. */
    fun score(values: List<Int>): Int? {
        if (values.size != items.size) return null
        // No prior intervention has a published weight but leaves two other
        // essential surgical items undefined. Do not score contradictory inputs.
        if (values[2] == 0) return null
        var sum = 0
        for (i in items.indices) {
            val option = items[i].choices.getOrNull(values[i]) ?: return null
            if (option.points < 0) return null
            sum += option.points
        }
        return sum * 2
    }
}
