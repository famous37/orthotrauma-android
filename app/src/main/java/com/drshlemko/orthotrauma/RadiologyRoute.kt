package com.drshlemko.orthotrauma

import java.io.ByteArrayInputStream
import java.io.InputStream
import java.util.UUID

/** No file paths, bridge objects or arbitrary assets are exposed to the atlas. */
internal object RadiologyRoute {
    const val HOST = "appassets.androidplatform.net"
    const val INDEX = "/assets/radiology/index.html"
    const val PICK = "/pick-image"
    const val MAX_BYTES = 20 * 1024 * 1024
    val formats = mapOf("image/jpeg" to "jpg", "image/png" to "png", "image/webp" to "webp")
    private val scripts = setOf("/assets/radiology/atlas.js", "/assets/radiology/registry.js",
        "/assets/radiology/android.js", "/assets/radiology/geometry.js",
        "/assets/radiology/measurement-data.js", "/assets/radiology/measure.js")
    private val local = Regex("/local-image/[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}[.](jpg|png|webp)")
    private val normal = Regex("/assets/radiology/normal/[a-zA-Z0-9_-]{1,120}[.]jpg")
    private val image = Regex("/images/(study_[a-z0-9_]{1,64})[.]webp")
    private val guide = Regex("/article/([a-z0-9-]{1,96})")
    private val bookmark = Regex("[a-zA-Z0-9_./-]{1,120}")

    fun bookmark(fragment: String?) = fragment?.takeIf(bookmark::matches).orEmpty()
    fun guideId(path: String) = guide.matchEntire(path)?.groupValues?.get(1)
    fun study(path: String) = image.matchEntire(path)?.groupValues?.get(1)
    fun acceptsImage(bytes: Long, width: Int, height: Int, mime: String?) =
        bytes in 1L..MAX_BYTES.toLong() && width in 1..8192 && height in 1..8192 &&
            width.toLong() * height <= 16_000_000L && mime != null && mime in formats

    /** The main frame cannot navigate to the library JSON or any local data file. */
    fun type(method: String, scheme: String?, authority: String?, path: String?, main: Boolean): String? {
        if (method != "GET" || scheme != "https" || authority != HOST || path == null) return null
        if (main) return if (path == INDEX) "text/html" else null
        return when {
            path in scripts -> "application/javascript"
            path == "/assets/radiology/atlas.css" || path == "/assets/radiology/measure.css" -> "text/css"
            path == "/assets/library.json" || path == "/assets/radiology/normal.json" -> "application/json"
            normal.matches(path) -> "image/jpeg"
            study(path) != null -> "image/webp"
            local.matches(path) -> formats.entries.first { it.value == path.substringAfterLast('.') }.key
            else -> null
        }
    }
}

/** WebView closes the stream after consuming the response. Never pass a document URI to JS. */
internal class RadiologyImage(bytes: ByteArray, size: Int, mime: String) : ByteArrayInputStream(bytes, 0, size) {
    val path = "/local-image/${UUID.randomUUID()}.${RadiologyRoute.formats.getValue(mime)}"

    @Synchronized override fun close() {
        buf.fill(0)
        buf = ByteArray(0)
        pos = 0
        count = 0
        mark = 0
    }
}

/** Main-thread publication, worker-thread interception. Only the exact path works, once. */
internal class RadiologyImages {
    private var pending: RadiologyImage? = null

    @Synchronized fun offer(image: RadiologyImage) {
        pending?.close()
        pending = image
    }

    @Synchronized fun take(path: String): InputStream? {
        val image = pending?.takeIf { it.path == path } ?: return null
        pending = null
        return image
    }

    @Synchronized fun clear(path: String? = null) {
        if (path != null && path != pending?.path) return
        pending?.close()
        pending = null
    }
}
