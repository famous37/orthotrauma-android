package com.drshlemko.orthotrauma

import java.security.MessageDigest

/** Only the exact reader routes in the bundled directory can be launched.
 * The generic browser's host policy is intentionally separate. */
internal object ConnectionRoutes {
    private val site = Regex("""https://www\.drshlemko\.com/20[0-9]{2}/(?:0[1-9]|1[0-2])/[a-zA-Z0-9_-]+\.html\?lang=(uk|en)""")
    private const val paediatric = "https://famous37.github.io/ao-pediatric-reader/"
    private val supplements = setOf("61b62fb3f359806c2961", "5f8ea6cba84b43018914")
    private val ao = Regex("""https://famous37\.github\.io/ao-fracture-reader/#p=([1-9][0-9]{0,3})&r=3""")
    private val campbell = Regex("""https://famous37\.github\.io/campbell-ua-reader/ao/#s=([1-9][0-9]{0,4})""")
    private val section = Regex("[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}")

    private fun inEdition(address: String, pattern: Regex, last: Int): Boolean {
        val page = pattern.matchEntire(address)?.groupValues?.get(1)?.toIntOrNull() ?: return false
        return page in 1..last
    }

    fun resolve(source: String, address: String, language: String, anchor: String? = null): String? {
        if (language != "uk" && language != "en") return null
        if (source != "site" && anchor != null) return null
        return when (source) {
            "site" -> when {
                site.matchEntire(address)?.groupValues?.get(1) != language -> null
                anchor == null -> address
                section.matches(anchor) -> "$address#$language-$anchor"
                else -> null
            }
            "pediatric" -> address.takeIf {
                val suffix = if (language == "uk") ".uk.html" else ".html"
                it == paediatric + "navigation/$language/distal-humerus.html#meta" ||
                    supplements.any { id -> it == paediatric + "supplement/$id$suffix" }
            }
            "ao" -> address.takeIf { language == "uk" && inEdition(it, ao, 1076) }
            "campbell" -> address.takeIf { language == "uk" && inEdition(it, campbell, 5304) }
            else -> null
        }
    }
}

/** Preferences hold just version and digest. A newer or replaced file needs
 * fresh approval before its terms appear in searches. */
internal data class DictionaryVersion(
    val id: String, val version: Int, val size: Int, val digest: String, val count: Int
) {
    init {
        require(id in setOf("trauma", "upper", "lower"))
        require(version > 0 && size in 1..1048576 && count in 1..2000)
        require(digest.matches(Regex("[0-9a-f]{64}")))
    }

    val stamp: String get() = "$version:$digest"

    fun accepts(bytes: ByteArray): Boolean {
        if (bytes.size != size) return false
        val actual = MessageDigest.getInstance("SHA-256").digest(bytes)
        return actual.indices.all { i ->
            (actual[i].toInt() and 255) == digest.substring(i * 2, i * 2 + 2).toInt(16)
        }
    }
}
