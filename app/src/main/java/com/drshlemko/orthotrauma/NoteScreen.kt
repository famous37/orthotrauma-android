package com.drshlemko.orthotrauma

import android.app.Activity
import android.content.ClipData
import android.content.ClipboardManager
import android.content.ContentResolver
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.PersistableBundle
import android.view.View
import android.view.WindowManager
import android.view.inputmethod.EditorInfo
import android.view.inputmethod.InputConnection
import android.webkit.*
import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.activity.compose.LocalActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.ActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.net.toUri
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.ViewModelStoreOwner
import androidx.lifecycle.viewModelScope
import androidx.webkit.WebMessageCompat
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import kotlinx.coroutines.*
import org.json.JSONObject

internal fun notesTitle(lang: String) = if (lang == "uk") "Медична документація" else "Clinical documentation"
internal fun notesDetail(lang: String) = if (lang == "uk") "Огляд, протоколи, виписка й направлення"
    else "Examination, procedures, discharge and referral"

private val notesIndex = normalizeLibraryText(listOf(
    notesTitle("uk"), notesTitle("en"), notesDetail("uk"), notesDetail("en"),
    "документ шаблон шаблони огляд травматолога протокол операції опис знимків знімків репозиція вправлення",
    "операційний лікарські призначення рекомендації виписки направлення пацієнтові",
    "notes template templates report imaging reduction operation operative orders advice referral docx pdf"
).joinToString(" "))

internal fun notesMatch(query: String) = CatalogSearch(query).matches(notesIndex)

@Composable
internal fun NotesRow(lang: String, open: () -> Unit) {
    OrthoListRow(R.drawable.ic_exam, notesTitle(lang), notesDetail(lang), onClick = open)
}

private const val NOTE_POLICY = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
    "img-src data:; font-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"

private class NoteWebView(context: Context) : WebView(context) {
    override fun onCreateInputConnection(outAttrs: EditorInfo): InputConnection? {
        val connection = super.onCreateInputConnection(outAttrs)
        outAttrs.imeOptions = outAttrs.imeOptions or EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING
        return connection
    }
}

private fun noteResource(context: Context, entry: String, request: WebResourceRequest): WebResourceResponse {
    fun deny() = WebResourceResponse("text/plain", "UTF-8", 403, "Blocked", emptyMap(), null)
    val (name, type) = NoteExport.resource(entry, request.url.toString(), request.method, request.isForMainFrame)
        ?: return deny()
    val stream = runCatching { context.assets.open("notes/$name") }.getOrNull() ?: return deny()
    return WebResourceResponse(type, "UTF-8", 200, "OK", mapOf(
        "Content-Security-Policy" to NOTE_POLICY, "Cache-Control" to "no-store",
        "Referrer-Policy" to "no-referrer", "X-Content-Type-Options" to "nosniff"
    ), stream)
}

private class NoteCommand(val type: String, val format: NoteFormat? = null, val bytes: ByteArray? = null)

private fun noteCommand(raw: String): NoteCommand? {
    val message = JSONObject(raw)
    val type = message.opt("type") as? String ?: return null
    if (type == "exit" && message.length() == 1) return NoteCommand(type)
    val data = message.opt("data") as? String ?: return null
    val format = when {
        type == "copy" && message.length() == 2 -> NoteFormat.TEXT
        type == "save" && message.length() == 3 -> NoteFormat.entries.find { it.suffix == message.opt("format") }
        else -> null
    } ?: return null
    return NoteCommand(type, format, NoteExport.decode(format, data, type == "copy") ?: return null)
}

private fun copyNote(context: Context, bytes: ByteArray) {
    val clip = ClipData.newPlainText("OrthoTrauma", bytes.decodeToString())
    clip.description.extras = PersistableBundle().apply {
        putBoolean("android.content.extra.IS_SENSITIVE", true)
    }
    checkNotNull(context.getSystemService(ClipboardManager::class.java)).setPrimaryClip(clip)
}

internal enum class NoteStatus(val wire: String) {
    SAVED("saved"), CANCEL("cancel"), ERROR("error"), COPIED("copied")
}

/** Retain only in-memory draft data and a pending file across configuration
 * changes. No WebView, saved-state entry, URI grant or intermediate file. */
internal class NoteTransfer : ViewModel() {
    val drafts = NoteDraftCache()
    private class Pending(val owner: Any, val bytes: ByteArray)
    private var pending: Pending? = null
    var busy by mutableStateOf(false)
        private set
    var outcome by mutableStateOf<Pair<Any, NoteStatus>?>(null)
        private set

    fun begin(owner: Any, bytes: ByteArray) {
        check(!busy)
        pending = Pending(owner, bytes)
        busy = true
    }

    fun cancel(status: NoteStatus) {
        val job = pending ?: return
        pending = null
        job.bytes.fill(0)
        busy = false
        outcome = job.owner to status
    }

    fun destination(resolver: ContentResolver, result: ActivityResult) {
        val job = pending ?: return
        if (result.resultCode == Activity.RESULT_CANCELED) return cancel(NoteStatus.CANCEL)
        val uri = result.data?.data
        if (result.resultCode != Activity.RESULT_OK || uri == null || uri.scheme != "content" ||
            uri.authority.isNullOrBlank() || (result.data?.clipData?.itemCount ?: 0) > 1) return cancel(NoteStatus.ERROR)
        pending = null
        viewModelScope.launch {
            try {
                withContext(Dispatchers.IO) {
                    checkNotNull(resolver.openOutputStream(uri, "wt")).use { it.write(job.bytes) }
                }
                outcome = job.owner to NoteStatus.SAVED
            } catch (e: CancellationException) {
                throw e
            } catch (_: Exception) {
                outcome = job.owner to NoteStatus.ERROR
            } finally {
                job.bytes.fill(0)
                busy = false
            }
        }
    }

    fun acknowledge() { outcome = null }
    override fun onCleared() { drafts.clear(); pending?.bytes?.fill(0); pending = null }
}

@Composable
internal fun NoteScreen(lang: String, palette: String, fontPercent: Int, exit: () -> Unit) {
    val leave by rememberUpdatedState(exit)
    val context = LocalContext.current.applicationContext
    val activity = LocalActivity.current
    val transfer = remember(activity) { ViewModelProvider(activity as ViewModelStoreOwner)[NoteTransfer::class.java] }
    val scope = rememberCoroutineScope()
    val entry = remember { NoteExport.entry(lang, palette, fontPercent) }
    val token = remember { Any() }
    val colour = MaterialTheme.colorScheme.background.toArgb()
    var web by remember { mutableStateOf<WebView?>(null) }
    var failed by remember { mutableStateOf(false) }
    var ready by remember { mutableStateOf(false) }
    var processing by remember { mutableStateOf(false) }
    val uk = lang == "uk"
    fun current(view: WebView) = web === view && !failed && ready && view.url?.substringBefore('#') == entry
    fun reply(view: WebView, status: NoteStatus) {
        if (current(view)) view.evaluateJavascript("window.NoteResult('${status.wire}')", null)
    }
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) {
        transfer.destination(context.contentResolver, it)
    }
    LaunchedEffect(transfer.outcome) {
        val (sender, status) = transfer.outcome ?: return@LaunchedEffect
        transfer.acknowledge()
        val view = web
        if (sender === token && view != null && current(view)) reply(view, status)
        else if (status != NoteStatus.CANCEL) {
            // After rotation the old editor is gone. Never signal a new page.
            val text = if (status == NoteStatus.SAVED) {
                if (uk) "Документ збережено" else "Document saved"
            } else if (uk) "Не вдалося зберегти документ" else "Could not save document"
            Toast.makeText(context, text, Toast.LENGTH_SHORT).show()
        }
    }
    DisposableEffect(activity) {
        // Keep clinical text out of task-switcher snapshots and screen recordings.
        val flag = WindowManager.LayoutParams.FLAG_SECURE
        val window = activity?.window?.takeIf { it.attributes.flags and flag == 0 }
        transfer.drafts.attach(token)
        window?.addFlags(flag)
        onDispose {
            transfer.drafts.detach(token, activity?.isChangingConfigurations == true)
            window?.clearFlags(flag)
            if (activity?.isChangingConfigurations != true) transfer.cancel(NoteStatus.CANCEL)
        }
    }
    BackHandler {
        val view = web
        if (processing || transfer.busy) return@BackHandler
        if (view == null || !current(view)) leave()
        else view.evaluateJavascript("typeof window.NoteBack==='function' && (window.NoteBack(),true)") {
            if (it != "true" && web === view) leave()
        }
    }
    fun receive(view: WebView, raw: String?) {
        if (raw?.startsWith("draft:") == true) {
            transfer.drafts.change(token, raw.substring(6))
            return
        }
        if (processing || transfer.busy) return reply(view, NoteStatus.ERROR)
        if (raw == null || raw.length > NoteExport.MAX_MESSAGE) return reply(view, NoteStatus.ERROR)
        processing = true
        scope.launch {
            var command: NoteCommand? = null
            var handedOff = false
            try {
                withContext(Dispatchers.Default) { command = noteCommand(raw) }
                if (!current(view)) return@launch
                val item = checkNotNull(command)
                when (item.type) {
                    "exit" -> leave()
                    "copy" -> {
                        copyNote(context, checkNotNull(item.bytes))
                        reply(view, NoteStatus.COPIED)
                    }
                    "save" -> {
                        val format = checkNotNull(item.format)
                        val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                            addCategory(Intent.CATEGORY_OPENABLE)
                            type = format.mime
                            putExtra(Intent.EXTRA_TITLE, "OrthoTrauma.${format.suffix}")
                            putExtra(Intent.EXTRA_LOCAL_ONLY, true)
                        }
                        transfer.begin(token, checkNotNull(item.bytes))
                        handedOff = true
                        picker.launch(intent)
                    }
                }
            } catch (e: CancellationException) {
                throw e
            } catch (_: Exception) {
                if (handedOff) transfer.cancel(NoteStatus.ERROR) else reply(view, NoteStatus.ERROR)
            } finally {
                if (!handedOff) command?.bytes?.fill(0)
                processing = false
            }
        }
    }

    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        if (failed) {
            Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text(if (uk) "Редактор недоступний. Перевірте Android System WebView. Незбережені дані не відновлюються."
                    else "Editor unavailable. Check Android System WebView. Unsaved entries cannot be restored.")
                Button(onClick = { leave() }) { Text(if (uk) "Назад" else "Back") }
            }
            return@Box
        }
        AndroidView(modifier = Modifier.fillMaxSize(), factory = { ctx ->
            val frame = BrowserFrame(ctx)
            val view = runCatching { NoteWebView(ctx) }.getOrNull()
            if (view == null) {
                failed = true
                return@AndroidView frame
            }
            frame.addView(view)
            web = view
            runCatching {
                view.visibility = View.INVISIBLE
                view.setBackgroundColor(colour)
                view.isSaveEnabled = false
                view.isSaveFromParentEnabled = false
                view.importantForAutofill = View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    view.importantForContentCapture = View.IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS
                }
                CookieManager.getInstance().setAcceptThirdPartyCookies(view, false)
                view.settings.apply {
                    configureReader(ReaderSource.BUNDLED)
                    domStorageEnabled = false
                    cacheMode = WebSettings.LOAD_NO_CACHE
                    textZoom = 100
                }
                view.webViewClient = object : WebViewClient() {
                    override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) =
                        noteResource(context, entry, request)
                    override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) = true
                    override fun onPageFinished(view: WebView, url: String) {
                        if (web !== view || failed || ready || url.substringBefore('#') != entry) return
                        view.evaluateJavascript("typeof window.NoteBack==='function' && typeof window.NoteResult==='function'") {
                            if (web === view) {
                                ready = it == "true"
                                if (!ready) failed = true
                                else {
                                    transfer.drafts.read(token)?.let { snapshot ->
                                        view.postWebMessage(WebMessage(snapshot), NoteExport.ORIGIN.toUri())
                                    }
                                    view.visibility = View.VISIBLE
                                }
                            }
                        }
                    }
                    override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                        if (web === view && request.isForMainFrame) failed = true
                    }
                    override fun onReceivedHttpError(view: WebView, request: WebResourceRequest, response: WebResourceResponse) {
                        if (web === view && request.isForMainFrame) failed = true
                    }
                    override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
                        if (web === view) {
                            web = null
                            failed = true
                            ready = false
                        }
                        frame.release(view, rendererLost = true)
                        return true
                    }
                }
                if (!WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
                    failed = true
                } else {
                    WebViewCompat.addWebMessageListener(view, "NoteHost", setOf(NoteExport.ORIGIN)) {
                        sender, message, origin, main, _ ->
                        if (current(sender) && NoteExport.accepts(entry, sender.url, origin.toString(), main)) {
                            receive(sender, if (message.type == WebMessageCompat.TYPE_STRING) message.data else null)
                        }
                    }
                    view.loadUrl(entry)
                }
            }.onFailure { failed = true }
            frame
        }, onRelease = { frame ->
            frame.browser?.let { owner ->
                if (web === owner) { web = null; ready = false }
                frame.release(owner, rendererLost = false)
            }
        }, update = { frame -> frame.browser?.setBackgroundColor(colour) })
        if (!ready || processing || transfer.busy) LinearProgressIndicator(Modifier.align(Alignment.TopCenter).fillMaxWidth())
    }
}
