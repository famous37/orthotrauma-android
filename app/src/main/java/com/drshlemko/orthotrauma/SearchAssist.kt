package com.drshlemko.orthotrauma

import java.text.Normalizer

/** Exact aliases are additive. A spelling hint is a search string for the
 * user to choose, never an instruction to open an article or edit a form. */
internal class SearchAssist(aliases: Map<String, List<String>>) {
    private class Phrase(val text: String, val folded: String, val words: List<String>)

    private val targets = linkedMapOf<String, MutableSet<String>>()
    private val phrases = mutableListOf<Phrase>()

    init {
        for ((key, names) in aliases) {
            if (key.isBlank()) continue
            for (name in names) {
                val folded = foldSearchText(name)
                if (folded.isEmpty()) continue
                val keys = targets.getOrPut(folded) {
                    if (isEligible(name, folded)) phrases.add(Phrase(name, folded, folded.split(' ')))
                    linkedSetOf()
                }
                keys.add(key)
            }
        }
    }

    fun exact(query: String): List<String> = targets[foldSearchText(query)]?.toList().orEmpty()

    fun suggestions(query: String, scope: (String) -> Boolean = { true }): List<String> {
        if (query.length > 256) return emptyList()
        val folded = foldSearchText(query)
        if (folded in targets || !isEligible(query, folded)) return emptyList()
        val words = folded.split(' ')
        val hints = mutableListOf<String>()
        for (phrase in phrases) {
            if (!oneTypo(words, phrase.words) || !targets.getValue(phrase.folded).any(scope)) continue
            hints.add(phrase.text)
            if (hints.size == 3) break
        }
        return hints
    }

    private fun oneTypo(a: List<String>, b: List<String>): Boolean {
        if (a.size != b.size) return false
        var changed = false
        for (i in a.indices) {
            val x = a[i]
            val y = b[i]
            if (x == y) continue
            if (changed || x.length < 5 || y.length < 5 || kotlin.math.abs(x.length - y.length) > 1)
                return false
            if (!(latin.matches(x) && latin.matches(y) || cyrillic.matches(x) && cyrillic.matches(y)))
                return false
            val short = if (x.length <= y.length) x else y
            val long = if (x.length <= y.length) y else x
            var p = 0
            while (p < short.length && short[p] == long[p]) p++
            val ok = when {
                short.length != long.length ->
                    short.regionMatches(p, long, p + 1, short.length - p)
                short.regionMatches(p + 1, long, p + 1, short.length - p - 1) -> true
                else -> p + 1 < short.length && short[p] == long[p + 1] &&
                    short[p + 1] == long[p] &&
                    short.regionMatches(p + 2, long, p + 2, short.length - p - 2)
            }
            if (!ok) return false
            changed = true
        }
        return changed
    }

    private companion object {
        val permitted = Regex("""[A-Za-zА-Яа-яЁёІіЇїЄєҐґ’ʼ'‘` –‑‐-]+""")
        val latin = Regex("[a-z]+")
        val cyrillic = Regex("[а-яёіїєґ]+")
        val units = setOf("mg", "mcg", "ug", "g", "ml", "l", "kg", "iu", "mmol", "meq",
            "мг", "мкг", "г", "мл", "л", "кг", "од", "мо", "ммоль")

        fun isEligible(raw: String, folded: String) = folded.length in 5..64 &&
            permitted.matches(Normalizer.normalize(raw.trim(), Normalizer.Form.NFKC)) &&
            folded.split(' ').none { it in units }
    }
}
