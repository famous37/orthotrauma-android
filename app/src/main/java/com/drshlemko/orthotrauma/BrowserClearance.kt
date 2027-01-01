package com.drshlemko.orthotrauma

import androidx.core.net.toUri
import android.webkit.WebView
import androidx.webkit.ScriptHandler
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import java.util.Locale

private val ownHosts = setOf("www.drshlemko.com", "drshlemko.com", "medicine-shlemko.blogspot.com")
private val ownOrigins = ownHosts.map { "https://$it" }.toSet()

internal fun isOwnWebOrigin(scheme: String?, host: String?): Boolean =
    scheme == "https" && host?.lowercase(Locale.ROOT) in ownHosts

/** CSS pixels at the site's initial scale. Only the sticky offsets follow auto-hide.
 * Keeping the document edges constant avoids scroll anchoring and reflow on a fling.
 */
internal data class BrowserClearance(
    val top: Float, val bottom: Float,
    val stickyTop: Float = top, val stickyBottom: Float = bottom
) {
    fun script(): String {
        fun inset(value: Float) = if (value.isFinite()) value.coerceIn(0f, 600f) else 0f
        val t = inset(top)
        val b = inset(bottom)
        val st = inset(stickyTop)
        val sb = inset(stickyBottom)
        val ms = if (st < t || sb < b) 230 else 210
        // The site's tools drawer reads the marker and the root padding itself.
        // Do not override its positioning, or move the non-sticky landscape search.
        // Blogger sets html to 100% height. Let the canvas grow with the article
        // so the bottom inset comes after the last card. Keep the site navigation
        // in its own paint layer below the tools drawer during viewport changes.
        return """
(function(){
 if(window.top!==window.self || location.protocol!=='https:' || location.port ||
    !['www.drshlemko.com','drshlemko.com','medicine-shlemko.blogspot.com'].includes(location.hostname))return;
 const id='ortho-native-safe-area';
 // Article controls live in an open shadow root. They cannot see document
 // selectors, but inherit the current safe offsets from their host.
 function article(){
  for(const [hostId,selector] of [['vsACS','nav'],['vsVte','nav'],['dfshlemko','.bar'],['vsLimbAtlas','.rail']]){
   const host=document.getElementById(hostId),scope=host&&host.shadowRoot;
   if(!scope || scope.getElementById(id))continue;
   const sheet=document.createElement('style');
   sheet.id=id;
   sheet.textContent=`
    `+selector+`{top:var(--ortho-top,0px)!important;box-shadow:none!important}
    .dock6{bottom:calc(var(--ortho-bottom,0px) + 8px)!important;box-shadow:none!important}
    @media(prefers-reduced-motion:no-preference){
     `+selector+`{transition:top var(--ortho-ms,0ms) cubic-bezier(.4,0,.2,1)}
     .dock6{transition:bottom var(--ortho-ms,0ms) cubic-bezier(.4,0,.2,1)}
    }`;
   scope.appendChild(sheet);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',article,{once:true});
 function apply(){
  const root=document.documentElement;
  if(!root)return false;
  let style=document.getElementById(id);
  if(!style){style=document.createElement('style');style.id=id;}
  article();
  if(style.dataset.insets==='${t}:${b}:${st}:${sb}')return true;
  style.dataset.insets='${t}:${b}:${st}:${sb}';
  style.textContent=`
   html{padding-top:${t}px!important;padding-bottom:${b}px!important;box-sizing:border-box;
        scroll-padding-top:${st}px;scroll-padding-bottom:${sb}px}
   #vsACS,#vsVte,#dfshlemko,#vsLimbAtlas{--ortho-top:${st}px;--ortho-bottom:${sb}px;--ortho-ms:${ms}ms}
   html.v2{height:auto!important;min-height:100%}
   body#ds-top{background-repeat:no-repeat}
   body#ds-top .tabs-outer .vk-navmenu{position:relative;z-index:1;transform:translateZ(0)}
   body#ds-top .ncontrols{top:${st}px!important;box-shadow:none!important}
   #vs-library .ml-tools{box-shadow:none!important}
   body>header{top:${st}px!important}
   body>footer{bottom:${sb}px!important}
   @media(min-height:471px){#vs-library .ml-tools{top:${st}px!important}}
   #vs-library #vs-catalog-nav{top:calc(${st}px + 11px)!important}
   #vs-library #mlNotice{bottom:calc(${sb}px + 12px)!important}
   #vs-library #mlPane{top:${st}px!important;bottom:${sb}px!important;
     max-height:min(89vh,810px,calc(100vh - ${st}px - ${sb}px - 8px))!important}
   .drs-zoom{padding-top:calc(${st}px + 64px)!important;padding-bottom:calc(${sb}px + 16px)!important}
   .drs-zoom .drs-zoom-close,.drs-skip-link:focus{top:calc(${st}px + 10px)!important}
   @media(prefers-reduced-motion:no-preference){
    body>header,body#ds-top .ncontrols,#vs-library .ml-tools,#vs-library #vs-catalog-nav{transition:top ${ms}ms cubic-bezier(.4,0,.2,1)}
    body>footer{transition:bottom ${ms}ms cubic-bezier(.4,0,.2,1)}
   }`;
  if(!style.isConnected)(document.head||root).appendChild(style);
  return true;
 }
 if(!apply()){
  const observer=new MutationObserver(function(){if(apply())observer.disconnect();});
  observer.observe(document,{childList:true});
 }
})();
""".trimIndent()
    }
}

internal class BrowserLoadState {
    var serial: Int? = null
    var clearance: BrowserClearance? = null
        private set
    private var script: ScriptHandler? = null

    fun install(view: WebView, next: BrowserClearance) {
        val old = clearance
        if (old == next) return
        // New documents start with the controls visible. A swipe only updates
        // the current document, never the provider's document-start registration.
        if ((old == null || old.top != next.top || old.bottom != next.bottom) &&
            WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
            script?.remove()
            val initial = BrowserClearance(next.top, next.bottom)
            script = WebViewCompat.addDocumentStartJavaScript(view, initial.script(), ownOrigins)
        }
        clearance = next
        applyTo(view)
    }

    /** Also covers older providers without a document-start script. */
    fun applyTo(view: WebView) {
        val current = clearance ?: return
        val uri = view.url?.toUri() ?: return
        if (isOwnWebOrigin(uri.scheme, uri.host) && (uri.port == -1 || uri.port == 443)) {
            view.evaluateJavascript(current.script(), null)
        }
    }

    fun dispose() {
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) script?.remove()
        script = null
    }
}
