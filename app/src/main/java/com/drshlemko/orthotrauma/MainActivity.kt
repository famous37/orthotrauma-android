package com.drshlemko.orthotrauma

import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.core.net.toUri
import androidx.core.content.edit
import android.os.Bundle
import android.webkit.*
import android.view.View
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.LocalOnBackPressedDispatcherOwner
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.Image
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.contentDescription
import android.view.MotionEvent
import androidx.compose.foundation.background
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.ui.draw.clip
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import kotlinx.coroutines.flow.collect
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


internal const val SITE = "https://www.drshlemko.com/"
private fun trusted(uri: Uri) = BrowserPolicy.embedded(uri.toString())
private fun Context.openExternal(url: String, onFailure: () -> Unit = {}) {
 if (!BrowserPolicy.external(url)) return
 val uri = url.toUri()
 val action = when (uri.scheme) {
  "tel" -> Intent.ACTION_DIAL
  "mailto" -> Intent.ACTION_SENDTO
  else -> Intent.ACTION_VIEW
 }
 runCatching { startActivity(Intent(action, uri)) }.onFailure { onFailure() }
}
private fun decodeSaved(raw:String?):List<SavedPage> = runCatching {
 val a=JSONArray(raw?:"[]");(0 until a.length()).map{a.getJSONObject(it)}.map{SavedPage(it.getString("title"),it.getString("url"))}.filter{trusted(it.url.toUri())}.distinctBy { it.url }
}.getOrDefault(emptyList())
private fun encodeSaved(items:List<SavedPage>)=JSONArray().apply{items.forEach{put(JSONObject().put("title",it.title).put("url",it.url))}}.toString()
class MainActivity:ComponentActivity(){
 private var incomingQuick by mutableStateOf<QuickTarget?>(null)

 private fun acceptQuick(source: Intent) {
  if (source.data != null || (source.flags and Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return
  QuickTarget.fromAction(source.action)?.let { incomingQuick = it }
 }

 override fun onNewIntent(intent: Intent) {
  super.onNewIntent(intent)
  acceptQuick(intent)
 }

 override fun onWindowFocusChanged(hasFocus: Boolean) {
  super.onWindowFocusChanged(hasFocus)
  if (hasFocus) window.updateRefreshPreference()
 }
 override fun onCreate(savedInstanceState: Bundle?) {
  super.onCreate(savedInstanceState)
  enableEdgeToEdge()
  val models = ViewModelProvider(this)
  val session = models[DutySession::class.java]
  val browser = models[BrowserSession::class.java]
  val references = models[ReferenceData::class.java]
  val connections = models[ConnectionsState::class.java]
  if (savedInstanceState == null) acceptQuick(intent)
  setContent {
   OrthoApp(session, browser, references, connections, incomingQuick) { incomingQuick = null }
  }
 }
 fun styleBars(dark:Boolean){
  enableEdgeToEdge(
   statusBarStyle=if(dark)SystemBarStyle.dark(android.graphics.Color.TRANSPARENT) else SystemBarStyle.light(android.graphics.Color.TRANSPARENT,android.graphics.Color.TRANSPARENT),
   navigationBarStyle=if(dark)SystemBarStyle.dark(android.graphics.Color.TRANSPARENT) else SystemBarStyle.light(android.graphics.Color.TRANSPARENT,android.graphics.Color.TRANSPARENT)
  )
  if(android.os.Build.VERSION.SDK_INT>=29){
   if (android.os.Build.VERSION.SDK_INT < 35) {
    @Suppress("DEPRECATION")
    window.isStatusBarContrastEnforced = false
   }
   window.isNavigationBarContrastEnforced=false
  }
  val controller=WindowCompat.getInsetsController(window,window.decorView)
  controller.systemBarsBehavior=WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
  controller.isAppearanceLightStatusBars=!dark
  controller.isAppearanceLightNavigationBars=!dark
 }
 internal fun showBars(mode: BarMode) {
  val controller=WindowCompat.getInsetsController(window,window.decorView)
  when(mode) {
   BarMode.NORMAL -> controller.show(WindowInsetsCompat.Type.systemBars())
   BarMode.READING -> {
    controller.show(WindowInsetsCompat.Type.navigationBars())
    controller.hide(WindowInsetsCompat.Type.statusBars())
   }
   BarMode.FULLSCREEN -> controller.hide(WindowInsetsCompat.Type.systemBars())
  }
 }
}
private data class Section(val uk:String,val en:String,val path:String,val icon:Int)
private val sections=listOf(
 Section("Клінічні теми","Clinical Topics","p/dr.html",R.drawable.nav_clinical),
 Section("Бібліотека","Library","p/blog-page_23.html",R.drawable.nav_ao),
 Section("Реабілітація","Rehabilitation","search/label/"+Uri.encode("Реабілітація"),R.drawable.nav_rehab),
 Section("Анатомія людини","Human Anatomy","p/human-anatomy-atlas-muscles-vessels.html",R.drawable.nav_anatomy),
 Section("Ігри з ортопедії","Orthopaedic Games","search/label/Games",R.drawable.nav_games),
 Section("Інтерактивні тести","Interactive Tests","p/blog-page_19.html",R.drawable.nav_quiz)
)
@OptIn(ExperimentalMaterial3Api::class,ExperimentalLayoutApi::class)
@Composable private fun OrthoApp(session: DutySession, browserModel: BrowserSession, references: ReferenceData,
                                 connectionsFilters: ConnectionsState,
                                 quick: QuickTarget?, consumeQuick: () -> Unit){
 val context=LocalContext.current
 val prefs=remember{context.getSharedPreferences("ortho_settings",Context.MODE_PRIVATE)}
 val access = remember { QuickAccess(prefs) }
 val view = androidx.compose.ui.platform.LocalView.current
 LaunchedEffect(view) { view.preferSmoothMotion() }
 val pulse: () -> Unit = remember(view, access) { {
  if(access.feedback) view.performHapticFeedback(android.view.HapticFeedbackConstants.VIRTUAL_KEY)
 } }
 val topList = remember { mutableStateOf<androidx.compose.foundation.lazy.LazyListState?>(null) }
 var webScrolled by remember { mutableStateOf(false) }
 val sys=LocalConfiguration.current.locales[0].language
 var mode by remember{mutableStateOf(prefs.getString("language",null)?.takeIf{it=="uk"||it=="en"}?:systemLanguage(sys))}
 val lang=mode
 fun t(uk:String,en:String)=if(lang=="uk")uk else en
 var theme by remember{mutableStateOf(prefs.getString("theme","system")?:"system")}
 var fontPercent by remember{mutableIntStateOf(prefs.getInt("font_percent",100).coerceIn(85,130))}
 val dark=theme=="dark"||theme=="amoled"||theme=="system"&&isSystemInDarkTheme()
 val colors=remember(dark, theme){OrthoUi.colors(dark, theme=="amoled")}
 val bg=colors.background
 val accent=colors.primary
 var page by rememberSaveable{mutableStateOf("home")}
 var settingsOrigin by rememberSaveable { mutableStateOf("home") }
 var webQuery by rememberSaveable { mutableStateOf("") }
 var query by rememberSaveable{mutableStateOf("")}
 var reference by remember(references) { mutableStateOf(references.library.loadedOrNull()) }
 val searchAssist by produceState(references.search.loadedOrNull(), references) {
  if (value == null) value = withContext(Dispatchers.IO) { references.search.value }
 }
 val library = reference?.entries
 val duty = reference?.duty
 val dutyState = rememberLazyListState()
 val examState = rememberLazyListState()
 var tqOrigin by rememberSaveable { mutableStateOf("duty") }
 var dutyQuery by remember { mutableStateOf("") }
 var libraryFailed by remember { mutableStateOf(false) }
 LaunchedEffect(references) {
  if (reference != null) return@LaunchedEffect
  try {
   reference = withContext(Dispatchers.IO) { references.library.value }
  } catch (cancelled: CancellationException) { throw cancelled }
  catch (_: Exception) { libraryFailed = true }
 }
 var favorites by remember { mutableStateOf(readFavoriteIds(prefs.getString("clinical_favorites_v1", null))) }
 val entriesByKey = remember(library) { library.orEmpty().associateBy { it.key } }
 val pinned = remember(entriesByKey, favorites) {
  favorites.mapNotNull { entriesByKey[it] }
 }
 val calculatorItems = remember(library) { library.orEmpty().filter { it.atlasId == null && it.guide == null } }
 val favoriteIds = remember(favorites) { favorites.toSet() }
 var medicationIndex by remember(references) { mutableStateOf(references.medications.loadedOrNull()) }
 val needProtocolNames = query.isNotBlank() || page == "reading"
 LaunchedEffect(references, needProtocolNames) {
  if (!needProtocolNames || medicationIndex != null) return@LaunchedEffect
  try {
   medicationIndex = withContext(Dispatchers.IO) { references.medications.value }
  } catch (cancelled: CancellationException) { throw cancelled }
  catch (_: Exception) { medicationIndex = emptyList() }
 }
 val homeDirectory = remember(library, medicationIndex) { library.orEmpty() + medicationIndex.orEmpty() }
 val exactKeys = remember(query, searchAssist) { searchAssist?.exact(query).orEmpty() }
 val results = remember(query, homeDirectory, exactKeys) {
  if(query.isBlank()) emptyList() else homeDirectory.matching(query, exactKeys)
 }
 val guides = remember(library) { library.orEmpty().filter { it.guide != null } }
 var initialSystem by rememberSaveable { mutableStateOf<String?>(null) }
 var atlasOrigin by rememberSaveable { mutableStateOf("home") }
 var radiologyOrigin by rememberSaveable { mutableStateOf("home") }
 var radiologyFullscreen by rememberSaveable { mutableStateOf(false) }
 var radiologyFragment by rememberSaveable { mutableStateOf("") }
 var learningOrigin by rememberSaveable { mutableStateOf("home") }
 fun openAtlas(id: String?) {
  atlasOrigin = if (page == "web") "home" else page
  initialSystem = id
  page = "atlas"
 }
 val medsNavigation = remember { MedicationNavigation() }
 var medsStart by rememberSaveable { mutableStateOf("meds") }
 var articleKey by rememberSaveable { mutableStateOf("") }
 var directTool by rememberSaveable { mutableStateOf<String?>(null) }
 var linkedFromArticle by rememberSaveable { mutableStateOf(false) }
 var returnPage by rememberSaveable { mutableStateOf("home") }
 val article = entriesByKey[articleKey]?.takeIf { it.guide != null }
 val homeState = rememberLazyListState()
 val browserState = rememberLazyListState()
 val articlesState = rememberLazyListState()
 val connectionsList = rememberLazyListState()
 val searchConnections = page == "home" && query.isNotBlank()
 LaunchedEffect(searchConnections, connectionsFilters) {
  if (searchConnections) connectionsFilters.load(context)
 }
 val connectionQuery = remember(query, guides, connectionsFilters.data) {
  connectionSearch(query, guides, connectionsFilters.data)
 }
 val homeSearch = remember(query) { CatalogSearch(query) }
 val connectionIndex = remember(homeSearch, results, exactKeys, connectionQuery) {
  if (connectionQuery == null) 0 else homeSearch.connectionIndex(results, exactKeys)
 }
 var connectionsOrigin by rememberSaveable { mutableStateOf("articles") }
 var connectionsFocus by rememberSaveable { mutableStateOf("") }
 var connectionsArticle by rememberSaveable { mutableStateOf("") }
 var connectionsReturn by rememberSaveable { mutableStateOf("home") }
 var expandRecent by rememberSaveable { mutableStateOf(false) }
 var guideQuery by rememberSaveable { mutableStateOf("") }
 val filteredGuides = remember(guides,guideQuery,searchAssist) {
  if(guideQuery.isBlank())guides else guides.matching(guideQuery, searchAssist?.exact(guideQuery).orEmpty())
 }
 val articleGroups = remember(filteredGuides) { groupArticles(filteredGuides) }
 var selectedGroup by rememberSaveable { mutableStateOf("") }
 val savedState = rememberLazyListState()
 val savedFilters = remember { SavedFilters() }
 val calculatorState = rememberLazyListState()
 var calculatorQuery by rememberSaveable { mutableStateOf("") }
 fun storeFavorites(keys: List<String>) {
  favorites = keys
  prefs.edit { putString("clinical_favorites_v1", JSONArray(favorites).toString()) }
 }
 fun toggleFavorite(key: String) {
  pulse()
  storeFavorites(if (key in favorites) favorites - key else listOf(key) + favorites)
 }
 var request by rememberSaveable{mutableStateOf(SITE)}
 var editAddress by remember { mutableStateOf(false) }
 var showTabs by remember { mutableStateOf(false) }
 var pendingTabUrl by remember { mutableStateOf("") }
 var tabLink by remember { mutableStateOf<String?>(null) }
 var historyQuery by remember { mutableStateOf("") }
 var currentUrl by rememberSaveable{mutableStateOf(SITE)}
 var currentTitle by rememberSaveable{mutableStateOf("OrthoTrauma")}
 // After process recreation only the current URL is available in saved instance state.
 val browserSession=remember(browserModel) {
  if (browserModel.tabs.current == null && (page == "web" || currentUrl != SITE)) {
   browserModel.open(currentUrl.takeIf(BrowserPolicy::embedded) ?: SITE, true)
  }
  browserModel
 }
 val tabs = browserSession.tabs
 val serial = tabs.activeId
 var progress by remember{mutableIntStateOf(100)}
 var browserError by rememberSaveable { mutableStateOf<String?>(null) }
 var externalLink by remember { mutableStateOf<String?>(null) }
 var findInPage by remember { mutableStateOf(false) }
 var invalidAddress by remember { mutableStateOf(false) }
 var showGestures by remember { mutableStateOf(false) }
 var webOrigin by rememberSaveable { mutableStateOf("home") }
 val rendererLost = browserError == "renderer" || browserError == "provider"
 var web by remember{mutableStateOf<WebView?>(null)}
 var customView by remember{mutableStateOf<View?>(null)}
 var customCallback by remember{mutableStateOf<WebChromeClient.CustomViewCallback?>(null)}
 var full by rememberSaveable{mutableStateOf(false)}
 val immersive=(page=="web"&&full)||(page=="radiology"&&radiologyFullscreen)||customView!=null
 LaunchedEffect(dark){(context as? MainActivity)?.styleBars(dark)}
 LaunchedEffect(lang, theme, dark) {
  val app = context.applicationContext
  withContext(Dispatchers.IO) { QuickWidget.refresh(app) }
 }
 var moreMenu by remember{mutableStateOf(false)}
 var canForward by remember{mutableStateOf(false)}
 val chrome=colors.surface.copy(alpha=if(dark)OrthoUi.DarkChromeAlpha else OrthoUi.LightChromeAlpha)
 val activeTool = directTool.takeIf { page == "calculators" }
 LaunchedEffect(page, article?.key, activeTool) {
  if(page=="reading") article?.let { access.visit(it.key) }
 }
 LaunchedEffect(page) {
  if (page !in listOf("calculators", "atlas", "exam", "settings", "meds")) linkedFromArticle=false
 }
 val readingLayout = page == "reading" || activeTool != null ||
     (page == "meds" && medsNavigation.detail)
 var dockVisible by remember(page, immersive, activeTool) { mutableStateOf(true) }
 val webUri = remember(currentUrl) { currentUrl.toUri() }
 val webArticle = remember(webUri) { isReadingPath(webUri.path.orEmpty()) }
 val canCollapse = !access.fixedPanels && (readingLayout || (page=="web" && webArticle && browserError==null))
 val barMode = barMode(immersive, canCollapse, dockVisible, moreMenu || findInPage)
 // A directory must never depend on the last frame of a disposed reader animation.
 // Keep this state independent of page-scoped bar and gesture state.
 val pinnedBars: State<Float> = remember { mutableFloatStateOf(1f) }
 val bars: State<Float> = if (canCollapse && !immersive) {
  key(page, activeTool) { rememberBarPosition(barMode != BarMode.READING) }
 } else pinnedBars
 val brandVisible by remember(bars, canCollapse){derivedStateOf{!canCollapse || bars.value > 0f}}
 val webControls by remember(bars){derivedStateOf{bars.value < .5f}}
 var saved by remember{mutableStateOf(decodeSaved(prefs.getString("web_bookmarks",null)))}
 var history by remember{mutableStateOf(decodeSaved(prefs.getString("web_history",null)))}
 var clearHistoryDialog by rememberSaveable{mutableStateOf(false)}
 var autoUpdates by remember{mutableStateOf(prefs.getBoolean("updates_enabled",true))}
 var autoJob by remember{mutableStateOf<Job?>(null)}
 val lifecycle=(context as? ComponentActivity)?.lifecycle
 var resumeCount by remember { mutableIntStateOf(0) }
 var foreground by remember(lifecycle){mutableStateOf(lifecycle?.currentState?.isAtLeast(Lifecycle.State.RESUMED)==true)}
 LaunchedEffect(barMode,foreground,dark) {
  if (foreground) (context as? MainActivity)?.showBars(barMode)
 }
 // Reserve the expanded height even while Android animates its status icons.
 // The WebView and reader must not reflow in response to transient insets.
 val topInsets=WindowInsets.statusBarsIgnoringVisibility.union(WindowInsets.displayCutout)
     .union(WindowInsets.navigationBars.only(WindowInsetsSides.Horizontal))
     .only(WindowInsetsSides.Top+WindowInsetsSides.Horizontal)
 val edge=if(canCollapse) currentReaderEdge() else ReaderEdge()
 val statusHeight=topInsets.asPaddingValues().calculateTopPadding()
 val webGap=6.dp
 val webRowHeight=edge.top + OrthoUi.TouchTarget + webGap * 2
 DisposableEffect(lifecycle){
  val observer=LifecycleEventObserver{_,event->
   foreground=lifecycle?.currentState?.isAtLeast(Lifecycle.State.RESUMED)==true
   when (event) {
    Lifecycle.Event.ON_PAUSE -> web?.let { v ->
     if (browserError == null) browserSession.capture(v)
     v.onPause()
    }
    Lifecycle.Event.ON_RESUME -> { resumeCount++; web?.onResume() }
    else -> Unit
   }
  }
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
  prefs.edit { putLong("last_update_check",now) }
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

 fun showTabList() {
  keyboard?.hide();moreMenu=false
  if (browserError == null) web?.let(browserSession::update)
  pendingTabUrl="";showTabs=true
 }
 fun parkWeb(save: Boolean) {
  if (save && browserError == null) web?.let(browserSession::capture)
  // Ignore callbacks from the old renderer until Compose releases its keyed container.
  web=null;findInPage=false;webScrolled=false;externalLink=null;tabLink=null
 }
 fun displayTab(navigate: Boolean) {
  val tab=browserSession.tabs.current
  request=tab?.url ?: SITE;currentUrl=request;currentTitle=tab?.title ?: "OrthoTrauma"
  full=false;dockVisible=true;canForward=false;browserError=null;progress=if(tab==null)100 else 0
  keyboard?.hide();moreMenu=false
  if (tab == null) {
   if (page=="web") page="browser"
  } else if (navigate) {
   if (page!="web") webOrigin=page
   page="web"
  }
 }
 fun navigateTab(url: String, newTab: Boolean) {
  if (!BrowserPolicy.embedded(url)) {
   if (BrowserPolicy.external(url)) externalLink=url else invalidAddress=true
   return
  }
  if (newTab && browserSession.tabs.full) { showTabList();pendingTabUrl=url;return }
  showTabs=false
  parkWeb(save=newTab)
  browserSession.open(url,newTab)
  displayTab(navigate=true)
 }
 fun open(url: String) = navigateTab(url,false)
 fun selectTab(id: Int) {
  showTabs=false
  if (browserSession.tabs.entries.none { it.id==id }) return
  if (id==browserSession.tabs.activeId && page=="web") return
  parkWeb(save=true)
  browserSession.select(id)
  displayTab(navigate=true)
 }
 fun closeTab(id: Int) {
  val current=browserSession.tabs.activeId==id
  if (current) parkWeb(save=false)
  browserSession.close(id)
  if (current) displayTab(navigate=false)
  if (browserSession.tabs.current==null) showTabs=false
 }
 fun clearTabs() {
  parkWeb(save=false)
  browserSession.clear();showTabs=false;displayTab(navigate=false)
 }
 fun retryPage() {
  moreMenu = false
  if (web != null && (browserError == null || browserError == "network" || browserError?.startsWith("HTTP ") == true)) {
   browserError=null;progress=0;web?.reload()
  }
  else open(currentUrl.takeIf(BrowserPolicy::embedded) ?: SITE)
 }
 fun historyStep(step: Int) {
  val v = web ?: return
  if (v.canGoBackOrForward(step)) {
   browserError = null
   dockVisible = true
   v.goBackOrForward(step)
  }
 }
 fun openRadiology() {
  keyboard?.hide()
  radiologyOrigin = if (page == "atlas") "atlas" else "home"
  radiologyFullscreen = false
  radiologyFragment = ""
  page = "radiology"
 }
 fun openEntry(entry: LibraryItem) {
  keyboard?.hide()
  returnPage = page
  if (entry.isMedication) {
   linkedFromArticle = false
   medsStart = entry.key
   page = "meds"
  } else if (entry.atlasId != null) {
   openAtlas(entry.atlasId)
  } else if (entry.guide == null) {
   directTool = entry.key
   page = "calculators"
  } else {
   articleKey = entry.key
   page = "reading"
  }
 }
 // The catalogue can open a second article. Keep the original reader and
 // its own caller separate from that temporary visit, without a back cycle.
 fun openConnections(focus: String = "", search: String = "", position: ReadingMark? = null) {
  keyboard?.hide()
  if (page != "reading" || returnPage != "connections") {
   connectionsOrigin = page
   connectionsArticle = articleKey
   connectionsReturn = returnPage
   connectionsFilters.originPosition = position
  }
  connectionsFocus = focus
  connectionsFilters.reset()
  connectionsFilters.query = search
  connectionsList.requestScrollToItem(0)
  page = "connections"
 }
 fun closeConnections() {
  keyboard?.hide()
  articleKey = connectionsArticle
  returnPage = connectionsReturn
  if (connectionsOrigin == "reading") connectionsFilters.resumeArticle = connectionsFilters.originPosition
  connectionsFilters.originPosition = null
  page = connectionsOrigin
 }
 fun openRelated(id: String) {
  keyboard?.hide()
  linkedFromArticle=true
  when {
   id=="procedure/ketamine" -> { tqOrigin="reading"; page="blocks" }
   id.startsWith("meds/") -> { medsStart=id; page="meds" }
   id=="exam" -> page="exam"
   id.startsWith("atlas:") -> openAtlas(id.substringAfter(':'))
   else -> { directTool=id; page="calculators" }
  }
 }
 fun openBlocks() {
  keyboard?.hide()
  tqOrigin=page
  page="blocks"
 }
 fun openTourniquet() {
  keyboard?.hide()
  tqOrigin=page
  page="tourniquet"
 }
 fun openNotes() { keyboard?.hide(); page="notes" }
 fun openLearning() {
  keyboard?.hide()
  learningOrigin = if (page == "articles") "articles" else "home"
  page = "learning"
 }
 fun medicationList() {
  keyboard?.hide()
  linkedFromArticle=false
  returnPage="home"
  medsStart="meds"
  if(page=="meds") medsNavigation.openList()
  page="meds"
 }
 fun calculatorList() { linkedFromArticle=false; directTool = null; keyboard?.hide(); page = "calculators" }
 fun goHome() {
  keyboard?.hide()
  if(page=="home"){query="";scope.launch{homeState.animateScrollToItem(0)}}
  page="home"
 }
 fun back() {
  when {
   customView != null -> { val cb=customCallback;customCallback=null;customView=null;cb?.onCustomViewHidden() }
   page == "web" && findInPage -> { keyboard?.hide(); findInPage = false }
   full -> full = false
   page == "web" && web?.canGoBack() == true -> historyStep(-1)
   page == "web" -> page = webOrigin
   page == "settings" -> page = settingsOrigin
   page == "tourniquet" || page == "blocks" -> page = tqOrigin
   page == "duty" && dutyQuery.isNotEmpty() -> { keyboard?.hide(); dutyQuery="" }
   page == "calculators" && directTool == null && calculatorQuery.isNotEmpty() -> { keyboard?.hide(); calculatorQuery="" }
   page == "history" && historyQuery.isNotEmpty() -> { keyboard?.hide();historyQuery="" }
   page == "history" -> page = "browser"
   page == "articles" && guideQuery.isNotEmpty() -> guideQuery=""
   page == "articles" && selectedGroup.isNotEmpty() -> {selectedGroup="";articlesState.requestScrollToItem(0)}
   page == "browser" && webQuery.isNotEmpty() -> webQuery = ""
   page == "calculators" && directTool != null -> {
    keyboard?.hide()
    directTool = null
    page = if(linkedFromArticle) "reading" else returnPage
   }
   page == "meds" -> page = if(linkedFromArticle) "reading" else returnPage
   page == "connections" -> closeConnections()
   page == "learning" -> page = learningOrigin
   page == "reading" -> page = returnPage
   page == "radiology" -> {
    if (radiologyFullscreen) radiologyFullscreen=false else {
     // A guide opened from this atlas may itself have opened a classification.
     // Return to the original catalogue without trapping Back in a cycle.
     if (radiologyOrigin=="atlas" && returnPage=="radiology") {
      atlasOrigin="home";initialSystem=null
     }
     page=radiologyOrigin
    }
   }
   page == "atlas" -> page = atlasOrigin
   page == "exam" -> page = if(linkedFromArticle) "reading" else "duty"
   page == "home" -> query = ""
   else -> page = "home"
  }
 }
 BackHandler(page!="notes" && (page!="home" || full || customView!=null || query.isNotEmpty())) { back() }
 fun storeBookmarks(pages: List<SavedPage>) {
  saved=pages
  prefs.edit { putString("web_bookmarks",encodeSaved(saved)) }
 }
 fun togglePage(url: String, title: String) {
  if(!trusted(url.toUri()))return
  storeBookmarks(if(saved.any{it.url==url})saved.filterNot{it.url==url} else listOf(SavedPage(title,url))+saved)
 }
 fun bookmark()=togglePage(currentUrl,currentTitle)
 fun search(){
  val input=BrowserInput.resolve(webQuery)
  keyboard?.hide()
  when(input.action){
   BrowserInput.Action.OPEN -> open(input.value)
   BrowserInput.Action.CONFIRM_EXTERNAL -> externalLink=input.value
   BrowserInput.Action.SEARCH -> open(SITE+"search?q="+Uri.encode(input.value))
   BrowserInput.Action.INVALID -> invalidAddress=true
  }
 }
 fun share(){context.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,currentTitle+"\n"+currentUrl),null))}
 fun launchQuick(target: QuickTarget) {
  consumeQuick()
  keyboard?.hide()
  if (customView != null) {
   val callback = customCallback
   customCallback = null
   customView = null
   callback?.onCustomViewHidden()
  }
  full = false
  moreMenu = false
  showTabs = false
  findInPage = false
  linkedFromArticle = false
  returnPage = "home"
  when (target) {
   QuickTarget.DUTY -> { dutyQuery = ""; page = "duty" }
   QuickTarget.ATLAS -> { atlasOrigin = "home"; initialSystem = null; page = "atlas" }
   QuickTarget.CALCULATORS -> { calculatorQuery = ""; calculatorList() }
   QuickTarget.ARTICLES -> { guideQuery = ""; selectedGroup = ""; page = "articles" }
  }
 }
 val typography=remember(fontPercent){OrthoUi.typography(fontPercent)}
 MaterialTheme(colorScheme=colors,typography=typography){
 // Never leave a draft, measurement, medication case or reading view on a
 // background intent. Only a clean home screen can redirect immediately.
 if (quick != null && foreground) {
  when (quick.disposition(page, query, activeTool)) {
   QuickDisposition.OPEN -> LaunchedEffect(quick) { launchQuick(quick) }
   QuickDisposition.STAY -> LaunchedEffect(quick) { consumeQuick() }
   QuickDisposition.CONFIRM -> {
    val destination = when (quick) {
     QuickTarget.DUTY -> t("Чергування", "On call")
     QuickTarget.ATLAS -> t("Атлас класифікацій", "Classification atlas")
     QuickTarget.CALCULATORS -> t("Калькулятори", "Calculators")
     QuickTarget.ARTICLES -> t("Статті", "Articles")
    }
    AlertDialog(onDismissRequest = consumeQuick,
     title = { Text(t("Відкрити «$destination»?", "Open $destination?")) },
     text = { Text(t("Поточний екран закриється. Незбережені зміни можна втратити.",
      "This will close the current screen. Unsaved changes may be lost.")) },
     confirmButton = { TextButton(onClick = { launchQuick(quick) }) { Text(t("Відкрити", "Open")) } },
     dismissButton = { TextButton(onClick = consumeQuick) { Text(t("Залишитися", "Stay here")) } })
   }
  }
 }
 DutyAlarmHost(session, lang, foreground)
 if (foreground) key(resumeCount) { DutyReminderHost(session, lang) }
 val requestDownload = rememberBrowserDownload(lang) { context.openExternal(it) }
 if (page=="web" && editAddress) BrowserAddressDialog(currentUrl,lang,
  dismiss={ editAddress=false },
  go={url->
   editAddress=false
   val live=web
   if(live!=null && !rendererLost && BrowserPolicy.embedded(url)){
    browserError=null;dockVisible=true;progress=0
    live.loadUrl(url,mapOf("Accept-Language" to if(lang=="uk")"uk,en;q=0.8" else "en,uk;q=0.8"))
   }else open(url)
  },external={editAddress=false;externalLink=it})
 if (showTabs) BrowserTabDialog(tabs, lang, pendingTabUrl, dismiss={showTabs=false},
  select=::selectTab, close=::closeTab, clear=::clearTabs,
  open={navigateTab(it,true)}, external={showTabs=false;externalLink=it})
 if (page=="web") tabLink?.let { target ->
  AlertDialog(onDismissRequest={tabLink=null},
   title={Text(t("Посилання","Link"))},
   text={Text(target, maxLines=5,overflow=TextOverflow.Ellipsis)},
   confirmButton={TextButton(onClick={tabLink=null;navigateTab(target,true)}){
    Text(if(tabs.full)t("Керувати вкладками","Manage tabs") else t("Відкрити в новій вкладці","Open in new tab"))
   }},
   dismissButton={TextButton(onClick={tabLink=null}){Text(t("Скасувати","Cancel"))}})
 }
 if (page == "web" && showGestures) {
  AlertDialog(
   onDismissRequest={showGestures=false},
   title={Text(t("Жести у браузері","Browser gestures"))},
   text={Text(t("На початку сторінки потягніть її верхню частину донизу й відпустіть, коли з’явиться стрілка оновлення. Проведіть по назві OrthoTrauma вправо, щоб повернутися, або вліво, щоб перейти вперед. Для зміни масштабу зведіть або розведіть два пальці на сторінці.",
    "At the top of a page, pull down from the upper part and release when the reload arrow appears. Swipe the OrthoTrauma title right to go back or left to go forward. Pinch or spread two fingers on the page to zoom."))},
   confirmButton={TextButton(onClick={showGestures=false}){Text(t("Зрозуміло","Got it"))}}
  )
 }
 if (page == "web" || page == "browser") externalLink?.let { link ->
  AlertDialog(onDismissRequest={externalLink=null},
   title={Text(t("Відкрити поза застосунком?","Open outside the app?"))},
   text={Text(link,maxLines=5,overflow=TextOverflow.Ellipsis)},
   confirmButton={TextButton(onClick={externalLink=null;context.openExternal(link)}){Text(t("Відкрити","Open"))}},
   dismissButton={TextButton(onClick={externalLink=null}){Text(t("Скасувати","Cancel"))}}
  )
 }
 if(privacyDialog){PrivacyPolicyDialog(lang,onDismiss={privacyDialog=false},onOnline={context.openExternal(PRIVACY_POLICY_URL)})}
 if(updateDialog&&update!=null&&!immersive){val u=update!!;AlertDialog(onDismissRequest={updateDialog=false},title={Text(t("Доступне оновлення","Update available"))},text={Text(u.tag)},confirmButton={TextButton(onClick={updateDialog=false;context.openExternal(u.url)}){Text(t("Завантажити","Download"))}},dismissButton={TextButton(onClick={updateDialog=false}){Text(t("Пізніше","Later"))}})}
 if(clearHistoryDialog && page=="history"){
  AlertDialog(
   onDismissRequest={clearHistoryDialog=false},
   icon={OrthoIcon(R.drawable.ic_trash,null)},
   title={Text(t("Очистити історію?","Clear history?"))},
   text={Text(t("Історію буде очищено, а всі вкладки закрито. Закладки залишаться.","All history will be cleared and tabs closed. Bookmarks will be kept."))},
   confirmButton={TextButton(onClick={
    history=emptyList()
    clearTabs();historyQuery="";webQuery="";pendingTabUrl=""
    prefs.edit { remove("web_history") }
    clearHistoryDialog=false
   }){Text(t("Очистити","Clear"),color=colors.error)}},
   dismissButton={TextButton(onClick={clearHistoryDialog=false}){Text(t("Скасувати","Cancel"))}}
  )
 }
 CompositionLocalProvider(LocalContentColor provides colors.onSurface, LocalAccess provides access,
    LocalPulse provides pulse, LocalTopList provides topList){
 if(page=="notes"){
  // Do not let dock shortcuts or a global back action bypass draft review.
  Box(Modifier.fillMaxSize().background(bg).windowInsetsPadding(WindowInsets.safeDrawing).imePadding()){
   NoteScreen(lang, if(theme=="amoled") theme else if(dark) "dark" else "light", fontPercent, exit=::goHome)
  }
  return@CompositionLocalProvider
 }
 Box(Modifier.fillMaxSize().background(bg)){
 Scaffold(
  containerColor=Color.Transparent,
  contentWindowInsets=WindowInsets.safeDrawing.only(WindowInsetsSides.Horizontal),
  topBar={
   if(!immersive) key(page, canCollapse, activeTool) {
    Box(Modifier.fillMaxWidth()
      .panelShade(bg,atTop=true,progress=bars,
        compactHeight=if(page=="web"&&canCollapse) webRowHeight else 0.dp)) {
     val webPage=page=="web"
     val favoritePage=saved.any{it.url==currentUrl}
     val bookmarkIcon=if(favoritePage) R.drawable.ic_bookmark_on else R.drawable.ic_bookmark
     val bookmarkLabel=if(favoritePage)t("Видалити закладку","Remove bookmark") else t("Додати закладку","Add bookmark")
     // Reserve a stable expanded height. Compact navigation is a sibling,
     // so neither its position nor its hit testing inherits status bar padding.
     BoxWithConstraints(Modifier.fillMaxWidth().windowInsetsPadding(topInsets)
       .padding(horizontal=OrthoUi.ScreenPadding,vertical=OrthoUi.HeaderGap),contentAlignment=Alignment.Center) {
     val room=maxWidth
     val fontScale=LocalDensity.current.fontScale
     val showBack=(webPage || page=="learning") && room>=204.dp
     val showTabCount=webPage && room>=252.dp
     val showPin=webPage && room>=300.dp
     val brandSpace=room-104.dp-(if(showTabCount)48.dp else 0.dp)-(if(showBack)48.dp else 0.dp)-(if(showPin)48.dp else 0.dp)
     val iconOnly=brandSpace < (58 + 100 * fontScale.coerceAtLeast(1f)).dp
     Box(Modifier.widthIn(max=OrthoUi.ContentWidth - OrthoUi.ScreenPadding * 2).fillMaxWidth()
       .height(OrthoUi.TouchTarget),contentAlignment=Alignment.CenterEnd) {
     val findView = web
     if(webPage && findInPage && findView!=null && browserError==null) {
      BrowserFindBar(findView,lang){findInPage=false}
     } else if(brandVisible && (!webPage || !webControls || moreMenu)) {
     HandedRow(Modifier.fillMaxWidth().graphicsLayer {
       compositingStrategy=androidx.compose.ui.graphics.CompositingStrategy.ModulateAlpha
       alpha=bars.value
       translationY=(bars.value-1f)*(size.height+16.dp.toPx()+statusHeight.toPx())
     }) {
      Box(Modifier.weight(1f),contentAlignment=if(access.left)Alignment.CenterEnd else Alignment.CenterStart) {
       FloatingPanel(chrome) {
        val gesture=if(webPage)Modifier.historySwipe(::historyStep) else Modifier.clickable { goHome() }
        Row(gesture.height(48.dp).padding(start=5.dp,end=if(iconOnly)5.dp else 14.dp),verticalAlignment=Alignment.CenterVertically,
          horizontalArrangement=Arrangement.spacedBy(6.dp)) {
         Image(painterResource(R.drawable.brand_tree),if(iconOnly)"OrthoTrauma" else null,Modifier.size(if(!iconOnly && room<332.dp)32.dp else OrthoUi.BrandSize)
          .clip(RoundedCornerShape(50)).background(OrthoUi.DayBackground))
         if(!iconOnly)Text("OrthoTrauma",maxLines=1,overflow=TextOverflow.Ellipsis,
          style=typography.titleMedium,fontSize=if(room<350.dp)15.sp else 17.sp,
          fontWeight=FontWeight.SemiBold,letterSpacing=(-.3).sp)
        }
       }
      }
      Spacer(Modifier.width(8.dp))
      FloatingPanel(chrome) {
       Row(verticalAlignment=Alignment.CenterVertically) {
        TextButton(onClick={pulse();mode=if(lang=="uk")"en" else "uk";prefs.edit { putString("language",mode) }},
          contentPadding=PaddingValues(0.dp),modifier=Modifier.size(48.dp)
           .semantics{contentDescription=if(lang=="uk")"Switch to English" else "Перемкнути українською"}) {
         Text(if(lang=="uk")"UA" else "EN",fontSize=minOf(15f,20f/fontScale).sp,fontWeight=FontWeight.Bold,maxLines=1)
        }
        if(showBack && page=="learning") {
         // Use the same handler as the system gesture so a review closes before the module.
         val dispatcher = LocalOnBackPressedDispatcherOwner.current?.onBackPressedDispatcher
         OrthoBack(lang, { dispatcher?.onBackPressed() ?: back() }, embedded = true)
        } else if(showBack)OrthoBack(lang, ::back, embedded = true)
        if(showTabCount)BrowserTabCounter(tabs.entries.size,lang,::showTabList)
        if(showPin)ChromeIcon(bookmarkIcon,bookmarkLabel,tint=if(favoritePage)accent else colors.onSurface){bookmark()}
        Box {
         ChromeIcon(R.drawable.ic_more,t("Дії","Actions")){moreMenu=true}
         DropdownMenu(expanded=moreMenu,onDismissRequest={moreMenu=false},
           shape=RoundedCornerShape(20.dp),containerColor=colors.surface,
           border=BorderStroke(1.dp,colors.outlineVariant),shadowElevation=5.dp) {
          if(webPage) {
           Text(currentTitle,Modifier.widthIn(max=264.dp).padding(horizontal=16.dp,vertical=8.dp),
             style=typography.labelLarge,color=colors.primary,maxLines=2,overflow=TextOverflow.Ellipsis)
           DropdownMenuItem(text={Text(t("Адреса або пошук на сайті","Address or site search"))},
            leadingIcon={OrthoIcon(R.drawable.ic_search,null)},onClick={moreMenu=false;editAddress=true})
           DropdownMenuItem(text={Text(t("Вкладки","Tabs")+" · "+tabs.entries.size)},
            leadingIcon={OrthoIcon(R.drawable.nav_web,null)},onClick=::showTabList)
           if(!tabs.full && BrowserPolicy.embedded(currentUrl))DropdownMenuItem(text={Text(t("Дублювати вкладку","Duplicate tab"))},
            leadingIcon={OrthoIcon(R.drawable.ic_copy,null)},onClick={navigateTab(currentUrl,true)})
           if(!showBack)DropdownMenuItem(text={Text(t("Назад","Back"))},leadingIcon={OrthoIcon(R.drawable.ic_back,null)},onClick={moreMenu=false;back()})
           if(!showPin)DropdownMenuItem(text={Text(bookmarkLabel)},leadingIcon={OrthoIcon(bookmarkIcon,null)},onClick={moreMenu=false;bookmark()})
           DropdownMenuItem(text={Text(t("На весь екран","Full screen"))},leadingIcon={OrthoIcon(R.drawable.ic_fullscreen,null)},onClick={moreMenu=false;full=true})
           if(canForward)DropdownMenuItem(text={Text(t("Вперед","Forward"))},leadingIcon={OrthoIcon(R.drawable.ic_forward,null)},onClick={moreMenu=false;historyStep(1)})
           if(progress<100 && web!=null) {
            DropdownMenuItem(text={Text(t("Зупинити завантаження","Stop loading"))},leadingIcon={OrthoIcon(R.drawable.ic_close,null)},
              onClick={moreMenu=false;web?.stopLoading();progress=100;dockVisible=true})
           } else {
            DropdownMenuItem(text={Text(t("Оновити","Reload"))},leadingIcon={OrthoIcon(R.drawable.ic_reload,null)},onClick=::retryPage)
           }
           DropdownMenuItem(text={Text(t("Знайти на сторінці","Find in page"))},leadingIcon={OrthoIcon(R.drawable.ic_search,null)},
             enabled=web!=null && browserError==null,onClick={moreMenu=false;dockVisible=true;findInPage=true})
           DropdownMenuItem(text={Text(t("Скопіювати посилання","Copy link"))},leadingIcon={OrthoIcon(R.drawable.ic_copy,null)},
             enabled=BrowserPolicy.embedded(currentUrl),onClick={
              moreMenu=false
              context.getSystemService(android.content.ClipboardManager::class.java)
               ?.setPrimaryClip(android.content.ClipData.newPlainText(currentTitle,currentUrl))
              if(android.os.Build.VERSION.SDK_INT<33)android.widget.Toast.makeText(context,
               t("Посилання скопійовано","Link copied"),android.widget.Toast.LENGTH_SHORT).show()
             })
           DropdownMenuItem(text={Text(t("Збільшити","Zoom in"))},leadingIcon={OrthoIcon(R.drawable.ic_zoom_in,null)},enabled=browserError==null,onClick={moreMenu=false;web?.zoomIn()})
           DropdownMenuItem(text={Text(t("Зменшити","Zoom out"))},leadingIcon={OrthoIcon(R.drawable.ic_zoom_out,null)},enabled=browserError==null,onClick={moreMenu=false;web?.zoomOut()})
           DropdownMenuItem(text={Text(t("Жести у браузері","Browser gestures"))},leadingIcon={OrthoIcon(R.drawable.ic_gesture,null)},onClick={moreMenu=false;showGestures=true})
           DropdownMenuItem(text={Text(t("Поділитися","Share"))},leadingIcon={OrthoIcon(R.drawable.ic_share,null)},onClick={moreMenu=false;share()})
           DropdownMenuItem(text={Text(t("Відкрити у браузері","Open in browser"))},leadingIcon={OrthoIcon(R.drawable.ic_external,null)},onClick={moreMenu=false;context.openExternal(currentUrl)})
           HorizontalDivider()
          }
          DropdownMenuItem(text={Text(if(dark)t("Світла тема","Light theme") else t("Темна тема","Dark theme"))},
           leadingIcon={OrthoIcon(if(dark)R.drawable.ic_sun else R.drawable.ic_moon,null)},
           onClick={moreMenu=false;theme=if(dark)"light" else "dark";prefs.edit { putString("theme",theme) }})
          DropdownMenuItem(text={Text(t("Налаштування","Settings"))},
           leadingIcon={OrthoIcon(R.drawable.nav_bottom_settings,null)},
           onClick={moreMenu=false;keyboard?.hide();if(page!="settings"){settingsOrigin=page;page="settings"}})
         }
        }
       }
      }
     }
     }
     }
     }
     if(webPage && webControls && !moreMenu && !findInPage) {
      val historyButtons: @Composable () -> Unit = {
       OrthoBack(lang, ::back, embedded = true)
       if(canForward) IconButton(onClick={historyStep(1)}) {
        OrthoIcon(R.drawable.ic_forward,t("Вперед","Forward"))
       }
      }
      val savePage: @Composable () -> Unit = {
       ChromeIcon(bookmarkIcon,bookmarkLabel,tint=if(favoritePage)accent else colors.onSurface){bookmark()}
      }
      Row(Modifier.align(Alignment.TopCenter)
        .windowInsetsPadding(topInsets.only(WindowInsetsSides.Horizontal))
        .padding(start=edge.start+12.dp,end=edge.end+12.dp,top=edge.top+webGap)
        .widthIn(max=560.dp).fillMaxWidth()
        .graphicsLayer {
         translationY=(statusHeight-edge.top+OrthoUi.HeaderGap-webGap).toPx()*bars.value
         alpha=(1f-bars.value*2f).coerceIn(0f,1f)
        },
        horizontalArrangement=Arrangement.SpaceBetween) {
       FloatingPanel(chrome) { Row { historyButtons() } }
       FloatingPanel(chrome) { savePage() }
      }
     }
    }
   }
  },
  bottomBar={
   if(!immersive) key(canCollapse) {
    val currentList=topList.value
    // Keep the five tab targets still under a moving finger. Resize only after
    // the list settles, and keep the threshold independent of item heights.
    var pastStart by remember(currentList) { mutableStateOf(false) }
    LaunchedEffect(currentList) {
     val list = currentList ?: return@LaunchedEffect
     snapshotFlow {
      if (list.isScrollInProgress) null else list.firstVisibleItemIndex > 0 ||
       list.firstVisibleItemScrollOffset > list.layoutInfo.viewportSize.height / 2
     }.collect { visible -> if (visible != null) pastStart = visible }
    }
    FloatingDock(if(page=="connections") "browser" else page,lang,chrome,progress=bars,home=::goHome,
       showTop=when(page) { "web" -> webScrolled; "meds" -> medsNavigation.showTop; else -> pastStart },
       toTop={
        keyboard?.hide()
        if(page=="web")web?.scrollTo(0,0)
        else if(page=="meds") medsNavigation.toTop()
        else currentList?.let { list -> scope.launch { list.animateScrollToItem(0) } }
        dockVisible=true
       },
       browser={keyboard?.hide();if(page=="browser")scope.launch{browserState.animateScrollToItem(0)};page="browser"},
       saved={keyboard?.hide();if(page=="saved")scope.launch{savedState.animateScrollToItem(0)};page="saved"},
       meds=::medicationList,
       tools={if(page!="calculators" || directTool!=null)calculatorList() else scope.launch { calculatorState.animateScrollToItem(0) }})
   }
  }
 ){padding->
  // Drop this holder on a real destination change. Keep the current visit
  // suspended only while Settings is open, including the original scroll state.
  key(screenVisit(page, settingsOrigin, articleKey, directTool, initialSystem)) {
   val visit = rememberSaveableStateHolder()
   val comparison = remember { mutableStateOf<List<String>?>(null) }
   val atlasSearch = remember { mutableStateOf("") }
   // A temporary loading screen must not consume the restored reader's state.
   if (page == "reading" && article == null && !libraryFailed) {
    LinearProgressIndicator(Modifier.padding(padding).fillMaxWidth())
   } else visit.SaveableStateProvider(page) {
   Box(if (page == "atlas" || page == "blocks") Modifier.fillMaxSize() else Modifier.fillMaxSize().screenEntrance(page)) {
  if(page=="web"){
   val ownSite=isOwnWebOrigin(webUri.scheme,webUri.host)
   val overlay=ownSite
   // Fixed geometry from the first frame. Do not wait for onPageFinished or CSS callbacks.
   val top=if(immersive)0.dp else padding.calculateTopPadding()
   val systemBottom=WindowInsets.navigationBars.union(WindowInsets.displayCutout)
       .only(WindowInsetsSides.Bottom).asPaddingValues().calculateBottomPadding()
   // The initial space belongs to the document. An inset on the native
   // viewport would leave an opaque shelf behind the compact controls.
   val bottom=if(immersive)0.dp else OrthoUi.DockClearance + systemBottom
   val clearance=BrowserClearance(top.value,bottom.value)
   val latestClearance by rememberUpdatedState(clearance)
   val latestLang by rememberUpdatedState(lang)
   val pullProgress = remember { mutableFloatStateOf(0f) }
   // No native padding at the bottom. For our pages only the last line
   // needs space, so give the document the full dock + gesture inset.
   // Other hosts never receive injected code. Translate a full-size viewport
   // at the ends of a scroll instead, without resizing it during a drag.
   var externalEnd by remember { mutableStateOf(false) }
   val endMotion = rememberBarPosition(externalEnd)
   val startMotion = rememberBarPosition(!webScrolled && !externalEnd)
   val viewport=when {
    immersive || overlay -> Modifier
    browserError!=null -> Modifier.padding(top=top,bottom=bottom)
    else -> Modifier.offset {
     val shift=top.toPx()*bars.value*startMotion.value -
        (systemBottom.toPx()+OrthoUi.DockClearance.toPx()*bars.value)*endMotion.value
     IntOffset(0,shift.toInt())
    }
   }
   Box(Modifier.fillMaxSize()
     .windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Horizontal))
     .then(viewport).imePadding()){
    if (!rendererLost) key(serial) { AndroidView(modifier=Modifier.fillMaxSize(),factory={ctx->
     val frame = BrowserFrame(ctx)
     val browserView=runCatching { WebView(ctx) }.getOrNull()
     if(browserView==null) {
      browserError="provider";progress=100;full=false;canForward=false
     } else frame.addView(browserView.apply{
     preferSmoothMotion()
     isSaveEnabled=false
     setBackgroundColor(bg.toArgb())
     isVerticalScrollBarEnabled=false
     settings.configureReader(ReaderSource.TRUSTED_HTTPS)
     settings.setSupportZoom(true)
     settings.useWideViewPort=true
     settings.builtInZoomControls=true;settings.displayZoomControls=false;settings.textZoom=fontPercent;settings.standardFontFamily="sans-serif";settings.sansSerifFontFamily="sans-serif"
     settings.cacheMode=WebSettings.LOAD_DEFAULT
     val motion=WebDockMotion(resources.displayMetrics.density)
     var articlePage=isReadingPath(currentUrl.toUri().path.orEmpty())
     val pull = BrowserPull()
     val restoreScroll = BrowserScrollRestore(browserSession.tabs.current)
     setOnLongClickListener {
      val hit = hitTestResult
      val url = hit?.extra
      if (web===this && hit?.type==WebView.HitTestResult.SRC_ANCHOR_TYPE && url!=null &&
          BrowserPolicy.embedded(url) && !full && customView==null) {
       pull.cancel();pullProgress.floatValue=0f;tabLink=url;true
      } else false
     }
     val dp = resources.displayMetrics.density
     fun mayPull(v: WebView): Boolean = web === v && !full && customView==null && !moreMenu &&
         !findInPage && browserError==null && progress==100 && !v.canScrollVertically(-1) &&
         v.hitTestResult?.type!=WebView.HitTestResult.EDIT_TEXT_TYPE
     frame.observeMotion = { v, event ->
      if(event.actionMasked==MotionEvent.ACTION_DOWN)restoreScroll.cancel()
      if(event.pointerCount!=1 || !mayPull(v)) {
       pull.cancel()
      } else {
       val x = event.x/dp
       val y = event.y/dp
       val elapsed = event.eventTime-event.downTime
       when(event.actionMasked){
        MotionEvent.ACTION_DOWN -> pull.down(x,y,v.width/dp)
        MotionEvent.ACTION_MOVE -> pull.move(x,y,elapsed)
        MotionEvent.ACTION_UP -> if(pull.up(x,y,elapsed)){
         // Finish delivering the release before starting a new navigation.
         val before = v.url
         v.post {
          if (mayPull(v) && before==v.url && BrowserPolicy.embedded(before.orEmpty())) {
           progress=0;dockVisible=true;v.reload()
          }
         }
        }
        else -> pull.cancel()
       }
      }
      pullProgress.floatValue = pull.fraction
      if (!articlePage || web !== v || full || moreMenu || event.pointerCount>1 ||
          event.actionMasked==MotionEvent.ACTION_CANCEL) {
       motion.reset()
      } else when(event.actionMasked) {
       MotionEvent.ACTION_DOWN -> motion.down(event.x,event.y,v.scrollY)
       MotionEvent.ACTION_MOVE, MotionEvent.ACTION_UP ->
        motion.move(event.x,event.y,v.canScrollVertically(1))?.let { dockVisible=it }
      }
     }
     val scrollAction = WebScrollAction(this) { visible ->
      if (web === this) webScrolled = visible
     }
     setOnScrollChangeListener{v,_,y,_,_->
      scrollAction.moved(y)
      if (web === v) externalEnd = y > 0 && !v.canScrollVertically(1)
      if(articlePage && web === v && !full && !moreMenu) motion.scrolled(y)?.let { dockVisible=it }
     }
     CookieManager.getInstance().setAcceptThirdPartyCookies(this,false)
     webChromeClient=object:WebChromeClient(){
      override fun onProgressChanged(view:WebView,newProgress:Int){
       if(web===view && browserError==null) progress=newProgress
      }
      override fun onReceivedTitle(view:WebView,title:String?){
       if(web===view && browserError==null && !title.isNullOrBlank()) currentTitle=title.take(256)
      }
      override fun onShowCustomView(view:View,callback:CustomViewCallback){
       if(web==null || web!==frame.browser || customView!=null){ callback.onCustomViewHidden(); return }
       customView=view;customCallback=callback
      }
      override fun onHideCustomView(){
       if(web!=null && web===frame.browser) {
        val cb=customCallback;customCallback=null;customView=null;cb?.onCustomViewHidden()
       }
      }
     }
     webViewClient=object:WebViewClient(){
      override fun shouldOverrideUrlLoading(view:WebView,r:WebResourceRequest):Boolean {
       if(web!==view)return true
       if(!r.isForMainFrame)return false
       val url=r.url.toString()
       if(BrowserPolicy.embedded(url))return false
       if(BrowserPolicy.external(url)) {
        if(r.hasGesture() && r.url.scheme=="https")ctx.openExternal(url)
        else if(r.hasGesture() || r.url.scheme=="https") externalLink=url
       }
       return true
      }
      // POST requests can bypass shouldOverrideUrlLoading. Never dispatch UI work here.
      override fun shouldInterceptRequest(view:WebView,r:WebResourceRequest):WebResourceResponse? {
       if(!r.isForMainFrame || BrowserPolicy.embedded(r.url.toString()))return null
       return WebResourceResponse("text/plain","UTF-8",403,"Forbidden",emptyMap(),java.io.ByteArrayInputStream(ByteArray(0)))
      }
      override fun onPageStarted(view:WebView,url:String,icon:android.graphics.Bitmap?){
       if(web!==view)return
       findInPage=false;pull.cancel();pullProgress.floatValue=0f
       if(!BrowserPolicy.embedded(url)) {
        view.stopLoading();browserError="blocked";progress=100;dockVisible=true;return
       }
       articlePage=isReadingPath(url.toUri().path.orEmpty())
       externalEnd=false
       currentUrl=url;request=url;browserError=null;progress=0;dockVisible=true;motion.reset()
      }
      override fun onPageFinished(view:WebView,url:String){
       if(web!==view || !BrowserPolicy.embedded(url) || view.url!=url)return
       currentUrl=url;request=url;canForward=view.canGoForward();progress=100
       if(browserError==null){
        val uri=url.toUri()
        if(isOwnWebOrigin(uri.scheme,uri.host)) {
         // Reapply on legacy engines and after history restores. Never execute
         // this on an external host or update the DOM during scroll.
         view.evaluateJavascript(latestClearance.script(),null)
        }
        currentTitle=view.title?.takeIf{it.isNotBlank()}?.take(256)?:url
        restoreScroll.schedule(view,url)
        browserSession.update(view)
        history=(listOf(SavedPage(currentTitle,url))+history.filterNot{it.url==url}).take(100)
        prefs.edit { putString("web_history",encodeSaved(history)) }
       }
      }
      override fun doUpdateVisitedHistory(view:WebView,url:String,isReload:Boolean){
       if(web!==view)return
       canForward=view.canGoForward()
       if(BrowserPolicy.embedded(url)){
        if(currentUrl.toUri().path!=url.toUri().path){
         articlePage=isReadingPath(url.toUri().path.orEmpty())
         motion.reset();dockVisible=true
        }
        currentUrl=url;request=url
       }
      }
      private fun failure(view:WebView,r:WebResourceRequest,kind:String) {
       if(web!==view || !r.isForMainFrame)return
       val url=r.url.toString()
       if(url!=currentUrl && url!=view.url)return
       findInPage=false;pullProgress.floatValue=0f
       browserError=kind;progress=100;dockVisible=true;full=false;canForward=view.canGoForward()
      }
      override fun onReceivedError(view:WebView,r:WebResourceRequest,e:WebResourceError){
       failure(view,r,"network")
      }
      override fun onReceivedHttpError(view:WebView,r:WebResourceRequest,response:WebResourceResponse){
       if(response.statusCode>=400)failure(view,r,"HTTP "+response.statusCode)
      }
      override fun onRenderProcessGone(view:WebView,detail:RenderProcessGoneDetail):Boolean{
       if(web===view){
        findInPage=false;pullProgress.floatValue=0f
        web=null;customView=null;customCallback=null;full=false;dockVisible=true
        browserSession.discard();progress=100;canForward=false;moreMenu=false;browserError="renderer"
       }
       frame.release(view,rendererLost=true)
       return true
      }
     }
     setDownloadListener { url, _, name, mime, size ->
      if (web===this && url!=null) requestDownload(url,name,mime,size)
     }
     webScrolled=false
     web=this
    })
    frame
    },update={frame->
     val v=frame.browser ?: return@AndroidView
     if(v.settings.textZoom!=fontPercent) v.settings.textZoom=fontPercent
     v.setBackgroundColor(bg.toArgb())
     val state=(v.tag as? BrowserLoadState)?:BrowserLoadState().also{v.tag=it}
     val newNavigation=state.serial!=serial
     if(state.clearance!=clearance){
      state.install(v,clearance)
      if(!newNavigation && isOwnWebOrigin(v.url.orEmpty().toUri().scheme,v.url.orEmpty().toUri().host)){
       v.evaluateJavascript(clearance.script(),null)
      }
     }
     if(newNavigation){
      state.serial=serial
      if (browserError==null && browserSession.restore(v,serial)) {
       canForward=v.canGoForward()
      } else {
       browserError=null;progress=0
       v.loadUrl(request.takeIf(BrowserPolicy::embedded) ?: SITE,
        mapOf("Accept-Language" to if(latestLang=="uk")"uk,en;q=0.8" else "en,uk;q=0.8"))
      }
     }
    },onRelease={frame->
     frame.browser?.let { v ->
      if(web===v) {
       if(browserError==null)browserSession.capture(v)
       findInPage=false;pullProgress.floatValue=0f
       web=null
       val cb=customCallback;customCallback=null;customView=null;cb?.onCustomViewHidden()
      }
      frame.release(v,rendererLost=false)
     }
    }) }
    if(!immersive && browserError==null && progress==100) {
     BrowserPullIndicator(pullProgress,lang,Modifier.align(Alignment.TopCenter).padding(top=if(overlay)top else 0.dp))
    }
    if(!immersive&&progress<100)LinearProgressIndicator(progress={progress/100f},modifier=Modifier.align(Alignment.TopCenter).padding(top=if(overlay)top else 0.dp).fillMaxWidth().height(2.dp))
    browserError?.let { issue ->
     val message=when(issue){
      "provider"->t("Вбудований браузер недоступний. Перевірте Android System WebView.","The embedded browser is unavailable. Check Android System WebView.")
      "renderer"->t("Вебсторінка припинила роботу.","The web page stopped responding.")
      "blocked"->t("Цю адресу не можна відкрити тут.","This address cannot be opened here.")
      "network"->t("Не вдалося завантажити сторінку. Перевірте з’єднання.","Could not load this page. Check your connection.")
      else->t("Сторінка недоступна","Page unavailable")+" · "+issue
     }
     Surface(modifier=Modifier.fillMaxSize(),color=bg) {
      Column(Modifier.fillMaxSize().padding(top=if(overlay)top else 0.dp,
        bottom=if(overlay)bottom else 0.dp).verticalScroll(rememberScrollState())
        .padding(horizontal=20.dp,vertical=24.dp),verticalArrangement=Arrangement.spacedBy(14.dp)){
       OrthoIcon(R.drawable.nav_web,null,tint=colors.primary,size=36.dp)
       Text(message,style=MaterialTheme.typography.titleMedium)
       Text(t("Класифікації, статті й калькулятори доступні без мережі.",
         "Classifications, guides and calculators are available offline."),color=colors.onSurfaceVariant)
       FlowRow(horizontalArrangement=Arrangement.spacedBy(8.dp)) {
        TextButton(onClick=::retryPage) {
         OrthoIcon(R.drawable.ic_reload,null);Spacer(Modifier.width(6.dp))
         Text(t("Спробувати знову","Retry"))
        }
        TextButton(onClick={full=false;page="articles"}){Text(t("Статті","Articles"))}
        TextButton(onClick={full=false;openAtlas(null)}){Text(t("Атлас класифікацій","Classification atlas"))}
       }
      }
     }
    }
    if (full && customView==null) {
     Surface(modifier=Modifier.align(Alignment.TopEnd).windowInsetsPadding(WindowInsets.displayCutout.union(WindowInsets.statusBars)).padding(8.dp),
      color=chrome,shape=RoundedCornerShape(50)) {
      ChromeIcon(R.drawable.ic_exit_fullscreen,t("Вийти з повноекранного режиму","Exit full screen")){full=false}
     }
    }
   }
  } else if(page=="meds") {
   MedicationScreen(medsNavigation, lang, if(theme=="amoled") theme else if(dark) "dark" else "light",
       fontPercent, padding, medsStart, linkedFromArticle, if (barMode == BarMode.READING) edge else null,
       onDock = { dockVisible=it }, exit = ::back) { context.openExternal(it) }
  } else if(page=="learning") {
   LearningScreen(lang, if(theme=="amoled") theme else if(dark) "dark" else "light",
    fontPercent, padding, foreground, ::back)
  } else if(page=="radiology") {
   RadiologyScreen(lang, if(theme=="amoled") theme else if(dark) "dark" else "light",
    fontPercent, padding, radiologyFullscreen, { radiologyFullscreen = !radiologyFullscreen },
    radiologyFragment, { radiologyFragment = it }, ::back,
    onArticle = { id ->
     val related=entriesByKey["article:$id"]?.takeIf { it.guide != null }
     if(related!=null) {
      radiologyFullscreen=false
      openEntry(related)
     } else android.widget.Toast.makeText(context,t("Стаття поки недоступна.","Guide unavailable."),
      android.widget.Toast.LENGTH_SHORT).show()
    }, onSource = { context.openExternal(it) })
  } else if(page=="atlas") {
   AtlasScreen(references, lang, padding, ::back, atlasSearch, initialSystem, favoriteIds, ::toggleFavorite, ::openRadiology) {
    context.openExternal(it)
   }
  } else if(page=="blocks") {
   Box(Modifier.fillMaxSize(),contentAlignment=Alignment.TopCenter) {
    BlockScreen(lang,padding,::back,startAtKetamine=tqOrigin=="reading") { context.openExternal(it) }
   }
  } else if(page=="tourniquet") {
   Box(Modifier.fillMaxSize(),contentAlignment=Alignment.TopCenter) {
    TourniquetScreen(lang,padding,::back) { context.openExternal(it) }
   }
  } else if(page=="duty" || page=="exam") {
   Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
    val config = duty
    when {
     libraryFailed -> Text(t("Не вдалося завантажити довідник.","Unable to load the library."),Modifier.padding(padding))
     config == null -> LinearProgressIndicator(Modifier.padding(padding).fillMaxWidth())
     page=="exam" -> ExamScreen(config,session,lang,padding,examState,::back) { context.openExternal(it) }
     else -> DutyScreen(config,library.orEmpty(),lang,padding,dutyState,dutyQuery,
      onQuery={dutyQuery=it; dutyState.requestScrollToItem(0)},onBlocks=::openBlocks,onTourniquet=::openTourniquet,onBack=::back,onExam={keyboard?.hide();page="exam"},
      onOpen=::openEntry,onSource={context.openExternal(it)},session=session)
    }
   }
  } else if(page=="saved") {
   val resources = remember(entriesByKey, favorites, saved) {
    favorites.mapIndexedNotNull { position, id ->
     entriesByKey[id]?.let { SavedResource.local(it, position) }
    } + saved.mapIndexed { position, bookmark ->
     val section = sections.firstOrNull { SITE + it.path == bookmark.url }
     val title = section?.let { LibraryText(it.uk,it.en) } ?: LibraryText(bookmark.title,bookmark.title)
     SavedResource.web(bookmark, position, title, section?.icon ?: R.drawable.nav_web)
    }
   }
   SavedDirectory(lang, padding, savedState, savedFilters, resources,
    loading=library==null && !libraryFailed, failed=libraryFailed,
    onBack=::back, onBrowse={ page="articles" },
    onOpen={ item ->
     item.entry?.let(::openEntry)
     item.page?.let { open(it.url) }
    },
    onRemove={ item ->
     if(item.page==null) storeFavorites(favorites-item.key)
     else storeBookmarks(saved.filterNot { it.url==item.page.url })
    },
    onRestore={ item ->
     if(item.page==null) storeFavorites(favorites.restoreAt(item.key,item.position))
     else if(saved.none { it.url==item.page.url }) storeBookmarks(saved.restoreAt(item.page,item.position))
    })
  } else if(page=="calculators") {
   ClinicalCalculators(lang, insets=padding, selected=activeTool, bars=bars, edge=edge,
    query=calculatorQuery, onQuery={ calculatorQuery=it }, onDock={ dockVisible=it },
    onSelect={ id ->
     keyboard?.hide()
     returnPage="calculators"
     directTool=id
    },
    favoriteIds=favoriteIds, onFavorite=::toggleFavorite, onDirectBack=::back,
    libraryItems=calculatorItems, directoryState=calculatorState, comparison=comparison, searchAssist=searchAssist)
  } else if (page == "connections") {
   ConnectionsScreen(
    lang, padding, connectionsList, guides, connectionsFocus,
    onBack = ::back, onGuide = ::openEntry, filters = connectionsFilters,
    onOnline = { url ->
     // URLs come from the validated catalogue. Retain the browser's existing
     // host boundary and hand only the approved book readers to the system.
     when {
      BrowserPolicy.embedded(url) -> open(url)
      url.startsWith("https://famous37.github.io/") -> context.openExternal(url) {
       android.widget.Toast.makeText(context, t("Не вдалося відкрити книжку в браузері.",
        "Could not open the book in a browser."), android.widget.Toast.LENGTH_SHORT).show()
      }
     }
    })
  } else if (page == "reading" && article != null) {
   Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
    OfflineReader(article, lang, padding, article.key in favorites, bars, edge,
     guides=guides, shortcuts=reference?.shortcuts?.get(article.key).orEmpty(),
     entries=remember(homeDirectory) { homeDirectory.associateBy { it.key } }, onRelated=::openRelated,
     onBack = ::back, onToggle = { toggleFavorite(article.key) }, onDock = { dockVisible=it },
     onConnections = { mark -> openConnections(focus=article.key, position=mark) },
     resumePosition = connectionsFilters.resumeArticle, onResumed = { connectionsFilters.resumeArticle = null },
     onSource = { context.openExternal(it) })
   }
  } else {
   val otherState = key(page) { rememberLazyListState() }
   val state = when(page) {
    "home" -> homeState
    "browser" -> browserState
    "articles" -> articlesState
    else -> otherState
   }
   Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
   TrackList(state)
   LazyColumn(Modifier.fillMaxHeight().widthIn(max=OrthoUi.ContentWidth).fillMaxWidth().imePadding(),
    state=state,contentPadding=orthoScrollPadding(padding),verticalArrangement=Arrangement.spacedBy(OrthoUi.CardGap)){
   if (libraryFailed && page in setOf("home","articles","reading")) item {
    Text(t("Не вдалося відкрити офлайн-бібліотеку.","Could not open the offline library."),color=colors.error)
   }
   if(page=="home"){
    item {
     Column(verticalArrangement=Arrangement.spacedBy(4.dp)) {
      Text(t("Клінічний довідник","Clinical reference"),Modifier.semantics{heading()},style=typography.headlineSmall)
      Text(t("Ортопедія та травматологія","Orthopaedic & trauma surgery"),style=typography.bodySmall,color=colors.onSurfaceVariant)
     }
    }
    item {
     OrthoSearchField(query,{ query=it; homeState.requestScrollToItem(0) },
      t("Пошук на пристрої","Search on device"),lang,voice=true)
    }
    if (query.isNotBlank()) {
     val tqMatch=matchesTourniquet(query)
     val blockHit=blockMatch(query)
     val radiologyHit=radiologyMatch(query)
     val notesHit=notesMatch(query)
     val learningHit=learningMatch(query)
     val connectionHit=connectionQuery!=null
     item {
      OrthoSectionHeading(t("На пристрої","On device") + " · " + (results.size + listOf(tqMatch,blockHit,radiologyHit,notesHit,learningHit,connectionHit).count { it }))
     }
     if ((library == null && !libraryFailed) || medicationIndex == null || connectionsFilters.data == null) item {
      LinearProgressIndicator(Modifier.fillMaxWidth())
     }
     if (medicationIndex?.isEmpty() == true) item {
      Text(t("Пошук у медикаментах недоступний.", "Medication search unavailable."), color=colors.error)
     }
     if (library != null && medicationIndex != null && connectionsFilters.data != null && results.isEmpty() && !tqMatch && !blockHit && !radiologyHit && !notesHit && !learningHit && !connectionHit) item {
      SearchHints(lang, query, searchAssist) { query = it; homeState.requestScrollToItem(0) }
     }
     if(notesHit) item(key="notes") { NotesRow(lang,::openNotes) }
     if(learningHit) item(key="learning") { LearningRow(lang,::openLearning) }
     if(radiologyHit) item(key="radiology") { RadiologyRow(lang,::openRadiology) }
     if(tqMatch) item(key="tq") { TourniquetRow(lang,::openTourniquet) }
     if(blockHit) item(key="blocks") { BlockRow(lang,::openBlocks) }
     if (connectionQuery == null) {
      libraryRows(results,favorites,lang,::openEntry,::toggleFavorite)
     } else {
      libraryRows(results.subList(0,connectionIndex),favorites,lang,::openEntry,::toggleFavorite)
      item(key="connections") {
       ConnectionsLaunch(lang) {
        openConnections(search=connectionQuery)
        if (homeSearch.dictionaries) {
         connectionsFilters.source = "terms"
         connectionsFilters.managing = true
        }
       }
      }
      libraryRows(results.subList(connectionIndex,results.size),favorites,lang,::openEntry,::toggleFavorite)
     }
    } else {
    val resume=if(access.track) access.last?.let(entriesByKey::get)?.takeIf { it.guide!=null } else null
    if(resume!=null && access.resumeFirst) item(key="continue") {
     ContinueGuideRow(lang, resume) { openEntry(resume) }
    }
    item {
     StartModules(lang, session.active,
      onDuty = { keyboard?.hide(); page="duty" },
      onAtlas = { keyboard?.hide(); openAtlas(null) },
      onRadiology = ::openRadiology,
      onNotes = ::openNotes,
      onTools = { calculatorList() },
      onLibrary = { keyboard?.hide(); page="articles" })
    }
    item(key="learning") { LearningRow(lang, ::openLearning) }
    item {
     StartProtocols(lang,onMedications={
      medicationList()
     },onSection=::openEntry)
    }
    if(resume!=null && !access.resumeFirst) item(key="continue") {
     ContinueGuideRow(lang, resume) { openEntry(resume) }
    }
    val quickTools=access.tools.mapNotNull(entriesByKey::get).filter{it in calculatorItems}
    if(quickTools.isNotEmpty()) item(key="pinned") {
     OrthoSectionHeading(t("Закріплені інструменти","Pinned tools"))
     FlowRow(horizontalArrangement=Arrangement.spacedBy(8.dp)) {
      quickTools.forEach { tool -> FilledTonalButton(onClick={ openEntry(tool) }) { Text(tool.title.get(lang)) } }
     }
    }
    val homePins=pinned.filter { it.key!=resume?.key && it !in quickTools }.take(4)
    val recent=if(access.track)access.recent.mapNotNull(entriesByKey::get).filter {
     it.key!=resume?.key && it !in quickTools && it !in homePins
    } else emptyList()
    if(recent.isNotEmpty()){
     item {
      Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically) {
       OrthoSectionHeading(t("Нещодавно відкриті","Recently opened"),Modifier.weight(1f))
       if(recent.size>3) TextButton(onClick={ expandRecent=!expandRecent }) {
        Text(if(expandRecent)t("Згорнути","Show less") else t("Усі","View all"))
       }
      }
     }
     items(if(expandRecent)recent else recent.take(3),key={"recent:"+it.key}){entry->
      OrthoListRow(entry.icon,entry.title.get(lang),entry.rowSubtitle(lang)){openEntry(entry)}
     }
    }
    if(homePins.isNotEmpty()) {
     item {
      Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically) {
       OrthoSectionHeading(t("Обране","Saved"),Modifier.weight(1f))
       if (pinned.size > homePins.size) TextButton(onClick={page="saved"}) { Text(t("Усі","View all")) }
      }
     }
     libraryRows(homePins,favorites,lang,::openEntry,::toggleFavorite)
    }
    }
   } else if (page=="browser") {
    item { DirectoryHeading(t("Браузер","Browser"),lang,::back) {
     BrowserTabCounter(tabs.entries.size,lang,::showTabList)
    } }
    item {
     OrthoSearchField(webQuery,{ webQuery=it;invalidAddress=false },t("Пошук на сайті або адреса","Search site or enter URL"),lang,submit=::search)
     if(invalidAddress && webQuery.isNotBlank()) Text(t("Перевірте адресу вебсторінки.","Check the page address."),
       color=colors.error,style=typography.bodySmall)
    }
    item(key="connections") { ConnectionsLaunch(lang) { openConnections() } }
    if(tabs.current!=null) item {
     OrthoListRow(R.drawable.ic_history,t("Продовжити перегляд","Continue browsing"),currentTitle) {
      selectTab(serial)
     }
    }
    item {
     OrthoListRow(R.drawable.nav_web,t("Усі публікації","All publications"),"drshlemko.com",highlighted=true){open(SITE)}
    }
    items(sections,key={it.path},contentType={"browser-section"}){section->
     val title=if(lang=="uk")section.uk else section.en
     val url=SITE+section.path
     OrthoListRow(section.icon,title,accessory={
      FavoriteButton(title,saved.any{it.url==url},lang){togglePage(url,title)}
     }){open(url)}
    }
    item { OrthoListRow(R.drawable.ic_info,t("Про автора","About the author"),"Dr. Vasyl Shlemko"){open(SITE+"p/blog-page_20.html")} }
    item { OrthoListRow(R.drawable.ic_history,t("Історія перегляду","Browsing history")){keyboard?.hide();page="history"} }
   } else if (page == "articles" || page == "reading") {
    item { DirectoryHeading(t("Статті","Articles"),lang,::back) }
    item {
     OrthoSearchField(guideQuery,{ guideQuery=it; selectedGroup=""; articlesState.requestScrollToItem(0) },
      t("Знайти статтю","Find an article"),lang)
    }
    if (guideQuery.isBlank() && selectedGroup.isEmpty()) item(key="connections") {
     ConnectionsLaunch(lang) { openConnections() }
    }
    if (page == "articles" && guideQuery.isBlank() && selectedGroup.isEmpty()) item(key="learning") {
     LearningRow(lang, ::openLearning)
    }
    if (library == null && !libraryFailed) item { LinearProgressIndicator(Modifier.fillMaxWidth()) }
    val tqGuide=matchesTourniquet(guideQuery)
    val blockGuide=blockMatch(guideQuery)
    val total = filteredGuides.size + (if(tqGuide) 1 else 0) + (if(blockGuide) 1 else 0)
    if (library != null && total==0) item {
     SearchHints(lang, guideQuery, searchAssist, articles = true) {
      guideQuery = it; selectedGroup = ""; articlesState.requestScrollToItem(0)
     }
    }
    if (library != null && guideQuery.isBlank()) item(key="article-filters") {
     fun choose(id:String) {
      selectedGroup=if(selectedGroup==id) "" else id
      articlesState.requestScrollToItem(0)
     }
     androidx.compose.foundation.lazy.LazyRow(horizontalArrangement=Arrangement.spacedBy(6.dp)) {
      item { OrthoChoiceChip(selectedGroup.isEmpty(),{choose("")}) { Text(t("Усі","All")+" · "+total) } }
      item { OrthoChoiceChip(selectedGroup=="quick",{choose("quick")}) { Text(t("Процедури","Procedures")) } }
      articleGroups.keys.forEach { group ->
       item(key=group.name) {
        OrthoChoiceChip(selectedGroup==group.name,{choose(group.name)}) { Text(group.label.get(lang)) }
       }
      }
     }
    }
    if ((selectedGroup.isEmpty() || selectedGroup=="quick") && (tqGuide || blockGuide)) {
     item(key="procedure-heading",contentType="group") { OrthoSectionHeading(t("Процедури в ER","ED procedures")) }
     if(tqGuide) item(key="tq",contentType="quick") { TourniquetRow(lang,::openTourniquet) }
     if(blockGuide) item(key="blocks",contentType="quick") { BlockRow(lang,::openBlocks) }
    }
    articleGroups.forEach { (group,entries) ->
     if (selectedGroup.isEmpty() || selectedGroup==group.name) {
      item(key="group-"+group.name,contentType="group") { OrthoSectionHeading(group.label.get(lang)+" · "+entries.size) }
      libraryRows(entries,favorites,lang,::openEntry,::toggleFavorite)
     }
    }
   }else if(page=="history"){
    item {
     DirectoryHeading(t("Історія","History"),lang,::back) {
      IconButton(onClick={clearHistoryDialog=true},enabled=history.isNotEmpty() || tabs.current!=null) {
       OrthoIcon(R.drawable.ic_trash,t("Очистити всю історію","Clear all history"))
      }
     }
    }
    if(history.isEmpty())item {
     OrthoCard {
      OrthoIcon(R.drawable.ic_history,null,tint=colors.primary)
      Text(t("Поки що порожньо","Nothing here yet"),style=typography.titleMedium)
     }
    }
    if(history.isNotEmpty() || historyQuery.isNotEmpty()) item("history-search") {
     OrthoSearchField(historyQuery,{historyQuery=it},t("Пошук в історії","Search history"),lang)
    }
    val matches=history.filter { it.title.contains(historyQuery.trim(),true) || it.url.contains(historyQuery.trim(),true) }
    if(matches.isEmpty() && history.isNotEmpty())item { Text(t("Збігів немає.","No matches.")) }
    items(matches,key={it.url},contentType={"history-row"}){s->
     val section=sections.firstOrNull { SITE+it.path==s.url }
     val title=if(section==null)s.title else if(lang=="uk")section.uk else section.en
     OrthoListRow(section?.icon ?: R.drawable.nav_web,title,accessory={
      ChromeIcon(R.drawable.ic_close,t("Видалити","Remove")+" · "+title){
       history=history.filterNot{it.url==s.url}
       prefs.edit { putString("web_history",encodeSaved(history)) }
      }
     }){open(s.url)}
    }
   }else{
    item { DirectoryHeading(t("Налаштування","Settings"),lang,::back) }
    item {
     ThemeChoices(lang=="uk", theme, dark) { selected ->
      if (theme!=selected) {
       theme=selected
       prefs.edit { putString("theme",selected) }
      }
     }
    }
    item {
     TextScaleControls(lang=="uk",fontPercent) { size ->
      if (fontPercent!=size) {
       fontPercent=size
       prefs.edit { putInt("font_percent",size) }
      }
     }
    }
    item { AccessSettings(lang=="uk") }
    item { HomeSettings(lang) }
    item { OrthoCard { ChangeLog(lang); ReportError(lang) } }
    item {
     var showVersion by rememberSaveable { mutableStateOf(false) }
     OrthoCard {
      Text(t("Про застосунок","About"),style=typography.titleMedium,color=colors.primary)
      Text("Dr. Vasyl Shlemko",style=typography.titleMedium)
      Text(t("Лікар-ортопед-травматолог · розробник застосунку",
             "Orthopaedic and Trauma Surgeon · App Developer"),
          style=typography.bodyMedium,color=colors.onSurfaceVariant)
     }
     HorizontalDivider(color=colors.outlineVariant)
     TextButton(onClick={ showVersion = !showVersion }) {
      OrthoIcon(R.drawable.ic_info, null, size=OrthoUi.SmallIcon)
      Spacer(Modifier.width(8.dp))
      Text(t("Версія застосунку","App version"))
      Spacer(Modifier.width(8.dp))
      OrthoIcon(if(showVersion) R.drawable.ic_up else R.drawable.ic_down, null, size=OrthoUi.SmallIcon)
     }
     if (showVersion) {
      val channel = if (BuildConfig.VERSION_NAME.contains("-")) t(" · Внутрішнє тестування"," · Internal testing") else ""
      Text("OrthoTrauma " + BuildConfig.VERSION_NAME + channel,
       style=MaterialTheme.typography.bodyMedium, color=colors.onSurfaceVariant)
     }
    }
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
        prefs.edit { putBoolean("updates_enabled",enabled) }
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
    item{Text(t("Клінічний довідник з ортопедії та травматології для лікарів. Не є медичним виробом.","Orthopaedic and trauma reference for clinicians. Not a medical device."),style=MaterialTheme.typography.bodySmall)}
   }
   }
   }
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
