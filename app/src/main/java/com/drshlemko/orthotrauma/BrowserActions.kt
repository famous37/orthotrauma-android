package com.drshlemko.orthotrauma

import android.webkit.WebView
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.text.input.InputTransformation
import androidx.compose.foundation.text.input.TextFieldLineLimits
import androidx.compose.foundation.text.input.TextFieldState
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay

/** Local WebView search. Neither queries nor results enter site search or history. */
@Composable
internal fun BrowserFindBar(view: WebView, lang: String, close: () -> Unit) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val hint = t("Знайти на сторінці", "Find in page")
    val focus = remember { FocusRequester() }
    val keyboard = LocalSoftwareKeyboardController.current
    // Keep the search local to this WebView, including across tab changes.
    val input = remember(view) { TextFieldState() }
    val query by remember(input) { derivedStateOf { input.text.toString() } }
    var count by remember(view) { mutableIntStateOf(-1) }
    var match by remember(view) { mutableIntStateOf(0) }
    var searched by remember(view) { mutableStateOf("") }
    LaunchedEffect(view) { focus.requestFocus() }
    DisposableEffect(view) {
        view.setFindListener { position, total, done ->
            if (done && query.isNotBlank() && query == searched) {
                count = total
                match = if (total == 0) 0 else position + 1
            }
        }
        onDispose {
            // Never call WebView methods after a renderer loss.
            if (view.isAttachedToWindow) {
                view.setFindListener(null)
                view.clearMatches()
            }
        }
    }
    LaunchedEffect(view, query) {
        searched = ""
        count = -1
        match = 0
        if (view.isAttachedToWindow) view.clearMatches()
        if (query.isNotBlank()) {
            delay(160)
            if (view.isAttachedToWindow) {
                searched = query
                view.findAllAsync(query)
            }
        }
    }
    val colors = MaterialTheme.colorScheme
    val enabled = count > 0 && searched == query
    fun step(forward: Boolean) {
        keyboard?.hide()
        if (enabled && view.isAttachedToWindow) view.findNext(forward)
    }
    Surface(shape = MaterialTheme.shapes.large, color = colors.surface, tonalElevation = 3.dp) {
        Row(Modifier.fillMaxWidth().height(48.dp).padding(start = 12.dp),
            verticalAlignment = Alignment.CenterVertically) {
            BasicTextField(state = input,
                inputTransformation = InputTransformation {
                    val end = BrowserInput.findQueryEnd(asCharSequence())
                    if (end < length) replace(end, length, "")
                },
                modifier = Modifier.weight(1f).focusRequester(focus).semantics { contentDescription = hint },
                lineLimits = TextFieldLineLimits.SingleLine, cursorBrush = SolidColor(colors.primary),
                textStyle = MaterialTheme.typography.bodyMedium.copy(color = colors.onSurface),
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                onKeyboardAction = { step(true) },
                decorator = { field ->
                    Box(contentAlignment = Alignment.CenterStart) {
                        if (query.isEmpty()) Text(hint, color = colors.onSurfaceVariant,
                            style = MaterialTheme.typography.bodyMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        field()
                    }
                })
            if (query.isNotBlank()) {
                Text(if (searched == query && count >= 0) "$match/$count" else "…",
                    color = colors.primary, style = MaterialTheme.typography.labelSmall, maxLines = 1,
                    modifier = Modifier.widthIn(max = 68.dp).semantics { liveRegion = LiveRegionMode.Polite })
            }
            IconButton(onClick = { step(false) }, enabled = enabled) {
                OrthoIcon(R.drawable.ic_up, t("Попередній збіг", "Previous match"))
            }
            IconButton(onClick = { step(true) }, enabled = enabled) {
                OrthoIcon(R.drawable.ic_down, t("Наступний збіг", "Next match"))
            }
            IconButton(onClick = { keyboard?.hide(); close() }) {
                OrthoIcon(R.drawable.ic_close, t("Закрити пошук", "Close find in page"))
            }
        }
    }
}

@Composable
internal fun BrowserPullIndicator(progress: State<Float>, lang: String, modifier: Modifier) {
    val value = progress.value
    if (value <= 0f) return
    val ready = value >= 1f
    val description = if (lang == "uk") {
        if (ready) "Відпустіть, щоб оновити" else "Потягніть донизу"
    } else if (ready) "Release to refresh" else "Pull to refresh"
    val colors = MaterialTheme.colorScheme
    Surface(modifier.offset(y = (value * 20).dp).size(44.dp).semantics {
        contentDescription = description
        liveRegion = LiveRegionMode.Polite
    }, shape = androidx.compose.foundation.shape.CircleShape, shadowElevation = 4.dp,
        color = if (ready) colors.primary else colors.surface) {
        Box(contentAlignment = Alignment.Center) {
            if (ready) OrthoIcon(R.drawable.ic_reload, null, tint = colors.onPrimary)
            else CircularProgressIndicator(progress = { value }, modifier = Modifier.size(24.dp), strokeWidth = 2.dp)
        }
    }
}
