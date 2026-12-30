package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class LearningRouteTest {
    private fun type(path: String?, main: Boolean = false, scheme: String? = "https",
                     host: String? = LearningRoute.HOST, method: String = "GET",
                     query: String? = null, fragment: String? = null) =
        LearningRoute.type(method, scheme, host, path, main, query, fragment)

    @Test fun theOnlyDocumentIsTheBundledReader() {
        assertEquals("text/html", type(LearningRoute.INDEX, main = true))
        assertNull(type(LearningRoute.INDEX))
        for ((path, mime) in mapOf(
            "/assets/learning/android.js" to "application/javascript",
            "/assets/learning/model.js" to "application/javascript",
            "/assets/learning/view.js" to "application/javascript",
            "/assets/learning/style.css" to "text/css",
            "/assets/library.json" to "application/json",
            "/assets/learning/topics.json" to "application/json",
            "/studies/study_neck_ap.webp" to "image/webp"
        )) {
            assertEquals(path, mime, type(path))
            assertNull(path, type(path, main = true))
        }
    }

    @Test fun strictOriginAndReadOnlyRequests() {
        val index = LearningRoute.INDEX
        val host = LearningRoute.HOST
        for (other in listOf(null, "appassets.androidplatform.net", "$host.example", "$host:443", "user@$host"))
            assertNull(type(index, true, host = other))
        for (scheme in listOf(null, "file", "content", "http", "data"))
            assertNull(type(index, true, scheme = scheme))
        for (method in listOf("POST", "DELETE", "HEAD"))
            assertNull(type(index, true, method = method))
        assertNull(type(index, true, query = "lang=en"))
        assertNull(type(index, true, fragment = "case"))
        assertNull(type("/assets/library.json", query = ""))
        assertNull(type(null))
    }

    @Test fun noAccessToOtherToolsOrPrivateFiles() {
        for (path in listOf("/assets/learning/../library.json", "/assets/radiology/registry.js",
            "/assets/notes/templates.js", "/assets/meds/catalog.js", "/assets/learning/model.js.bak",
            "/assets/learning/%76iew.js", "/assets/search_terms.json", "/article/ankle-fracture",
            "/studies/study_neck.webp.js", "/studies/study_x%2Fy.webp", "/studies/study_../a.webp",
            "/studies/study_.webp", "/studies/study_" + "a".repeat(65) + ".webp")) {
            assertNull(path, type(path))
            assertNull(path, type(path, main = true))
        }
        assertEquals("study_ben_base", LearningRoute.study("/studies/study_ben_base.webp"))
    }
}
