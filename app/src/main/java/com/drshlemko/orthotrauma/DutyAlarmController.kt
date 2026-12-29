package com.drshlemko.orthotrauma

import android.Manifest
import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.SystemClock
import java.lang.ref.WeakReference
import java.util.UUID

private const val CHANNEL = "on_call_reminders"
private const val SLOT = "slot"
private const val TOKEN = "token"
private const val LANGUAGE = "language"
private const val FIRST_SLOT = 6100
private val DutyEvent.slot get() = FIRST_SLOT + ordinal

internal enum class DutyAlarmIssue { BLOCKED, FAILED }

private fun Context.allowed(): Boolean {
    val manager = getSystemService(NotificationManager::class.java) ?: return false
    return (Build.VERSION.SDK_INT < 33 ||
        checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) &&
        manager.areNotificationsEnabled() &&
        manager.getNotificationChannel(CHANNEL)?.importance != NotificationManager.IMPORTANCE_NONE
}

private fun Context.postReminder(slot: Int, uk: Boolean, expired: Boolean) {
    if (!allowed()) return
    val open = PendingIntent.getActivity(this, slot,
        Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    val message = when {
        expired && uk -> "Попередній сеанс завершено. Звірте час із медичною документацією."
        expired -> "The previous session has ended. Check the time against your clinical record."
        uk -> "Відкрийте OrthoTrauma й перевірте таймери."
        else -> "Open OrthoTrauma to review your timers."
    }
    val notice = Notification.Builder(this, CHANNEL)
        .setSmallIcon(R.drawable.ic_history)
        .setContentTitle(if (uk) "Нагадування на чергуванні" else "On-call reminder")
        .setContentText(message)
        .setStyle(Notification.BigTextStyle().bigText(message))
        .setCategory(Notification.CATEGORY_REMINDER)
        .setVisibility(Notification.VISIBILITY_SECRET)
        .setLocalOnly(true)
        .setAutoCancel(true)
        .setContentIntent(open)
        .build()
    getSystemService(NotificationManager::class.java)?.notify(slot, notice)
}

/**
 * All mutations and broadcasts run on the main thread. The OS receives only an
 * opaque generation, slot and language. No findings, case identity or notes.
 */
internal class DutyAlarmController(context: Context, owner: DutySession) {
    private val app = context.applicationContext
    private val session = WeakReference(owner)
    private val alarms get() = app.getSystemService(AlarmManager::class.java)
    private val notices get() = app.getSystemService(NotificationManager::class.java)
    private data class Ticket(val key: DutyAlarmKey, val token: String, val delivered: Boolean)
    private val tickets = mutableMapOf<DutyEvent, Ticket>()
    private var foreground = true
    private var uk = false

    init {
        current = WeakReference(this)
        // A new Activity model cannot inherit a case from an evicted process.
        cancelAll()
    }

    private fun intent() = Intent(app, DutyAlarmReceiver::class.java)
    private fun cancel(event: DutyEvent) {
        tickets.remove(event)
        val code = event.slot
        runCatching {
            PendingIntent.getBroadcast(app, code, intent(),
                PendingIntent.FLAG_NO_CREATE or PendingIntent.FLAG_IMMUTABLE)?.let { operation ->
                alarms?.cancel(operation)
                operation.cancel()
            }
        }
        runCatching { notices?.cancel(code) }
    }

    fun cancelAll() {
        DutyEvent.entries.forEach { cancel(it) }
    }

    private fun fail(issue: DutyAlarmIssue) {
        session.get()?.let {
            it.backgroundReminders = false
            it.alarmIssue = issue
        }
        cancelAll()
    }

    private fun arm(event: DutyEvent, key: DutyAlarmKey) {
        val ticket = Ticket(key, UUID.randomUUID().toString(), false)
        val data = intent().putExtra(SLOT, event.slot).putExtra(TOKEN, ticket.token).putExtra(LANGUAGE, uk)
        val operation = checkNotNull(PendingIntent.getBroadcast(app, event.slot, data,
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_CANCEL_CURRENT))
        checkNotNull(alarms).setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, key.dueMs, operation)
        tickets[event] = ticket
    }

    fun sync(enabled: Boolean, lang: String, visible: Boolean, desired: Map<DutyEvent, DutyAlarmKey>) {
        foreground = visible
        uk = lang == "uk"
        if (!enabled) {
            if (tickets.isNotEmpty()) cancelAll()
            return
        }
        try {
            val channel = NotificationChannel(CHANNEL,
                if (uk) "Нагадування на чергуванні" else "On-call reminders",
                NotificationManager.IMPORTANCE_HIGH)
            checkNotNull(notices).createNotificationChannel(channel)
            if (!app.allowed()) {
                fail(DutyAlarmIssue.BLOCKED)
                return
            }
            val now = SystemClock.elapsedRealtime()
            for (event in DutyEvent.entries) {
                val key = desired[event]
                val previous = tickets[event]
                val action = dutyAlarmAction(key, previous?.key, previous?.delivered == true, foreground, now)
                if (action == DutyAlarmAction.KEEP) continue
                if (previous != null) cancel(event)
                when (action) {
                    DutyAlarmAction.ARM -> arm(event, checkNotNull(key))
                    DutyAlarmAction.NOTIFY -> {
                        app.postReminder(event.slot, uk, expired = false)
                        tickets[event] = Ticket(checkNotNull(key), "", true)
                    }
                    // The in-app dialog handles overdue timers while resumed.
                    // If the user leaves without confirming, sync posts on pause.
                    else -> Unit
                }
            }
        } catch (_: SecurityException) {
            fail(DutyAlarmIssue.BLOCKED)
        } catch (_: RuntimeException) {
            fail(DutyAlarmIssue.FAILED)
        }
    }

    private fun receive(event: DutyEvent, token: String) {
        val active = session.get() ?: return
        val ticket = tickets[event] ?: return
        if (!active.backgroundReminders || ticket.delivered || ticket.token != token ||
            active.timers[event]?.alarmKey() != ticket.key) return
        // Reconcile *all* due timers together when Android batches idle alarms.
        sync(true, if (uk) "uk" else "en", foreground, active.alarmTargets())
    }

    companion object {
        private var current: WeakReference<DutyAlarmController>? = null

        fun dispatch(context: Context, intent: Intent) {
            val slot = intent.getIntExtra(SLOT, -1)
            val event = DutyEvent.entries.firstOrNull { it.slot == slot } ?: return
            val token = intent.getStringExtra(TOKEN)?.takeIf { it.isNotBlank() } ?: return
            val controller = current
            if (controller != null) {
                controller.get()?.receive(event, token)
            } else {
                // Android reclaimed the process. Never recreate a case or present
                // an anonymous alarm as a reminder for a new patient.
                runCatching { context.postReminder(slot, intent.getBooleanExtra(LANGUAGE, false), expired = true) }
            }
        }
    }
}

internal fun DutySession.alarmTargets() = timers.mapNotNull { (event, timer) ->
    timer.alarmKey()?.let { event to it }
}.toMap()

class DutyAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        DutyAlarmController.dispatch(context, intent)
    }
}
