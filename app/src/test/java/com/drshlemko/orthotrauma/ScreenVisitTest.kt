package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test
import androidx.compose.ui.unit.dp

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
        assertEquals(166.dp, toolLabelSpace(374.dp,0.dp))
        assertEquals(96.dp, toolLabelSpace(304.dp,0.dp))
        assertEquals(0.dp, toolLabelSpace(170.dp,0.dp))
    }
    @Test fun splitToolKeepsTheCountAndThreeButtonsClearOfTheCamera() {
        val edge = readerEdge(400.dp,58.dp,184.dp,216.dp)
        assertEquals(106.dp, toolLabelSpace(384.dp,edge.gap))
        assertTrue((384.dp-edge.gap)/2f >= 48.dp*3 + 4.dp)
    }
    @Test fun cameraFallbackKeepsBothSideAndWideNotchButtonsReachable() {
        val left = readerEdge(390.dp,40.dp,24.dp,56.dp)
        assertEquals(104.dp, toolLabelSpace(390.dp-16.dp-left.start,left.gap))
        val wide = readerEdge(360.dp,44.dp,90.dp,270.dp)
        assertEquals(44.dp, wide.top)
        assertEquals(136.dp, toolLabelSpace(344.dp,wide.gap))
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
