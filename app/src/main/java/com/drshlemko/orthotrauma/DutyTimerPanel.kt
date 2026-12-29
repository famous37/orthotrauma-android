package com.drshlemko.orthotrauma

import android.os.SystemClock
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import kotlinx.coroutines.delay
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.Locale

private val startFormat = DateTimeFormatter.ofPattern("dd.MM HH:mm:ss", Locale.ROOT)
private enum class TimerAction { REVIEW, STOP, CLEAR }

/** Displayed by the resumed Activity regardless of which module is visible. No OS alarms. */
@Composable
internal fun DutyReminderHost(session: DutySession, lang: String) {
    val timers = session.timers.toMap()
    val next = timers.filterValues { it.running && !it.acknowledged && it.reviewMinutes != null }
        .minByOrNull { it.value.startedMs + it.value.reviewMinutes!! * 60_000L } ?: return
    val event = next.key
    val timer = next.value
    var due by remember(event, timer) { mutableStateOf(false) }
    LaunchedEffect(event, timer) {
        while (true) {
            val remaining = timer.pendingMs(SystemClock.elapsedRealtime()) ?: return@LaunchedEffect
            if (remaining == 0L) break
            delay(remaining)
        }
        due = true
    }
    if (!due) return
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    fun acknowledge() {
        if (session.timers[event] == timer) session.timers[event] = timer.acknowledge(SystemClock.elapsedRealtime())
    }
    AlertDialog(
        onDismissRequest = ::acknowledge,
        properties = androidx.compose.ui.window.DialogProperties(dismissOnClickOutside = false),
        title = { Text(t("Час перевірити", "Review due")) },
        text = {
            Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(event.label(lang), style = MaterialTheme.typography.titleMedium)
                Text(t("Початок", "Started") + " · " + timer.wallStart.format(startFormat))
                Text(t("Ви встановили нагадування через ${timer.reviewMinutes} хв. Відлік триває.",
                    "You set a reminder for ${timer.reviewMinutes} min after starting. Timing continues."))
            }
        },
        confirmButton = { TextButton(onClick = ::acknowledge) { Text(t("Зрозуміло", "Dismiss")) } }
    )
}

@Composable
internal fun DutyTimerPanel(session: DutySession, lang: String) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    var expanded by rememberSaveable { mutableStateOf(false) }
    val running = session.timers.values.count { it.running }
    val total = session.timers.size
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        OrthoListRow(R.drawable.ic_history, t("Таймери випадку", "Case timers"),
            if (total == 0) t("6 подій · нагадування", "6 events · reminders")
            else t("Активні · $running   Зупинені · ${total - running}", "Running · $running   Stopped · ${total - running}"),
            highlighted = running > 0, accessory = {
                IconButton(onClick = { expanded = !expanded }) {
                    OrthoIcon(if (expanded) R.drawable.ic_up else R.drawable.ic_down,
                        if (expanded) t("Згорнути", "Collapse") else t("Розгорнути", "Expand"))
                }
            }) { expanded = !expanded }
        if (expanded) {
            OrthoCard {
                Text(t("Відлік починається з натискання кнопки. Дані діють лише в цьому сеансі. Нагадування видно лише у відкритому застосунку. Для критичних строків використовуйте окремий будильник.",
                    "Timing starts when you tap Start. Data lasts only for this session. Reminders appear only in the open app. Use a separate alarm for critical deadlines."),
                    style = MaterialTheme.typography.bodySmall)
                var now by remember { mutableLongStateOf(SystemClock.elapsedRealtime()) }
                LaunchedEffect(running > 0) {
                    if (running > 0) {
                        while (true) {
                            withFrameNanos { now = SystemClock.elapsedRealtime() }
                            delay(1_000)
                        }
                    }
                }
                DutyEvent.entries.forEach { event ->
                    HorizontalDivider()
                    TimerRow(session, event, lang, now)
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun TimerRow(session: DutySession, event: DutyEvent, lang: String, now: Long) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val timer = session.timers[event]
    val title = event.label(lang)
    if (timer == null) {
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Text(title, Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
            OutlinedButton(modifier = Modifier.semantics {
                contentDescription = t("Старт", "Start") + " · " + title
            }, onClick = {
                if (event !in session.timers) session.timers[event] = DutyTimer(
                    SystemClock.elapsedRealtime(), LocalDateTime.now())
            }) { Text(t("Старт", "Start")) }
        }
        return
    }
    var action by remember(timer.startedMs) { mutableStateOf<TimerAction?>(null) }
    Text(title, style = MaterialTheme.typography.titleMedium)
    Text(durationLabel(timer.elapsed(now)), style = MaterialTheme.typography.headlineSmall,
        color = if (timer.running) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant)
    Text(t("Початок", "Started") + " · " + timer.wallStart.format(startFormat) +
        if (timer.running) "" else t(" · Зупинено", " · Stopped"), style = MaterialTheme.typography.bodySmall)
    if (timer.running) {
        val remaining = timer.pendingMs(now)
        if (remaining != null) {
            Text(if (remaining == 0L) t("Час перевірити", "Review due")
                else t("До нагадування", "Reminder in") + " · " + durationLabel(remaining + 999L),
                style = MaterialTheme.typography.bodyMedium)
        } else if (timer.acknowledged) {
            Text(t("Нагадування переглянуто", "Reminder dismissed"), style = MaterialTheme.typography.bodySmall)
        }
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            FilledTonalButton(modifier = Modifier.semantics {
                contentDescription = t("Нагадування", "Reminder") + " · " + title
            }, onClick = { action = TimerAction.REVIEW }) {
                Text(t("Нагадування", "Reminder"))
            }
            OutlinedButton(modifier = Modifier.semantics {
                contentDescription = t("Зупинити", "Stop") + " · " + title
            }, onClick = { action = TimerAction.STOP }) { Text(t("Зупинити", "Stop")) }
        }
    } else {
        TextButton(modifier = Modifier.semantics {
            contentDescription = t("Очистити таймер", "Clear timer") + " · " + title
        }, onClick = { action = TimerAction.CLEAR }) {
            Text(t("Очистити таймер", "Clear timer"), color = MaterialTheme.colorScheme.error)
        }
    }
    val request = action ?: return
    var input by remember(request) { mutableStateOf(timer.reviewMinutes?.toString().orEmpty()) }
    val minutes = reviewInterval(input)
    fun applyAction() {
        if (session.timers[event] == timer) {
            when (request) {
                TimerAction.REVIEW -> session.timers[event] = timer.schedule(minutes)
                TimerAction.STOP -> session.timers[event] = timer.stop(SystemClock.elapsedRealtime())
                TimerAction.CLEAR -> session.timers.remove(event)
            }
        }
        action = null
    }
    AlertDialog(
        onDismissRequest = { action = null },
        title = { Text(title) },
        text = {
            Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                when (request) {
                    TimerAction.REVIEW -> {
                        Text(t("Від початку відліку, 1–1440 хв. Залиште поле порожнім, щоб скасувати нагадування.",
                            "Enter 1–1440 minutes from the start of the timer. Leave blank to remove the reminder."))
                        OutlinedTextField(value = input, onValueChange = { input = it }, singleLine = true,
                            label = { Text(t("Хвилини", "Minutes")) }, isError = input.isNotEmpty() && minutes == null,
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
                        if (minutes != null && timer.elapsed(now) >= minutes * 60_000L) {
                            Text(t("Цей час уже минув. Нагадування з’явиться одразу.",
                                "This interval has already elapsed. The reminder will appear immediately."))
                        }
                    }
                    TimerAction.STOP -> Text(t("Зупинити відлік і скасувати нагадування? Тривалість залишиться на екрані.",
                        "Stop timing and cancel the reminder? The final duration will remain visible."))
                    TimerAction.CLEAR -> Text(t("Вилучити цей запис часу без можливости відновлення?",
                        "Permanently remove this timer record?"))
                }
            }
        },
        confirmButton = {
            TextButton(onClick = ::applyAction,
                enabled = request != TimerAction.REVIEW || input.isEmpty() || minutes != null) {
                Text(when (request) {
                    TimerAction.REVIEW -> t("Зберегти", "Save")
                    TimerAction.STOP -> t("Зупинити", "Stop")
                    TimerAction.CLEAR -> t("Очистити", "Clear")
                })
            }
        },
        dismissButton = { TextButton(onClick = { action = null }) { Text(t("Скасувати", "Cancel")) } }
    )
}
