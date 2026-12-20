package com.drshlemko.orthotrauma

import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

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

// Two 2 dp glass insets, 6 dp on either side of the readout, and 48 dp per action.
// On split displays only Back shares the leading panel with the readout.
internal fun toolLabelSpace(panelWidth: Dp, cameraGap: Dp): Dp {
    val split = cameraGap > 0.dp
    val width = if (split) (panelWidth - cameraGap) / 2f else panelWidth
    val actions = if (split) 1 else 4
    return (width - 16.dp - OrthoUi.TouchTarget * actions).coerceAtLeast(0.dp)
}
