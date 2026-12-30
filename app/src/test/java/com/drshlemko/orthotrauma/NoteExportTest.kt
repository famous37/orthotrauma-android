package com.drshlemko.orthotrauma

import java.io.ByteArrayOutputStream
import java.util.Base64
import java.util.zip.CRC32
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
import org.junit.Assert.*
import org.junit.Test

class NoteExportTest {
    private val base = NoteExport.ORIGIN + "/assets/notes/"
    private val entry = NoteExport.entry("uk", "dark", 110)
    private fun encode(bytes: ByteArray) = Base64.getEncoder().encodeToString(bytes)
    private fun decode(format: NoteFormat, bytes: ByteArray, copy: Boolean = false) =
        NoteExport.decode(format, encode(bytes), copy)

    @Test fun entryHasNoFreeformInput() {
        assertEquals(base + "index.html?lang=uk&theme=dark&font=110", entry)
        assertEquals(base + "index.html?lang=en&theme=light&font=85", NoteExport.entry("uk&x", "amoled/", -5))
        assertTrue(NoteExport.entry("en", "amoled", 300).endsWith("&theme=amoled&font=130"))
    }

    @Test fun staticResourcesRequireExactPathMethodAndFrame() {
        fun request(url: String, main: Boolean = false, method: String = "GET") =
            NoteExport.resource(entry, url, method, main)
        assertEquals("index.html" to "text/html", request(entry, true))
        for (name in listOf("templates.js", "notes.js", "native.js", "font.js", "pdf.js", "docx.js", "notes.css")) {
            assertEquals(name, request(base + name)?.first)
            assertNull(request(base + name, true))
        }
        for (bad in listOf("notes.js?x", "../notes.js", "%2e%2e/notes.js", "nested/font.js", "index.html", "other.js")) {
            assertNull(request(base + bad))
        }
        assertNull(request("file:///android_asset/notes/notes.js"))
        assertNull(request("https://example.org/assets/notes/notes.js"))
        assertNull(request(entry))
        assertNull(request(entry, true, "POST"))
        assertNull(request(entry + "&inject=1", true))
    }

    @Test fun onlyCurrentMainFrameCanExport() {
        val host = NoteExport.ORIGIN
        assertTrue(NoteExport.accepts(entry, entry, host, true))
        assertTrue(NoteExport.accepts(entry, "$entry#preview", "$host/", true))
        assertFalse(NoteExport.accepts(entry, entry, host, false))
        assertFalse(NoteExport.accepts(entry, null, host, true))
        assertFalse(NoteExport.accepts(entry, entry, "$host.invalid", true))
        assertFalse(NoteExport.accepts(entry, entry, "$host/path", true))
        assertFalse(NoteExport.accepts(entry, "$entry&other=1", host, true))
        assertFalse(NoteExport.accepts(entry, host + "/assets/other/index.html", host, true))
    }

    @Test fun copyPreservesUtf8AndRejectsInvalidOrBinaryData() {
        val text = "Примітка — 45°\nЗгинання".toByteArray()
        assertArrayEquals(text, decode(NoteFormat.TEXT, text, true))
        assertArrayEquals(text, decode(NoteFormat.TEXT, text))
        for (invalid in listOf(byteArrayOf(), "  \n".toByteArray(), "a\u0000b".toByteArray(), byteArrayOf(-64, -81))) {
            assertNull(decode(NoteFormat.TEXT, invalid, true))
        }
        assertNull(NoteExport.decode(NoteFormat.TEXT, "%%%%", false))
        assertNull(NoteExport.decode(NoteFormat.TEXT, "YQ", true))
        assertNull(decode(NoteFormat.PDF, "%PDF-1.7\n%%EOF".toByteArray(), true))
        assertNull(decode(NoteFormat.WORD, document(), true))
    }

    @Test fun clipboardAndFileHaveSeparateLimits() {
        val limit = ByteArray(192 * 1024) { 65 }
        val longer = limit + 65.toByte()
        assertArrayEquals(limit, decode(NoteFormat.TEXT, limit, true))
        assertNull(decode(NoteFormat.TEXT, longer, true))
        assertArrayEquals(longer, decode(NoteFormat.TEXT, longer))
        assertNull(NoteExport.decode(NoteFormat.TEXT, "A".repeat(NoteExport.MAX_MESSAGE), false))
    }

    @Test fun rejectsTruncatedPdfAndMismatchedType() {
        val pdf = "%PDF-1.7\nexample\n%%EOF\r\n".toByteArray()
        assertArrayEquals(pdf, decode(NoteFormat.PDF, pdf))
        assertNull(decode(NoteFormat.PDF, pdf.copyOf(pdf.size - 5)))
        assertNull(decode(NoteFormat.PDF, "plain text".toByteArray()))
        assertNull(decode(NoteFormat.WORD, pdf))
    }

    @Test fun checksDocxPackageContentsAndCrc() {
        val docx = document()
        assertArrayEquals(docx, decode(NoteFormat.WORD, docx))
        assertNull(decode(NoteFormat.WORD, document(includeDocument = false)))
        assertNull(decode(NoteFormat.WORD, docx.copyOf(docx.size - 1)))
        val offset = String(docx, Charsets.ISO_8859_1).indexOf("<xml>")
        assertTrue(offset > 0)
        docx[offset] = 0
        assertNull(decode(NoteFormat.WORD, docx))
    }

    @Test fun onlyTheCurrentEditorCanResumeAfterRotation() {
        val cache = NoteDraftCache()
        val first = Any()
        val second = Any()
        cache.attach(first)
        cache.change(first, "test · Ї")
        cache.detach(first, rotating = true)
        assertNull(cache.read(first))
        cache.attach(second)
        cache.change(first, "late")
        assertEquals("test · Ї", cache.read(second))
        cache.detach(second, rotating = false)
        cache.attach(first)
        assertNull(cache.read(first))
    }

    @Test fun clearingOrOversizeCannotLeaveAStaleDraft() {
        val cache = NoteDraftCache()
        val token = Any()
        cache.attach(token)
        cache.change(token, "old")
        cache.change(token, "")
        assertNull(cache.read(token))
        cache.change(token, "x".repeat(262144))
        assertEquals(262144, cache.read(token)?.length)
        cache.change(token, "x".repeat(262145))
        assertNull(cache.read(token))
        cache.change(token, "test")
        cache.clear()
        cache.attach(token)
        assertNull(cache.read(token))
    }

    private fun document(includeDocument: Boolean = true): ByteArray {
        val output = ByteArrayOutputStream()
        ZipOutputStream(output).use { zip ->
            val payload = "<xml>".toByteArray()
            for (name in listOf("[Content_Types].xml", "_rels/.rels", "word/document.xml")) {
                if (!includeDocument && name == "word/document.xml") continue
                zip.putNextEntry(ZipEntry(name).apply {
                    method = ZipEntry.STORED
                    size = payload.size.toLong()
                    compressedSize = size
                    crc = CRC32().apply { update(payload) }.value
                })
                zip.write(payload)
                zip.closeEntry()
            }
        }
        return output.toByteArray()
    }
}
