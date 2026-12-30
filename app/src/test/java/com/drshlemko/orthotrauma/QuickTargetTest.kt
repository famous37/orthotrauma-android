package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class QuickTargetTest {
    @Test fun anIncomingActionCannotDiscardUnsavedWork() {
        for (target in QuickTarget.entries) {
            assertEquals(QuickDisposition.OPEN, target.disposition("home", "", null))
            assertEquals(QuickDisposition.STAY, target.disposition(target.id, "", null))
            assertEquals(QuickDisposition.CONFIRM, target.disposition("home", "fracture", null))
            assertEquals(QuickDisposition.CONFIRM, target.disposition("calculators", "", "rust"))
            for (page in listOf("notes", "meds", "reading", "exam", "radiology", "web", "settings"))
                assertEquals(QuickDisposition.CONFIRM, target.disposition(page, "", null))
        }
    }

    @Test fun eachLauncherActionIsDistinctAndLocal() {
        val routes = QuickTarget.entries
        assertEquals(listOf("duty", "atlas", "calculators", "articles"), routes.map { it.id })
        assertEquals(routes.size, routes.map { it.requestCode }.toSet().size)
        assertEquals(routes.size, routes.map { it.shortcutId }.toSet().size)
        for (route in routes) {
            assertEquals(route, QuickTarget.fromAction(route.action))
            assertNull(QuickTarget.fromAction(route.id))
            assertNull(QuickTarget.fromAction(route.action + "?query=topic"))
            assertNull(QuickTarget.fromAction(route.action + "#section"))
            assertNull(QuickTarget.fromAction(route.action.uppercase()))
        }
    }

    @Test fun unknownAndExternalDestinationsAreIgnored() {
        for (action in listOf(null, "", "android.intent.action.MAIN", "android.intent.action.VIEW",
            "com.drshlemko.orthotrauma.quick.notes", "com.drshlemko.orthotrauma.quick.web",
            "https://www.drshlemko.com/", "article:ankle-fracture")) {
            assertNull(QuickTarget.fromAction(action))
        }
    }

    @Test fun compactSizesKeepAllFourActionsWithoutCrowdingLabels() {
        val widths = QuickBreakpoints(1f)
        assertEquals(QuickSize.ICONS, widths.size(0, 0))
        assertEquals(QuickSize.ICONS, widths.size(116, 116))
        assertEquals(QuickSize.ICONS, widths.size(widths.width - 1, 400))
        assertEquals(QuickSize.ICONS, widths.size(widths.width, widths.height - 1))
        assertEquals(QuickSize.LABELS, widths.size(widths.width, widths.height))
        assertEquals(QuickSize.BRANDED, widths.size(widths.width, widths.brandedHeight))
    }

    @Test fun textScalingAdjustsBothDimensions() {
        val normal = QuickBreakpoints(1f)
        val large = QuickBreakpoints(2f)
        assertEquals(QuickSize.BRANDED, normal.size(300, 180))
        assertEquals(QuickSize.ICONS, large.size(300, 180))
        assertEquals(QuickSize.LABELS, large.size(420, 180))
        assertEquals(QuickSize.BRANDED, large.size(420, 300))
        for (scale in listOf(.8f, -1f, Float.NaN, Float.POSITIVE_INFINITY)) {
            assertEquals(normal.width, QuickBreakpoints(scale).width)
        }
    }
}
