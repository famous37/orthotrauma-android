package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class RadiologyRouteTest {
    private fun type(path: String, main: Boolean = false) =
        RadiologyRoute.type("GET", "https", RadiologyRoute.HOST, path, main)

    @Test fun onlyAtlasPageMayBecomeADocument() {
        assertEquals("text/html", type(RadiologyRoute.INDEX, main = true))
        assertNull(type(RadiologyRoute.INDEX))
        for (path in listOf("/assets/library.json", "/assets/radiology/atlas.js",
            "/assets/radiology/atlas.css", "/assets/radiology/normal.json", "/assets/radiology/android.js", "/assets/radiology/registry.js", "/images/study_neck_ap.webp",
            "/assets/radiology/normal/wrist-ap.jpg")) {
            assertNotNull(path, type(path))
            assertNull(path, type(path, main = true))
        }
    }

    @Test fun resourceBoundaryRejectsOtherOriginsAndAssets() {
        val host = RadiologyRoute.HOST
        val index = RadiologyRoute.INDEX
        assertNull(RadiologyRoute.type("POST", "https", host, index, true))
        assertNull(RadiologyRoute.type("GET", "http", host, index, true))
        assertNull(RadiologyRoute.type("GET", "https", "$host.external", index, true))
        for (path in listOf("/assets/meds/reader.js", "/assets/radiology/normal/../app.jpg",
            "/images/study_x%2Ffile.webp", "/assets/privacy_policy.md", "/images/brand_tree.png",
            "/assets/radiology/normal/invalid.svg", "/assets/radiology/normal/a.jpg.js")) {
            assertNull(path, type(path))
        }
    }

    @Test fun studyIdsMatchNativeReaderAndGuideLinksAreScoped() {
        assertEquals("study_neck_ap", RadiologyRoute.study("/images/study_neck_ap.webp"))
        assertNull(RadiologyRoute.study("/images/extra.webp"))
        assertEquals("femoral-neck", RadiologyRoute.guideId("/article/femoral-neck"))
        assertNull(RadiologyRoute.guideId("/article/../meds"))
        assertNull(RadiologyRoute.guideId("/article/"))
        assertEquals("study_shaft_out", RadiologyRoute.bookmark("study_shaft_out"))
        assertEquals("", RadiologyRoute.bookmark("x".repeat(121)))
        assertEquals("", RadiologyRoute.bookmark("study_x?other=1"))
    }

    @Test fun onlyMeasurementAssetsCanBeRequested() {
        for (file in listOf("measure.js", "geometry.js", "measurement-data.js", "measure.css")) {
            val path = "/assets/radiology/$file"
            assertEquals(if (file.endsWith(".css")) "text/css" else "application/javascript", type(path))
            assertNull(type(path, main = true))
        }
        assertNull(type("/assets/radiology/measurement-data.json"))
        assertNull(type(RadiologyRoute.PICK))
        assertNull(type(RadiologyRoute.PICK, main = true))
    }

    @Test fun imageLimitsCoverBytesDimensionsAndPixelCountIndependently() {
        val limit = 20L * 1024 * 1024
        for (mime in listOf("image/jpeg", "image/png", "image/webp")) {
            assertTrue(RadiologyRoute.acceptsImage(limit, 4000, 4000, mime))
            assertTrue(RadiologyRoute.acceptsImage(100, 8192, 1000, mime))
            assertFalse(RadiologyRoute.acceptsImage(100, 4001, 4000, mime))
            assertFalse(RadiologyRoute.acceptsImage(100, 8193, 1000, mime))
            assertFalse(RadiologyRoute.acceptsImage(100, 1000, 8193, mime))
            assertFalse(RadiologyRoute.acceptsImage(100, 0, 1000, mime))
            assertFalse(RadiologyRoute.acceptsImage(100, 1000, -1, mime))
            assertFalse(RadiologyRoute.acceptsImage(limit + 1, 4000, 4000, mime))
            assertFalse(RadiologyRoute.acceptsImage(0, 4000, 4000, mime))
        }
        for (mime in listOf("image/svg+xml", "image/gif", "text/html", null))
            assertFalse(RadiologyRoute.acceptsImage(100, 400, 400, mime))
    }

    @Test fun importedImagesUseOneShotStreamsAndClearBuffers() {
        val images = RadiologyImages()
        for (mime in listOf("image/jpeg", "image/png", "image/webp")) {
            val source = byteArrayOf(1, 2, 3, 4)
            val image = RadiologyImage(source, 3, mime)
            val path = image.path
            images.offer(image)
            assertEquals(mime, type(path))
            assertNull(type(path, main = true))
            assertNull(type(path + ".js"))
            assertNull(type(path.replace("/local-image/", "/local-image/../")))
            assertNull(images.take(path + "x"))
            val stream = requireNotNull(images.take(path))
            assertNull(images.take(path))
            assertArrayEquals(byteArrayOf(1, 2, 3), stream.use { it.readBytes() })
            assertArrayEquals(ByteArray(4), source)
        }
    }

    @Test fun disposalAndOldExpiryCallbacksDoNotLeakOrInvalidateNewImports() {
        val images = RadiologyImages()
        val bytes = byteArrayOf(1, 2)
        val first = RadiologyImage(bytes, 2, "image/png")
        val next = RadiologyImage(byteArrayOf(3, 4), 2, "image/png")
        images.offer(first)
        images.offer(next)
        images.clear(first.path)
        assertNotEquals(first.path, next.path)
        assertArrayEquals(ByteArray(2), bytes)
        assertNull(images.take(first.path))
        assertSame(next, images.take(next.path))
        next.close()
        val remaining = RadiologyImage(byteArrayOf(5), 1, "image/png")
        images.offer(remaining)
        images.clear()
        assertNull(images.take(remaining.path))
        assertEquals(-1, remaining.read())
    }
}
