package com.drshlemko.orthotrauma

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.*
import android.view.View
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ArrowBack
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.ui.draw.clip
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.util.Locale

internal const val SITE = "https://www.drshlemko.com/"
internal fun systemLanguage(code:String)=if(code.lowercase(Locale.ROOT) in setOf("uk","en")) "uk" else "en"
private fun trusted(uri:Uri):Boolean = uri.scheme=="https" && uri.host?.lowercase(Locale.ROOT) in setOf("www.drshlemko.com","drshlemko.com","medicine-shlemko.blogspot.com","surgeryreference.aofoundation.org")
private fun Context.openExternal(url:String) { runCatching{startActivity(Intent(Intent.ACTION_VIEW,Uri.parse(url)))} }
private data class SavedPage(val title:String,val url:String)
private fun decodeSaved(raw:String?):List<SavedPage> = runCatching {
 val a=JSONArray(raw?:"[]");(0 until a.length()).map{a.getJSONObject(it)}.map{SavedPage(it.getString("title"),it.getString("url"))}.filter{trusted(Uri.parse(it.url))}
}.getOrDefault(emptyList())
private fun encodeSaved(items:List<SavedPage>)=JSONArray().apply{items.forEach{put(JSONObject().put("title",it.title).put("url",it.url))}}.toString()
class MainActivity:ComponentActivity(){
 override fun onCreate(savedInstanceState:Bundle?){super.onCreate(savedInstanceState);enableEdgeToEdge();setContent{OrthoApp()}}
 fun bars(dark:Boolean){enableEdgeToEdge(statusBarStyle=if(dark)SystemBarStyle.dark(android.graphics.Color.TRANSPARENT) else SystemBarStyle.light(android.graphics.Color.TRANSPARENT,android.graphics.Color.TRANSPARENT),navigationBarStyle=if(dark)SystemBarStyle.dark(android.graphics.Color.TRANSPARENT) else SystemBarStyle.light(android.graphics.Color.TRANSPARENT,android.graphics.Color.TRANSPARENT));if(android.os.Build.VERSION.SDK_INT>=29)window.isNavigationBarContrastEnforced=false}
}
private data class Section(val uk:String,val en:String,val path:String,val icon:androidx.compose.ui.graphics.vector.ImageVector)
private val sections=listOf(
 Section("Клінічні теми","Clinical Topics","p/dr.html",Icons.Outlined.MedicalServices),
 Section("AO Surgery Reference","AO Surgery Reference","p/blog-page_23.html",Icons.Outlined.AccountTree),
 Section("Реабілітація","Rehabilitation","search/label/"+Uri.encode("Реабілітація"),Icons.Outlined.DirectionsWalk),
 Section("Анатомія людини","Human Anatomy","p/human-anatomy-atlas-muscles-vessels.html",Icons.Outlined.AccessibilityNew),
 Section("Ігри з ортопедії","Orthopaedic Games","search/label/Games",Icons.Outlined.SportsEsports),
 Section("Інтерактивні тести","Interactive Tests","p/blog-page_19.html",Icons.Outlined.Quiz)
)
@OptIn(ExperimentalMaterial3Api::class)
@Composable private fun OrthoApp(){
 val context=LocalContext.current
 val prefs=remember{context.getSharedPreferences("ortho_settings",Context.MODE_PRIVATE)}
 val sys=LocalConfiguration.current.locales[0].language
 var mode by remember{mutableStateOf(prefs.getString("language","system")?:"system")}
 val lang=if(mode=="system")systemLanguage(sys) else mode
 fun t(uk:String,en:String)=if(lang=="uk")uk else en
 var theme by remember{mutableStateOf(prefs.getString("theme","system")?:"system")}
 val dark=theme=="dark"||theme=="amoled"||theme=="system"&&isSystemInDarkTheme()
 val bg=if(theme=="amoled")Color.Black else if(dark)Color(0xFF101C20) else Color(0xFFF5F9F8)
 val panel=if(dark)Color(0xFF192B30) else Color(0xFFE8F1EF)
 val accent=if(dark)Color(0xFF9ED5CB) else Color(0xFF22645F)
 SideEffect{(context as? MainActivity)?.bars(dark)}
 var page by rememberSaveable{mutableStateOf("home")}
 var query by rememberSaveable{mutableStateOf("")}
 var request by rememberSaveable{mutableStateOf(SITE)}
 var serial by rememberSaveable{mutableIntStateOf(0)}
 var currentUrl by rememberSaveable{mutableStateOf(SITE)}
 var currentTitle by rememberSaveable{mutableStateOf("OrthoTrauma")}
 var progress by remember{mutableIntStateOf(100)}
 var failed by remember{mutableStateOf(false)}
 var web by remember{mutableStateOf<WebView?>(null)}
 var customView by remember{mutableStateOf<View?>(null)}
 var customCallback by remember{mutableStateOf<WebChromeClient.CustomViewCallback?>(null)}
 var full by rememberSaveable{mutableStateOf(false)}
 var saved by remember{mutableStateOf(decodeSaved(prefs.getString("web_bookmarks",null)))}
 var history by remember{mutableStateOf(decodeSaved(prefs.getString("web_history",null)))}
 var languageMenu by remember{mutableStateOf(false)}
 var update by remember{mutableStateOf<AvailableUpdate?>(null)}
 var status by remember{mutableStateOf("idle")}
 var updateDialog by remember{mutableStateOf(false)}
 val scope=rememberCoroutineScope()
 val keyboard=LocalSoftwareKeyboardController.current
 fun checkUpdates(manual: Boolean) {
  if(!BuildConfig.GITHUB_UPDATES || status=="checking") return
  if(!manual && System.currentTimeMillis()-prefs.getLong("last_update_check",0L) in 0L..86399999L) return
  status="checking"
  scope.launch {
   try {
    update=findUpdate()
    prefs.edit().putLong("last_update_check",System.currentTimeMillis()).apply()
    status=if(update==null) "current" else "available"
    if(update!=null) updateDialog=true
   } catch(e:CancellationException) { throw e } catch(_:Exception) { status="failed" }
  }
 }
 LaunchedEffect(Unit) { checkUpdates(false) }

 fun open(url:String){if(!trusted(Uri.parse(url))){context.openExternal(url);return};request=url;serial++;page="web";full=false;keyboard?.hide()}
 fun back(){when{customView!=null->{customCallback?.onCustomViewHidden();customView=null;customCallback=null};full->full=false;page=="web"&&web?.canGoBack()==true->web?.goBack();else->page="home"}}
 BackHandler(page!="home"||full||customView!=null){back()}
 fun bookmark(){if(!trusted(Uri.parse(currentUrl)))return;saved=if(saved.any{it.url==currentUrl})saved.filterNot{it.url==currentUrl}else listOf(SavedPage(currentTitle,currentUrl))+saved;prefs.edit().putString("web_bookmarks",encodeSaved(saved)).apply()}
 fun search(){if(query.isNotBlank())open(SITE+"search?q="+Uri.encode(query.trim()))}
 fun share(){context.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,currentTitle+"\n"+currentUrl),null))}
 val colors=if(dark)darkColorScheme(primary=accent,onPrimary=Color(0xFF103733),primaryContainer=Color(0xFF244B47),onPrimaryContainer=Color(0xFFC6F1E9),secondary=accent,secondaryContainer=Color(0xFF28413E),onSecondaryContainer=Color(0xFFD1E8E3),surface=bg,background=bg,surfaceVariant=panel,onSurfaceVariant=Color(0xFFB8CCCA),outline=Color(0xFF708984))else lightColorScheme(primary=accent,onPrimary=Color.White,primaryContainer=Color(0xFFD6EBE5),onPrimaryContainer=Color(0xFF144B45),secondary=accent,secondaryContainer=Color(0xFFDCECE7),onSecondaryContainer=Color(0xFF184842),surface=bg,background=bg,surfaceVariant=panel,onSurfaceVariant=Color(0xFF455E5B),outline=Color(0xFF819994))
 MaterialTheme(colorScheme=colors){
 if(updateDialog&&update!=null){val u=update!!;AlertDialog(onDismissRequest={updateDialog=false},title={Text(t("Доступне оновлення","Update available"))},text={Text(u.tag)},confirmButton={TextButton(onClick={updateDialog=false;context.openExternal(u.url)}){Text(t("Завантажити","Download"))}},dismissButton={TextButton(onClick={updateDialog=false}){Text(t("Пізніше","Later"))}})}
 if(customView!=null){
  val v=customView!!
  AndroidView(factory={ctx->FrameLayout(ctx).apply{(v.parent as? android.view.ViewGroup)?.removeView(v);addView(v,FrameLayout.LayoutParams(-1,-1))}},modifier=Modifier.fillMaxSize())
 }else Scaffold(containerColor=bg,topBar={
  if(!full)TopAppBar(colors=TopAppBarDefaults.topAppBarColors(containerColor=bg),title={Text(if(page=="web") currentTitle else "OrthoTrauma",maxLines=1,overflow=TextOverflow.Ellipsis,style=MaterialTheme.typography.titleLarge,fontWeight=FontWeight.SemiBold)},navigationIcon={if(page=="web")IconButton(onClick={back()}){Icon(Icons.AutoMirrored.Outlined.ArrowBack,t("Назад","Back"))}},actions={
   if(page=="web")IconButton(onClick={bookmark()}){Icon(if(saved.any{it.url==currentUrl})Icons.Outlined.Bookmark else Icons.Outlined.BookmarkBorder,t("Закладка","Bookmark"))}
   Box{TextButton(onClick={languageMenu=true}){Text(if(lang=="uk")"UA" else "EN",fontWeight=FontWeight.SemiBold)};DropdownMenu(expanded=languageMenu,onDismissRequest={languageMenu=false}){listOf("uk" to "Українська","en" to "English","system" to t("Мова системи","System language")).forEach{(v,label)->DropdownMenuItem(text={Text(label)},onClick={mode=v;prefs.edit().putString("language",v).apply();languageMenu=false})}}}
  })
 },bottomBar={if(!full){
  Column(Modifier.fillMaxWidth().background(bg).navigationBarsPadding()){
   HorizontalDivider(color=colors.outline.copy(alpha=.18f))
   Row(Modifier.fillMaxWidth().height(54.dp),horizontalArrangement=Arrangement.SpaceEvenly,verticalAlignment=Alignment.CenterVertically){
    @Composable fun nav(icon:androidx.compose.ui.graphics.vector.ImageVector,label:String,active:Boolean,onClick:()->Unit){IconButton(onClick=onClick,modifier=Modifier.size(48.dp)){Box(Modifier.size(40.dp).clip(RoundedCornerShape(14.dp)).background(if(active)colors.primaryContainer else Color.Transparent),contentAlignment=Alignment.Center){Icon(icon,label,tint=if(active)accent else colors.onSurfaceVariant)}}}
    nav(Icons.Outlined.Home,t("Головна","Home"),page=="home"){page="home"}
    nav(Icons.Outlined.Language,t("Вебсайт","Website"),page=="web"){if(page!="web")open(currentUrl)}
    nav(Icons.Outlined.Bookmarks,t("Закладки","Bookmarks"),page=="saved"){page="saved"}
    nav(Icons.Outlined.History,t("Історія","History"),page=="history"){page="history"}
    nav(Icons.Outlined.Settings,t("Налаштування","Settings"),page=="settings"){page="settings"}
   }
  }
 }}){padding->
  if(page=="web"){
   Column(Modifier.padding(padding).fillMaxSize()){
    if(!full)Row(Modifier.fillMaxWidth().height(44.dp),horizontalArrangement=Arrangement.SpaceEvenly,verticalAlignment=Alignment.CenterVertically){
     IconButton(onClick={web?.goForward()},enabled=web?.canGoForward()==true){Icon(Icons.Outlined.ArrowForward,t("Вперед","Forward"))}
     IconButton(onClick={failed=false;web?.reload()}){Icon(Icons.Outlined.Refresh,t("Оновити","Reload"))}
     IconButton(onClick={share()}){Icon(Icons.Outlined.Share,t("Поділитися","Share"))}
     IconButton(onClick={full=true}){Icon(Icons.Outlined.Fullscreen,t("На весь екран","Full screen"))}
     IconButton(onClick={context.openExternal(currentUrl)}){Icon(Icons.Outlined.OpenInNew,t("У браузері","Open in browser"))}
    }else Row(Modifier.fillMaxWidth().statusBarsPadding(),horizontalArrangement=Arrangement.End){IconButton(onClick={full=false}){Icon(Icons.Outlined.FullscreenExit,t("Вийти","Exit full screen"))}}
    if(progress<100)LinearProgressIndicator(progress={progress/100f},modifier=Modifier.fillMaxWidth())
    if(failed)Text(t("Сторінка недоступна. Перевірте з'єднання та оновіть.","Page unavailable. Check connection and reload."),color=colors.error,modifier=Modifier.padding(12.dp))
    val latestLang by rememberUpdatedState(lang)
    AndroidView(modifier=Modifier.weight(1f).fillMaxWidth(),factory={ctx->WebView(ctx).apply{
     settings.javaScriptEnabled=true
     settings.domStorageEnabled=true
     settings.allowFileAccess=false;settings.allowContentAccess=false
     settings.mixedContentMode=WebSettings.MIXED_CONTENT_NEVER_ALLOW
     settings.setSupportMultipleWindows(false)
     settings.javaScriptCanOpenWindowsAutomatically=false
     settings.builtInZoomControls=true;settings.displayZoomControls=false
     settings.cacheMode=WebSettings.LOAD_DEFAULT
     CookieManager.getInstance().setAcceptThirdPartyCookies(this,false)
     webChromeClient=object:WebChromeClient(){
      override fun onProgressChanged(view:WebView,newProgress:Int){progress=newProgress}
      override fun onReceivedTitle(view:WebView,title:String?){if(!title.isNullOrBlank())currentTitle=title}
      override fun onShowCustomView(view:View,callback:CustomViewCallback){customView=view;customCallback=callback}
      override fun onHideCustomView(){customView=null;customCallback?.onCustomViewHidden();customCallback=null}
     }
     webViewClient=object:WebViewClient(){
      override fun shouldOverrideUrlLoading(view:WebView,r:WebResourceRequest):Boolean{if(!r.isForMainFrame)return false;if(trusted(r.url))return false;if(r.url.scheme in setOf("https","http","mailto","tel"))ctx.openExternal(r.url.toString());return true}
      override fun onPageStarted(view:WebView,url:String,icon:android.graphics.Bitmap?){currentUrl=url;failed=false;progress=0}
      override fun onPageFinished(view:WebView,url:String){if(!trusted(Uri.parse(url)))return;currentUrl=url;currentTitle=view.title?.takeIf{it.isNotBlank()}?:url;if(!failed){history=(listOf(SavedPage(currentTitle,url))+history.filterNot{it.url==url}).take(100);prefs.edit().putString("web_history",encodeSaved(history)).apply()};progress=100}
      override fun onReceivedError(view:WebView,r:WebResourceRequest,e:WebResourceError){if(r.isForMainFrame)failed=true}
     }
     setDownloadListener{url,_,_,_,_->if(Uri.parse(url).scheme=="https")ctx.openExternal(url)}
     web=this
    }},update={v->if(v.tag!=serial){v.tag=serial;v.loadUrl(request,mapOf("Accept-Language" to if(latestLang=="uk")"uk,en;q=0.8" else "en,uk;q=0.8"))}},onRelease={v->if(web===v)web=null;v.destroy()})
   }
  }else LazyColumn(Modifier.padding(padding).fillMaxSize().widthIn(max=900.dp),contentPadding=PaddingValues(horizontal=18.dp,vertical=12.dp),verticalArrangement=Arrangement.spacedBy(10.dp)){
   if(page=="home"){
    item{Text(t("Клінічний довідник","Clinical Reference"),style=MaterialTheme.typography.headlineSmall,fontWeight=FontWeight.Medium);Text("Dr. Vasyl Shlemko",style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant)}
    item{OutlinedTextField(query,{query=it},Modifier.fillMaxWidth(),shape=RoundedCornerShape(18.dp),singleLine=true,placeholder={Text(t("Пошук на сайті","Search website"))},leadingIcon={Icon(Icons.Outlined.Search,null)},trailingIcon={IconButton(onClick={search()}){Icon(Icons.Outlined.ArrowForward,t("Шукати","Search"))}},keyboardOptions=KeyboardOptions(imeAction=ImeAction.Search),keyboardActions=KeyboardActions(onSearch={search()}))}
    item{FilledTonalButton(onClick={open(SITE)},modifier=Modifier.fillMaxWidth(),shape=RoundedCornerShape(16.dp)){Icon(Icons.Outlined.Language,null);Spacer(Modifier.width(10.dp));Text(t("Усі публікації · drshlemko.com","All publications · drshlemko.com"));Spacer(Modifier.weight(1f));Icon(Icons.Outlined.ChevronRight,null)}}
    items(sections,key={it.path}){s->Surface(onClick={open(SITE+s.path)},shape=RoundedCornerShape(18.dp),color=panel){Row(Modifier.fillMaxWidth().padding(15.dp),verticalAlignment=Alignment.CenterVertically){Box(Modifier.size(44.dp).clip(RoundedCornerShape(13.dp)).background(colors.primaryContainer),contentAlignment=Alignment.Center){Icon(s.icon,null,tint=accent,modifier=Modifier.size(25.dp))};Spacer(Modifier.width(13.dp));Text(if(lang=="uk")s.uk else s.en,Modifier.weight(1f),style=MaterialTheme.typography.titleMedium,fontWeight=FontWeight.Medium);Icon(Icons.Outlined.ChevronRight,null,tint=colors.onSurfaceVariant)}}}
    item{TextButton(onClick={open(SITE+"p/blog-page_20.html")}){Text(t("Про автора","About the author"))}}
   }else if(page=="saved"||page=="history"){
    item{Text(if(page=="saved")t("Закладки","Bookmarks") else t("Історія","History"),style=MaterialTheme.typography.headlineSmall)}
    val list=if(page=="saved")saved else history
    if(list.isEmpty())item{Text(t("Поки що порожньо","Nothing here yet"),color=colors.onSurfaceVariant)}
    items(list,key={it.url}){s->Surface(onClick={open(s.url)},shape=RoundedCornerShape(16.dp),color=panel){Row(Modifier.fillMaxWidth().padding(12.dp),verticalAlignment=Alignment.CenterVertically){Text(s.title,Modifier.weight(1f),style=MaterialTheme.typography.bodyLarge);IconButton(onClick={if(page=="saved"){saved=saved.filterNot{it.url==s.url};prefs.edit().putString("web_bookmarks",encodeSaved(saved)).apply()}else{history=history.filterNot{it.url==s.url};prefs.edit().putString("web_history",encodeSaved(history)).apply()}}){Icon(Icons.Outlined.Close,t("Видалити","Remove"))}}}}
   }else{
    item{Text(t("Налаштування","Settings"),style=MaterialTheme.typography.headlineSmall)}
    item{Text(t("Оформлення","Appearance"),fontWeight=FontWeight.Medium);Row(horizontalArrangement=Arrangement.spacedBy(6.dp)){listOf("system" to t("Система","System"),"light" to t("Світла","Light"),"dark" to t("Темна","Dark"),"amoled" to "AMOLED").forEach{(v,label)->FilterChip(selected=theme==v,onClick={theme=v;prefs.edit().putString("theme",v).apply()},label={Text(label,style=MaterialTheme.typography.labelSmall)})}}}
    item{Text(t("Мова інтерфейсу не змінює авторські тексти. Використовуйте мовний перемикач у самій статті.","Interface language does not change authored text. Use the article's own language selector."),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)}
    item{Text("OrthoTrauma "+BuildConfig.VERSION_NAME,style=MaterialTheme.typography.titleMedium)}
    if(BuildConfig.GITHUB_UPDATES)item{OutlinedButton(onClick={checkUpdates(true)},enabled=status!="checking"){Text(t("Перевірити оновлення","Check for updates"))};when(status){"checking"->LinearProgressIndicator(Modifier.fillMaxWidth());"current"->Text(t("Актуальна версія","Up to date"));"failed"->Text(t("Перевірка не вдалася","Check failed"));"available"->TextButton(onClick={updateDialog=true}){Text(t("Доступне оновлення","Update available"))}}}
    item{TextButton(onClick={open(SITE)}){Text("drshlemko.com")};Text(t("Професійний освітній ресурс. Клінічні рішення потребують перевірки актуальних протоколів.","Professional educational resource. Verify current protocols before clinical decisions."),style=MaterialTheme.typography.bodySmall)}
   }
  }
 }
 }
}
