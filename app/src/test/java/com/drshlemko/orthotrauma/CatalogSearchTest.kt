package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class CatalogSearchTest {
    @Test fun imagingAliasesMatchAcrossLanguagesAndForms() {
        val aliases = listOf("рентґен", "рентгенівські", "Пулюй", "Пулюя", "пулюївський",
            "X-Ray", "x ray", "X‑rays", "radiograph", "radiography", "radiographs")
        aliases.forEach { source ->
            val index = normalizeLibraryText("tibia $source")
            aliases.forEach { q ->
                assertTrue("$q • $source", CatalogSearch("$q tibia").matches(index))
            }
        }
        assertFalse(CatalogSearch("xray").matches(normalizeLibraryText("maxray")))
    }

    @Test fun onlyAnEmptyFieldShowsTheWholeDirectory() {
        val index = normalizeLibraryText("Garden")
        assertTrue(CatalogSearch("   ").matches(index))
        for (q in listOf("---", "?!", "’", "…")) assertFalse(CatalogSearch(q).matches(index))
    }

    @Test fun compatibilityCharactersAndApostrophes() {
        assertTrue(CatalogSearch("ＱｕｉｃｋＤＡＳＨ").matches(normalizeLibraryText("QuickDASH")))
        for (q in listOf("м'язи","м’язи","мʼязи","м‘язи","мязи")) {
            assertTrue(CatalogSearch(q).matches(normalizeLibraryText("М’язи")))
        }
    }

    @Test fun anExactScoreBeatsAReferenceInAnotherTool() {
        val first = LibraryItem("rts", LibraryText("RTS", "RTS"), null, "rts gcs")
        val exact = LibraryItem("gcs", LibraryText("GCS", "GCS"), null, "gcs")
        assertEquals(listOf(exact, first), listOf(first, exact).matching("gCs"))
    }

    @Test fun ageAliasesMatchTheAtlasAndDirectory() {
        val child = normalizeLibraryText(populationKeywords("child"))
        for (q in listOf("діти","дитячий","дитячі","pediatric","children","paediatric")) {
            assertTrue(CatalogSearch(q).matches(child))
        }
        assertFalse(CatalogSearch("adult").matches(child))
    }

    @Test fun medicationSearchUsesBothLanguagesAndOpensOnlyKnownRoutes() {
        val infection = medicationEntry("dfi", LibraryText("Інфекція стопи", "Diabetic foot infection"),
            true, "діабетична стопа iwgdf")
        val medicine = medicationEntry("glucose", LibraryText("Глюкоза", "Glucose"),
            false, "dextrose декстроза")
        val entries = listOf(infection, medicine, diabetesEntry)
        for (q in listOf("diabetes", "ЦД", "діабетична стопа", "діабетичної стопи", "diabetic foot")) {
            assertEquals(q, "meds/diabetes", entries.matching(q).first().key)
        }
        for (q in listOf("DFI", "Інфекція", "infection iwgdf")) {
            assertEquals(q, "meds/p/dfi", entries.matching(q).single().key)
        }
        for (q in listOf("glucose", "ГЛЮКОЗА", "dextrose", "декстроза")) {
            assertEquals(q, "meds/d/glucose", entries.matching(q).single().key)
        }
        assertTrue(entries.all { it.isMedication })
        assertTrue(entries.matching("").isEmpty())
        assertTrue(entries.matching("---").isEmpty())
    }

    @Test(expected = IllegalArgumentException::class)
    fun aMedicationIdCannotInjectAnotherRoute() {
        medicationEntry("glucose/dfi", LibraryText("Глюкоза", "Glucose"), false, "")
    }
}
