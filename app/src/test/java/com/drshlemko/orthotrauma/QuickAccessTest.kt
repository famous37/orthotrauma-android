package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class QuickAccessTest {
    @Test fun reopeningMovesAnItemWithoutDuplicatingIt() {
        assertEquals(listOf("abi","atlas:weber","article:ankle-fracture"),
            recentOrder(listOf("atlas:weber","abi","article:ankle-fracture"),"abi"))
    }
    @Test fun recentLimitIsEnforced() {
        assertEquals((15 downTo 4).map(Int::toString), (1..15).fold(emptyList<String>()) { a,i -> recentOrder(a,"$i") })
    }
    @Test fun readingPositionRoundTrip() {
        val mark = ReadingMark(8, 136)
        assertEquals(mark, ReadingMark.decode(mark.encode(), 9))
        assertEquals(ReadingMark(0, 50), ReadingMark.decode("0/50", 3))
    }
    @Test fun invalidOrStalePositionReturnsToTop() {
        for (value in listOf(null,"","0/0","-1/0","0/-1","6/1","1/2/3","1/100001","abi"))
            assertNull(ReadingMark.decode(value,6))
    }
    @Test fun copyKeepsExplanationAndCaution() {
        assertEquals("ABI\nABI = 0,92\nПояснення\nУвага", scoreText("ABI","ABI = 0,92","Пояснення","Увага"))
        assertEquals("ABI\n0.92", scoreText("ABI","0.92","",""))
    }
}
