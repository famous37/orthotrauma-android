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

// Required by offline tools and the embedded article reader. Each client
// enforces its own navigation policy. NoteScreen only accepts messages from
// its exact bundled top-level page. Keep lint active for every other caller.
@SuppressLint("SetJavaScriptEnabled")
private fun WebSettings.enableReaderScripts() {
    javaScriptEnabled = true
}
