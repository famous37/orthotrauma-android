package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test
import kotlin.random.Random

class BrowserTabsTest {
    private val a = "https://www.drshlemko.com/a"
    private val b = "https://surgeryreference.aofoundation.org/b"

    @Test fun navigationKeepsIndependentTitlesAndReadingPositions() {
        val first = BrowserTabs().open(a, true)
        val second = first.update(first.activeId, a, "Fractures", 480)
            .open(b, true)
        val restored = second.update(second.activeId, b, "AO", 910).select(first.activeId)
        assertEquals(BrowserTab(first.activeId, a, "Fractures", 480), restored.current)
        assertEquals(910, restored.select(second.activeId).current?.scrollY)
        assertSame(restored, restored.update(second.activeId, a, "Stale", 200))
        assertSame(restored, restored.select(999))
    }

    @Test fun duplicatedUrlsAreIndependentAndReplacementInvalidatesOldCallbacks() {
        val first = BrowserTabs().open(a, true)
        val second = first.update(first.activeId, a, "A", 81).open(a, true)
        assertEquals(0, second.current?.scrollY)
        assertEquals(81, second.select(first.activeId).current?.scrollY)
        val fresh = second.open(b, false)
        assertEquals(2, fresh.entries.size)
        assertNotEquals(second.activeId, fresh.activeId)
        assertSame(fresh, fresh.update(second.activeId, a, "Late", 32))
        assertEquals(b, fresh.current?.url)
    }

    @Test fun closeSelectsNeighbourThenClearsAndDoesNotRecycleIds() {
        val all = BrowserTabs().open(a, false).open(b, true).open(a, true)
        val (first, middle, last) = all.entries.map { it.id }
        assertEquals(last, all.select(middle).close(middle).activeId)
        assertEquals(middle, all.close(last).activeId)
        assertEquals(last, all.close(first).activeId)
        val none = all.clear()
        assertTrue(none.entries.isEmpty())
        assertNull(none.current)
        assertTrue(none.open(b, true).activeId > last)
        assertSame(none, none.close(first))
    }

    @Test fun untrustedTabsAndRedirectsCannotEnterTheList() {
        val base = BrowserTabs().open(a, true)
        for (url in listOf("https://example.org", "http://www.drshlemko.com", "file:///a",
            "https://user@drshlemko.com", "https://drshlemko.com.example.org/")) {
            assertSame(base, base.open(url, true))
            assertSame(base, base.open(url, false))
            assertSame(base, base.update(base.activeId, url, "Title", 50))
        }
        val checked = base.update(base.activeId, a, "x".repeat(1024), -2)
        assertEquals(256, checked.current?.title?.length)
        assertEquals(0, checked.current?.scrollY)
    }

    @Test fun noSilentEvictionOrSelectionAtCapacity() {
        var tabs = BrowserTabs()
        repeat(BrowserTabs.LIMIT) { tabs = tabs.open(a + it, true) }
        assertTrue(tabs.full)
        assertSame(tabs, tabs.open(b, true))
        assertEquals(b, tabs.open(b, false).current?.url)
        assertFalse(tabs.close(tabs.activeId).full)
    }

    @Test fun mixedOperationsPreserveActiveIdAndBoundedState() {
        val random = Random(158)
        var tabs = BrowserTabs()
        repeat(10000) {
            val id = tabs.entries.randomOrNull(random)?.id ?: 0
            tabs = when (random.nextInt(10)) {
                0, 1, 2, 3 -> tabs.open(a + it, true)
                4 -> tabs.open(b, false)
                5, 6 -> tabs.close(id)
                7 -> tabs.select(id)
                8 -> tabs.update(id, b, "AO", random.nextInt())
                else -> tabs.clear()
            }
            assertEquals(tabs.entries.isEmpty(), tabs.current == null)
            assertEquals(tabs.entries.size, tabs.entries.distinctBy { it.id }.size)
            assertTrue(tabs.entries.size <= BrowserTabs.LIMIT)
            assertTrue(tabs.entries.all { it.id > 0 && it.scrollY >= 0 })
        }
    }
}
