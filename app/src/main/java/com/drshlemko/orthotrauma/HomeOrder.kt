package com.drshlemko.orthotrauma

/** Persist the IDs only. Renaming or translating a label never changes the order. */
internal enum class HomeSection(val id: String, private val uk: String, private val en: String) {
    DUTY("duty", "Чергування", "On call"),
    RADIOLOGY("radiology", "Рентґенологічний атлас", "Radiographic atlas"),
    NOTES("notes", "Медична документація", "Clinical documentation"),
    ATLAS("atlas", "Атлас класифікацій", "Classification atlas"),
    TOOLS("calculators", "Клінічні калькулятори", "Clinical calculators"),
    GUIDES("library", "Статті", "Articles");

    fun title(language: String) = if (language == "uk") uk else en

    companion object {
        fun decode(raw: String?): List<HomeSection> {
            val known = entries.associateBy { it.id }
            val order = raw.orEmpty().split(',').mapNotNull { known[it] }
            return (order + entries).distinct()
        }
    }
}

internal fun List<HomeSection>.forHome(active: Boolean) =
    if (active) listOf(HomeSection.DUTY) + filterNot { it == HomeSection.DUTY } else this

internal fun List<HomeSection>.moved(item: HomeSection, delta: Int): List<HomeSection> {
    val from = indexOf(item)
    if (from < 0 || delta !in setOf(-1, 1) || from + delta !in indices) return this
    return toMutableList().apply { add(from + delta, removeAt(from)) }
}
