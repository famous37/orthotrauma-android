package com.drshlemko.orthotrauma

import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import androidx.core.net.toUri
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray

private const val feedbackAddress = "drvasylshlemko@gmail.com"

@Composable
private fun SupportSection(title: String, content: @Composable () -> Unit) {
    var expanded by rememberSaveable { mutableStateOf(false) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        TextButton(onClick = { expanded = !expanded }) {
            Text(title, Modifier.weight(1f))
            Spacer(Modifier.width(8.dp))
            OrthoIcon(if (expanded) R.drawable.ic_up else R.drawable.ic_down, null, size = OrthoUi.SmallIcon)
        }
        if (expanded) content()
    }
}

@Composable
internal fun ReportError(lang: String, article: LibraryItem? = null) {
    val context = LocalContext.current
    val uk = lang == "uk"
    val colors = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    SupportSection(if (uk) "Повідомити про помилку" else "Report an error") {
        var unavailable by remember { mutableStateOf(false) }
        Text(if (uk) "Опишіть помилку без даних пацієнта. Лист відкриється в поштовій програмі. Надсилання підтверджуєте ви."
             else "Describe the issue without patient information. A draft opens in your email app. You decide whether to send it.",
             style = type.bodyMedium)
        TextButton(onClick = {
            // The article is from the bundled library. No current URL, case, search or attachments.
            val slug = article?.key?.takeIf { it.matches(Regex("article:[a-z0-9-]+")) }?.removePrefix("article:")
            val subject = "OrthoTrauma · " + (if (uk) "Помилка" else "Issue") + (slug?.let { " · $it" } ?: "")
            val draft = ("mailto:$feedbackAddress?subject=" + Uri.encode(subject)).toUri()
            unavailable = try {
                context.startActivity(Intent(Intent.ACTION_SENDTO, draft))
                false
            } catch (_: ActivityNotFoundException) {
                true
            } catch (_: SecurityException) {
                true
            }
        }) {
            Text(if (uk) "Відкрити чернетку" else "Open email draft")
        }
        if (unavailable) {
            Text(if (uk) "Не вдалося відкрити пошту. Скопіюйте адресу нижче."
                 else "Could not open an email app. Copy the address below.", style = type.bodyMedium)
        }
        SelectionContainer {
            Text(feedbackAddress, style = type.bodyMedium, color = colors.onSurfaceVariant)
        }
    }
}

@Composable
internal fun ChangeLog(lang: String) {
    val uk = lang == "uk"
    val context = LocalContext.current
    SupportSection(if (uk) "Журнал змін" else "Change log") {
        val changes by produceState<List<LibraryText>>(emptyList(), context) {
            value = withContext(Dispatchers.IO) {
                context.assets.open("changes.json").bufferedReader(Charsets.UTF_8).use { file ->
                    JSONArray(file.readText()).mapObjects { LibraryText(it.getString("uk"), it.getString("en")) }
                }
            }
        }
        Text(if (uk) "Підготовка до внутрішнього тестування" else "Preparing for internal testing",
            style = MaterialTheme.typography.titleSmall)
        changes.forEach {
            Text("• " + it.get(lang), style = MaterialTheme.typography.bodyMedium)
        }
    }
}
