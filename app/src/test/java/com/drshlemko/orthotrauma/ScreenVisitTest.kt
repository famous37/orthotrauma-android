package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ScreenVisitTest {
    private fun visit(page: String, from: String = "home", guide: String = "distal-radius",
                      tool: String? = null, system: String? = null) =
        screenVisit(page, from, guide, tool, system)

    @Test fun settingsRetainOnlyTheActiveDestination() {
        for (page in listOf("reading","atlas","web","exam","calculators","articles","saved","duty")) {
            assertEquals(visit(page), visit("settings", page))
            assertNotEquals(visit(page), visit("home", page))
        }
    }
    @Test fun directToolsAndClassificationsDoNotShareListState() {
        assertEquals(visit("calculators", tool="shock"), visit("settings", "calculators", tool="shock"))
        assertNotEquals(visit("calculators", tool="shock"), visit("calculators"))
        assertNotEquals(visit("atlas", system="garden"), visit("atlas", system="neer"))
        assertNotEquals(visit("reading"), visit("reading", guide="ankle"))
    }
    @Test fun staleParametersCannotInvalidateAnotherScreen() {
        assertEquals(visit("exam"),visit("exam", tool="rust", system="garden"))
        assertEquals(visit("reading"),visit("reading", "web", tool="rust"))
    }
    @Test fun toolActionsKeepTheirTargetSize() {
        assertFalse(stackedToolTitle(358f,17f,1f,3))
        assertTrue(stackedToolTitle(230f,17f,1f,3))
        assertTrue(stackedToolTitle(288f,17f,1f,18))
        assertTrue(stackedToolTitle(358f,22f,1.4f,4))
    }
    @Test fun newExaminationLeavesReviewMode() {
        val session = DutySession()
        session.reviewMode.value = true
        session.clear()
        assertFalse(session.reviewMode.value)
    }
    @Test fun themeSamplesRespondToTextScaleAndWindowWidth() {
        assertEquals(1,appearanceColumns(258f,19.5f))
        assertEquals(2,appearanceColumns(326f,19.5f))
        assertEquals(1,appearanceColumns(326f,26f))
        assertEquals(4,appearanceColumns(706f,19.5f))
    }
    @Test fun textStepsReachBothEndsAndStayInBounds() {
        assertEquals(85,textScaleStep(85,false))
        assertEquals(130,textScaleStep(130,true))
        assertEquals(105,textScaleStep(100,true))
        assertEquals(95,textScaleStep(100,false))
        assertEquals(130,textScaleStep(129,true))
    }
}
