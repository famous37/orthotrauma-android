package com.drshlemko.orthotrauma

import android.app.Activity
import android.content.Intent
import android.speech.RecognizerIntent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalSoftwareKeyboardController

/** Android handles audio in its own activity. The app receives only a text candidate.
 * No intent receives the current search, and no transcript is applied without review. */
@Composable
internal fun VoiceSearchButton(lang: String, query: String, onQuery: (String) -> Unit) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val title = t("Голосовий пошук", "Voice search")
    val keyboard = LocalSoftwareKeyboardController.current
    var consent by remember(lang) { mutableStateOf(false) }
    // Keep the candidate out of saved state. Rotation can discard a pending preview.
    var pending by remember(lang) { mutableStateOf<VoiceQuery?>(null) }
    var candidate by remember(lang, query) { mutableStateOf<String?>(null) }
    var failure by remember(lang) { mutableStateOf<String?>(null) }
    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        val request = pending ?: return@rememberLauncherForActivityResult
        pending = null
        if (result.resultCode == Activity.RESULT_CANCELED) return@rememberLauncherForActivityResult
        val phrase = if (result.resultCode == Activity.RESULT_OK) runCatching {
            result.data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()
        }.getOrNull() else null
        candidate = request.preview(phrase, lang, query)
        if (candidate == null) failure = t("Фразу не вставлено. Спробуйте ще раз або введіть запит вручну.",
            "No phrase inserted. Try again or type your search.")
    }
    IconButton(onClick = { keyboard?.hide(); consent = true }, enabled = pending == null) {
        OrthoIcon(R.drawable.ic_voice, title)
    }
    val phrase = candidate
    val error = failure
    if (!consent && phrase == null && error == null) return
    fun close() { consent = false; candidate = null; failure = null }
    AlertDialog(
        onDismissRequest = ::close,
        title = { Text(if (phrase == null) title else t("Перевірте запит", "Review your search")) },
        text = {
            Text(error ?: phrase ?: t(
                "Служба розпізнавання мовлення Android може передати аудіо через інтернет. Не називайте даних пацієнта. Перед вставленням перевірте фразу.",
                "Android’s speech service may send audio over the internet. Do not speak patient details. Review the phrase before inserting it."
            ), Modifier.verticalScroll(rememberScrollState()))
        },
        confirmButton = {
            TextButton(onClick = {
                close()
                if (phrase != null) {
                    onQuery(phrase)
                } else if (error == null) {
                    val request = VoiceQuery(lang, query)
                    val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
                        putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                        putExtra(RecognizerIntent.EXTRA_LANGUAGE, request.localeTag)
                        putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true)
                        putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
                        putExtra(RecognizerIntent.EXTRA_PROMPT, t("Вимовте термін", "Say a search term"))
                    }
                    pending = request
                    try {
                        launcher.launch(intent)
                    } catch (_: RuntimeException) {
                        pending = null
                        failure = t("Голосове введення недоступне. Введіть запит вручну.",
                            "Voice input is unavailable. Type your search instead.")
                    }
                }
            }) {
                Text(when {
                    error != null -> t("Закрити", "Close")
                    phrase != null -> t("Вставити", "Insert")
                    else -> t("Почати", "Start")
                })
            }
        },
        dismissButton = {
            if (error == null) TextButton(onClick = ::close) { Text(t("Скасувати", "Cancel")) }
        }
    )
}
