package com.drshlemko.orthotrauma

/**
 * Opening settings is a detour inside a single visit. A different tab or target
 * starts a new visit. The key contains only internal screen and catalogue IDs.
 */
internal fun screenVisit(
    page: String, settingsOrigin: String, article: String,
    directTool: String?, initialSystem: String?
): String = when (val active = if (page == "settings") settingsOrigin else page) {
    "reading" -> "reading/$article"
    "calculators" -> "calculators/${directTool.orEmpty()}"
    "atlas" -> "atlas/${initialSystem.orEmpty()}"
    else -> active
}

// Width inside the form, after the horizontal safe area and the page gutters.
// Keep space for all three action targets before allowing an inline title.
internal fun stackedToolTitle(widthDp: Float, titleSp: Float, fontScale: Float, letters: Int): Boolean {
    val room = widthDp - 3 * 48f - 18f
    val size = titleSp * fontScale
    return room < 94f || size > 24f || room < size * letters * .63f
}
