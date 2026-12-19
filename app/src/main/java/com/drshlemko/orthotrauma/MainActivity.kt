package com.drshlemko.orthotrauma

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.*
import androidx.webkit.WebViewFeature
import android.view.View
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.compose.material.icons.automirrored.outlined.ArrowForward
import androidx.compose.material.icons.automirrored.outlined.OpenInNew
import androidx.compose.material.icons.automirrored.outlined.DirectionsWalk
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.Image
import androidx.compose.ui.res.painterResource
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.expandVertically
import androidx.compose.animation.shrinkVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.contentDescription
import android.os.SystemClock
import android.view.MotionEvent
import androidx.compose.foundation.background
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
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
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.ui.draw.clip
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import kotlinx.coroutines.Job
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import androidx.compose.foundation.lazy.rememberLazyListState
import kotlinx.coroutines.delay
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.LifecycleEventObserver
import org.json.JSONArray
import org.json.JSONObject
import java.util.Locale

internal const val SITE = "https://www.drshlemko.com/"
private fun trusted(uri:Uri):Boolean = uri.scheme=="https" && uri.host?.lowercase(Locale.ROOT) in setOf("www.drshlemko.com","drshlemko.com","medicine-shlemko.blogspot.com","surgeryreference.aofoundation.org")
private fun Context.openExternal(url:String) { runCatching{startActivity(Intent(Intent.ACTION_VIEW,Uri.parse(url)))} }
private data class SavedPage(val title:String,val url:String)
private fun decodeSaved(raw:String?):List<SavedPage> = runCatching {
 val a=JSONArray(raw?:"[]");(0 until a.length()).map{a.getJSONObject(it)}.map{SavedPage(it.getString("title"),it.getString("url"))}.filter{trusted(Uri.parse(it.url))}
}.getOrDefault(emptyList())
private fun encodeSaved(items:List<SavedPage>)=JSONArray().apply{items.forEach{put(JSONObject().put("title",it.title).put("url",it.url))}}.toString()
class MainActivity:ComponentActivity(){
 override fun onCreate(savedInstanceState:Bundle?){super.onCreate(savedInstanceState);enableEdgeToEdge();val session=ViewModelProvider(this)[DutySession::class.java];setContent{OrthoApp(session)}}
 fun bars(dark:Boolean, immersive:Boolean){
  enableEdgeToEdge(
   statusBarStyle=if(dark)SystemBarStyle.dark(android.graphics.Color.TRANSPARENT) else SystemBarStyle.light(android.graphics.Color.TRANSPARENT,android.graphics.Color.TRANSPARENT),
   navigationBarStyle=if(dark)SystemBarStyle.dark(android.graphics.Color.TRANSPARENT) else SystemBarStyle.light(android.graphics.Color.TRANSPARENT,android.graphics.Color.TRANSPARENT)
  )
  if(android.os.Build.VERSION.SDK_INT>=29){
   window.isStatusBarContrastEnforced=false
   window.isNavigationBarContrastEnforced=false
  }
  val controller=WindowCompat.getInsetsController(window,window.decorView)
  controller.systemBarsBehavior=WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
  controller.isAppearanceLightStatusBars=!dark
  controller.isAppearanceLightNavigationBars=!dark
  if(immersive)controller.hide(WindowInsetsCompat.Type.systemBars()) else controller.show(WindowInsetsCompat.Type.systemBars())
 }
}
private data class Section(val uk:String,val en:String,val path:String,val icon:Int)
private val sections=listOf(
 Section("Клінічні теми","Clinical Topics","p/dr.html",R.drawable.nav_clinical),
 Section("AO Surgery Reference","AO Surgery Reference","p/blog-page_23.html",R.drawable.nav_ao),
 Section("Реабілітація","Rehabilitation","search/label/"+Uri.encode("Реабілітація"),R.drawable.nav_rehab),
 Section("Анатомія людини","Human Anatomy","p/human-anatomy-atlas-muscles-vessels.html",R.drawable.nav_anatomy),
 Section("Ігри з ортопедії","Orthopaedic Games","search/label/Games",R.drawable.nav_games),
 Section("Інтерактивні тести","Interactive Tests","p/blog-page_19.html",R.drawable.nav_quiz)
)
@OptIn(ExperimentalMaterial3Api::class,ExperimentalLayoutApi::class)
@Composable private fun OrthoApp(session: DutySession){
 val context=LocalContext.current
 val prefs=remember{context.getSharedPreferences("ortho_settings",Context.MODE_PRIVATE)}
 val sys=LocalConfiguration.current.locales[0].language
 var mode by remember{mutableStateOf(prefs.getString("language",null)?.takeIf{it=="uk"||it=="en"}?:systemLanguage(sys))}
 val lang=mode
 fun t(uk:String,en:String)=if(lang=="uk")uk else en
 var theme by remember{mutableStateOf(prefs.getString("theme","system")?:"system")}
 var fontPercent by remember{mutableIntStateOf(prefs.getInt("font_percent",100).coerceIn(85,130))}
 val dark=theme=="dark"||theme=="amoled"||theme=="system"&&isSystemInDarkTheme()
 val bg=if(theme=="amoled")Color.Black else if(dark)Color(0xFF101C20) else Color(0xFFF5F9F8)
 val panel=if(dark)Color(0xFF192B30) else Color(0xFFE8F1EF)
 val accent=if(dark)Color(0xFFB1E8DD) else Color(0xFF125B53)
 var page by rememberSaveable{mutableStateOf("home")}
 var query by rememberSaveable{mutableStateOf("")}
 var library by remember { mutableStateOf<List<LibraryItem>?>(null) }
 var duty by remember { mutableStateOf<DutyConfig?>(null) }
 val dutyState = rememberLazyListState()
 val examState = rememberLazyListState()
 var dutyQuery by remember { mutableStateOf("") }
 var libraryFailed by remember { mutableStateOf(false) }
 LaunchedEffect(Unit) {
  try {
   val loaded = withContext(Dispatchers.IO) { loadLibrary(context.applicationContext) }
   library = loaded.entries
   duty = loaded.duty
  } catch (cancelled: CancellationException) { throw cancelled }
  catch (_: Exception) { libraryFailed = true }
 }
 var favorites by remember { mutableStateOf(readFavoriteIds(prefs.getString("clinical_favorites_v1", null))) }
 val pinned = remember(library, favorites) {
  val byKey = library.orEmpty().associateBy { it.key }
  favorites.mapNotNull { byKey[it] }
 }
 val results = remember(query, library) { library.orEmpty().matching(query) }
 val guides = remember(library) { library.orEmpty().filter { it.guide != null } }
 var articleKey by rememberSaveable { mutableStateOf("") }
 var directTool by rememberSaveable { mutableStateOf<String?>(null) }
 var returnPage by rememberSaveable { mutableStateOf("home") }
 val article = guides.firstOrNull { it.key == articleKey }
 val homeState = rememberLazyListState()
 val articlesState = rememberLazyListState()
 val savedState = rememberLazyListState()
 fun toggleFavorite(key: String) {
  favorites = if (key in favorites) favorites - key else listOf(key) + favorites
  prefs.edit().putString("clinical_favorites_v1", JSONArray(favorites).toString()).apply()
 }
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
 val immersive=(page=="web"&&full)||customView!=null
 LaunchedEffect(dark,immersive){(context as? MainActivity)?.bars(dark,immersive)}
 var moreMenu by remember{mutableStateOf(false)}
 var canForward by remember{mutableStateOf(false)}
 val chrome=bg.copy(alpha=if(dark)OrthoUi.DarkChromeAlpha else OrthoUi.LightChromeAlpha)
 val earlyWebInsets=remember{WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)}
 var webNavVisible by rememberSaveable{mutableStateOf(true)}
 LaunchedEffect(page,immersive){webNavVisible=true}
 var saved by remember{mutableStateOf(decodeSaved(prefs.getString("web_bookmarks",null)))}
 var history by remember{mutableStateOf(decodeSaved(prefs.getString("web_history",null)))}
 var clearHistoryDialog by rememberSaveable{mutableStateOf(false)}
 var autoUpdates by remember{mutableStateOf(prefs.getBoolean("updates_enabled",true))}
 var autoJob by remember{mutableStateOf<Job?>(null)}
 val lifecycle=(context as? ComponentActivity)?.lifecycle
 var foreground by remember(lifecycle){mutableStateOf(lifecycle?.currentState?.isAtLeast(Lifecycle.State.RESUMED)==true)}
 DisposableEffect(lifecycle){
  val observer=LifecycleEventObserver{_,_->foreground=lifecycle?.currentState?.isAtLeast(Lifecycle.State.RESUMED)==true}
  lifecycle?.addObserver(observer)
  onDispose{lifecycle?.removeObserver(observer)}
 }
 var update by remember{mutableStateOf<AvailableUpdate?>(null)}
 var status by remember{mutableStateOf("idle")}
 var updateDialog by remember{mutableStateOf(false)}
 var privacyDialog by rememberSaveable{mutableStateOf(false)}
 val scope=rememberCoroutineScope()
 val keyboard=LocalSoftwareKeyboardController.current
 fun checkUpdates(manual: Boolean) {
  if(!BuildConfig.GITHUB_UPDATES || status=="checking") return
  val now=System.currentTimeMillis()
  if(!manual && (!autoUpdates || !updateCheckDue(now,prefs.getLong("last_update_check",0L)))) return
  // Record attempts, including network failures, to avoid repeated automatic requests.
  prefs.edit().putLong("last_update_check",now).apply()
  status="checking"
  val job=scope.launch {
   try {
    update=findUpdate()
    status=if(update==null) "current" else "available"
    if(update!=null && (manual||autoUpdates)) updateDialog=true
   } catch(e:CancellationException) { throw e } catch(_:Exception) { status="failed" }
  }
  if(!manual) autoJob=job
 }
 LaunchedEffect(autoUpdates,foreground) {
  if(BuildConfig.GITHUB_UPDATES && autoUpdates && foreground) {
   while(true) {
    checkUpdates(false)
    delay(updateCheckDelay(System.currentTimeMillis(),prefs.getLong("last_update_check",0L)).coerceAtLeast(1000L))
   }
  }
 }

 fun open(url:String){if(!trusted(Uri.parse(url))){context.openExternal(url);return};request=url;currentUrl=url;currentTitle="OrthoTrauma";serial++;page="web";full=false;webNavVisible=true;keyboard?.hide()}
 fun openEntry(entry: LibraryItem) {
  keyboard?.hide()
  returnPage = page
  if (entry.guide == null) {
   directTool = entry.key
   page = "calculators"
  } else {
   articleKey = entry.key
   page = "reading"
  }
 }
 fun calculatorList() { directTool = null; keyboard?.hide(); page = "calculators" }
 fun back() {
  when {
   customView != null -> { val cb=customCallback;customCallback=null;customView=null;cb?.onCustomViewHidden() }
   full -> full = false
   page == "web" && web?.canGoBack() == true -> web?.goBack()
   page == "reading" || (page == "calculators" && directTool != null) -> page = returnPage
   page == "exam" -> page = "duty"
   page == "home" -> query = ""
   else -> page = "home"
  }
 }
 BackHandler(page!="home" || full || customView!=null || query.isNotEmpty()) { back() }
 fun bookmark(){if(!trusted(Uri.parse(currentUrl)))return;saved=if(saved.any{it.url==currentUrl})saved.filterNot{it.url==currentUrl}else listOf(SavedPage(currentTitle,currentUrl))+saved;prefs.edit().putString("web_bookmarks",encodeSaved(saved)).apply()}
 fun search(){if(query.isNotBlank())open(SITE+"search?q="+Uri.encode(query.trim()))}
 fun share(){context.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,currentTitle+"\n"+currentUrl),null))}
 val colors=if(dark)darkColorScheme(primary=accent,onPrimary=Color(0xFF103733),primaryContainer=Color(0xFF244B47),onPrimaryContainer=Color(0xFFC6F1E9),secondary=accent,secondaryContainer=Color(0xFF28413E),onSecondaryContainer=Color(0xFFD1E8E3),surface=bg,background=bg,onSurface=Color(0xFFE5F0EE),onBackground=Color(0xFFE5F0EE),surfaceVariant=panel,onSurfaceVariant=Color(0xFFD1E2DF),outline=Color(0xFF708984))else lightColorScheme(primary=accent,onPrimary=Color.White,primaryContainer=Color(0xFFD6EBE5),onPrimaryContainer=Color(0xFF144B45),secondary=accent,secondaryContainer=Color(0xFFDCECE7),onSecondaryContainer=Color(0xFF184842),surface=bg,background=bg,onSurface=Color(0xFF142B29),onBackground=Color(0xFF142B29),surfaceVariant=panel,onSurfaceVariant=Color(0xFF344D49),outline=Color(0xFF819994))
 val typography=remember(fontPercent){OrthoUi.typography(fontPercent)}
 MaterialTheme(colorScheme=colors,typography=typography){
 if(privacyDialog){PrivacyPolicyDialog(lang,onDismiss={privacyDialog=false},onOnline={context.openExternal(PRIVACY_POLICY_URL)})}
 if(updateDialog&&update!=null&&!immersive){val u=update!!;AlertDialog(onDismissRequest={updateDialog=false},title={Text(t("Доступне оновлення","Update available"))},text={Text(u.tag)},confirmButton={TextButton(onClick={updateDialog=false;context.openExternal(u.url)}){Text(t("Завантажити","Download"))}},dismissButton={TextButton(onClick={updateDialog=false}){Text(t("Пізніше","Later"))}})}
 if(clearHistoryDialog && page=="history"){
  AlertDialog(
   onDismissRequest={clearHistoryDialog=false},
   icon={OrthoIcon(R.drawable.ic_trash,null)},
   title={Text(t("Очистити історію?","Clear history?"))},
   text={Text(t("Усі записи історії перегляду буде видалено. Закладки залишаться.","All browsing history will be removed. Bookmarks will be kept."))},
   confirmButton={TextButton(onClick={
    history=emptyList()
    prefs.edit().remove("web_history").apply()
    clearHistoryDialog=false
   }){Text(t("Очистити","Clear"),color=colors.error)}},
   dismissButton={TextButton(onClick={clearHistoryDialog=false}){Text(t("Скасувати","Cancel"))}}
  )
 }
 CompositionLocalProvider(LocalContentColor provides colors.onSurface){
 Box(Modifier.fillMaxSize().background(bg)){
 Scaffold(
  containerColor=Color.Transparent,
  contentWindowInsets=WindowInsets.safeDrawing.only(WindowInsetsSides.Horizontal),
  topBar={
   if(!immersive)Surface(color=Color.Transparent,contentColor=colors.onSurface,tonalElevation=0.dp,shadowElevation=0.dp){
    Row(Modifier.fillMaxWidth().background(chrome).windowInsetsPadding(WindowInsets.statusBars.union(WindowInsets.displayCutout).only(WindowInsetsSides.Top+WindowInsetsSides.Horizontal)).height(48.dp).padding(horizontal=4.dp),verticalAlignment=Alignment.CenterVertically){
     if(page=="web")ChromeIcon(R.drawable.ic_back,t("Назад","Back")){back()}
     if(page!="web"){Image(painterResource(R.drawable.brand_tree),null,Modifier.padding(horizontal=4.dp).size(OrthoUi.BrandSize))}
     Text(if(page=="web")currentTitle else "OrthoTrauma",Modifier.weight(1f).padding(start=if(page=="web")0.dp else 3.dp),maxLines=1,overflow=TextOverflow.Ellipsis,style=MaterialTheme.typography.titleLarge,color=colors.onSurface)
     if(page=="web"){
      ChromeIcon(if(saved.any{it.url==currentUrl})R.drawable.ic_bookmark_on else R.drawable.ic_bookmark,t("Закладка","Bookmark"),tint=if(saved.any{it.url==currentUrl})accent else colors.onSurface){bookmark()}
      ChromeIcon(R.drawable.ic_fullscreen,t("На весь екран","Full screen")){moreMenu=false;full=true}
      Box{
       ChromeIcon(R.drawable.ic_more,t("Дії","Actions")){moreMenu=true}
       DropdownMenu(expanded=moreMenu,onDismissRequest={moreMenu=false}){
        DropdownMenuItem(text={Text(t("Вперед","Forward"))},leadingIcon={OrthoIcon(R.drawable.ic_forward,null)},enabled=canForward,onClick={moreMenu=false;web?.goForward()})
        DropdownMenuItem(text={Text(t("Оновити","Reload"))},leadingIcon={OrthoIcon(R.drawable.ic_reload,null)},onClick={moreMenu=false;failed=false;web?.reload()})
        DropdownMenuItem(text={Text(t("Поділитися","Share"))},leadingIcon={OrthoIcon(R.drawable.ic_share,null)},onClick={moreMenu=false;share()})
        DropdownMenuItem(text={Text(t("Відкрити у браузері","Open in browser"))},leadingIcon={OrthoIcon(R.drawable.ic_external,null)},onClick={moreMenu=false;context.openExternal(currentUrl)})
       }
      }
     }
     TextButton(onClick={mode=if(lang=="uk")"en" else "uk";prefs.edit().putString("language",mode).apply()},contentPadding=PaddingValues(horizontal=5.dp),modifier=Modifier.widthIn(min=OrthoUi.TouchTarget).semantics{contentDescription=if(lang=="uk")"Switch to English" else "Перемкнути українською"}){Text(if(lang=="uk")"UA" else "EN",style=MaterialTheme.typography.labelLarge)}

    }
   }
  },
  bottomBar={
   if(!immersive)Surface(color=Color.Transparent,contentColor=colors.onSurface,tonalElevation=0.dp,shadowElevation=0.dp){
    Column(Modifier.fillMaxWidth()) {
     AnimatedVisibility(visible=page!="web"||webNavVisible,enter=expandVertically(expandFrom=Alignment.Bottom,animationSpec=tween(180))+fadeIn(tween(150)),exit=shrinkVertically(shrinkTowards=Alignment.Bottom,animationSpec=tween(180))+fadeOut(tween(130))){
     Column(Modifier.fillMaxWidth().background(chrome).windowInsetsPadding(WindowInsets.navigationBars.union(WindowInsets.displayCutout).only(WindowInsetsSides.Bottom+WindowInsetsSides.Horizontal))){
     Row(Modifier.fillMaxWidth().height(48.dp).padding(horizontal=8.dp),horizontalArrangement=Arrangement.SpaceEvenly,verticalAlignment=Alignment.CenterVertically){
      @Composable fun nav(icon:Int,label:String,active:Boolean,onClick:()->Unit){
       val tint by animateColorAsState(if(active)accent else colors.onSurface,tween(150),label="navTint")
       val fill by animateColorAsState(if(active)colors.primaryContainer.copy(alpha=.65f)else Color.Transparent,tween(150),label="navFill")
       IconButton(onClick=onClick,modifier=Modifier.size(OrthoUi.TouchTarget).semantics{selected=active}){Box(Modifier.size(OrthoUi.NavigationIndicator),contentAlignment=Alignment.Center){Box(Modifier.matchParentSize().clip(RoundedCornerShape(50)).background(fill));OrthoIcon(icon,label,modifier=Modifier.align(Alignment.Center),size=OrthoUi.NavigationIcon,tint=tint)}}
      }
      nav(R.drawable.nav_bottom_home,t("Головна","Home"),page in setOf("home","articles","reading","duty","exam")){if(page=="home")query="";page="home"}
      nav(R.drawable.nav_bottom_web,t("Вебсайт","Website"),page=="web"){if(page!="web")open(currentUrl)}
      nav(R.drawable.nav_bottom_saved,t("Закладки","Bookmarks"),page=="saved"){page="saved"}
      nav(R.drawable.nav_bottom_calc,t("Калькулятори","Calculators"),page=="calculators"){if(page!="calculators")calculatorList()}
      nav(R.drawable.nav_bottom_settings,t("Налаштування","Settings"),page=="settings"){page="settings"}
     }
     }
     }
    }
   }
  }
 ){padding->
  if(page=="web"){
   val ownSite=isOwnWebOrigin(Uri.parse(currentUrl).scheme,Uri.parse(currentUrl).host)
   val overlay=ownSite&&earlyWebInsets
   // Fixed geometry from the first frame. Do not wait for onPageFinished or CSS callbacks.
   val top=if(immersive)0.dp else padding.calculateTopPadding()
   val bottom=if(immersive)0.dp else WindowInsets.navigationBars.union(WindowInsets.displayCutout).only(WindowInsetsSides.Bottom).asPaddingValues().calculateBottomPadding()+48.dp
   val clearance=BrowserClearance(top.value,bottom.value)
   val latestLang by rememberUpdatedState(lang)
   Box(Modifier.fillMaxSize().then(if(immersive||overlay)Modifier else Modifier.padding(top=top,bottom=padding.calculateBottomPadding()))){
    AndroidView(modifier=Modifier.fillMaxSize(),factory={ctx->WebView(ctx).apply{
     setBackgroundColor(bg.toArgb())
     isVerticalScrollBarEnabled=false
     settings.javaScriptEnabled=true
     settings.domStorageEnabled=true
     settings.allowFileAccess=false;settings.allowContentAccess=false
     settings.mixedContentMode=WebSettings.MIXED_CONTENT_NEVER_ALLOW
     settings.setSupportMultipleWindows(false)
     settings.javaScriptCanOpenWindowsAutomatically=false
     settings.builtInZoomControls=true;settings.displayZoomControls=false;settings.textZoom=fontPercent;settings.standardFontFamily="sans-serif";settings.sansSerifFontFamily="sans-serif"
     settings.cacheMode=WebSettings.LOAD_DEFAULT
     val threshold=(resources.displayMetrics.density*40).toInt().coerceAtLeast(1)
     var lastTouch=0L
     var accumulated=0
     setOnTouchListener{_,event->
      if(event.actionMasked==MotionEvent.ACTION_DOWN)accumulated=0
      if(event.actionMasked==MotionEvent.ACTION_DOWN||event.actionMasked==MotionEvent.ACTION_MOVE||event.actionMasked==MotionEvent.ACTION_UP)lastTouch=SystemClock.uptimeMillis()
      false
     }
     setOnScrollChangeListener{_,_,y,_,oldY->
      val delta=y-oldY
      if(y<=threshold&&delta<0){webNavVisible=true;accumulated=0}
      else if(SystemClock.uptimeMillis()-lastTouch<900&&delta!=0){
       if((delta>0&&accumulated<0)||(delta<0&&accumulated>0))accumulated=0
       accumulated+=delta
       if(accumulated>=threshold&&webNavVisible){webNavVisible=false;accumulated=0;lastTouch=0L}
       else if(accumulated<=-threshold&&!webNavVisible){webNavVisible=true;accumulated=0;lastTouch=0L}
      }
     }
     CookieManager.getInstance().setAcceptThirdPartyCookies(this,false)
     webChromeClient=object:WebChromeClient(){
      override fun onProgressChanged(view:WebView,newProgress:Int){progress=newProgress}
      override fun onReceivedTitle(view:WebView,title:String?){if(!title.isNullOrBlank())currentTitle=title}
      override fun onShowCustomView(view:View,callback:CustomViewCallback){customView=view;customCallback=callback}
      override fun onHideCustomView(){val cb=customCallback;customCallback=null;customView=null;cb?.onCustomViewHidden()}
     }
     webViewClient=object:WebViewClient(){
      override fun shouldOverrideUrlLoading(view:WebView,r:WebResourceRequest):Boolean{if(!r.isForMainFrame)return false;if(trusted(r.url))return false;if(r.url.scheme in setOf("https","http","mailto","tel"))ctx.openExternal(r.url.toString());return true}
      override fun onPageStarted(view:WebView,url:String,icon:android.graphics.Bitmap?){currentUrl=url;failed=false;progress=0;webNavVisible=true;accumulated=0;lastTouch=0L}
      override fun onPageFinished(view:WebView,url:String){if(!trusted(Uri.parse(url)))return;currentUrl=url;request=url;canForward=view.canGoForward();currentTitle=view.title?.takeIf{it.isNotBlank()}?:url;if(!failed){history=(listOf(SavedPage(currentTitle,url))+history.filterNot{it.url==url}).take(100);prefs.edit().putString("web_history",encodeSaved(history)).apply()};progress=100}
      override fun doUpdateVisitedHistory(view:WebView,url:String,isReload:Boolean){canForward=view.canGoForward()}
      override fun onReceivedError(view:WebView,r:WebResourceRequest,e:WebResourceError){if(r.isForMainFrame){failed=true}}
     }
     setDownloadListener{url,_,_,_,_->if(Uri.parse(url).scheme=="https")ctx.openExternal(url)}
     web=this
    }},update={v->
     v.settings.textZoom=fontPercent
     v.setBackgroundColor(bg.toArgb())
     val state=(v.tag as? BrowserLoadState)?:BrowserLoadState().also{v.tag=it}
     val newNavigation=state.serial!=serial
     if(earlyWebInsets && state.clearance!=clearance){
      state.install(v,clearance)
      if(!newNavigation && isOwnWebOrigin(Uri.parse(v.url.orEmpty()).scheme,Uri.parse(v.url.orEmpty()).host)){
       v.evaluateJavascript(clearance.script(),null)
      }
     }
     if(newNavigation){
      state.serial=serial
      v.loadUrl(request,mapOf("Accept-Language" to if(latestLang=="uk")"uk,en;q=0.8" else "en,uk;q=0.8"))
     }
    },onRelease={v->(v.tag as? BrowserLoadState)?.dispose();if(web===v)web=null;v.destroy()})
    if(!immersive&&progress<100)LinearProgressIndicator(progress={progress/100f},modifier=Modifier.align(Alignment.TopCenter).padding(top=if(overlay)top else 0.dp).fillMaxWidth().height(2.dp))
    if(!immersive&&failed)Text(t("Сторінка недоступна. Перевірте з’єднання та оновіть.","Page unavailable. Check connection and reload."),color=colors.error,modifier=Modifier.align(Alignment.TopCenter).padding(top=if(overlay)top+8.dp else 8.dp).background(bg).padding(12.dp))
   }
  } else if(page=="duty" || page=="exam") {
   Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
    val config = duty
    when {
     libraryFailed -> Text(t("Не вдалося завантажити довідник.","Unable to load the library."),Modifier.padding(padding))
     config == null -> LinearProgressIndicator(Modifier.padding(padding).fillMaxWidth())
     page=="exam" -> ExamScreen(config,session,lang,padding,examState,::back) { context.openExternal(it) }
     else -> DutyScreen(config,library.orEmpty(),lang,padding,dutyState,dutyQuery,
      onQuery={dutyQuery=it},onBack=::back,onExam={keyboard?.hide();page="exam"},
      onOpen=::openEntry,active=session.active)
    }
   }
  } else if(page=="calculators") {
   ClinicalCalculators(lang,Modifier.fillMaxSize(),padding,initialId=directTool,
    favoriteIds=favorites.toSet(),onFavorite=::toggleFavorite,onDirectBack=::back,libraryItems=library.orEmpty())
  } else if (page == "reading" && article != null) {
   Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
    OfflineReader(article, lang, padding, article.key in favorites,
     onBack = ::back, onToggle = { toggleFavorite(article.key) },
     onSource = { context.openExternal(it) })
   }
  } else {
   val otherState = key(page) { rememberLazyListState() }
   val state = when(page) {
    "home" -> homeState
    "articles" -> articlesState
    "saved" -> savedState
    else -> otherState
   }
   Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
   LazyColumn(Modifier.fillMaxHeight().widthIn(max=900.dp).fillMaxWidth().imePadding(),
    state=state,contentPadding=OrthoScrollPadding(padding),verticalArrangement=Arrangement.spacedBy(8.dp)){
   if (libraryFailed && page in setOf("home","articles","reading","saved")) item {
    Text(t("Не вдалося відкрити офлайн-бібліотеку.","Could not open the offline library."),color=colors.error)
   }
   if(page=="home"){
    item{Text(t("Клінічний довідник","Clinical Reference"),style=MaterialTheme.typography.headlineSmall);Text("Dr. Vasyl Shlemko",style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant)}
    item {
     OutlinedTextField(query,{ query = it },Modifier.fillMaxWidth(),
      shape=RoundedCornerShape(OrthoUi.FieldRadius),singleLine=true,
      textStyle=MaterialTheme.typography.bodyLarge,
      placeholder={Text(t("Шкали та статті","Scores and articles"))},
      leadingIcon={OrthoIcon(R.drawable.ic_search,null)},
      trailingIcon={if(query.isNotEmpty()) IconButton(onClick={query=""}){
       OrthoIcon(R.drawable.ic_close,t("Очистити пошук","Clear search"))
      }},
      keyboardOptions=KeyboardOptions(imeAction=ImeAction.Search),
      keyboardActions=KeyboardActions(onSearch={keyboard?.hide()}))
    }
    if (query.isNotBlank()) {
     item {
      TextButton(onClick={search()}) {
       OrthoIcon(R.drawable.nav_web,null,size=OrthoUi.SmallIcon)
       Spacer(Modifier.width(6.dp))
       Text(t("Пошук на сайті","Search website"))
      }
      Text(t("На пристрої","On device") + " · " + results.size,style=MaterialTheme.typography.labelLarge,color=colors.primary)
     }
     if (library == null && !libraryFailed) item { LinearProgressIndicator(Modifier.fillMaxWidth()) }
     if (library != null && results.isEmpty()) item {
      Text(t("Збігів немає. Спробуйте іншу назву або скорочення.",
       "No matches. Try a different term or abbreviation."), style=MaterialTheme.typography.bodyMedium)
     }
     libraryRows(results,favorites,lang,::openEntry,::toggleFavorite)
    } else {
    item {
     OrthoListRow(R.drawable.ic_heart,t("Чергування","On call"),
      if (session.active) t("Є дані огляду в цьому сеансі","Exam data in this session")
      else t("Невідкладні стани й огляд кінцівок","Emergencies and limb assessment"),highlighted=true) {
       keyboard?.hide()
       page = "duty"
     }
    }
    item{OrthoListRow(R.drawable.nav_calc,t("Клінічні калькулятори","Clinical calculators"),t("Шкали та розрахунки · офлайн","Scores and calculations · offline"),highlighted=true){calculatorList()}}
    item{OrthoListRow(R.drawable.nav_clinical,t("Офлайн-бібліотека","Offline library"),t("Статті українською та англійською","Articles in Ukrainian and English"),highlighted=true){page="articles"}}
    if(pinned.isNotEmpty()) {
     item {
      Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically) {
       Text(t("Обране","Favorites"),style=MaterialTheme.typography.labelLarge,color=colors.primary,modifier=Modifier.weight(1f))
       if (pinned.size > 4) TextButton(onClick={page="saved"}) { Text(t("Усі","View all")) }
      }
     }
     libraryRows(pinned.take(4),favorites,lang,::openEntry,::toggleFavorite)
    }
    item{FilledTonalButton(onClick={open(SITE)},modifier=Modifier.fillMaxWidth(),shape=RoundedCornerShape(16.dp)){OrthoIcon(R.drawable.nav_web,null,size=OrthoUi.ActionIcon);Spacer(Modifier.width(10.dp));Text(t("Усі публікації · drshlemko.com","All publications · drshlemko.com"));Spacer(Modifier.weight(1f));OrthoIcon(R.drawable.ic_chevron,null,size=OrthoUi.Chevron)}}
    item{Spacer(Modifier.height(8.dp));Text(t("Розділи","Browse"),style=MaterialTheme.typography.labelLarge,color=colors.primary)}
    items(sections,key={it.path}){section->
     OrthoListRow(section.icon,if(lang=="uk")section.uk else section.en){open(SITE+section.path)}
     OrthoListDivider()
    }
    item{TextButton(onClick={page="history"}){OrthoIcon(R.drawable.ic_history,null,size=OrthoUi.SmallIcon);Spacer(Modifier.width(8.dp));Text(t("Історія перегляду","Browsing history"))}}
    item{TextButton(onClick={open(SITE+"p/blog-page_20.html")}){Text(t("Про автора","About the author"))}}
    }
   } else if (page == "articles" || page == "reading") {
    item {
     TextButton(onClick=::back) {
      OrthoIcon(R.drawable.ic_back,null)
      Text(t("Назад","Back"))
     }
     Text(t("Офлайн-бібліотека","Offline library"),style=MaterialTheme.typography.headlineSmall)
    }
    if (library == null && !libraryFailed) item { LinearProgressIndicator(Modifier.fillMaxWidth()) }
    libraryRows(guides,favorites,lang,::openEntry,::toggleFavorite)
   }else if(page=="saved"||page=="history"){
    item{
     Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically){
      Text(if(page=="saved")t("Закладки","Bookmarks") else t("Історія","History"),Modifier.weight(1f),style=MaterialTheme.typography.headlineSmall)
      if(page=="history"){
       IconButton(onClick={clearHistoryDialog=true},enabled=history.isNotEmpty(),modifier=Modifier.size(OrthoUi.TouchTarget)){
        OrthoIcon(R.drawable.ic_trash,t("Очистити всю історію","Clear all history"),size=OrthoUi.ActionIcon)
       }
      }
     }
    }
    val list=if(page=="saved")saved else history
    if(page == "saved" && pinned.isNotEmpty()) {
     item { Text(t("Обране","Favorites"),style=MaterialTheme.typography.labelLarge,color=colors.primary) }
     libraryRows(pinned,favorites,lang,::openEntry,::toggleFavorite)
     if (list.isNotEmpty()) item { Text(t("Вебсторінки","Web pages"),style=MaterialTheme.typography.labelLarge,color=colors.primary) }
    }
    if(list.isEmpty() && (page=="history" || favorites.isEmpty()))item{Text(t("Поки що порожньо","Nothing here yet"),style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant)}
    items(list,key={it.url}){s->Surface(onClick={open(s.url)},shape=RoundedCornerShape(12.dp),color=Color.Transparent,contentColor=colors.onSurface){Row(Modifier.fillMaxWidth().padding(12.dp),verticalAlignment=Alignment.CenterVertically){Text(s.title,Modifier.weight(1f),style=MaterialTheme.typography.titleMedium);IconButton(onClick={if(page=="saved"){saved=saved.filterNot{it.url==s.url};prefs.edit().putString("web_bookmarks",encodeSaved(saved)).apply()}else{history=history.filterNot{it.url==s.url};prefs.edit().putString("web_history",encodeSaved(history)).apply()}}){OrthoIcon(R.drawable.ic_close,t("Видалити","Remove"),size=OrthoUi.ActionIcon)}}}}
   }else{
    item{Text(t("Налаштування","Settings"),style=MaterialTheme.typography.headlineSmall)}
    item{Text(t("Оформлення","Appearance"),style=MaterialTheme.typography.titleMedium);FlowRow(horizontalArrangement=Arrangement.spacedBy(6.dp)){listOf("system" to t("Система","System"),"light" to t("Світла","Light"),"dark" to t("Темна","Dark"),"amoled" to "AMOLED").forEach{(v,label)->OrthoChoiceChip(selected=theme==v,onClick={theme=v;prefs.edit().putString("theme",v).apply()},label={Text(label)})}}}
    item{Text(t("Розмір шрифту","Font size"),style=MaterialTheme.typography.titleMedium);Text("$fontPercent%",color=accent,style=MaterialTheme.typography.bodyLarge);Slider(value=fontPercent.toFloat(),onValueChange={fontPercent=it.toInt();prefs.edit().putInt("font_percent",fontPercent).apply()},valueRange=85f..130f,steps=8);Text(t("Оцінка стану пацієнта","Patient assessment"),style=MaterialTheme.typography.bodyLarge);TextButton(onClick={fontPercent=100;prefs.edit().putInt("font_percent",100).apply()}){Text(t("Стандартний розмір","Default size"))}}
    
    item{HorizontalDivider(color=colors.outline.copy(alpha=.18f));Spacer(Modifier.height(8.dp));Text("OrthoTrauma "+BuildConfig.VERSION_NAME +
     (if(BuildConfig.VERSION_NAME.contains("-")) t(" · Внутрішнє тестування"," · Internal testing") else ""),style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant)}
    if(BuildConfig.GITHUB_UPDATES)item{
     Column(verticalArrangement=Arrangement.spacedBy(8.dp)){
      Text(t("Оновлення","Updates"),style=MaterialTheme.typography.titleMedium)
      Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically){
       Column(Modifier.weight(1f)){
        Text(t("Автоматична перевірка","Automatic checks"),style=MaterialTheme.typography.bodyLarge)
        Text(t("Раз на 24 години під час користування застосунком","Once every 24 hours while using the app"),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)
       }
       Switch(checked=autoUpdates,onCheckedChange={enabled->
        autoUpdates=enabled
        prefs.edit().putBoolean("updates_enabled",enabled).apply()
        if(!enabled && autoJob?.isActive==true){autoJob?.cancel();status="idle"}
       },modifier=Modifier.semantics{contentDescription=t("Автоматична перевірка оновлень","Automatic update checks")})
      }
      OutlinedButton(onClick={checkUpdates(true)},enabled=status!="checking"){Text(t("Перевірити оновлення","Check for updates"))}
      when(status){
       "checking"->LinearProgressIndicator(Modifier.fillMaxWidth())
       "current"->Text(t("Актуальна версія","Up to date"),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)
       "failed"->Text(t("Перевірка не вдалася","Check failed"),style=MaterialTheme.typography.bodySmall,color=colors.error)
       "available"->TextButton(onClick={updateDialog=true}){Text(t("Доступне оновлення","Update available"))}
      }
     }
    }
    item{OrthoListRow(R.drawable.ic_info,t("Політика конфіденційності","Privacy policy")){privacyDialog=true}}
    item{TextButton(onClick={open(SITE)}){Text("drshlemko.com")};Text(t("Професійний освітній ресурс. Не є медичним виробом і не призначений для діагностики, лікування, виліковування чи профілактики захворювань. За медичною порадою звертайтеся до кваліфікованого фахівця.","Professional educational resource. Not a medical device; does not diagnose, treat, cure or prevent any medical condition. Consult a qualified healthcare professional for medical advice."),style=MaterialTheme.typography.bodySmall)}
   }
   }
   }
  }
 }
 if(customView!=null){
  val v=customView!!
  key(v){AndroidView(factory={ctx->FrameLayout(ctx).apply{(v.parent as? android.view.ViewGroup)?.removeView(v);addView(v,FrameLayout.LayoutParams(-1,-1))}},modifier=Modifier.fillMaxSize().background(Color.Black),onRelease={it.removeAllViews()})}
 }
 }
 }
 }
}

@Composable private fun ChromeIcon(
 icon:Int,
 label:String,
 tint:Color=MaterialTheme.colorScheme.onSurface,
 onClick:()->Unit
){
 IconButton(onClick=onClick,modifier=Modifier.size(OrthoUi.TouchTarget)){
  OrthoIcon(icon,label,tint=tint,size=OrthoUi.ActionIcon)
 }
}
