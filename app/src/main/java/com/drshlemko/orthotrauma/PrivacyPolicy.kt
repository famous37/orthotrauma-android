package com.drshlemko.orthotrauma

import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp

internal const val PRIVACY_POLICY_URL = "https://github.com/famous37/orthotrauma-android/blob/dev/orthotrauma-next/PRIVACY_POLICY.md"

@Composable
internal fun PrivacyPolicyDialog(lang: String, onDismiss: () -> Unit, onOnline: () -> Unit) {
    fun localized(uk: String, en: String): String = if (lang == "uk") uk else en
    val context = LocalContext.current
    val body = remember(lang, context) {
        val text = context.assets.open("privacy_policy.md").bufferedReader(Charsets.UTF_8).use { it.readText() }
        val heading = if (lang == "uk") "## Українська" else "## English"
        val section = text.substringAfter(heading).substringBefore("\n## Українська").trim()
        val header = if (lang == "uk") "Робоча редакція · 29 грудня 2026 року.\nД-р Василь Шлемко · OrthoTrauma\n" else "Development draft · 29 December 2026.\nDr. Vasyl Shlemko · OrthoTrauma\n"
        header + "\n" + section
    }
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(localized("Політика конфіденційності","Privacy policy")) },
        text = {
            Text(body, modifier = Modifier.heightIn(max = 460.dp).verticalScroll(rememberScrollState()),
                style = MaterialTheme.typography.bodyMedium)
        },
        confirmButton = { TextButton(onClick = onDismiss) { Text(localized("Закрити","Close")) } },
        dismissButton = { TextButton(onClick = onOnline) { Text(localized("Вебверсія","Online version")) } }
    )
}
