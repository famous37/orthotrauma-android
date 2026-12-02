package com.drshlemko.orthotrauma

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import java.net.URL
import javax.net.ssl.HttpsURLConnection

private const val API = "https://api.github.com/repos/famous37/orthotrauma-android/releases?per_page=20"
internal fun assetVersion(name: String): Int? = Regex("^OrthoTrauma-([0-9]+)\\.apk$").matchEntire(name)?.groupValues?.get(1)?.toIntOrNull()
internal const val UPDATE_INTERVAL_MS = 86_400_000L
internal fun updateCheckDue(now: Long, last: Long): Boolean = last <= 0L || now < last || now - last >= UPDATE_INTERVAL_MS
internal fun updateCheckDelay(now: Long, last: Long): Long = if (updateCheckDue(now,last)) 1000L else UPDATE_INTERVAL_MS - (now-last)
internal fun eligibleUpdate(draft: Boolean, prerelease: Boolean, currentVersionName: String): Boolean = !draft && (!prerelease || currentVersionName.contains('-'))
internal data class AvailableUpdate(val version: Int, val tag: String, val url: String)
internal suspend fun findUpdate(): AvailableUpdate? = withContext(Dispatchers.IO) {
 val conn = URL(API).openConnection() as HttpsURLConnection
 try {
  conn.connectTimeout = 12000
  conn.readTimeout = 12000
  conn.setRequestProperty("Accept", "application/vnd.github+json")
  conn.setRequestProperty("User-Agent", "OrthoTrauma-Android")
  check(conn.responseCode == 200) { "GitHub unavailable" }
  val releases = JSONArray(conn.inputStream.bufferedReader().use { it.readText() })
  var best: AvailableUpdate? = null
  for (i in 0 until releases.length()) {
   val r = releases.getJSONObject(i)
   if (!eligibleUpdate(r.optBoolean("draft"), r.optBoolean("prerelease"), BuildConfig.VERSION_NAME)) continue
   val assets = r.optJSONArray("assets") ?: continue
   for (j in 0 until assets.length()) {
    val a = assets.getJSONObject(j)
    val version = assetVersion(a.optString("name")) ?: continue
    val url = a.optString("browser_download_url")
    if (!url.startsWith("https://github.com/famous37/orthotrauma-android/releases/download/")) continue
    if (version > BuildConfig.VERSION_CODE && version > (best?.version ?: 0)) best = AvailableUpdate(version, r.optString("tag_name"), url)
   }
  }
  best
 } finally { conn.disconnect() }
}
