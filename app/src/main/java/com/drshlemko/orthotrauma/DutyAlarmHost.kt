package com.drshlemko.orthotrauma

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Settings
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver

/** Attached to the app shell, independent of the duty list's scrolling and navigation. */
@Composable
internal fun DutyAlarmHost(session: DutySession, lang: String, foreground: Boolean) {
    val context = LocalContext.current
    val lifecycle = (context as? ComponentActivity)?.lifecycle
    val enabled = session.backgroundReminders
    val targets = session.alarmTargets()
    val latestLanguage by rememberUpdatedState(lang)
    DisposableEffect(session, lifecycle) {
        val controller = session.alarms ?: DutyAlarmController(context, session).also { session.alarms = it }
        // A pausing Activity may receive no further composition frame before
        // the screen locks. Reconcile synchronously on each lifecycle edge.
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_PAUSE || event == Lifecycle.Event.ON_RESUME) {
                controller.sync(session.backgroundReminders, latestLanguage,
                    event == Lifecycle.Event.ON_RESUME, session.alarmTargets())
            }
        }
        lifecycle?.addObserver(observer)
        // The Activity model owns the alarms so rotation must not cancel them.
        onDispose { lifecycle?.removeObserver(observer) }
    }
    DisposableEffect(session, enabled, targets, lang, foreground) {
        val visible = lifecycle?.currentState?.isAtLeast(Lifecycle.State.RESUMED) ?: foreground
        session.alarms?.sync(enabled, lang, visible, targets)
        onDispose { }
    }
}

@Composable
internal fun DutyAlarmToggle(session: DutySession, lang: String) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val context = LocalContext.current
    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        session.alarmIssue = if (granted) null else DutyAlarmIssue.BLOCKED
        session.backgroundReminders = granted
    }
    fun change(enable: Boolean) {
        session.alarmIssue = null
        if (!enable) {
            session.backgroundReminders = false
            session.alarms?.cancelAll()
        } else if (Build.VERSION.SDK_INT >= 33 &&
            context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            launcher.launch(Manifest.permission.POST_NOTIFICATIONS)
        } else {
            session.backgroundReminders = true
        }
    }
    Row(Modifier.fillMaxWidth().toggleable(value = session.backgroundReminders,
        role = Role.Switch, onValueChange = ::change), verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Text(t("Фонові нагадування", "Background reminders"), Modifier.weight(1f),
            style = MaterialTheme.typography.titleMedium)
        Switch(checked = session.backgroundReminders, onCheckedChange = null)
    }
    Text(if (session.backgroundReminders)
        t("Android може затримати сповіщення. Воно не містить даних пацієнта. Після перезапуску застосунку знову ввімкніть нагадування.",
          "Android may delay notifications. They contain no patient details. Enable reminders again after restarting the app.")
    else t("Нагадування діють у відкритому застосунку. Увімкніть сповіщення Android, щоб отримувати їх і у фоновому режимі.",
           "Reminders appear while the app is open. Enable Android notifications to receive them in the background."),
        style = MaterialTheme.typography.bodySmall)
    when (session.alarmIssue) {
        DutyAlarmIssue.BLOCKED -> {
            Text(t("Сповіщення заблоковано. Дозвольте їх у налаштуваннях Android, а тоді знову ввімкніть фонові нагадування.",
                "Notifications are blocked. Allow them in Android settings, then enable background reminders again."),
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.error)
            TextButton(onClick = {
                runCatching {
                    context.startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                        .putExtra(Settings.EXTRA_APP_PACKAGE, context.packageName))
                }
            }) { Text(t("Налаштування сповіщень", "Notification settings")) }
        }
        DutyAlarmIssue.FAILED -> Text(t("Не вдалося запланувати сповіщення. Фонові нагадування вимкнено.",
            "Unable to schedule notifications. Background reminders are off."),
            style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.error)
        null -> Unit
    }
}
