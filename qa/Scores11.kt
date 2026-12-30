// Test harness appended to the two original private calculator catalogue sections by scores11.cjs.
// One synthetic case per line, output the result, interpretation and flags as UTF-8 base64.
fun main() {
    val catalog = catalogForUi()
    val tools = catalog.associateBy { it.id }
    check(catalog.size == tools.size)
    check(tools.size == 35)
    fun encoded(value: String) = java.util.Base64.getEncoder().encodeToString(value.toByteArray())
    System.`in`.bufferedReader().forEachLine { line ->
        val cells = line.split('\t')
        val lang = cells[0]
        val c = tools.getValue(cells[1])
        val v = cells.drop(2)
        check(v.size == c.fields.size)
        val known = v.indices.all { fieldValid(c, it, v[it]) && scoreIssue(c.id, it, v[it]) == null }
        val ready = known && countsComplete(c.id, v)
        val assessment = if (ready) assessments[c.id]?.assess(v) else null
        val complete = ready && assessment?.blocked != true
        // The follow-up date may be outside the supported four-digit range after adding days.
        val result = if (complete) runCatching { c.result(v, lang) }.getOrNull() else null
        if (result == null) println("-")
        else {
            val category = infectionForms[c.id]?.evaluate(v)?.category ?: assessment?.status.orEmpty()
            val blocked = c.id == "traction" && overTractionLimit(v)
            println(listOf(result, resultMeaning(c.id, v, lang), category, blocked.toString()).joinToString("\t", transform = ::encoded))
        }
    }
}
