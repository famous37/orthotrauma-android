package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class VoiceQueryTest {
    @Test fun recogniserLocaleFollowsTheInterface() {
        assertEquals("uk-UA", VoiceQuery("uk", "").localeTag)
        assertEquals("en-GB", VoiceQuery("en", "").localeTag)
    }

    @Test fun normaliseOnlyWhitespace() {
        val request = VoiceQuery("uk", "AO")
        assertEquals("перелом п’ястка", request.preview("  перелом\n\tп’ястка ", "uk", "AO"))
        assertEquals("AO 31-A1", request.preview("AO\u00a0 31-A1", "uk", "AO"))
    }

    @Test fun rejectEmptyOversizedAndInvisibleResults() {
        for (sample in listOf(null, "", " \t ", "a".repeat(257), "AO\u0000pelvis", "\u202E31A"))
            assertNull(VoiceQuery("en", "wrist").preview(sample, "en", "wrist"))
    }

    @Test fun preserveManualEditsAndLanguageChanges() {
        val request = VoiceQuery("en", "wrist")
        assertNull(request.preview("elbow", "en", "ankle"))
        assertNull(request.preview("elbow", "uk", "wrist"))
        assertEquals("elbow", request.preview("elbow", "en", "wrist"))
    }
}
