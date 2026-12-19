package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class DutySessionTest {
    private fun choice(id: String) = DutyChoice(id, LibraryText(id, id))
    private val left = choice("left")
    private val right = choice("right")
    private val upper = ExamRegion(choice("upper"), listOf(
        ExamField(choice("radial_pulse"), listOf(choice("present"), choice("absent"), choice("nt")))
    ))
    private val l = ExamKey("left", "radial_pulse")
    private val r = ExamKey("right", "radial_pulse")
    private fun start() = DutySession().apply {
        chooseRegion(upper)
        chooseSide(left)
        stage = choice("initial")
    }

    @Test fun examNeedsAStageAndAtLeastOneFinding() {
        val s = start()
        s.record()
        assertTrue(s.history.isEmpty())
        s.stage = null
        s.entries[l] = choice("nt")
        s.record()
        assertTrue(s.history.isEmpty())
        assertEquals("nt", s.entries[l]?.id)
    }

    @Test fun bilateralFindingsStayIndependentAcrossExams() {
        val s = start()
        s.entries[l] = choice("absent")
        s.side = right
        s.entries[r] = choice("nt")
        s.chooseSide(right)
        s.chooseRegion(ExamRegion(choice("lower"), emptyList()))
        assertEquals(left, s.affected)
        assertEquals(upper, s.region)
        s.record()
        assertTrue(s.entries.isEmpty())
        assertNull(s.stage)
        assertEquals(left, s.side)
        assertTrue(s.locked)
        s.stage = choice("post-reduction")
        s.entries[l] = choice("present")
        s.record()
        assertEquals(1, s.reviewIndex)
        assertEquals("absent", s.history[0].entries[l]?.id)
        assertEquals("nt", s.history[0].entries[r]?.id)
        assertEquals("present", s.history[1].entries[l]?.id)
        assertNull(s.history[1].entries[r])
    }

    @Test fun newCaseClearsRecordsAndUnfinishedExam() {
        val s = start()
        s.entries[l] = choice("present")
        s.record()
        s.stage = choice("repeat")
        s.entries[r] = choice("nt")
        s.clear()
        assertFalse(s.active)
        assertFalse(s.locked)
        assertNull(s.side)
        assertTrue(s.history.isEmpty())
        assertTrue(s.entries.isEmpty())
        assertEquals(-1, s.reviewIndex)
    }
}
