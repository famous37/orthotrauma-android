package com.drshlemko.orthotrauma

// Same clinical order for the full library and the on-call subset.
// Unknown IDs stay discoverable while new articles are being classified.
internal enum class GuideGroup(val label: LibraryText, vararg val ids: String) {
    EMERGENCY(LibraryText("Невідкладні стани", "Emergencies"),
        "open-fracture", "acute-compartment-syndrome", "limb-arterial-injury", "amputation", "crush"),
    TRAUMA(LibraryText("Тяжка травма та вивихи", "Major trauma and dislocations"),
        "polytrauma", "pelvis", "spine", "dislocations"),
    CHILD(LibraryText("Дитяча травма", "Paediatric trauma"), "child-supracondylar-fracture"),
    ARM(LibraryText("Верхня кінцівка", "Upper limb"), "clavicle-shaft", "proximal-humerus",
        "distal-humeral-shaft", "olecranon", "distal-radius", "scaphoid-fracture", "bennett"),
    LEG(LibraryText("Нижня кінцівка", "Lower limb"), "femoral-neck", "trochanteric-fracture",
        "patella-transverse", "lateral-tibial-plateau", "ankle-fracture", "calcaneus"),
    INFECTION(LibraryText("Інфекції", "Infections"), "septic-joint", "nsti", "fri"),
    FOLLOW_UP(LibraryText("Оцінка зрощення", "Fracture healing"), "tibial-rust"),
    OTHER(LibraryText("Інші статті","Other articles"))
}

private val categories = buildMap {
    for (group in GuideGroup.entries) for (id in group.ids) put("article:$id", group)
}

internal fun groupArticles(items: List<LibraryItem>): Map<GuideGroup, List<LibraryItem>> =
    items.groupBy { categories[it.key] ?: GuideGroup.OTHER }.toSortedMap().mapValues { (group, entries) ->
        entries.sortedBy { group.ids.indexOf(it.key.removePrefix("article:")) }
    }
