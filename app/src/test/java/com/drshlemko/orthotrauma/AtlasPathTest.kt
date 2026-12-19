package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class AtlasPathTest {
    private val question = LibraryText("Ознака", "Finding")
    private fun option(id: String) = AtlasOption(LibraryText("Вибір $id", "Choice $id"), id)
    private fun step(vararg next: String) = AtlasStep(question, question, next.map { option(it) })
    private val steps = mapOf(
        "start" to step("left-path", "right-path"),
        "left-path" to step("a", "b"),
        "right-path" to step("c", "d")
    )
    private val results = listOf("a", "b", "c", "d").associateWith {
        AtlasResult(it.uppercase(), question, question, question)
    }
    private fun walk(vararg choices: Int) = atlasPath(steps, results, choices.toList())

    @Test fun noGradeBeforeAllRequiredFindings() {
        assertEquals(steps["start"], walk().pending)
        assertNull(walk().result)
        assertEquals(steps["right-path"], walk(1).pending)
        assertNull(walk(1).result)
    }

    @Test fun branchesAndRevisionsDoNotReuseLaterFindings() {
        assertEquals("A", walk(0, 0).result?.code)
        assertEquals("B", walk(0, 1).result?.code)
        assertEquals("C", walk(1, 0).result?.code)
        val complete = walk(1, 1)
        assertEquals("D", complete.result?.code)
        assertNull(complete.pending)
        assertEquals("Choice d", complete.answers.last().option?.label?.get("en"))
        assertEquals("Вибір d", complete.answers.last().option?.label?.get("uk"))
        val revised = walk(0)
        assertEquals(1, revised.answers.size)
        assertEquals(steps["left-path"], revised.pending)
        assertNull(revised.result)
    }

    @Test fun uncertaintyAtAnyQuestionAndInvalidPathsNeverGrade() {
        for (path in listOf(walk(-1), walk(0, -1), walk(1, -1), walk(1, 9), walk(0, 0, 0))) {
            assertNull(path.pending)
            assertNull(path.result)
        }
        val uncertain = walk(1, -1).answers.last()
        assertNull(uncertain.option)
        assertEquals(steps["right-path"], uncertain.step)
    }
}
