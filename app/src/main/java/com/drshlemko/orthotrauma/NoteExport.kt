package com.drshlemko.orthotrauma

import java.util.Base64
import java.util.zip.ZipEntry
import java.util.zip.ZipInputStream

internal enum class NoteFormat(val suffix: String, val mime: String) {
    TEXT("txt", "text/plain"),
    WORD("docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"),
    PDF("pdf", "application/pdf")
}

/** No file names, paths, provider URIs or scripts are accepted from a document. */
internal object NoteExport {
    const val ORIGIN = "https://appassets.androidplatform.net"
    private const val BASE = "$ORIGIN/assets/notes/"
    private const val MAX_BYTES = 8 * 1024 * 1024
    private const val MAX_CLIP_BYTES = 192 * 1024
    const val MAX_MESSAGE = ((MAX_BYTES + 2) / 3) * 4 + 128
    private val assets = mapOf(
        "index.html" to "text/html", "notes.css" to "text/css",
        "templates.js" to "application/javascript", "notes.js" to "application/javascript",
        "native.js" to "application/javascript", "docx.js" to "application/javascript",
        "pdf.js" to "application/javascript", "font.js" to "application/javascript"
    )

    fun entry(language: String, palette: String, font: Int): String {
        val lang = if (language == "uk") "uk" else "en"
        val theme = when (palette) { "dark", "amoled" -> palette; else -> "light" }
        return "${BASE}index.html?lang=$lang&theme=$theme&font=${font.coerceIn(85, 130)}"
    }

    fun resource(entry: String, url: String, method: String, main: Boolean): Pair<String, String>? {
        if (method != "GET" || !url.startsWith(BASE)) return null
        val file = if (main) {
            if (url != entry) return null
            "index.html"
        } else {
            url.removePrefix(BASE).takeUnless { it == "index.html" } ?: return null
        }
        return file to (assets[file] ?: return null)
    }

    fun accepts(entry: String, page: String?, origin: String, main: Boolean) =
        main && origin.removeSuffix("/") == ORIGIN && page?.substringBefore('#') == entry

    /** Validate the bytes before opening a picker. The app emits uncompressed DOCX packages. */
    fun decode(format: NoteFormat, data: String, copy: Boolean): ByteArray? {
        if (copy && format != NoteFormat.TEXT) return null
        val max = if (copy) MAX_CLIP_BYTES else MAX_BYTES
        if (data.isEmpty() || data.length % 4 != 0 || data.length > (max + 2) / 3 * 4) return null
        val bytes = try { Base64.getDecoder().decode(data) } catch (_: IllegalArgumentException) { return null }
        val valid = bytes.size in 1..max && runCatching {
            when (format) {
                NoteFormat.TEXT -> bytes.decodeToString(throwOnInvalidSequence = true).let {
                    it.isNotBlank() && '\u0000' !in it
                }
                NoteFormat.PDF -> bytes.size >= 13 && bytes.decodeToString(0, 5) == "%PDF-" &&
                    bytes.decodeToString(bytes.size - 8, bytes.size).trimEnd().endsWith("%%EOF")
                NoteFormat.WORD -> validDocument(bytes)
            }
        }.getOrDefault(false)
        if (valid) return bytes
        bytes.fill(0)
        return null
    }

    private fun validDocument(bytes: ByteArray): Boolean {
        if (bytes.size < 22 || bytes.decodeToString(bytes.size - 22, bytes.size - 18) != "PK\u0005\u0006") return false
        val names = mutableSetOf<String>()
        ZipInputStream(bytes.inputStream()).use { stream ->
            while (true) {
                val item = stream.nextEntry ?: break
                if (item.method != ZipEntry.STORED || item.size !in 1L..MAX_BYTES.toLong() ||
                    !names.add(item.name) || names.size > 32) return false
                // Read through each stored entry to check its size and CRC.
                stream.closeEntry()
            }
        }
        return names.containsAll(listOf("[Content_Types].xml", "_rels/.rels", "word/document.xml"))
    }
}


/** Main thread only. No saved state, preferences or WebView history bundle.
 * Late messages cannot repopulate a discarded session. */
internal class NoteDraftCache {
    private var owner: Any? = null
    private var snapshot: String? = null

    fun attach(token: Any) {
        if (owner != null && owner !== token) snapshot = null
        owner = token
    }

    fun change(token: Any, data: String) {
        if (owner === token) snapshot = data.takeIf { it.length in 1..262144 }
    }

    fun read(token: Any): String? = if (owner === token) snapshot else null

    fun detach(token: Any, rotating: Boolean) {
        if (owner !== token) return
        if (!rotating) snapshot = null
        owner = null
    }

    fun clear() {
        owner = null
        snapshot = null
    }
}
