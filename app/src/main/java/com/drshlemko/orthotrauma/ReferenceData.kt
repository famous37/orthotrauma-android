package com.drshlemko.orthotrauma

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import org.json.JSONObject

// Activity lifetime, including rotation. Only read-only bundled reference data belongs here.
// Keep initialization lazy and off the main thread. Never retain a screen, query or examination.
internal class ReferenceData(app: Application) : AndroidViewModel(app) {
    val library = lazy { loadLibrary(app) }
    val atlas = lazy {
        val raw = app.assets.open("atlas.json").bufferedReader(Charsets.UTF_8).use { it.readText() }
        parseAtlas(JSONObject(raw))
    }
}

internal fun <T> Lazy<T>.loadedOrNull(): T? = if (isInitialized()) value else null
