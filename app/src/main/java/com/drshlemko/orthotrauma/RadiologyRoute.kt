package com.drshlemko.orthotrauma

/** No file paths, bridge objects or arbitrary assets are exposed to the atlas. */
internal object RadiologyRoute {
    const val HOST = "appassets.androidplatform.net"
    const val INDEX = "/assets/radiology/index.html"
    private val scripts = setOf("/assets/radiology/atlas.js", "/assets/radiology/registry.js", "/assets/radiology/android.js")
    private val normal = Regex("/assets/radiology/normal/[a-zA-Z0-9_-]{1,120}[.]jpg")
    private val image = Regex("/images/(study_[a-z0-9_]{1,64})[.]webp")
    private val guide = Regex("/article/([a-z0-9-]{1,96})")
    private val bookmark = Regex("[a-zA-Z0-9_./-]{1,120}")

    fun bookmark(fragment: String?) = fragment?.takeIf(bookmark::matches).orEmpty()
    fun guideId(path: String) = guide.matchEntire(path)?.groupValues?.get(1)
    fun study(path: String) = image.matchEntire(path)?.groupValues?.get(1)

    /** The main frame cannot navigate to the library JSON or any local data file. */
    fun type(method: String, scheme: String?, authority: String?, path: String?, main: Boolean): String? {
        if (method != "GET" || scheme != "https" || authority != HOST || path == null) return null
        if (main) return if (path == INDEX) "text/html" else null
        return when {
            path in scripts -> "application/javascript"
            path == "/assets/radiology/atlas.css" -> "text/css"
            path == "/assets/library.json" || path == "/assets/radiology/normal.json" -> "application/json"
            normal.matches(path) -> "image/jpeg"
            study(path) != null -> "image/webp"
            else -> null
        }
    }
}
