package com.drshlemko.orthotrauma

/** A private HTTPS origin keeps study progress separate from the browser and other tools. */
internal object LearningRoute {
    const val HOST = "learning.orthotrauma.invalid"
    const val INDEX = "/assets/learning/index.html"
    const val START = "https://$HOST$INDEX"

    private val image = Regex("/studies/(study_[a-z0-9_]{1,64})[.]webp")
    fun study(path: String) = image.matchEntire(path)?.groupValues?.get(1)

    fun type(method: String, scheme: String?, authority: String?, path: String?, main: Boolean,
             query: String? = null, fragment: String? = null): String? {
        if (method != "GET" || scheme != "https" || authority != HOST ||
            path == null || query != null || fragment != null) return null
        if (main) return if (path == INDEX) "text/html" else null
        return when (path) {
            "/assets/learning/android.js", "/assets/learning/model.js",
            "/assets/learning/view.js" -> "application/javascript"
            "/assets/learning/style.css" -> "text/css"
            "/assets/library.json", "/assets/learning/topics.json" -> "application/json"
            else -> if (study(path) != null) "image/webp" else null
        }
    }
}
