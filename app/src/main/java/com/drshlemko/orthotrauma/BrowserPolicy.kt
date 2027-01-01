package com.drshlemko.orthotrauma

import java.net.URI
import java.util.Locale
import kotlin.math.abs

internal object BrowserPolicy {
    private val hosts = setOf(
        "www.drshlemko.com", "drshlemko.com", "medicine-shlemko.blogspot.com",
        "surgeryreference.aofoundation.org"
    )

    private fun parse(url: String): URI? {
        if (url.length !in 1..8192 || url.any { it.isISOControl() || it == '\\' }) return null
        return runCatching { URI(url) }.getOrNull()
    }

    fun embedded(url: String): Boolean {
        val u = parse(url) ?: return false
        val host = u.host?.lowercase(Locale.ROOT) ?: return false
        return u.scheme == "https" && host in hosts && u.rawUserInfo == null &&
            u.rawAuthority?.lowercase(Locale.ROOT) in setOf(host, "$host:443")
    }

    fun external(url: String): Boolean {
        val u = parse(url) ?: return false
        return when (u.scheme?.lowercase(Locale.ROOT)) {
            "https", "http" -> !u.host.isNullOrBlank() && u.rawUserInfo == null
            "mailto", "tel" -> u.isOpaque && !u.rawSchemeSpecificPart.isNullOrBlank()
            else -> false
        }
    }

    // Only native non-interactive reading surfaces participate. Positive dx (swipe right) means back.
    fun historyStep(dxDp: Float, maxVerticalDp: Float, durationMs: Long): Int {
        if (!dxDp.isFinite() || !maxVerticalDp.isFinite() || durationMs !in 40L..700L ||
            abs(dxDp) < 48f || maxVerticalDp > 22f || abs(dxDp) < maxVerticalDp * 2.5f) return 0
        return if (dxDp > 0f) -1 else 1
    }
}

/** Distinguish an address from text before submitting anything to site search. */
internal object BrowserInput {
    enum class Action { OPEN, CONFIRM_EXTERNAL, SEARCH, INVALID }
    data class Result(val action: Action, val value: String)
    private val scheme = Regex("^[a-zA-Z][a-zA-Z0-9+.-]*:(?!\\s)")
    private val bareDomain = Regex("""^[^/:\s]+\.[a-zA-Z]{2,}(?::[0-9]+)?(?:[/?#]|$)""")

    /** Cap pasted find-in-page text without splitting a UTF-16 surrogate pair. */
    fun findQueryEnd(text: CharSequence): Int {
        val end = minOf(text.length, 256)
        return if (end > 0 && text[end - 1].isHighSurrogate()) end - 1 else end
    }

    fun resolve(raw: String): Result {
        val input = raw.trim()
        if (input.isEmpty() || input.length > 8192 || input.any { it.isISOControl() })
            return Result(Action.INVALID, "")
        val url = when {
            input.startsWith("https://", true) -> "https://" + input.drop(8)
            input.startsWith("http://", true) -> "http://" + input.drop(7)
            input.startsWith("//") -> "https:$input"
            bareDomain.containsMatchIn(input) -> "https://$input"
            scheme.containsMatchIn(input) || input.contains("://") || input.startsWith("www.", true) ||
                input.startsWith("/") || input.contains('\\') -> return Result(Action.INVALID, "")
            else -> return Result(Action.SEARCH, input)
        }
        return when {
            BrowserPolicy.embedded(url) -> Result(Action.OPEN, url)
            (url.startsWith("https://", true) || url.startsWith("http://", true)) &&
                BrowserPolicy.external(url) -> Result(Action.CONFIRM_EXTERNAL, url)
            else -> Result(Action.INVALID, "")
        }
    }
}
