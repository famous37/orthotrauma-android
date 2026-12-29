package com.drshlemko.orthotrauma

import android.app.Activity
import android.content.ContentResolver
import android.content.Intent
import android.graphics.BitmapFactory
import android.net.Uri
import android.webkit.WebView
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.platform.LocalContext
import kotlinx.coroutines.*
import org.json.JSONObject

private fun imageRequest() = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
    addCategory(Intent.CATEGORY_OPENABLE)
    type = "image/*"
    putExtra(Intent.EXTRA_MIME_TYPES, RadiologyRoute.formats.keys.toTypedArray())
    putExtra(Intent.EXTRA_LOCAL_ONLY, true)
    putExtra(Intent.EXTRA_ALLOW_MULTIPLE, false)
}

/** Validate the bytes that will actually be served. Never trust a suffix or re-open a provider URI. */
private suspend fun readImage(resolver: ContentResolver, uri: Uri): RadiologyImage {
    require(uri.scheme == ContentResolver.SCHEME_CONTENT && !uri.authority.isNullOrBlank())
    val descriptor = requireNotNull(resolver.openAssetFileDescriptor(uri, "r"))
    var buffer: ByteArray? = null
    try {
        val image = descriptor.use { file ->
            val length = file.length
            val max = RadiologyRoute.MAX_BYTES
            require(length == -1L || length in 1L..max.toLong())
            val bytes = ByteArray(if (length < 0) max else length.toInt())
            buffer = bytes
            var size = 0
            file.createInputStream().use { input ->
                while (size < bytes.size) {
                    currentCoroutineContext().ensureActive()
                    val n = input.read(bytes, size, minOf(64 * 1024, bytes.size - size))
                    if (n < 0) break
                    require(n > 0)
                    size += n
                }
                require(size >= 12 && (length < 0 || size.toLong() == length) && input.read() == -1)
            }
            currentCoroutineContext().ensureActive()
            val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            BitmapFactory.decodeByteArray(bytes, 0, size, bounds)
            val mime = requireNotNull(bounds.outMimeType)
            require(RadiologyRoute.acceptsImage(size.toLong(), bounds.outWidth, bounds.outHeight, mime))
            require(BrowserDownloadPolicy.matches(mime, mime, bytes))
            RadiologyImage(bytes, size, mime)
        }
        buffer = null
        return image
    } finally {
        buffer?.fill(0)
    }
}

@Composable
internal fun rememberRadiologyImport(
    lang: String,
    images: RadiologyImages,
    currentReader: () -> WebView?
): (WebView, Boolean) -> Unit {
    val app = LocalContext.current.applicationContext
    val scope = rememberCoroutineScope()
    val language by rememberUpdatedState(lang)
    // An activity recreation ends the previous measurement session. Never deliver a late
    // result to a new WebView or retain its URI in saved state.
    var owner by remember { mutableStateOf<WebView?>(null) }
    var confirm by remember { mutableStateOf(false) }

    fun finish(view: WebView, image: RadiologyImage? = null, rejected: Boolean = false) {
        if (owner === view) owner = null
        if (view !== currentReader()) {
            image?.close()
            return
        }
        if (rejected) Toast.makeText(app, if (language == "uk")
            "Знимок не відкрито. Виберіть локальний JPEG, PNG або WebP до 20 МіБ і 16 Мп, до 8192 пікселів на бік."
        else "Cannot open image. Choose a local JPEG, PNG or WebP up to 20 MiB, 16 MP and 8192 pixels per side.",
            Toast.LENGTH_LONG).show()
        val path = image?.path.orEmpty()
        if (image != null) {
            images.offer(image)
            // The page may have closed its editor before the provider returned.
            scope.launch { delay(30_000); images.clear(path) }
        }
        view.evaluateJavascript("window.radPicked && window.radPicked(${JSONObject.quote(path)})", null)
    }

    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        val view = owner ?: return@rememberLauncherForActivityResult
        val uri = result.data?.data
        if (view !== currentReader() || result.resultCode != Activity.RESULT_OK) {
            finish(view)
        } else if (uri == null || (result.data?.clipData?.itemCount ?: 0) > 1) {
            finish(view, rejected = true)
        } else {
            scope.launch {
                var loaded: RadiologyImage? = null
                try {
                    withContext(Dispatchers.IO) { loaded = readImage(app.contentResolver, uri) }
                    finish(view, loaded)
                    loaded = null
                } catch (cancelled: CancellationException) {
                    throw cancelled
                } catch (_: Exception) {
                    finish(view, rejected = true)
                } finally {
                    loaded?.close()
                }
            }
        }
    }
    fun launchPicker(view: WebView) {
        confirm = false
        if (view !== currentReader()) { finish(view); return }
        runCatching { launcher.launch(imageRequest()) }.onFailure { finish(view, rejected = true) }
    }
    if (confirm) owner?.let { view ->
        // A WebView can lose the user-gesture flag on a script-driven navigation.
        // Require a direct native tap in that case before opening the document picker.
        fun dismiss() { confirm = false; finish(view) }
        AlertDialog(
            onDismissRequest = ::dismiss,
            title = { Text(if (lang == "uk") "Вибрати знимок на пристрої?" else "Choose an image on this device?") },
            confirmButton = { TextButton(onClick = { launchPicker(view) }) {
                Text(if (lang == "uk") "Вибрати" else "Choose")
            } },
            dismissButton = { TextButton(onClick = ::dismiss) {
                Text(if (lang == "uk") "Скасувати" else "Cancel")
            } }
        )
    }
    DisposableEffect(images) {
        onDispose { images.clear() }
    }
    return { view, gesture ->
        if (view === currentReader() && owner == null) {
            owner = view
            if (gesture) launchPicker(view) else confirm = true
        }
    }
}
