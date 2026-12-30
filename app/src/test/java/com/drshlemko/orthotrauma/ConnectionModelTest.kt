package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ConnectionModelTest {
    private val site = "https://www.drshlemko.com/2026/05/fractures-of-lower-limb-evidence-based.html"
    private val books = "https://famous37.github.io/"

    @Test fun siteSectionIsSelectedUsingTheActualLanguage() {
        for (lang in listOf("uk", "en")) {
            val url = "$site?lang=$lang"
            assertEquals(url, ConnectionRoutes.resolve("site", url, lang))
            assertEquals("$url#$lang-ankle", ConnectionRoutes.resolve("site", url, lang, "ankle"))
        }
        assertNull(ConnectionRoutes.resolve("site", "$site?lang=en", "uk"))
        assertNull(ConnectionRoutes.resolve("site", "$site?lang=uk", "uk", "foo#bar"))
        assertNull(ConnectionRoutes.resolve("site", "$site?lang=uk&jump=outside", "uk"))
        assertNull(ConnectionRoutes.resolve("site", "$site?lang=uk".replace(".com/", ".com.example/"), "uk"))
    }

    @Test fun readerAddressesMatchOnlyTheirOwnRoute() {
        val ao = books + "ao-fracture-reader/#p=354&r=3"
        val campbell = books + "campbell-ua-reader/ao/#s=4217"
        assertEquals(ao, ConnectionRoutes.resolve("ao", ao, "uk"))
        assertEquals(campbell, ConnectionRoutes.resolve("campbell", campbell, "uk"))
        assertNull(ConnectionRoutes.resolve("campbell", ao, "uk"))
        assertNull(ConnectionRoutes.resolve("ao", ao, "en"))
        assertNull(ConnectionRoutes.resolve("ao", ao, "uk", "ankle"))
        assertNull(ConnectionRoutes.resolve("ao", ao.replace("354", "0"), "uk"))
        assertNull(ConnectionRoutes.resolve("campbell", campbell + "&jump=other", "uk"))
    }

    @Test fun printedAndReaderNumbersMustBeInsideTheCorrectEdition() {
        val ao = books + "ao-fracture-reader/#p="
        val campbell = books + "campbell-ua-reader/ao/#s="
        assertNotNull(ConnectionRoutes.resolve("ao", ao + "1076&r=3", "uk"))
        assertNull(ConnectionRoutes.resolve("ao", ao + "1077&r=3", "uk"))
        assertNull(ConnectionRoutes.resolve("ao", ao + "354", "uk"))
        assertNotNull(ConnectionRoutes.resolve("campbell", campbell + "5304", "uk"))
        assertNull(ConnectionRoutes.resolve("campbell", campbell + "5305", "uk"))
        assertNull(ConnectionRoutes.resolve("campbell", campbell + "4217", "en"))
    }

    @Test fun paediatricNavigationAndBothSupplementsAreLocalised() {
        val base = books + "ao-pediatric-reader/"
        for (lang in listOf("uk", "en")) {
            val nav = base + "navigation/$lang/distal-humerus.html#meta"
            assertEquals(nav, ConnectionRoutes.resolve("pediatric", nav, lang))
            assertNull(ConnectionRoutes.resolve("pediatric", nav.replace("#meta", ""), lang))
            val suffix = if (lang == "uk") ".uk.html" else ".html"
            for (id in listOf("61b62fb3f359806c2961", "5f8ea6cba84b43018914")) {
                val link = base + "supplement/$id$suffix"
                assertEquals(link, ConnectionRoutes.resolve("pediatric", link, lang))
                assertNull(ConnectionRoutes.resolve("pediatric", link, if (lang == "uk") "en" else "uk"))
            }
        }
        assertNull(ConnectionRoutes.resolve("pediatric", base + "supplement/other.html", "en"))
    }

    @Test fun packIntegrityCoversDataAndVersion() {
        val digest = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
        val pack = DictionaryVersion("upper", 1, 3, digest, 1)
        assertEquals("1:$digest", pack.stamp)
        assertNotEquals(pack.stamp, pack.copy(version = 2).stamp)
        assertTrue(pack.accepts("abc".toByteArray()))
        assertFalse(pack.accepts("abd".toByteArray()))
        assertFalse(pack.accepts("abcd".toByteArray()))
        assertFalse(pack.copy(size = 4).accepts("abc".toByteArray()))
        assertTrue(runCatching { pack.copy(id = "other") }.isFailure)
        assertTrue(runCatching { pack.copy(size = -1) }.isFailure)
        assertTrue(runCatching { pack.copy(count = 0) }.isFailure)
        assertTrue(runCatching { pack.copy(digest = "missing") }.isFailure)
    }
}
