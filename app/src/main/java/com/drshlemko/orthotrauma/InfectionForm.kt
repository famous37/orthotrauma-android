package com.drshlemko.orthotrauma

/** No answer is preselected. A blank field and an explicitly unknown test are distinct. */
internal data class InfectionOption(val code: String, val uk: String, val en: String)
internal val infectionYesNo = listOf(
    InfectionOption("y", "Так", "Yes"),
    InfectionOption("n", "Ні", "No"),
    InfectionOption("u", "Невідомо / не оцінено", "Unknown / not assessed")
)
internal data class InfectionField(
    val uk: String,
    val en: String,
    val options: List<InfectionOption> = infectionYesNo
)
internal data class InfectionFinding(
    val category: String,
    val summaryUk: String,
    val summaryEn: String,
    val detailsUk: String,
    val detailsEn: String,
    val matched: List<Int> = emptyList()
)
internal class InfectionForm(
    val id: String,
    val title: String,
    val uk: String,
    val en: String,
    val fields: List<InfectionField>,
    val noteUk: String,
    val noteEn: String,
    val sources: List<Pair<String, String>>,
    evaluate: (List<String>) -> InfectionFinding
) {
    private val rule = evaluate
    fun evaluate(values: List<String>): InfectionFinding {
        require(values.size == fields.size && values.indices.all { i ->
            fields[i].options.any { it.code == values[i] }
        })
        return rule(values)
    }

    fun explanation(values: List<String>, uk: Boolean): String {
        val finding = evaluate(values)
        return buildString {
            append(if (uk) finding.detailsUk else finding.detailsEn)
            for (i in finding.matched.distinct()) {
                val field = fields[i]
                val option = field.options.first { it.code == values[i] }
                append("\n• ")
                append(if (uk) field.uk else field.en)
                append(" — ")
                append(if (uk) option.uk else option.en)
            }
            val unknown = values.indices.filter { values[it] == "u" && !skipInfectionField(id, values, it) }
            if (unknown.isNotEmpty()) {
                append(if (uk) "\n\nНевідомі дані · " else "\n\nUnknown findings · ")
                append(unknown.size)
                append(if (uk) ". Їх не зараховано як негативні." else ". These were not counted as negative.")
            }
        }
    }
}

// A preoperative assessment has no operative findings. A dry tap yields no synovial tests.
// Keep the same field indices on both platforms, including when a phase is changed.
internal fun skipInfectionField(id: String, values: List<String>, index: Int): Boolean =
    id == "pji" && when (values.getOrNull(3)) {
        "pre" -> index in 10..12
        "dry" -> index in 6..9
        else -> false
    }

internal fun infectionEdit(id: String, values: List<String>, index: Int, value: String): List<String> {
    val next = values.toMutableList()
    next[index] = value
    if (id == "pji" && index == 3 && value != values[index]) {
        for (i in next.indices) {
            if (skipInfectionField(id, next, i)) next[i] = "u"
            else if (skipInfectionField(id, values, i)) next[i] = ""
        }
    }
    return next
}
