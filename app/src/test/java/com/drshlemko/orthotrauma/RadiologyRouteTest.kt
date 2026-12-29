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
}
