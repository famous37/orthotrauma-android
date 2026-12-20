package com.drshlemko.orthotrauma

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.launch

internal fun matchesTourniquet(query: String): Boolean {
    if (query.isBlank()) return true
    val keywords = "джгут турнікет кровотеча кровотечі гемостаз судини судинна артерія артеріальна ішемія ампутація вороток конверсія tourniquet tq bleeding haemorrhage hemorrhage vascular artery arterial limb control windlass cat conversion"
    return query.trim().lowercase().split(Regex("\\s+")).all { it in keywords }
}

@Composable
internal fun TourniquetRow(lang: String, open: () -> Unit) {
    OrthoListRow(R.drawable.ic_heart,
        if (lang=="uk") "Масивна кровотеча" else "Major limb bleeding",
        if (lang=="uk") "Джгут · контроль · операційна" else "Tourniquet · reassessment · theatre",
        highlighted = true, onClick = open)
}

@Composable
private fun TqStep(title: String, body: String, image: Int = 0, alt: String = "", alert: Boolean = false) {
    val colors = MaterialTheme.colorScheme
    // A static card has no ripple and no child can reach its rounded corners.
    // Draw one background without a clipping layer for the whole paragraph.
    Column(Modifier.fillMaxWidth().background(
        if (alert) colors.errorContainer else colors.surface, RoundedCornerShape(OrthoUi.CardRadius)
    ).padding(14.dp), verticalArrangement = Arrangement.spacedBy(9.dp)) {
        Text(title, style = MaterialTheme.typography.titleMedium,
            color = if (alert) colors.onErrorContainer else colors.primary)
        if (image != 0) Image(painterResource(image), alt, Modifier.fillMaxWidth().aspectRatio(2.5f))
        Text(body, style = MaterialTheme.typography.bodyMedium,
            color = if (alert) colors.onErrorContainer else colors.onSurface)
    }
}

@Composable
internal fun TourniquetScreen(lang: String, insets: PaddingValues, back: () -> Unit, source: (String) -> Unit) {
    fun t(uk: String, en: String) = if (lang == "uk") uk else en
    val list = rememberLazyListState()
    val scope = rememberCoroutineScope()
    TrackList(list)
    LazyColumn(Modifier.widthIn(max = OrthoUi.ContentWidth).fillMaxSize(),
        state = list, contentPadding = orthoScrollPadding(insets),
        verticalArrangement = Arrangement.spacedBy(OrthoUi.CardGap)) {
        item {
            DirectoryHeading(t("Джгут при травмі", "Trauma tourniquet"), lang, back)
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(t("Уже накладено", "Already applied") to 5, t("До операційної", "To theatre") to 8).forEach { (label, index) ->
                    OutlinedButton(onClick = { scope.launch { list.animateScrollToItem(index) } },
                        modifier = Modifier.weight(1f).heightIn(min = 48.dp), contentPadding = PaddingValues(8.dp)) { Text(label) }
                }
            }
        }
        val steps = tourniquetSteps(lang == "uk")
        items(steps.size, contentType = { if (steps[it].image == 0) "instruction" else "drawing" }) { i ->
            val step = steps[i]
            TqStep(step.title, step.body, step.image, step.alt, step.alert)
        }
        item { OrthoSectionHeading(t("Джерела", "References")) }
        items(tqSources.size,contentType={"reference"}) { i ->
            val link = tqSources[i]
            OrthoListRow(R.drawable.ic_external,link.first) { source(link.second) }
        }
    }
}

internal data class TourniquetStep(val title: String, val body: String, val image: Int = 0,
                                    val alt: String = "", val alert: Boolean = false)

internal fun tourniquetSteps(uk: Boolean): List<TourniquetStep> {
    fun t(a: String, b: String) = if (uk) a else b
    return listOf(
        TourniquetStep(t("Кровотеча з кінцівки загрожує життю", "Life-threatening limb haemorrhage"),
            t("Притисніть джерело. При струменевій кровотечі, швидкому накопиченні крови, масивній кровотечі з кукси або неефективности тиску негайно накладіть турнікет. Паралельно викличте хірурга й анестезіолога, активуйте протокол масивної кровотечі.",
              "Press directly on the source. For uncontrolled major bleeding, spurting blood, rapid pooling or major bleeding from an amputation, apply a tourniquet immediately. Call surgery and anaesthesia and activate the major haemorrhage protocol in parallel."), alert = true),
        TourniquetStep(t("1   Оголіть кінцівку й знайдіть рану", "1   Expose and locate the wound"),
            t("У приймальному відділенні накладіть широкий заводський турнікет на шкіру за 5–7 см проксимальніше від найближчого до тулуба краю рани. Перевірте всю окружність кінцівки. Не накривайте рану або суглоб. Якщо стрічка припадає на лікоть чи коліно, перенесіть її вище суглоба.",
              "In the ED apply a commercial limb tourniquet on skin 5–7 cm proximal to the wound edge nearest the torso. Inspect all sides for other wounds. Keep the strap off the wound and joints. If it would cross the elbow or knee, move proximal to that joint."),
            R.drawable.tq_site,t("Передпліччя. Стрічка між ліктем і раною, відстань до рани 5–7 см.", "Forearm. The strap lies between the elbow and wound, 5–7 cm from the wound.")),
        TourniquetStep(t("2   Натягніть • закрутіть • зафіксуйте", "2   Pull • twist • lock"),
            t("Протягніть стрічку крізь пряжку, максимально виберіть слабину й закріпіть липучку. Крутіть вороток до повної зупинки крові та зникнення дистального пульсу, якщо кінцівка збережена. Вкладіть вороток у фіксатор, закрийте запобіжну стрічку. Запишіть час на джгуті та в карті. Кількість обертів залежить від результату.",
              "Thread the buckle, pull all slack out and fasten the strap. Twist the windlass until bleeding stops completely and no distal pulse remains in an intact limb. Seat the rod in the clip, secure the retaining strap and record the time on the strap and chart. Use the clinical endpoint, not a fixed turn count."),
            R.drawable.tq_twist,t("Натяг вільного кінця, обертання воротка та його фіксація.", "Pull the free end, turn the windlass, secure it in the clip.")),
        TourniquetStep(t("3   Кров іде або пульс зберігся", "3   Bleeding or pulse persists"),
            t("На схемі 1 — перший турнікет, 2 — додатковий. Стрілка вказує напрямок до тулуба.\n\nДотягніть перший турнікет. Якщо цього замало, одразу додайте другий впритул із проксимального боку, поза суглобом. Залиште перший затягнутим. Знову огляньте рану та перевірте пульс. Якщо кровотеча триває, притискайте й тампонуйте доступне джерело, негайно забезпечте хірургічний контроль. Не затискайте судини наосліп.",
              "The arrow points towards the torso. 1 is the original device and 2 is the additional one.\n\nTighten the first device. If still ineffective, immediately apply a second beside it on the proximal side, clear of the joint. Keep the first tight. Recheck wound and pulse. If bleeding continues, compress and pack the accessible source and proceed to immediate surgical control. Avoid blind clamping."),
            R.drawable.tq_pair,t("Рана біля коліна. Обидві стрічки на стегні. Друга ближче до тулуба.", "Wound near knee. Both bands are on the thigh, the second closer to the torso.")),
        TourniquetStep(t("Пацієнт уже з джгутом", "Arriving with a tourniquet"),
            t("Не послаблюйте для огляду чи «на кілька хвилин». Уточніть час першого затягування, відкрийте всі джгути для огляду, порахуйте їх. Огляньте пов’язку й поверхню під кінцівкою. Перевірте пульс на зап’ястку або стопі. У шоку відсутність пульсу сама по собі не доводить гемостазу. Повторіть після перекладання, шинування й відновлення тиску.",
              "Never loosen just to inspect or give the limb a break. Establish first tightening time. Expose and count devices. Look beneath the limb and through dressings for fresh blood and assess wrist or foot pulses. An absent pulse alone cannot prove haemostasis in shock. Recheck after movement, splinting and blood pressure recovery."), alert = true),
        TourniquetStep(t("Скільки тримати", "How long to leave it on"),
            t("Тримайте до надійного гемостазу іншим способом. Часові межі нижче стосуються переоцінки. Періодичне послаблення небезпечне.\n\nДо 2 год • Якнайраніше оцініть можливість конверсії. При шоку, ампутації, загрозі повторної масивної кровотечі або неможливості постійного нагляду залиште джгут до хірургічного контролю.\n\nВід 2 до <6 год • Зростає ризик реперфузійних ускладнень. Рішення старшого хірурга за готовности до реанімації та моніторингу.\n\n≥6 год або час невідомий • Терміново залучіть хірурга й анестезіолога. Без неконтрольованого зняття. Підготуйте моніторинг ЕКГ, калію й кислотно-основного стану та лікування гіперкаліємії. Заміна джгута не обнуляє ішемію.",
              "Maintain until reliable alternative haemostasis. These are reassessment thresholds. Never release periodically.\n\nUnder 2 h • Assess conversion early. In shock, amputation, risk of major rebleeding or inability to observe continuously, maintain control until surgery.\n\n2 to <6 h • Reperfusion risk rises. Senior surgical decision with monitoring and resuscitation ready.\n\n≥6 h or unknown • Urgent surgical and anaesthetic review. No uncontrolled release. Prepare ECG, potassium and acid–base monitoring and treatment for hyperkalaemia. Replacement does not reset ischaemic time.")),
        TourniquetStep(t("Конверсія чи заміна", "Conversion or replacement"),
            t("Конверсія можлива в стабільного пацієнта, якщо рану можна стиснути й безперервно спостерігати. Підготуйте резервний турнікет. Тампонуйте глибоку рану до джерела, утримуйте тиск за інструкцією до гемостатика, накладіть тиснучу пов’язку. Контрольовано відпустіть вороток під прямим наглядом. При рецидиві негайно затягніть знову.\n\nЯкщо потрібна заміна неправильно розташованого джгута, спершу накладіть і затягніть новий. Лише тоді контрольовано послабте старий і повторно перевірте гемостаз.",
              "Consider conversion only in a stable patient with a compressible wound under continuous observation. Have a backup device ready. Pack a deep wound to the source, sustain pressure per haemostatic product instructions and apply a pressure dressing. Release the windlass under direct observation. Retighten immediately if bleeding recurs.\n\nTo replace a poorly positioned tourniquet, apply and tighten the new one first. Only then release the old one under observation and recheck haemostasis.")),
        TourniquetStep(t("Пошкодження артерії • операційна", "Arterial injury • theatre"),
            t("Нестабільність і неконтрольована кровотеча — реанімація й операція одночасно. За підозри на пошкодження артерії у стабільного пацієнта — термінова КТ-ангіографія, якщо це не затримає втручання. При деформації та ішемії відновіть вісь, шинуйте, повторіть судинний огляд. Пульс дистальніше затягнутого джгута очікувано відсутній.\n\nЗа BOASt 2026 при поєднаній артеріальній і скелетній травмі розпочніть реваскуляризацію протягом години від прибуття. Розгляньте тимчасовий шунт, швидку стабілізацію скелета, остаточну реконструкцію та показання до фасціотомії.",
              "Unstable with uncontrolled bleeding requires simultaneous resuscitation and surgery. In stable suspected arterial injury obtain urgent CTA if it will not delay intervention. Realign and splint an ischaemic deformed limb and reassess. An occlusive tourniquet itself abolishes distal pulses.\n\nFor arterial injury with musculoskeletal trauma, BOASt 2026 targets starting revascularisation within one hour of arrival. Consider temporary shunting, rapid skeletal stabilisation, definitive vascular reconstruction and the need for fasciotomy.")),
        TourniquetStep(t("Пах або пахва • немає місця для стрічки", "Groin or axilla • no room for a strap"),
            t("Притисніть джерело пальцями, щільно тампонуйте доступну рану гемостатичною або звичайною марлею й підтримуйте сильний прямий тиск. За наявности й належної підготовки застосуйте вузловий турнікет. Стандартний кінцівковий джгут навколо тулуба чи шиї не застосовують.",
              "Compress the source with your fingers, tightly pack an accessible wound with haemostatic or plain gauze and maintain firm pressure. Use a junctional device if available and trained. Never put a limb tourniquet around the trunk or neck.")),
        TourniquetStep(t("Передача пацієнта", "Handover"),
            t("Якщо судинна реконструкція недоступна, узгодьте термінове переведення вже під час гемостазу. Залиште джгути видимими. Передайте бік і рівень травми, час травми й першого затягування, кількість і положення джгутів, рецидиви, гемодинаміку, переливання, чутливість і рухи. Невідомий час так і позначте.",
              "If vascular repair is unavailable, arrange urgent transfer during haemorrhage control. Keep devices visible. Report side and level, injury and first application times, number and sites of devices, rebleeding, haemodynamics, transfusion and motor and sensory findings. Explicitly record unknown times."))
    )
}

internal val tqSources = listOf(
 "BOASt · Arterial injury, 2026" to "https://www.boa.ac.uk/resource/diagnosis-and-management-of-arterial-injuries-associated-with-musculoskeletal-trauma.html",
 "Defence Medical Command · Tourniquet use" to "https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-procedures/tourniquet-use/",
 "TCCC · Контроль кровотечі" to "https://tccc.org.ua/guide/module-09-circulation-hemorrhage-control-in-tfc-cmc",
 "J Emerg Med · ED tourniquet removal" to "https://pubmed.ncbi.nlm.nih.gov/33303278/",
 "American Red Cross · Windlass" to "https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet"
)
