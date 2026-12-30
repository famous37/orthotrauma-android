package com.drshlemko.orthotrauma

import android.content.Context
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import org.json.JSONObject

// A missing optional index leaves the normal full-text search usable.
internal fun readSearchAssist(context: Context): SearchAssist = runCatching {
    val root = context.assets.open("search_terms.json").bufferedReader().use { JSONObject(it.readText()) }
    require(root.getInt("schema") == 1)
    val entries = root.getJSONArray("entries")
    val aliases = linkedMapOf<String, List<String>>()
    repeat(entries.length()) { i ->
        val row = entries.getJSONObject(i)
        val names = row.getJSONArray("aliases")
        aliases[row.getString("key")] = List(names.length()) { names.getString(it) }
    }
    SearchAssist(aliases)
}.getOrElse { SearchAssist(emptyMap()) }

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun SearchHints(
    lang: String, query: String, index: SearchAssist?, articles: Boolean? = null, apply: (String) -> Unit
) {
    val hints = remember(query, index, articles) {
        index?.suggestions(query) { key -> articles == null || key.startsWith("article:") == articles }.orEmpty()
    }
    if (hints.isEmpty()) {
        Text(if (lang == "uk") "Збігів немає. Спробуйте іншу назву або скорочення."
            else "No matches. Try a different term or abbreviation.", style = MaterialTheme.typography.bodyMedium)
        return
    }
    OrthoCard {
        Text(if (lang == "uk") "Можливо, ви мали на увазі" else "Did you mean",
            Modifier.semantics { liveRegion = LiveRegionMode.Polite }, style = MaterialTheme.typography.titleMedium)
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            hints.forEach { word -> FilledTonalButton(onClick = { apply(word) }) { Text(word) } }
        }
    }
}
