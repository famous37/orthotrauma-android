package com.drshlemko.orthotrauma

import android.webkit.WebView
import androidx.webkit.ScriptHandler
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import java.util.Locale

private val ownHosts = setOf("www.drshlemko.com", "drshlemko.com", "medicine-shlemko.blogspot.com")
private val ownOrigins = ownHosts.map { "https://$it" }.toSet()

internal fun isOwnWebOrigin(scheme: String?, host: String?): Boolean =
    scheme == "https" && host?.lowercase(Locale.ROOT) in ownHosts

internal data class BrowserClearance(val top: Float, val bottom: Float) {
    fun script(): String {
        val t = top.takeIf { it.isFinite() }?.coerceIn(0f, 600f) ?: 0f
        val b = bottom.takeIf { it.isFinite() }?.coerceIn(0f, 600f) ?: 0f
        return """
(function(){
 if(window.top!==window.self || location.protocol!=='https:' ||
    !['www.drshlemko.com','drshlemko.com','medicine-shlemko.blogspot.com'].includes(location.hostname))return;
 const id='ortho-native-safe-area';
 function apply(){
  const root=document.documentElement;
  if(!root)return false;
  let style=document.getElementById(id);
  if(!style){style=document.createElement('style');style.id=id;}
  if(style.isConnected&&style.dataset.insets==='${t}:${b}')return true;
  style.dataset.insets='${t}:${b}';
  // Root padding keeps the site's existing body typography, margins and padding intact.
  style.textContent='html{padding-top:${t}px!important;padding-bottom:${b}px!important;box-sizing:border-box;scroll-padding-top:${t}px;scroll-padding-bottom:${b}px}';
  if(!style.isConnected)(document.head||root).appendChild(style);
  return true;
 }
 if(!apply()){
  const observer=new MutationObserver(function(){if(apply())observer.disconnect();});
  observer.observe(document,{childList:true,subtree:true});
 }
})();
""".trimIndent()
    }
}

/** One document-start registration per WebView, refreshed only when native insets change. */
internal class BrowserLoadState {
    var serial: Int? = null
    var clearance: BrowserClearance? = null
        private set
    private var script: ScriptHandler? = null

    fun install(view: WebView, next: BrowserClearance) {
        if (!WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
            clearance = next
            return
        }
        script?.remove()
        script = WebViewCompat.addDocumentStartJavaScript(view, next.script(), ownOrigins)
        clearance = next
    }

    fun dispose() {
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) script?.remove()
        script = null
    }
}
