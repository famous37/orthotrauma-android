package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class CatalogSearchTest {
    @Test fun exactDestinationsPrecedeIncidentalBookMatches() {
        val exact = LibraryItem("renal", LibraryText("рШКФ", "eGFR"), null, "renal")
        val tool = LibraryItem("meds/t/renal", LibraryText("Кліренс", "Clearance"), null, "renal")
        val indirect = LibraryItem("other", LibraryText("Інше", "Other"), null, "adrenaline")
        val search = CatalogSearch("renal")
        val results = listOf(indirect, exact, tool).matching("renal")
        assertEquals(listOf(exact, tool, indirect), results)
        assertEquals(2, search.connectionIndex(results, emptyList()))
        assertEquals(2, search.connectionIndex(results.take(2), emptyList()))
        assertEquals(0, search.connectionIndex(listOf(indirect), emptyList()))
        assertEquals(0, search.connectionIndex(emptyList(), emptyList()))
        assertEquals(1, search.connectionIndex(listOf(indirect), listOf("other")))
    }

    @Test fun directoryKeywordsAreWholeBilingualQueries() {
        for (word in listOf("словник", "офлайн-словники", "Dictionaries", "offline Dictionary", "glossary")) {
            assertTrue(CatalogSearch(word).dictionaries)
            assertTrue(CatalogSearch(word).directory)
        }
        for (word in listOf("книжки", "книги", "books", "Library")) {
            assertFalse(CatalogSearch(word).dictionaries)
            assertTrue(CatalogSearch(word).directory)
        }
        for (word in listOf("library fracture", "DRUJ", "словник переломів", "..."))
            assertFalse(CatalogSearch(word).directory)
    }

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

    @Test fun homeSectionsAndOrthopaedicSearchStayInSync() {
        assertEquals(listOf("meds/ortho", "meds/diabetes"), medicationSections.map { it.key })
        val incidental = medicationEntry("fracture", LibraryText("Травма кінцівки", "Limb trauma"),
            true, "orthopaedics")
        val rows = listOf(incidental) + medicationSections
        for (q in listOf("Ортопедія і травма", "травма", "Травматологія", "ortho", "orthopedics",
            "Orthopaedics", "Orthopedic trauma", "ward care", "чергування", "невідкладна допомога")) {
            assertEquals(q, "meds/ortho", rows.matching(q).first().key)
        }
        assertEquals("meds/p/fracture", rows.matching("Limb trauma").first().key)
        assertEquals("meds/diabetes", rows.matching("ЦД").single().key)
    }

    @Test fun articleShortcutsRespectTraumaSpecificProtocols() {
        val links = mapOf(
            "acute-compartment-syndrome" to "compartment", "limb-arterial-injury" to "arterial-injury",
            "femoral-neck" to "hip-fracture", "trochanteric-fracture" to "hip-fracture",
            "polytrauma" to "haemorrhage", "pelvis" to "haemorrhage", "ankle-fracture" to "ankle-fracture",
            "distal-radius" to "distal-radius", "scaphoid-fracture" to "scaphoid",
            "child-supracondylar-fracture" to "paediatric-analgesia", "open-fracture" to "open-fracture"
        )
        links.forEach { (article, protocol) -> assertEquals(article, protocol, medicationProtocolFor(article)) }
    }

    @Test fun homeSearchOpensEveryPharmacyTool() {
        val queries = mapOf(
            "wells-dvt" to listOf("Wells DVT", "Веллса ТГВ", "тромбоз глибоких вен"),
            "wells-pe" to listOf("Wells PE", "Уеллс ТЕЛА", "pulmonary embolism"),
            "trip-cast" to listOf("TRiP(cast)", "tripcast", "ґіпс ВТЕ", "brace risk"),
            "four-ts" to listOf("4Ts", "4Т", "ГІТ", "heparin platelet", "PF4"),
            "iv-iron" to listOf("IV iron", "залізо в/в", "Hb Monofer", "Ferinject", "Fe IV"),
            "apfel" to listOf("PONV", "Апфеля", "шкала ПОНБ", "postoperative nausea"),
            "dfi" to listOf("IWGDF/IDSA", "DFI grade", "ступінь інфекції"),
            "ulcer" to listOf("площа рани", "ulcer 4 weeks", "загоєння виразки"),
            "single" to listOf("мг/кг разово", "mg/kg per dose"),
            "daily" to listOf("мг/кг/добу", "mg/kg/day"),
            "renal" to listOf("еноксапарин кліренс", "enoxaparin CrCl"),
            "local" to listOf("ліміт лідокаїну", "lidocaine limit"),
            "infusion" to listOf("інфузомат", "infusion pump"),
            "dilute" to listOf("розведення", "dilution"),
            "mme" to listOf("ММЕ", "MME"),
            "redose" to listOf("повторна профілактика", "redose"),
            "xa" to listOf("перерва Xa", "DOAC interruption"),
            "steroid" to listOf("еквівалент стероїдів", "steroid conversion")
        )
        assertEquals(queries.keys.map { "meds/t/$it" }.toSet(), medicationSearchTools.map { it.key }.toSet())
        assertTrue(medicationSections.none { it.key.startsWith("meds/t/") })
        assertEquals(2, medicationSearchTools.matching("wells").size)
        queries.forEach { (id, terms) ->
            val expectedIcon = when (id) {
                "wells-dvt", "wells-pe", "trip-cast" -> R.drawable.ic_vte
                "dfi" -> R.drawable.ic_ankle
                else -> R.drawable.ic_score
            }
            terms.forEach { term ->
                val tool = medicationSearchTools.matching(term).first()
                assertEquals(term, "meds/t/$id", tool.key)
                assertEquals(tool.key, safeMedicationRoute(tool.key))
                assertEquals(expectedIcon, tool.icon)
            }
        }
    }

    @Test fun newRiskToolsStayDistinctFromRelatedProtocolsAndMedicines() {
        val all = listOf(
            medicationEntry("hit", LibraryText("Підозра на ГІТ", "Suspected HIT"), true, "PF4 4Ts"),
            medicationEntry("cast-vte", LibraryText("Іммобілізація", "Immobilisation"), true, "TRiP cast"),
            medicationEntry("ferric-carboxymaltose", LibraryText("Карбоксимальтоза заліза", "Ferric carboxymaltose"),
                false, "Ferinject IV iron")
        ) + medicationSearchTools
        assertEquals("meds/t/four-ts", all.matching("4Ts").first().key)
        assertEquals("meds/t/trip-cast", all.matching("TRiP(cast)").first().key)
        assertEquals("meds/t/iv-iron", all.matching("IV iron").first().key)
        assertEquals("meds/d/ferric-carboxymaltose", all.matching("Ferric carboxymaltose").first().key)
        assertEquals("meds/p/hit", all.matching("Suspected HIT").first().key)
    }

    @Test fun distinguishRenalEstimationProphylaxisAndMonograph() {
        val renal = LibraryItem("renal", LibraryText("eGFR / CrCl", "eGFR / CrCl"), null,
            normalizeLibraryText("renal eGFR CrCl кліренс"))
        val drug = medicationEntry("enoxaparin", LibraryText("Еноксапарин", "Enoxaparin"), false, "clexane")
        val all = listOf(renal, drug) + medicationSearchTools
        for (term in listOf("renal", "CrCl", "eGFR")) assertEquals(term, "renal", all.matching(term).first().key)
        for (term in listOf("еноксапарин", "enoxaparin")) assertEquals(term, drug.key, all.matching(term).first().key)
        for (term in listOf("еноксапарин кліренс", "enoxaparin CrCl"))
            assertEquals(term, "meds/t/renal", all.matching(term).first().key)
    }

    @Test fun medicationBackLeavesAtEntryEvenAfterNestedLinksAndRestoresAfterRecreation() {
        for (entry in listOf("meds", "meds/ortho", "meds/p/hip-fracture", "meds/d/glucose")) {
            assertEquals(entry, safeMedicationRoute(entry))
            assertEquals(MedicationBack.EXIT, medicationBack(entry, entry, false))
            assertEquals(MedicationBack.EXIT, medicationBack(entry, entry, true))
            assertEquals(MedicationBack.HISTORY, medicationBack(entry, "meds/p/dfi", true))
            assertEquals(MedicationBack.ENTRY, medicationBack(entry, "meds/p/dfi", false))
        }
        for (bad in listOf("meds/p/x?from=home", "meds/../x", "meds/'", "home", "meds/p/a/b/c")) {
            assertEquals("meds", safeMedicationRoute(bad))
        }
    }
}
