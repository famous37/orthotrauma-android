package com.drshlemko.orthotrauma

// Built only while the directory is open. Offsets refer to the rendered list, not
// section numbers, because an operative step can be followed by several studies.
internal data class GuideDestination(
    val position: Int, val text: String, val image: Int? = null,
    val imageTitle: LibraryText? = null, val plate: GuidePlate? = null
)

internal fun Guide.directory(title: LibraryText): List<GuideDestination> = buildList {
    fun index(vararg text: LibraryText) = normalizeLibraryText(text.joinToString(" ") { it.both() })
    val intro = listOf(title) + decision + onCall.map { it.action } + pivots.flatMap { listOf(it.trigger, it.action) }
    add(GuideDestination(0, index(*intro.toTypedArray())))
    parts.forEachIndexed { i, part ->
        when (part) {
            is GuideSection -> {
                val f = part.figure
                val figureText = if (f == null) emptyList() else listOf(f.title, f.alt) + f.legend
                add(GuideDestination(i + 1, index(part.title, part.body, *figureText.toTypedArray()),
                    f?.drawable, f?.title, f))
            }
            is GuideStudy -> add(GuideDestination(i + 1,
                index(part.title, part.technique, part.findings, part.impression), part.drawable, part.title))
        }
    }
    example?.let { add(GuideDestination(size, index(LibraryText("Клінічний випадок","Clinical case"),
        it.question, it.answer))) }
    add(GuideDestination(size, normalizeLibraryText("Першоджерела References " + sources.joinToString(" ") { it.label })))
}

internal fun List<GuideDestination>.guideMatches(query: String, gallery: Boolean): List<GuideDestination> {
    val search = CatalogSearch(query)
    return filter { (!gallery || it.image != null) && search.matches(it.text) }
}
