package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class HomeOrderTest {
    @Test fun unknownAndDuplicatePreferencesCannotHideASection() {
        val current = HomeSection.entries
        assertEquals(current, HomeSection.decode(null))
        assertEquals(current, HomeSection.decode("removed,,"))
        val order = HomeSection.decode("library,https://example.org,library,notes,notes")
        assertEquals(listOf(HomeSection.GUIDES, HomeSection.NOTES), order.take(2))
        assertEquals(current.size, order.size)
        assertEquals(current.toSet(), order.toSet())
    }

    @Test fun movingAndReloadingPreservesAllEntries() {
        val initial = HomeSection.entries.toList()
        var order = initial
        for (i in 1 until initial.size) order = order.moved(HomeSection.GUIDES, -1)
        assertEquals(HomeSection.GUIDES, order.first())
        assertEquals(initial.dropLast(1), order.drop(1))
        assertEquals(order, HomeSection.decode(order.joinToString(",") { it.id }))
        assertEquals(order, order.moved(HomeSection.GUIDES, -1))
        assertEquals(order, order.moved(order.last(), 1))
        assertEquals(order, order.moved(HomeSection.GUIDES, 3))
        for (i in 1 until order.size) order = order.moved(HomeSection.GUIDES, 1)
        assertEquals(initial, order)
    }

    @Test fun assessmentPriorityDoesNotOverwriteUserOrder() {
        val order = HomeSection.decode("library,notes,calculators")
        assertEquals(HomeSection.DUTY, order.forHome(true).first())
        assertEquals(1, order.forHome(true).count { it == HomeSection.DUTY })
        assertEquals(HomeSection.GUIDES, order.forHome(false).first())
        for (item in order) assertNotEquals(item.title("uk"), item.title("en"))
    }
}
