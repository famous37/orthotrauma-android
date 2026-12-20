package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class MotionAndBlockTest {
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
    @Test fun blockTerms() {
        listOf("блокада","вивих","Діти","LAST","lidocaine","fracture reduction").forEach { assertTrue(blockMatch(it)) }
        assertFalse(blockMatch("unrelated search"))
    }
}
