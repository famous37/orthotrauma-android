package com.drshlemko.orthotrauma

internal data class AssessmentOption(val code: String, val uk: String, val en: String)
internal data class AssessmentField(
    val uk: String, val en: String, val options: List<AssessmentOption>,
    val range: IntRange? = null
)
internal data class AssessmentReport(
    val status: String, val uk: String, val en: String, val detailUk: String, val detailEn: String,
    val blocked: Boolean = false, val hundredths: Int? = null
)
internal class Assessment(
    val id: String, val title: String, val uk: String, val en: String,
    val fields: List<AssessmentField>, val purposeUk: String, val purposeEn: String,
    val exampleUk: String, val exampleEn: String, val noteUk: String, val noteEn: String,
    val sources: List<Pair<String,String>>, assess: (List<String>) -> AssessmentReport
) {
    private val rule = assess
    fun assess(v: List<String>): AssessmentReport {
        require(v.size == fields.size && fields.indices.all { i ->
            val field = fields[i]
            val range = field.range
            if (range == null) field.options.any { it.code == v[i] }
            else v[i].isNotEmpty() && v[i].all { it in '0'..'9' } &&
                v[i].toIntOrNull()?.let { it in range } == true
        })
        return rule(v)
    }
}
