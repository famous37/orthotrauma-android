package com.drshlemko.orthotrauma

import android.app.Activity
import android.app.Application
import android.content.Intent
import android.net.Uri
import android.text.format.Formatter
import android.widget.Toast
import androidx.activity.compose.LocalActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.ViewModelStoreOwner
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.*
import java.io.DataInputStream
import java.io.File
import java.io.RandomAccessFile
import java.net.URL
import javax.net.ssl.HttpsURLConnection

internal enum class DownloadStep { CONFIRM, FETCH, READY, PICKER, SAVE, FAILED, WRITE_ERROR, DONE }

/** Activity-bound, one transfer at a time. Neither WebView cookies nor Referer are forwarded. */
internal class BrowserDownloadModel(app: Application) : AndroidViewModel(app) {
    private val appContext = app
    var request by mutableStateOf<BrowserDownload?>(null)
        private set
    var step by mutableStateOf(DownloadStep.CONFIRM)
        private set
    var received by mutableLongStateOf(0L)
        private set
    private var file: RandomAccessFile? = null
    private var job: Job? = null

    fun offer(value: BrowserDownload) {
        if (request != null) return
        request = value
        received = 0
        step = DownloadStep.CONFIRM
    }

    fun clearDownload() {
        job?.cancel()
        job = null
        runCatching { file?.close() }
        file = null
        request = null
    }
    override fun onCleared() = clearDownload()

    fun fetch() {
        val item = request ?: return
        val mime = item.mime ?: return
        if (step != DownloadStep.CONFIRM) return
        step = DownloadStep.FETCH
        job = viewModelScope.launch {
            var tmp: RandomAccessFile? = null
            try {
                withContext(Dispatchers.IO) {
                    // Unlink before writing so cancellation or process death leaves no cache file.
                    val path = File.createTempFile("ortho-", ".part", appContext.cacheDir)
                    val out = RandomAccessFile(path, "rw")
                    tmp = out
                    check(path.delete())
                    var address = item.url
                    for (hop in 0..4) {
                        ensureActive()
                        check(BrowserPolicy.embedded(address))
                        val connection = URL(address).openConnection() as HttpsURLConnection
                        try {
                            connection.instanceFollowRedirects = false
                            connection.connectTimeout = 12_000
                            connection.readTimeout = 20_000
                            connection.useCaches = false
                            connection.setRequestProperty("Accept-Encoding", "identity")
                            connection.setRequestProperty("Accept", mime)
                            val code = connection.responseCode
                            if (code in listOf(301, 302, 303, 307, 308)) {
                                address = checkNotNull(BrowserDownloadPolicy.redirect(address,
                                    connection.getHeaderField("Location").orEmpty()))
                                continue
                            }
                            check(code == 200)
                            val length = connection.contentLengthLong
                            check(length <= BrowserDownloadPolicy.MAX_BYTES)
                            DataInputStream(connection.inputStream.buffered()).use { input ->
                                val header = ByteArray(12)
                                input.readFully(header)
                                check(BrowserDownloadPolicy.matches(mime, connection.contentType, header))
                                out.write(header)
                                val chunk = ByteArray(64 * 1024)
                                var count = header.size.toLong()
                                var published = 0L
                                while (true) {
                                    ensureActive()
                                    val n = input.read(chunk)
                                    if (n < 0) break
                                    count += n
                                    check(count <= BrowserDownloadPolicy.MAX_BYTES)
                                    out.write(chunk, 0, n)
                                    if (count - published >= 262144L) {
                                        published = count
                                        withContext(Dispatchers.Main.immediate) { received = published }
                                    }
                                }
                                check(length < 0 || count == length)
                                check(item.bytes <= 0 || count == item.bytes)
                                out.seek(0L)
                            }
                            return@withContext
                        } finally {
                            connection.disconnect()
                        }
                    }
                    error("Too many redirects")
                }
                file = tmp
                tmp = null
                step = DownloadStep.READY
            } catch (e: CancellationException) {
                throw e
            } catch (_: Exception) {
                if (isActive) step = DownloadStep.FAILED
            } finally {
                runCatching { tmp?.close() }
            }
        }
    }

    fun picking() { step = DownloadStep.PICKER }
    fun pickerUnavailable() { step = DownloadStep.FAILED }
    fun destination(uri: Uri?) {
        if (step != DownloadStep.PICKER) return
        val source = file ?: return
        if (uri == null || uri.scheme != "content") { clearDownload(); return }
        step = DownloadStep.SAVE
        job = viewModelScope.launch {
            try {
                withContext(Dispatchers.IO) {
                    checkNotNull(appContext.contentResolver.openOutputStream(uri)).use { stream ->
                        val chunk = ByteArray(64 * 1024)
                        while (true) {
                            ensureActive()
                            val n = source.read(chunk)
                            if (n < 0) break
                            stream.write(chunk, 0, n)
                        }
                    }
                }
                step = DownloadStep.DONE
            } catch (e: CancellationException) {
                throw e
            } catch (_: Exception) {
                if (isActive) step = DownloadStep.WRITE_ERROR
            } finally {
                runCatching { source.close() }
                file = null
            }
        }
    }
}

@Composable
internal fun rememberBrowserDownload(
    lang: String, external: (String) -> Unit
): (String, String?, String?, Long) -> Unit {
    val context = LocalContext.current
    val owner = LocalActivity.current as ViewModelStoreOwner
    val model = remember(owner) { ViewModelProvider(owner)[BrowserDownloadModel::class.java] }
    val currentLanguage by rememberUpdatedState(lang)
    fun t(uk: String, en: String) = if (currentLanguage == "uk") uk else en
    val pick = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) {
        model.destination(if (it.resultCode == Activity.RESULT_OK) it.data?.data else null)
    }
    val callback: (String, String?, String?, Long) -> Unit = remember(model, context) {
        { url, name, mime, bytes ->
            val offer = BrowserDownloadPolicy.request(url, name, mime, bytes)
            if (offer == null) Toast.makeText(context, t("Адресу завантаження не підтримано.",
                "Unsupported download address."), Toast.LENGTH_SHORT).show()
            else model.offer(offer)
        }
    }
    val item = model.request ?: return callback
    val step = model.step
    if (step == DownloadStep.READY || step == DownloadStep.PICKER) {
        LaunchedEffect(item, step) {
            if (model.step == DownloadStep.READY) {
                model.picking()
                runCatching {
                    pick.launch(Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = item.mime
                        putExtra(Intent.EXTRA_TITLE, item.name)
                    })
                }.onFailure { model.pickerUnavailable() }
            }
        }
        return callback
    }
    if (step == DownloadStep.DONE) {
        LaunchedEffect(step) {
            Toast.makeText(context, t("Файл збережено.", "File saved."), Toast.LENGTH_SHORT).show()
            model.clearDownload()
        }
        return callback
    }
    val sending = step == DownloadStep.FETCH || step == DownloadStep.SAVE
    val outside = step == DownloadStep.FAILED || item.mime == null
    AlertDialog(
        onDismissRequest = { if (step != DownloadStep.SAVE) model.clearDownload() },
        title = { Text(when {
            step == DownloadStep.WRITE_ERROR -> t("Помилка запису", "Could not save")
            sending -> if (step == DownloadStep.SAVE) t("Збереження", "Saving") else t("Завантаження", "Downloading")
            outside -> t("Відкрити в браузері?", "Open in browser?")
            else -> t("Завантажити файл?", "Download file?")
        }) },
        text = {
            Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text(item.host, style = MaterialTheme.typography.labelLarge)
                if (item.mime != null) Text(item.name)
                if (item.bytes > 0) Text(Formatter.formatFileSize(context, item.bytes))
                when {
                    sending -> {
                        LinearProgressIndicator(Modifier.fillMaxWidth())
                        if (step == DownloadStep.FETCH && model.received > 0)
                            Text(Formatter.formatFileSize(context, model.received))
                    }
                    step == DownloadStep.WRITE_ERROR -> Text(t("Перевірте вільне місце й вилучіть неповний файл.",
                        "Check available space and remove any incomplete file."))
                    outside -> Text(t("Завантаження в застосунку недоступне. Посилання буде передано зовнішньому браузеру.",
                        "In-app download unavailable. The link will be shared with an external browser."))
                    else -> Text(t("Після завантаження виберіть, де зберегти файл.",
                        "Choose a save location after downloading."))
                }
            }
        },
        confirmButton = {
            if (!sending) TextButton(onClick = {
                when {
                    step == DownloadStep.WRITE_ERROR -> model.clearDownload()
                    outside -> { model.clearDownload(); external(item.url) }
                    else -> model.fetch()
                }
            }) { Text(when {
                step == DownloadStep.WRITE_ERROR -> t("Закрити", "Close")
                outside -> t("Відкрити", "Open")
                else -> t("Завантажити", "Download")
            }) }
        },
        dismissButton = {
            if (step != DownloadStep.SAVE && step != DownloadStep.WRITE_ERROR)
                TextButton(onClick = model::clearDownload) { Text(t("Скасувати", "Cancel")) }
        }
    )
    return callback
}
