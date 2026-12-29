package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class BrowserDownloadPolicyTest {
    private val url = "https://www.drshlemko.com/read/file.pdf?key=private"

    @Test fun createsSafeUnicodeNamesAndHidesQuery() {
        val bytes = BrowserDownloadPolicy.request(url, null, "application/octet-stream", -1)!!
        assertEquals("file.pdf", bytes.name)
        val ua = BrowserDownloadPolicy.request(url, "attachment; filename*=UTF-8''%D0%A2%D0%B5%D1%81%D1%82.pdf",
            "APPLICATION/PDF; charset=binary", 100)!!
        assertEquals("Тест.pdf", ua.name)
        val media = BrowserDownloadPolicy.request(url, "attachment; filename=\"../../folder/a.b\\scan\u202E.exe\"",
            "image/jpeg", 10)!!
        assertEquals("scan.jpg", media.name)
    }

    @Test fun unknownHostsTypesAndLargeFilesAreExternalOnly() {
        for (source in listOf("http://www.drshlemko.com", "file:///data", "blob:https://www.drshlemko.com/test",
            "https://user@www.drshlemko.com/file", "data:application/pdf;base64,xxx")) {
            assertNull(BrowserDownloadPolicy.request(source, null, "application/pdf", 12))
        }
        assertNull(BrowserDownloadPolicy.request("https://example.org/a.pdf", null, "application/pdf", 12)!!.mime)
        assertNull(BrowserDownloadPolicy.request(url, null, "text/html", 12)!!.mime)
        assertNull(BrowserDownloadPolicy.request(url, null, "application/pdf", BrowserDownloadPolicy.MAX_BYTES + 1)!!.mime)
        assertEquals("application/pdf", BrowserDownloadPolicy.request(url, null, "application/pdf", BrowserDownloadPolicy.MAX_BYTES)!!.mime)
    }

    @Test fun redirectCannotLeaveOriginOrDowngrade() {
        assertEquals("https://www.drshlemko.com/r.pdf", BrowserDownloadPolicy.redirect(url, "/r.pdf"))
        for (target in listOf("//example.org/x", "//drshlemko.com/x", "http://www.drshlemko.com",
            "https://www.drshlemko.com:4000/x", "javascript:void(0)", "no spaces"))
            assertNull(BrowserDownloadPolicy.redirect(url, target))
    }

    @Test fun checksActualTypeAndHeaderTogether() {
        val pdf = "%PDF-1.7\n%test".toByteArray()
        assertTrue(BrowserDownloadPolicy.matches("application/pdf", "application/octet-stream", pdf))
        assertFalse(BrowserDownloadPolicy.matches("application/pdf", "text/html", pdf))
        assertFalse(BrowserDownloadPolicy.matches("application/pdf", null, "<html>access denied".toByteArray()))
        assertFalse(BrowserDownloadPolicy.matches("image/png", null, pdf))
        assertTrue(BrowserDownloadPolicy.matches("image/webp", null, "RIFF____WEBP".toByteArray()))
        assertFalse(BrowserDownloadPolicy.matches("image/webp", null, ByteArray(3)))
    }
}
