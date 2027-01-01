package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.Column
import androidx.compose.material3.*
import androidx.compose.runtime.*

/** Never submit typed addresses to autocomplete or to a search provider while editing. */
@Composable
internal fun BrowserAddressDialog(url: String, lang: String, dismiss: () -> Unit,
    go: (String) -> Unit, external: (String) -> Unit) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    var value by remember { mutableStateOf(url) }
    var invalid by remember { mutableStateOf(false) }
    fun submit() {
        val target = BrowserInput.resolve(value)
        when (target.action) {
            BrowserInput.Action.OPEN -> go(target.value)
            BrowserInput.Action.CONFIRM_EXTERNAL -> external(target.value)
            BrowserInput.Action.SEARCH -> {
                val search = SITE + "search?q=" + android.net.Uri.encode(target.value)
                if (BrowserPolicy.embedded(search)) go(search) else invalid = true
            }
            BrowserInput.Action.INVALID -> invalid = true
        }
    }
    AlertDialog(onDismissRequest = dismiss,
        title = { Text(t("Адреса або пошук на сайті", "Address or site search")) },
        text = {
            Column {
                OrthoSearchField(value, { value = it; invalid = false }, t("Адреса або запит", "Address or query"),
                    lang, submit = ::submit)
                if (invalid) Text(t("Перевірте адресу або скоротіть запит.", "Check the URL or shorten the query."),
                    color = MaterialTheme.colorScheme.error)
                if (value.isNotEmpty()) TextButton(onClick = { value = ""; invalid = false }) {
                    Text(t("Очистити поле", "Clear field"))
                }
            }
        },
        confirmButton = { TextButton(enabled = value.isNotBlank(), onClick = ::submit) {
            Text(t("Перейти", "Go"))
        } },
        dismissButton = { TextButton(onClick = dismiss) { Text(t("Скасувати", "Cancel")) } })
}
