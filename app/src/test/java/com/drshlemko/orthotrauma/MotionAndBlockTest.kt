package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test
import androidx.compose.ui.unit.dp

class MotionAndBlockTest {
    @Test fun keepWebDockStableDuringFling() {
        val action = SettledAction()
        assertFalse(action.move(false, 0))
        assertTrue(action.move(true, 5))
        assertFalse(action.move(true, 118))
        assertEquals(113L, action.remaining(125))
        assertEquals(0L, action.remaining(238))
        assertTrue(action.commit())
        assertTrue(action.move(false, 300))
        assertFalse(action.move(true, 340))
        assertEquals(0L, action.remaining(420))
        assertTrue(action.commit())
        assertTrue(action.move(false, 450))
        assertEquals(0L, action.remaining(571))
        assertFalse(action.commit())
    }

    @Test fun supportedDisplayRates() {
        assertEquals(120f,preferredHz(listOf(60f,90f,120f,144f)),0f)
        assertEquals(119.88f,preferredHz(listOf(59.94f,119.88f)),0f)
        assertEquals(90f,preferredHz(listOf(60f,90f)),0f)
        assertEquals(0f,preferredHz(listOf(60f)),0f)
        assertEquals(0f,preferredHz(emptyList()),0f)
    }
    @Test fun doseLimits() {
        assertEquals(75,lidocaineLeft(25.0,0.0))
        assertEquals(55,lidocaineLeft(25.0,20.0))
        assertEquals(54,lidocaineLeft(25.0,20.1))
        assertEquals(200,lidocaineLeft(100.0,0.0))
        assertEquals(0,lidocaineLeft(50.0,151.0))
        assertNull(lidocaineLeft(9.999,0.0))
        assertNull(lidocaineLeft(50.0,-1.0))
        assertNull(lidocaineLeft(Double.NaN,0.0))
    }
    @Test fun completeGuideGroups() {
        val keys = GuideGroup.entries.flatMap { it.ids.toList() }
        assertEquals(27, keys.size)
        assertEquals(keys.size,keys.toSet().size)
        val sample = (keys + "new").map { LibraryItem("article:$it",LibraryText(it,it),null,it) }
        val grouped = groupArticles(sample.reversed())
        assertEquals(sample,grouped.values.flatten())
    }
    @Test fun anatomyAndReferenceIntegrity() {
        for(uk in listOf(true,false)) {
            val pages = topics(uk)
            assertEquals("LAST",pages.last().title)
            assertEquals(if(uk)"Кетамін" else "Ketamine", pages[KETAMINE_PAGE].title)
            assertEquals(ketamineRefs, pages[KETAMINE_PAGE].sources.map { blockReferences[it] })
            assertTrue(pages.all { it.sources.isNotEmpty() && it.sources.all { id -> id in blockReferences.indices } })
            val diagrams = (1..5).flatMap { blockPlates(it,uk) }
            assertEquals(12,diagrams.size)
            assertTrue(diagrams.all { it.legend.lines().size==4 && it.child.isNotEmpty() && it.path.isNotEmpty() })
            assertTrue(blockPlates(KETAMINE_PAGE,uk).isEmpty())
            val cards = pages[KETAMINE_PAGE].parts
            assertEquals(cards.indices.toSet(), (0..3).flatMap { ketamineCards(it) }.toSet())
            assertFalse(ketamineCards(1).any { it in 6..7 })
            assertFalse(ketamineCards(2).any { it in listOf(4,5,11) })
            assertEquals(9,ketamineCards(3).first())
        }
    }
    @Test fun medicationControlsUseOnlyTheRequiredCutoutSpace() {
        assertEquals(listOf(112,0,0,0),medicationToolbar(112,null))
        assertEquals(listOf(0,0,0,0),medicationToolbar(112,ReaderEdge()))
        val camera = readerEdge(412.dp,48.dp,188.dp,224.dp)
        assertEquals(listOf(0,48,0,0),medicationToolbar(112,camera))
        val wide = readerEdge(360.dp,43.2.dp,90.dp,270.dp)
        assertEquals(listOf(44,0,0,0),medicationToolbar(112,wide))
    }

    @Test fun medicationControlsAvoidBothCornerCameraPositions() {
        val left=readerEdge(390.dp,40.dp,24.dp,56.dp)
        val right=readerEdge(390.dp,40.dp,334.dp,366.dp)
        assertEquals(listOf(0,0,62,0),medicationToolbar(104,left))
        assertEquals(listOf(0,0,0,62),medicationToolbar(104,right))
    }
    @Test fun blockTerms() {
        listOf("блокада","вивих","Діти","LAST","lidocaine","fracture reduction","кетамін діти","ketamine sedation").forEach { assertTrue(blockMatch(it)) }
        assertFalse(blockMatch("unrelated search"))
    }
}
