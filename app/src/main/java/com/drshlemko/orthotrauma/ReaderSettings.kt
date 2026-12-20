package com.drshlemko.orthotrauma

import android.annotation.SuppressLint
import android.webkit.WebSettings

internal enum class ReaderSource { BUNDLED, TRUSTED_HTTPS }

internal fun WebSettings.configureReader(source: ReaderSource) {
    allowFileAccess = false
    allowContentAccess = false
    mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
    blockNetworkLoads = source == ReaderSource.BUNDLED
    safeBrowsingEnabled = true
    javaScriptCanOpenWindowsAutomatically = false
    setSupportMultipleWindows(false)
    mediaPlaybackRequiresUserGesture = true
    domStorageEnabled = true
    enableReaderScripts()
}

// Required for the offline medication engine and the embedded article reader.
// Both clients enforce a navigation policy before loading. The bundled reader
// also requires an exact asset match and a self-only script CSP. Neither
// exposes a native JavaScript bridge. Keep lint active for every other caller.
@SuppressLint("SetJavaScriptEnabled")
private fun WebSettings.enableReaderScripts() {
    javaScriptEnabled = true
}
