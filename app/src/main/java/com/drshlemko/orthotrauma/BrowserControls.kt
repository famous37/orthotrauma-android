package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.runtime.Composable
import androidx.compose.runtime.State
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/** Language, refresh/stop, fullscreen and overflow always have their own 48 dp targets.
 * Back lives beside the logo. Compact windows can reach omitted actions in overflow. */
internal data class BrowserToolbar(val back: Boolean, val logo: Boolean, val pin: Boolean, val title: Boolean)

internal fun browserToolbar(room: Dp, fontScale: Float): BrowserToolbar {
    val group = OrthoUi.TouchTarget * 4
    val withBack = group + 8.dp + OrthoUi.TouchTarget
    val withLogo = withBack + OrthoUi.TouchTarget
    val withPin = withLogo + OrthoUi.TouchTarget
    return BrowserToolbar(
        back = room >= withBack, logo = room >= withLogo, pin = room >= withPin,
        title = room >= withPin + (22 + 112 * fontScale.coerceAtLeast(1f)).dp
    )
}

/** Only the clock and gesture areas need contrast. Leave both toolbar rows clear. */
@Composable
internal fun BoxScope.BrowserSystemEdges(base: Color, status: Dp, navigation: Dp, progress: State<Float>) {
    val tint = if (base.luminance() < .5f) Color(0xFF05121D) else Color.White
    @Composable fun band(height: Dp, top: Boolean) {
        if (height <= 0.dp) return
        Box(Modifier.align(if (top) Alignment.TopCenter else Alignment.BottomCenter)
            .fillMaxWidth().height(height + 8.dp).drawWithCache {
                val outer = tint.copy(alpha = if (top) .72f else .48f)
                val inner = tint.copy(alpha = if (top) .54f else .24f)
                val clear = tint.copy(alpha = 0f)
                val gradient = if (top) Brush.verticalGradient(0f to outer, .61f to inner, 1f to clear)
                    else Brush.verticalGradient(0f to clear, .4f to inner, 1f to outer)
                onDrawBehind {
                    // Use the controls' animation even when reversing a partial swipe.
                    val fraction = progress.value.coerceIn(0f, 1f)
                    if (fraction > 0f) {
                        val shift = size.height * (1f - fraction)
                        translate(top = if (top) -shift else shift) {
                            drawRect(gradient, alpha = fraction)
                        }
                    }
                }
            })
    }
    band(status, true)
    band(navigation, false)
}
