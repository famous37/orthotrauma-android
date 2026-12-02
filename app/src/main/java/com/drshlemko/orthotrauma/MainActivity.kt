package com.drshlemko.orthotrauma

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebResourceRequest
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ArrowBack
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.jsoup.Jsoup
import org.jsoup.safety.Safelist
import java.io.File
import java.util.Locale

private const val SITE = "https://www.drshlemko.com/"
internal fun systemLanguage(code: String) = if (code.lowercase(Locale.ROOT) in setOf("uk","en")) "uk" else "en"
private data class Article(val id: String,val uk: String,val en: String,val cat: String,val path: String) {
 val url get() = SITE + path
 fun title(lang: String) = if (lang=="uk") uk else en
}
private val articles = listOf(
 Article("adult","Переломи та вивихи у дорослих","Adult fractures and dislocations","trauma","2026/05/vms-adult-fractures-2026font.html"),
 Article("children","Переломи та вивихи у дітей","Paediatric fractures and dislocations","trauma","2026/05/paediatric-fractures-dislocations-and.html"),
 Article("fri","Інфекція, пов’язана з переломом","Fracture-related infection","infection","2026/06/fracture-related-infection-and-post.html"),
 Article("osteomyelitis","Остеомієліт","Osteomyelitis","infection","2024/10/comprehensive-management-of.html"),
 Article("wounds","Лікування ран","Wound management","infection","2026/05/wound-management-in-orthopaedic-patients.html"),
 Article("upper","Реабілітація верхньої кінцівки","Upper limb fracture rehabilitation","rehab","2026/05/fractures-of-upper-limb-surgical.html"),
 Article("lower","Реабілітація нижньої кінцівки","Lower limb fracture rehabilitation","rehab","2026/05/fractures-of-lower-limb-evidence-based.html"),
 Article("clavicle","Реабілітація після остеосинтезу ключиці","Rehabilitation after clavicle ORIF","rehab","2025/05/rehabilitation-protocol-after-open.html")
)
private fun Context.openExternal(url: String) { runCatching { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) } }
class MainActivity : ComponentActivity() {
 override fun onCreate(savedInstanceState: Bundle?) {
  super.onCreate(savedInstanceState)
  enableEdgeToEdge()
  setContent { OrthoApp() }
 }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable private fun OrthoApp() {
 val context = LocalContext.current
 val prefs = remember { context.getSharedPreferences("ortho_settings", Context.MODE_PRIVATE) }
 val sys = LocalConfiguration.current.locales[0].language
 var mode by remember { mutableStateOf(prefs.getString("language","system") ?: "system") }
 val lang = if(mode=="system") systemLanguage(sys) else mode
 fun t(uk:String,en:String)=if(lang=="uk") uk else en
 var theme by remember { mutableStateOf(prefs.getString("theme","system") ?: "system") }
 val dark = theme=="dark" || theme=="system" && isSystemInDarkTheme()
 var page by remember { mutableStateOf("library") }
 var selected by remember { mutableStateOf<Article?>(null) }
 var filter by remember { mutableStateOf("all") }
 var query by remember { mutableStateOf("") }
 var saved by remember { mutableStateOf(prefs.getStringSet("saved",emptySet())?.toSet() ?: emptySet()) }
 var languageMenu by remember { mutableStateOf(false) }
 var update by remember { mutableStateOf<AvailableUpdate?>(null) }
 var status by remember { mutableStateOf("idle") }
 var updateDialog by remember { mutableStateOf(false) }
 val scope = rememberCoroutineScope()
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
 fun toggle(a:Article) { saved=if(a.id in saved) saved-a.id else saved+a.id; prefs.edit().putStringSet("saved",saved).apply() }
 fun setLanguage(v:String) { mode=v; prefs.edit().putString("language",v).apply(); languageMenu=false }
 BackHandler(selected!=null || page!="library") { if(selected!=null) selected=null else page="library" }
 MaterialTheme(colorScheme=if(dark) darkColorScheme(primary=Color(0xFF93D0C9),surface=Color(0xFF101C20),background=Color(0xFF101C20)) else lightColorScheme(primary=Color(0xFF28666A),surface=Color(0xFFF5F9F8),background=Color(0xFFF5F9F8))) {
  if(updateDialog && update!=null) {
   val available=update!!
   AlertDialog(onDismissRequest={updateDialog=false},title={Text(t("Доступне оновлення","Update available"))},text={Text(available.tag+"\n"+t("Завантажте підписаний APK і підтвердьте встановлення в Android.","Download the signed APK and confirm installation in Android."))},confirmButton={TextButton(onClick={updateDialog=false;context.openExternal(available.url)}){Text(t("Завантажити","Download"))}},dismissButton={TextButton(onClick={updateDialog=false}){Text(t("Пізніше","Later"))}})
  }
  Scaffold(topBar={TopAppBar(title={Text(if(selected!=null)t("Стаття","Article") else "OrthoTrauma",fontWeight=FontWeight.SemiBold)},navigationIcon={if(selected!=null)IconButton(onClick={selected=null}){Icon(Icons.AutoMirrored.Outlined.ArrowBack,t("Назад","Back"))}},actions={
   selected?.let{a->IconButton(onClick={toggle(a)}){Icon(if(a.id in saved) Icons.Outlined.Bookmark else Icons.Outlined.BookmarkBorder,t("Закладка","Bookmark"))}}
   Box{TextButton(onClick={languageMenu=true}){Text(if(lang=="uk")"UA" else "EN")};DropdownMenu(expanded=languageMenu,onDismissRequest={languageMenu=false}){
    DropdownMenuItem(text={Text("Українська")},onClick={setLanguage("uk")})
    DropdownMenuItem(text={Text("English")},onClick={setLanguage("en")})
    DropdownMenuItem(text={Text(t("Мова системи","System language"))},onClick={setLanguage("system")})
   }}
  })},bottomBar={if(selected==null)NavigationBar{
   NavigationBarItem(page=="library",{page="library"},icon={Icon(Icons.Outlined.MenuBook,t("Бібліотека","Library"))},alwaysShowLabel=false)
   NavigationBarItem(page=="saved",{page="saved"},icon={Icon(Icons.Outlined.Bookmarks,t("Закладки","Bookmarks"))},alwaysShowLabel=false)
   NavigationBarItem(page=="settings",{page="settings"},icon={Icon(Icons.Outlined.Settings,t("Налаштування","Settings"))},alwaysShowLabel=false)
  }}){padding->
   val a=selected
   if(a!=null) Reader(a,lang,dark,Modifier.padding(padding).fillMaxSize())
   else if(page=="settings") LazyColumn(Modifier.padding(padding).fillMaxSize(),contentPadding=PaddingValues(20.dp),verticalArrangement=Arrangement.spacedBy(12.dp)){
    item{Text(t("Налаштування","Settings"),style=MaterialTheme.typography.headlineSmall)}
    item{Text(t("Тема","Theme"));Row(horizontalArrangement=Arrangement.spacedBy(8.dp)){listOf("system" to t("Системна","System"),"light" to t("Світла","Light"),"dark" to t("Темна","Dark")).forEach{(v,label)->FilterChip(theme==v,{theme=v;prefs.edit().putString("theme",v).apply()},{Text(label)})}}}
    item{Text("OrthoTrauma "+BuildConfig.VERSION_NAME,style=MaterialTheme.typography.titleMedium)}
    if(BuildConfig.GITHUB_UPDATES)item{
     OutlinedButton(onClick={checkUpdates(true)},enabled=status!="checking"){Icon(Icons.Outlined.Refresh,null);Spacer(Modifier.width(8.dp));Text(t("Перевірити оновлення","Check for updates"))}
     when(status){
      "checking"->LinearProgressIndicator(Modifier.fillMaxWidth())
      "current"->Text(t("Встановлено актуальну версію","You are up to date"))
      "failed"->Text(t("Не вдалося перевірити. Повторіть пізніше.","Check failed. Try again later."))
      "available"->TextButton(onClick={updateDialog=true}){Text(t("Доступне оновлення","Update available"))}
     }
    }
    item{Text("Dr. Vasyl Shlemko");Text(t("Професійний освітній довідник. Не замінює клінічне рішення та перевірку актуальних протоколів.","Professional educational reference. Does not replace clinical judgment or current local protocols."));TextButton(onClick={context.openExternal(SITE)}){Text("drshlemko.com")}}
   } else LazyColumn(Modifier.padding(padding).fillMaxSize(),contentPadding=PaddingValues(16.dp),verticalArrangement=Arrangement.spacedBy(10.dp)){
    item{Text(if(page=="saved")t("Закладки","Bookmarks") else t("Клінічний довідник","Clinical reference"),style=MaterialTheme.typography.headlineSmall);Text("Dr. Vasyl Shlemko",color=MaterialTheme.colorScheme.onSurfaceVariant)}
    item{OutlinedTextField(query,{query=it},Modifier.fillMaxWidth(),singleLine=true,leadingIcon={Icon(Icons.Outlined.Search,null)},label={Text(t("Пошук матеріалів","Search articles"))})}
    if(page=="library")item{LazyRow(horizontalArrangement=Arrangement.spacedBy(8.dp)){items(listOf("all" to t("Усі","All"),"trauma" to t("Травма","Trauma"),"infection" to t("Інфекції","Infection"),"rehab" to t("Реабілітація","Rehabilitation"))){(v,label)->FilterChip(filter==v,{filter=v},{Text(label)})}}}
    val visible=articles.filter{(if(page=="saved")it.id in saved else filter=="all"||it.cat==filter)&&(query.isBlank()||(it.uk+" "+it.en).contains(query.trim(),true))}
    if(visible.isEmpty())item{Text(t("Матеріалів не знайдено","No articles found"))}
    items(visible,key={it.id}){article->Card(onClick={selected=article},modifier=Modifier.fillMaxWidth()){Row(Modifier.padding(16.dp),verticalAlignment=Alignment.CenterVertically){Icon(Icons.Outlined.Description,null,tint=MaterialTheme.colorScheme.primary);Spacer(Modifier.width(12.dp));Text(article.title(lang),Modifier.weight(1f),style=MaterialTheme.typography.titleMedium);IconButton(onClick={toggle(article)}){Icon(if(article.id in saved)Icons.Outlined.Bookmark else Icons.Outlined.BookmarkBorder,t("Закладка","Bookmark"))}}}}
   }
  }
 }
}
private fun cacheFile(context:Context,a:Article)=File(File(context.filesDir,"articles").apply{mkdirs()},a.id+".html")
private fun downloadArticle(a:Article):String{
 val doc=Jsoup.connect(a.url).timeout(20000).maxBodySize(12000000).get()
 val article=doc.selectFirst(".post-body, [itemprop=articleBody], article")?:error("Article body unavailable")
 article.select("script, style, iframe, form, button, input, select, nav").remove()
 val safe=Safelist.relaxed().addTags("section","article","header","footer","hr","thead","tbody","tfoot","caption","details","summary","sup","sub").addAttributes(":all","id").removeTags("img")
 val html=Jsoup.clean(article.html(),a.url,safe)
 check(Jsoup.parse(html).text().length>200)
 return html
}
@Composable private fun Reader(a:Article,lang:String,dark:Boolean,modifier:Modifier){
 val context=LocalContext.current
 fun t(uk:String,en:String)=if(lang=="uk")uk else en
 var content by remember(a.id){mutableStateOf<String?>(null)}
 var refreshing by remember(a.id){mutableStateOf(true)}
 var failure by remember(a.id){mutableStateOf(false)}
 var retry by remember(a.id){mutableIntStateOf(0)}
 LaunchedEffect(a.id,retry){
  refreshing=true;failure=false
  val file=cacheFile(context,a)
  val existing=withContext(Dispatchers.IO){runCatching{file.readText()}.getOrNull()}
  if(existing!=null)content=existing
  try{content=withContext(Dispatchers.IO){downloadArticle(a).also{html->val tmp=File(file.parentFile,file.name+".tmp");tmp.writeText(html);check(tmp.renameTo(file))}}}
  catch(e:CancellationException){throw e}catch(_:Exception){failure=true}finally{refreshing=false}
 }
 Column(modifier){
  Column(Modifier.padding(16.dp,8.dp)){
   Text(a.title(lang),style=MaterialTheme.typography.titleLarge)
   Row(verticalAlignment=Alignment.CenterVertically){TextButton(onClick={context.openExternal(a.url)}){Text(t("Оригінал на сайті","Original website"))};IconButton(onClick={retry++},enabled=!refreshing){Icon(Icons.Outlined.Refresh,t("Оновити","Refresh"))}}
   Text(t("Офлайн-копія: текст і таблиці мовами оригіналу, без ілюстрацій.","Offline copy: original-language text and tables, without images."),style=MaterialTheme.typography.bodySmall)
   if(refreshing)LinearProgressIndicator(Modifier.fillMaxWidth())
   if(failure)Text(if(content==null)t("Не вдалося завантажити статтю.","Could not load article.") else t("Збережена копія — перевірте актуальність.","Cached copy — verify currency."),color=MaterialTheme.colorScheme.error)
  }
  content?.let{body->
   val bg=if(dark)"#101c20" else "#f5f9f8"
   val fg=if(dark)"#e4eeed" else "#172629"
   val link=if(dark)"#93d0c9" else "#28666a"
   val html="""<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{background:$bg;color:$fg;font:17px/1.65 sans-serif;margin:16px;overflow-wrap:anywhere}a{color:$link}table{display:block;overflow-x:auto;border-collapse:collapse;max-width:100%}td,th{border:1px solid #778789;padding:6px}pre{white-space:pre-wrap}h1,h2,h3{line-height:1.25}</style></head><body>$body</body></html>"""
   key(a.id,html){AndroidView(modifier=Modifier.weight(1f).fillMaxWidth(),factory={ctx->WebView(ctx).apply{settings.javaScriptEnabled=false;settings.allowFileAccess=false;settings.allowContentAccess=false;settings.blockNetworkLoads=true;webViewClient=object:WebViewClient(){override fun shouldOverrideUrlLoading(view:WebView,request:WebResourceRequest):Boolean{val u=request.url;if(u.scheme=="https"&&u.fragment!=null&&u.toString().substringBefore('#')==a.url)return false;if(u.scheme=="https"||u.scheme=="http")ctx.openExternal(u.toString());return true}};loadDataWithBaseURL(a.url,html,"text/html","UTF-8",null)}},onRelease={it.destroy()})}
  }
 }
}
