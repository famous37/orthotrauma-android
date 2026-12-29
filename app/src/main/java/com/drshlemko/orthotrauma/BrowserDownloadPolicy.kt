package com.drshlemko.orthotrauma

import java.net.URI
import java.net.URLDecoder
import java.util.Locale

/** A suggested file name is display metadata. Never use a site-provided path on disk. */
internal data class BrowserDownload(
    val url: String, val host: String, val name: String, val mime: String?, val bytes: Long
)

internal object BrowserDownloadPolicy {
    const val MAX_BYTES = 256L * 1024 * 1024
    private val types = mapOf("application/pdf" to "pdf", "image/png" to "png",
        "image/jpeg" to "jpg", "image/webp" to "webp")
    private val utf8 = Regex("""(?:^|;)\s*filename\*\s*=\s*UTF-8'[^']*'([^;]+)""", RegexOption.IGNORE_CASE)
    private val plain = Regex("""(?:^|;)\s*filename\s*=\s*(?:"([^"]+)"|([^;]+))""", RegexOption.IGNORE_CASE)

    private fun decode(s: String) = runCatching {
        URLDecoder.decode(s.replace("+", "%2B"), "UTF-8")
    }.getOrNull()

    private fun suggested(uri: URI, disposition: String?): String {
        val header = disposition.orEmpty().take(2048)
        val encoded = utf8.find(header)?.groupValues?.get(1)?.trim()?.let(::decode)
        val legacy = plain.find(header)?.groupValues?.let { it[1].ifBlank { it[2].trim() } }
        return (encoded ?: legacy ?: uri.path.orEmpty()).substringAfterLast('/').substringAfterLast('\\')
    }

    private fun mime(raw: String?) = raw.orEmpty().substringBefore(';').trim().lowercase(Locale.ROOT)

    fun request(url: String, disposition: String?, rawMime: String?, size: Long): BrowserDownload? {
        if (!url.startsWith("https://") || !BrowserPolicy.external(url)) return null
        val uri = URI(url)
        val input = suggested(uri, disposition)
        val extension = input.substringAfterLast('.', "").lowercase(Locale.ROOT).let { if (it == "jpeg") "jpg" else it }
        val type = when (val reported = mime(rawMime)) {
            "", "application/octet-stream" -> types.entries.firstOrNull { it.value == extension }?.key
            else -> reported.takeIf { it in types }
        }
        val base = input.substringBeforeLast('.').take(120)
            .map { if (it.isLetterOrDigit() || it in " -_()") it else '_' }
            .joinToString("").trim(' ', '_', '-').take(64).ifBlank { "OrthoTrauma" }
        val native = type?.takeIf { BrowserPolicy.embedded(url) && size <= MAX_BYTES }
        return BrowserDownload(url, uri.host, if (native == null) base else base + "." + types.getValue(native), native, size)
    }

    /** Avoid auto-following a signed link to an unexpected origin. */
    fun redirect(from: String, target: String): String? {
        if (target.length !in 1..8192) return null
        val origin = URI(from)
        val next = runCatching { origin.resolve(target) }.getOrNull() ?: return null
        return next.toString().takeIf { BrowserPolicy.embedded(it) && origin.host.equals(next.host, true) }
    }

    fun matches(type: String, received: String?, prefix: ByteArray): Boolean {
        if (mime(received) !in setOf("", "application/octet-stream", type) || prefix.size < 12) return false
        fun starts(vararg bytes: Int) = bytes.indices.all { (prefix[it].toInt() and 255) == bytes[it] }
        return when(type) {
            "application/pdf" -> starts(37,80,68,70,45)
            "image/jpeg" -> starts(255,216,255)
            "image/png" -> starts(137,80,78,71,13,10,26,10)
            "image/webp" -> starts(82,73,70,70) && String(prefix, 8, 4, Charsets.US_ASCII) == "WEBP"
            else -> false
        }
    }
}
