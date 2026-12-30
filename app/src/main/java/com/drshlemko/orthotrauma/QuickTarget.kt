package com.drshlemko.orthotrauma

import kotlin.math.ceil

/** Stable IDs survive updates and launcher pinning. No user input or URI is a route. */
internal enum class QuickTarget(val id: String, val requestCode: Int) {
    DUTY("duty", 9101),
    ATLAS("atlas", 9102),
    CALCULATORS("calculators", 9103),
    ARTICLES("articles", 9104);

    val action get() = "com.drshlemko.orthotrauma.quick.$id"
    val shortcutId get() = "quick_$id"

    companion object {
        fun fromAction(action: String?) = entries.firstOrNull { it.action == action }
    }
}

internal enum class QuickDisposition { STAY, OPEN, CONFIRM }

internal fun QuickTarget.disposition(page: String, query: String, activeTool: String?): QuickDisposition = when {
    page == "home" && query.isEmpty() -> QuickDisposition.OPEN
    page == id && activeTool == null -> QuickDisposition.STAY
    else -> QuickDisposition.CONFIRM
}

internal enum class QuickSize { ICONS, LABELS, BRANDED }

/** Keep 48dp touch targets in a 116dp square. A crowded launcher gets the
 * same four accessible actions with icons and full spoken labels. */
internal class QuickBreakpoints(fontScale: Float) {
    private val scale = if (fontScale.isFinite()) fontScale.coerceIn(1f, 3f) else 1f
    val width = 24 + 2 * ceil(90f * scale).toInt()
    val height = 20 + 2 * ceil(32f + 20f * scale).toInt()
    val brandedHeight = height + ceil(12f + 21f * scale).toInt()

    fun size(w: Int, h: Int): QuickSize = when {
        w < width || h < height -> QuickSize.ICONS
        h >= brandedHeight -> QuickSize.BRANDED
        else -> QuickSize.LABELS
    }
}
