package com.drshlemko.orthotrauma

import android.content.ClipData
import android.content.ClipboardManager
import androidx.core.content.edit
import android.content.SharedPreferences
import android.os.PersistableBundle
import android.widget.Toast
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.delay
import org.json.JSONArray

internal const val RecentLimit = 12
internal fun recentOrder(list: List<String>, id: String) =
    (listOf(id) + list.filterNot { it == id }).take(RecentLimit)

internal data class ReadingMark(val index: Int, val offset: Int) {
    fun encode() = "$index/$offset"
    companion object {
        fun decode(raw: String?, count: Int): ReadingMark? {
            val parts = raw?.split('/') ?: return null
            if (parts.size != 2) return null
            val index = parts[0].toIntOrNull()?.takeIf { it in 0 until count } ?: return null
            val offset = parts[1].toIntOrNull()?.takeIf { it in 0..100000 } ?: return null
            return ReadingMark(index, offset).takeUnless { index == 0 && offset == 0 }
        }
    }
}

// Only catalogue IDs and list geometry are eligible. No form, URL, search or exam data.
internal class QuickAccess(private val prefs: SharedPreferences) {
    var homeOrder by mutableStateOf(HomeSection.decode(prefs.getString("home_order", null)))
        private set
    var compactHome by mutableStateOf(prefs.getBoolean("compact_home", false))
        private set
    var resumeFirst by mutableStateOf(prefs.getBoolean("resume_first", false))
        private set
    var fixedPanels by mutableStateOf(prefs.getBoolean("fixed_panels", false))
        private set

    fun changeOrder(order: List<HomeSection>) {
        homeOrder = order
        prefs.edit { putString("home_order", order.joinToString(",") { it.id }) }
    }
    fun changeCompact(value: Boolean) { compactHome = value; prefs.edit { putBoolean("compact_home", value) } }
    fun changeResume(value: Boolean) { resumeFirst = value; prefs.edit { putBoolean("resume_first", value) } }
    fun changePanels(value: Boolean) { fixedPanels = value; prefs.edit { putBoolean("fixed_panels", value) } }

    var left by mutableStateOf(prefs.getBoolean("left_hand", false))
        private set
    var feedback by mutableStateOf(prefs.getBoolean("touch_feedback", true))
        private set
    var track by mutableStateOf(prefs.getBoolean("recent_enabled", true))
        private set
    var recent by mutableStateOf(readFavoriteIds(prefs.getString("recent_ids", null)).take(RecentLimit))
        private set
    var tools by mutableStateOf(readFavoriteIds(prefs.getString("pinned_scores", null)))
        private set
    var last by mutableStateOf(prefs.getString("last_read", null))
        private set
    fun changeLeft(on: Boolean) { left = on; prefs.edit { putBoolean("left_hand", on) } }
    fun changeFeedback(on: Boolean) { feedback = on; prefs.edit { putBoolean("touch_feedback", on) } }
    fun changeTrack(on: Boolean) {
        track = on
        prefs.edit { putBoolean("recent_enabled", on) }
        if (!on) clear()
    }
    fun visit(id: String) {
        if (!track || recent.firstOrNull() == id) return
        recent = recentOrder(recent, id)
        prefs.edit { putString("recent_ids", JSONArray(recent).toString()) }
    }
    fun pin(id: String) {
        tools = if (id in tools) tools - id else listOf(id) + tools
        prefs.edit { putString("pinned_scores", JSONArray(tools).toString()) }
    }
    fun mark(key: String, count: Int) = if (track)
        ReadingMark.decode(prefs.getString("position/$key", null), count) else null
    fun save(key: String, value: ReadingMark) {
        if (!track || !key.startsWith("article:")) return
        val name = "position/$key"
        val raw = value.takeUnless { it.index == 0 && it.offset == 0 }?.encode()
        if (raw == null && last != key && !prefs.contains(name)) return
        if (raw != null && last == key && raw == prefs.getString(name, null)) return
        if (raw != null) last = key
        else if (last == key) last = recent.firstOrNull {
            it != key && it.startsWith("article:") && prefs.contains("position/$it")
        }
        prefs.edit { putString(name, raw); putString("last_read", last) }
    }
    fun clear() {
        recent = emptyList()
        last = null
        prefs.edit {
            remove("recent_ids")
            remove("last_read")
            prefs.all.keys.filter { it.startsWith("position/") }.forEach { remove(it) }
        }
    }
}

internal val LocalAccess = staticCompositionLocalOf<QuickAccess> { error("No quick access store") }
internal val LocalPulse = staticCompositionLocalOf<() -> Unit> { {} }
internal val LocalTopList = staticCompositionLocalOf { mutableStateOf<LazyListState?>(null) }

@Composable
internal fun TrackList(list: LazyListState) {
    val active = LocalTopList.current
    DisposableEffect(list, active) {
        active.value = list
        onDispose { if (active.value === list) active.value = null }
    }
}

@Composable
internal fun rememberArticlePosition(key: String, count: Int): LazyListState {
    val access = LocalAccess.current
    val mark = remember(key) { access.mark(key, count) }
    val list = androidx.compose.foundation.lazy.rememberLazyListState(mark?.index ?: 0, mark?.offset ?: 0)
    TrackList(list)
    fun position() = ReadingMark(list.firstVisibleItemIndex, list.firstVisibleItemScrollOffset)
    // Save after scrolling stops and flush the exact position when leaving the reader.
    LaunchedEffect(key, list) {
        snapshotFlow { if (list.isScrollInProgress) null else position() }.collectLatest {
            if (it != null) {
                delay(250)
                access.save(key, it)
            }
        }
    }
    DisposableEffect(key, list) {
        onDispose { access.save(key, position()) }
    }
    return list
}

// Reverse placement, never the direction of the actual text or medical diagrams.
@Composable
internal fun HandedRow(modifier: Modifier, arrangement: Arrangement.Horizontal = Arrangement.Start,
                       content: @Composable RowScope.() -> Unit) {
    val direction = LocalLayoutDirection.current
    val order = if (LocalAccess.current.left) LayoutDirection.Rtl else direction
    CompositionLocalProvider(LocalLayoutDirection provides order) {
        Row(modifier, verticalAlignment = Alignment.CenterVertically, horizontalArrangement = arrangement) {
            CompositionLocalProvider(LocalLayoutDirection provides direction) { content() }
        }
    }
}

@Composable
internal fun AccessSettings(uk: Boolean) {
    val access = LocalAccess.current
    val pulse = LocalPulse.current
    var confirm by remember { mutableStateOf(false) }
    fun t(a: String, b: String) = if (uk) a else b
    @Composable fun option(title: String, checked: Boolean, change: (Boolean) -> Unit) {
        Row(Modifier.fillMaxWidth().toggleable(checked, role = Role.Switch, onValueChange = change)
            .heightIn(min = 52.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(title, Modifier.weight(1f).padding(end = 8.dp), style = MaterialTheme.typography.bodyLarge)
            Switch(checked, onCheckedChange = null)
        }
    }
    OrthoCard {
        Text(t("Керування", "Controls"), style = MaterialTheme.typography.titleMedium, color = MaterialTheme.colorScheme.primary)
        option(t("Панелі завжди видимі під час читання", "Keep controls visible while reading"),
            access.fixedPanels, access::changePanels)
        option(t("Режим лівої руки", "Left-handed mode"), access.left, access::changeLeft)
        option(t("Тактильний відгук", "Haptic feedback"), access.feedback) {
            access.changeFeedback(it)
            if (it) pulse()
        }
        HorizontalDivider()
        option(t("Недавні матеріали й позиція читання", "Recent items and reading position"), access.track, access::changeTrack)
        Text(t("Лише на цьому пристрої. Вимкнення очистить історію матеріалів і позиції читання. Закладки та закріплені шкали залишаться.",
            "Only on this device. Turning this off clears recent items and reading positions. Bookmarks and pinned tools stay."),
            style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        TextButton(onClick = { confirm = true }, enabled = access.recent.isNotEmpty() || access.last != null) {
            Text(t("Очистити недавні матеріали", "Clear recent items"))
        }
    }
    if (confirm) AlertDialog(onDismissRequest = { confirm = false },
        title = { Text(t("Очистити історію матеріалів і позиції читання?", "Clear recent items and reading positions?")) },
        confirmButton = { TextButton(onClick = { access.clear(); confirm = false }) { Text(t("Очистити", "Clear")) } },
        dismissButton = { TextButton(onClick = { confirm = false }) { Text(t("Скасувати", "Cancel")) } })
}

internal fun scoreText(title: String, result: String, meaning: String, safety: String) =
    listOf(title, result, meaning, safety).filter { it.isNotBlank() }.distinct().joinToString("\n")

@Composable
internal fun CopyScore(uk: Boolean, text: String) {
    val context = LocalContext.current
    val pulse = LocalPulse.current
    TextButton(onClick = {
        val ok = runCatching {
            val clip = ClipData.newPlainText("OrthoTrauma", text)
            clip.description.extras = PersistableBundle().apply {
                // Also mark clips on Android 8–12, before the public constant was added.
                putBoolean("android.content.extra.IS_SENSITIVE", true)
            }
            context.getSystemService(ClipboardManager::class.java)!!.setPrimaryClip(clip)
        }.isSuccess
        if (ok) pulse()
        if (!ok || android.os.Build.VERSION.SDK_INT < 33) {
            val message = if (ok) (if (uk) "Скопійовано" else "Copied")
                else (if (uk) "Не вдалося скопіювати" else "Copy failed")
            Toast.makeText(context, message, Toast.LENGTH_SHORT).show()
        }
    }) {
        OrthoIcon(R.drawable.ic_copy, null)
        Spacer(Modifier.width(6.dp))
        Text(if (uk) "Копіювати результат" else "Copy result")
    }
}
