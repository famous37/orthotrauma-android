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
