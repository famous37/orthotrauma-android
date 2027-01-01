package com.drshlemko.orthotrauma

import android.annotation.SuppressLint
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.ShortcutInfo
import android.content.pm.ShortcutManager
import android.content.res.Configuration
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.drawable.Icon
import android.os.Build
import android.os.Bundle
import android.util.SizeF
import android.view.View
import android.widget.RemoteViews
import androidx.core.graphics.createBitmap
import java.util.Locale
import kotlin.concurrent.thread

/** A local launcher only. No recent titles, case identifiers or timer values
 * leave the app. Widget taps and long-press shortcuts use the same routes. */
class QuickWidget : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        publishWidgets(context, manager, ids)
    }

    override fun onAppWidgetOptionsChanged(context: Context, appWidgetManager: AppWidgetManager,
        appWidgetId: Int, newOptions: Bundle) {
        // Android 12+ selects the correctly sized RemoteViews on the host.
        if (Build.VERSION.SDK_INT < 31) publishWidgets(context, appWidgetManager, intArrayOf(appWidgetId))
    }

    override fun onReceive(context: Context, intent: Intent) {
        when (intent.action) {
            Intent.ACTION_LOCALE_CHANGED, Intent.ACTION_MY_PACKAGE_REPLACED -> {
                val result = goAsync()
                val app = context.applicationContext
                thread(name = "OrthoQuickUpdate") {
                    try { refresh(app) } finally { result.finish() }
                }
            }
            else -> super.onReceive(context, intent)
        }
    }

    companion object {
        /** Called off the UI thread after a language or theme change. Launchers
         * may restrict updates. Failure of one surface must not break the other. */
        fun refresh(context: Context) {
            runCatching {
                val manager = AppWidgetManager.getInstance(context)
                val ids = manager.getAppWidgetIds(ComponentName(context, QuickWidget::class.java))
                if (ids.isNotEmpty()) publishWidgets(context, manager, ids)
            }
            runCatching { publishShortcuts(context) }
        }
    }
}

private data class QuickTile(
    val target: QuickTarget, val button: Int, val symbol: Int, val caption: Int,
    val icon: Int, val title: Int, val description: Int
)

private val tiles = listOf(
    QuickTile(QuickTarget.DUTY, R.id.quick_action_duty, R.id.quick_symbol_duty, R.id.quick_text_duty,
        R.drawable.ic_heart, R.string.quick_duty, R.string.quick_duty_full),
    QuickTile(QuickTarget.ATLAS, R.id.quick_action_atlas, R.id.quick_symbol_atlas, R.id.quick_text_atlas,
        R.drawable.ic_atlas, R.string.quick_atlas, R.string.quick_atlas_full),
    QuickTile(QuickTarget.CALCULATORS, R.id.quick_action_calculators, R.id.quick_symbol_calculators,
        R.id.quick_text_calculators, R.drawable.nav_calc, R.string.quick_calculators, R.string.quick_calculators_full),
    QuickTile(QuickTarget.ARTICLES, R.id.quick_action_articles, R.id.quick_symbol_articles, R.id.quick_text_articles,
        R.drawable.ic_library, R.string.quick_articles, R.string.quick_articles_full)
)

private fun QuickTile.launch(context: Context) = Intent(context, MainActivity::class.java)
    .setAction(target.action)
    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)

private fun Context.quickSettings() = getSharedPreferences("ortho_settings", Context.MODE_PRIVATE)

private fun Context.quickStrings(): Context {
    val config = Configuration(resources.configuration)
    val lang = quickSettings().getString("language", null)?.takeIf { it == "uk" || it == "en" }
        ?: systemLanguage(config.locales[0].language)
    config.setLocale(Locale.forLanguageTag(lang))
    return createConfigurationContext(config)
}

private fun publishWidgets(context: Context, manager: AppWidgetManager, ids: IntArray) {
    val strings = context.quickStrings()
    val config = context.resources.configuration
    val sizes = QuickBreakpoints(config.fontScale)
    val theme = context.quickSettings().getString("theme", "system")
    val system = theme !in setOf("light", "dark", "amoled")
    val dark = theme == "dark" || theme == "amoled" ||
        (system && (config.uiMode and Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES)
    val frame = when {
        system && Build.VERSION.SDK_INT >= 31 -> R.drawable.quick_frame
        theme == "amoled" -> R.drawable.quick_frame_black
        dark -> R.drawable.quick_frame_night
        else -> R.drawable.quick_frame_day
    }
    val ink = if (dark) 0xffeef5fa.toInt() else 0xff12283b.toInt()
    val accent = if (dark) 0xff72dcce.toInt() else 0xff006c67.toInt()
    val actions = tiles.associateWith { tile ->
        PendingIntent.getActivity(context, tile.target.requestCode, tile.launch(context),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    }
    fun render(size: QuickSize) = RemoteViews(context.packageName, R.layout.quick_widget).apply {
        setInt(android.R.id.background, "setBackgroundResource", frame)
        setTextViewText(R.id.quick_brand, context.applicationInfo.loadLabel(context.packageManager))
        setViewVisibility(R.id.quick_brand, if (size == QuickSize.BRANDED) View.VISIBLE else View.GONE)
        if (system && Build.VERSION.SDK_INT >= 31) {
            setColor(R.id.quick_brand, "setTextColor", R.color.quick_accent)
        } else setTextColor(R.id.quick_brand, accent)
        for ((tile, action) in actions) {
            setContentDescription(tile.button, strings.getString(tile.description))
            setOnClickPendingIntent(tile.button, action)
            setTextViewText(tile.caption, strings.getString(tile.title))
            setViewVisibility(tile.caption, if (size == QuickSize.ICONS) View.GONE else View.VISIBLE)
            if (system && Build.VERSION.SDK_INT >= 31) {
                setColor(tile.symbol, "setColorFilter", R.color.quick_accent)
                setColor(tile.caption, "setTextColor", R.color.quick_ink)
            } else {
                setInt(tile.symbol, "setColorFilter", accent)
                setTextColor(tile.caption, ink)
            }
        }
    }
    if (Build.VERSION.SDK_INT >= 31) {
        val width = sizes.width.toFloat()
        val views = RemoteViews(mapOf(
            SizeF(116f, 116f) to render(QuickSize.ICONS),
            SizeF(width, sizes.height.toFloat()) to render(QuickSize.LABELS),
            SizeF(width, sizes.brandedHeight.toFloat()) to render(QuickSize.BRANDED)
        ))
        manager.updateAppWidget(ids, views)
    } else for (id in ids) {
        val options = manager.getAppWidgetOptions(id)
        fun view(widthKey: String, heightKey: String) =
            render(sizes.size(options.getInt(widthKey), options.getInt(heightKey)))
        val landscape = view(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT)
        val portrait = view(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT)
        manager.updateAppWidget(id, RemoteViews(landscape, portrait))
    }
}

// Keep the fixed order. Do not report which clinical tools a user opens for launcher ranking.
@SuppressLint("ReportShortcutUsage")
private fun publishShortcuts(context: Context) {
    val manager = context.getSystemService(ShortcutManager::class.java) ?: return
    val activity = ComponentName(context, MainActivity::class.java)
    val current = manager.dynamicShortcuts.filter { it.activity == activity }
    val free = manager.maxShortcutCountPerActivity - manager.manifestShortcuts.count { it.activity == activity } -
        current.count { entry -> tiles.none { it.target.shortcutId == entry.id } }
    if (free <= 0 || manager.isRateLimitingActive) return
    val strings = context.quickStrings()
    val updates = tiles.take(free).mapIndexedNotNull { rank, tile ->
        val short = strings.getString(tile.title)
        val long = strings.getString(tile.description)
        val old = current.find { it.id == tile.target.shortcutId }
        if (old != null && old.shortLabel.toString() == short && old.longLabel.toString() == long &&
            old.intent?.action == tile.target.action) return@mapIndexedNotNull null
        val image = createBitmap(144, 144, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(image)
        canvas.drawColor(0xff006c67.toInt())
        context.getDrawable(tile.icon)?.mutate()?.apply {
            setBounds(34, 34, 110, 110)
            setTint(Color.WHITE)
            draw(canvas)
        }
        ShortcutInfo.Builder(context, tile.target.shortcutId)
            .setActivity(activity)
            .setShortLabel(short)
            .setLongLabel(long)
            .setRank(rank)
            .setIcon(Icon.createWithAdaptiveBitmap(image))
            .setIntent(tile.launch(context))
            .build()
    }
    if (updates.isNotEmpty()) manager.addDynamicShortcuts(updates)
}
