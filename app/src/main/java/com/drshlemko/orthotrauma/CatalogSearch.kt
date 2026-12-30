package com.drshlemko.orthotrauma

import java.text.Normalizer
import java.util.Locale

private val radiography = Regex("""(?<![\p{L}\p{N}])(?:рентген[а-яіїє]*|пулю[йїя][а-яіїє]*|x *rays?|radiograph[a-z]*)(?![\p{L}\p{N}])""")
private val imagingToken = Regex("""(?:^| )xray(?: |$)""")
private val punctuation = Regex("""[^\p{L}\p{N}]+""")
private val apostrophe = Regex("[’ʼ'‘`]")

internal fun foldSearchText(value: String): String {
    val text = Normalizer.normalize(value, Normalizer.Form.NFKC)
        .lowercase(Locale.ROOT).replace('ґ', 'г')
    return punctuation.replace(apostrophe.replace(text, ""), " ").trim()
}

// Index the original word for prefix search, plus the shared radiography term.
// Canonicalise only whole query words. A punctuation-only query matches nothing.
internal fun normalizeLibraryText(value: String): String =
    radiography.replace(foldSearchText(value)) { "${it.value} xray" }

private val dictionaryNames = setOf("словник", "словника", "словники", "офлайн словники", "glossary",
    "dictionary", "dictionaries", "offline dictionary", "offline dictionaries")
private val directoryNames = setOf("книжки", "книги", "бібліотека", "статті й книжки",
    "books", "library", "articles and books")

internal class CatalogSearch(query: String) {
    private val folded = foldSearchText(query)
    private val words = radiography.replace(folded, "xray").split(' ').distinct()
    val blank = query.isBlank()
    val dictionaries get() = folded in dictionaryNames
    val directory get() = dictionaries || folded in directoryNames

    // Results are sorted by matching(). Keep all exact keys, titles and aliases
    // ahead of a secondary hit inside a chapter or dictionary entry.
    fun connectionIndex(results: List<LibraryItem>, aliases: List<String>): Int {
        if (directory) return 0
        val firstPartial = results.indexOfFirst { it.key !in aliases && rank(it) != 0 }
        return if (firstPartial < 0) results.size else firstPartial
    }

    fun matches(index: String): Boolean = blank || (folded.isNotEmpty() && words.all {
        if (it == "xray") imagingToken.containsMatchIn(index) else it in index
    })
    fun rank(entry: LibraryItem): Int = when {
        entry.key.equals(folded, ignoreCase = true) || folded in entry.exactTitles -> 0
        matches(entry.titleIndex) -> 1
        entry.guide == null -> 2
        else -> 3
    }
}

internal fun List<LibraryItem>.matching(query: String, aliases: List<String> = emptyList()): List<LibraryItem> {
    val search = CatalogSearch(query)
    if (search.blank) return emptyList()
    return filter { it.key in aliases || search.matches(it.index) }.sortedBy { if (it.key in aliases) 0 else search.rank(it) }
}

internal fun populationKeywords(population: String) =
    if (population == "child") "child children pediatric paediatric діти дитячий дитячі" else "adult дорослі"
