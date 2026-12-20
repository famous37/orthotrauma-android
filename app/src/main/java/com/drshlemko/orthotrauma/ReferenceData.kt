package com.drshlemko.orthotrauma

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import org.json.JSONObject

// Activity lifetime, including rotation. Only read-only bundled reference data belongs here.
// Keep initialization lazy and off the main thread. Never retain a screen, query or examination.
internal class ReferenceData(app: Application) : AndroidViewModel(app) {
    val library = lazy { loadLibrary(app) }
    val medications = lazy {
        app.assets.open("meds/catalog.js").bufferedReader(Charsets.UTF_8).use {
            medicationDirectory(it.readText())
        }
    }
    val atlas = lazy {
        val raw = app.assets.open("atlas.json").bufferedReader(Charsets.UTF_8).use { it.readText() }
        parseAtlas(JSONObject(raw))
    }
}

internal fun <T> Lazy<T>.loadedOrNull(): T? = if (isInitialized()) value else null

internal val diabetesEntry = LibraryItem(
    "meds/diabetes", LibraryText("Діабет і стопа", "Diabetes & foot care"),
    LibraryText("Виразка, інфекція, ішемія та глікемія", "Ulcers, infection, ischaemia and glucose"),
    normalizeLibraryText("Діабет і стопа Diabetes & foot care діабетична стопа діабетичної стопи цукровий діабет diabetic foot diabetes цд iwgdf")
)

private val medicationId = Regex("[a-z0-9-]+")
internal fun medicationEntry(id: String, title: LibraryText, protocol: Boolean, keywords: String): LibraryItem {
    require(medicationId.matches(id))
    val path = if (protocol) "meds/p/" else "meds/d/"
    val type = if (protocol) LibraryText("Протокол", "Protocol") else LibraryText("Препарат", "Medicine")
    return LibraryItem(path + id, title, type, normalizeLibraryText("$id ${title.both()} $keywords"))
}

// The shared bundle is a single JSON assignment. Never execute it for native search.
// Keep only the names, routes and keywords. The reader owns all doses and bookmarks.
private fun medicationDirectory(source: String): List<LibraryItem> {
    val text = source.trim()
    val prefix = "globalThis.medCatalog="
    require(text.startsWith(prefix) && text.endsWith(';'))
    val data = JSONObject(text.substring(prefix.length, text.length - 1))
    fun entries(key: String, field: String) = data.getJSONArray(key).mapObjects { row ->
        val pair = row.getJSONArray(field)
        medicationEntry(row.getString("id"), LibraryText(pair.getString(0), pair.getString(1)),
            key == "protocols", row.optString("keywords"))
    }
    return listOf(diabetesEntry) + entries("protocols", "title") + entries("drugs", "name")
}
