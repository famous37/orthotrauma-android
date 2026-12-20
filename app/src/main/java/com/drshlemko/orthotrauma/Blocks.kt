package com.drshlemko.orthotrauma

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import kotlin.math.floor

internal const val KETAMINE_PAGE = 8
private val blockWords = Regex("\\s+")
internal fun blockMatch(query: String): Boolean {
    if (query.isBlank()) return true
    val terms = "анестезія анестезії блок блокада знеболення гематома гематоми провідникова місцева репозиція вправлення вивих перелом плече пальця кисть лідокаїн діти дорослі lidocaine block local regional anaesthesia anesthesia reduction fracture dislocation digital finger shoulder radius fascia iliaca доза дози розрахунок калькулятор кетаміну седації бупівакаїн ропівакаїн last ketamine dose calculation calculator bupivacaine ropivacaine sedation pain analgesia children child forearm wrist ultrasound nerve кетамін кетаміну седація седації анестезія аналгезія блокади нерви передпліччя стегно палець знеболювання узд зап’ясток діти дитина дитячий дітьми дорослих дітей"
    return query.trim().lowercase().split(blockWords).all { it in terms }
}

@Composable
internal fun BlockRow(lang: String, open: () -> Unit) {
    OrthoListRow(R.drawable.ic_library,
        if (lang=="uk") "Знеболення при репозиції" else "Analgesia for reduction",
        if (lang=="uk") "Блокади й кетамін · дорослі та діти" else "Blocks and ketamine · adults and children",
        onClick = open)
}

internal fun lidocaineLeft(kg: Double, priorMg: Double): Int? {
    if (!kg.isFinite() || kg !in 10.0..250.0 || !priorMg.isFinite() || priorMg < 0) return null
    if (priorMg >= 200.0) return 0
    // Inputs accept two decimal places. Subtract in hundredths of a mg
    // before rounding the remaining ceiling down to whole milligrams.
    val weight100 = floor(kg * 100 + 0.5).toInt()
    val prior100 = floor(priorMg * 100 + 0.5).toInt()
    if (weight100 / 100.0 != kg || prior100 / 100.0 != priorMg) return null
    return (minOf(3 * weight100, 20000) - prior100).coerceAtLeast(0) / 100
}

@Composable
private fun DoseCheck(uk: Boolean) {
    var mass by remember { mutableStateOf("") }
    var prior by remember { mutableStateOf("") }
    fun parse(v: String) = v.takeIf { it.matches(Regex("[0-9]{1,4}([.,][0-9]{1,2})?")) }?.replace(',', '.')?.toDoubleOrNull()
    val left = parse(mass)?.let { kg -> parse(prior)?.let { lidocaineLeft(kg,it) } }
    OrthoCard {
        Text(if (uk) "Лідокаїн без адреналіну" else "Plain lidocaine", style=MaterialTheme.typography.titleMedium)
        Text(if (uk) "Консервативна межа для цієї схеми • 3 мг/кг, щонайбільше 200 мг сумарно. Розрахункова маса 10–250 кг, без підвищеного ризику й інших місцевих анестетиків. При ожирінні використовуйте розрахункову масу за протоколом."
            else "Conservative ceiling for this pathway • 3 mg/kg, at most 200 mg total. Dosing weight 10–250 kg, without additional risk factors or other local anaesthetics. Use protocol dosing weight in obesity.")
        OutlinedTextField(mass,{ mass=it },Modifier.fillMaxWidth(),singleLine=true,
            label={Text(if(uk)"Маса, кг" else "Weight, kg")},keyboardOptions=KeyboardOptions(keyboardType=KeyboardType.Decimal))
        OutlinedTextField(prior,{ prior=it },Modifier.fillMaxWidth(),singleLine=true,
            label={Text(if(uk)"Вже введено, мг" else "Already given, mg")},keyboardOptions=KeyboardOptions(keyboardType=KeyboardType.Decimal))
        fun vol(divisor: Int) = ((left ?: 0)*10/divisor)/10.0
        val msg = when(left) {
            null -> if(uk)"Перевірте масу (10–250 кг) та попередню дозу в мг. Введіть 0 лише за підтвердженої відсутности попередніх доз." else "Check weight (10–250 kg) and prior dose in mg. Enter zero only if no previous dose is confirmed."
            0 -> if(uk)"Не вводьте додатково. Перевірте сумарну дозу й ознаки LAST." else "Do not give more. Check cumulative dose and signs of LAST."
            else -> if(uk)"Залишок до межі ≤ $left мг. 1% ≤ ${vol(10)} мл АБО 2% ≤ ${vol(20)} мл. Це верхня межа. Використовуйте найменший дієвий об’єм. Не додавайте обидва варіянти." else "Remaining ceiling ≤ $left mg. 1% ≤ ${vol(10)} mL OR 2% ≤ ${vol(20)} mL. Use the smallest effective volume. The alternatives must not be combined."
        }
        Text(msg,color=if(left==0) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary)
    }
}

internal data class Topic(val title: String, val area: String, val parts: List<Pair<String,String>>, val sources: List<Int>)

internal fun topics(uk: Boolean): List<Topic> {
    fun t(a: String,b: String)=if(uk)a else b
    return listOf(
        Topic(t("Перед блокадою","Before the block"),t("Відбір • оснащення • план Б","Selection • equipment • rescue"), listOf(
            t("Що можна зробити зараз","Decide what can be done now") to t(
                "Зніміть кільця. До ін’єкції документуйте час, пульс, капілярне наповнення, колір, чутливість і рухи за нервами. Визначте тип травми за знімками у двох проєкціях. При ішемії або загрозі шкірі негайно залучіть хірурга й відновіть вісь або вправте суглоб за показаннями. Не чекайте дії блоку чи знімка, якщо це загрожує кінцівці.",
                "Remove rings. Record time, pulses, refill, colour, sensory and motor findings by nerve before injection. Review orthogonal views. Ischaemia or threatened skin requires immediate senior help and realignment or reduction as indicated. Do not delay limb salvage for a block or imaging."),
            t("Коли зупинитися","When to stop") to t(
                "Відкрита травма, підозра на компартмент-синдром, складний переломовивих, нестабільність пацієнта або новий дефіцит потребують термінового окремого плану. Не коліть крізь інфіковану шкіру, при алергії, відмові чи невідомій сумарній дозі. При коагулопатії або антикоагуляції оцініть глибину й можливість компресії за локальним протоколом.",
                "Open injury, possible compartment syndrome, complex fracture-dislocation, instability or a new deficit require urgent senior assessment. Avoid injection through infected skin, allergy, refusal or unknown cumulative dose. With anticoagulation or coagulopathy assess depth and compressibility using local guidance."),
            t("Без анестезіолога","When anaesthesia is unavailable") to t(
                "Працюйте в межах підтверджених навичок. Поясніть і отримайте згоду. Звірте бік, вагу, препарат, концентрацію й загальну дозу вголос із помічником. Для регіонарних блоків підготуйте венозний доступ, ЕКГ, SpO₂, АТ, кисень, відсмоктувач, мішок із маскою, реанімаційний набір і 20% ліпідну емульсію. Виділіть працівника для моніторингу.",
                "Use only techniques within your competence. Obtain consent. Confirm side, weight, drug, concentration and total dose aloud with an assistant. For regional blocks prepare IV access, ECG, SpO₂, BP, oxygen, suction, bag-mask ventilation, resuscitation kit and 20% lipid emulsion. Assign a monitor."),
            t("Якщо ресурсів бракує","If resources are limited") to t(
                "Не виконуйте великий блок без можливости лікувати токсичність. Підтримайте кінцівку, знеболіть за протоколом, шинуйте, організуйте допомогу або переведення. Якщо біль, опір чи страх заважають, зупиніться. Не додавайте седативні засоби без окремої підготовленої команди й можливости забезпечити дихальні шляхи.",
                "Avoid a large block without toxicity rescue capability. Support, give protocol analgesia, splint and arrange help or transfer. Stop for pain, resistance or distress. Do not add sedation without a separately staffed sedation and airway rescue plan.")
        ),listOf(0,1,2,11)),
        Topic(t("Палець","Digit"),t("Вивих або перелом фаланги • діти й дорослі","Dislocation or phalanx fracture • adults and cooperative children"),listOf(
            t("Двобічний пальцевий блок","Bilateral digital block") to t(
                "Для закритої травми одного пальця зі збереженим кровообігом. Перевірте ротацію, сухожилки, чутливість обох боків. Після антисептики введіть голку 25–27 G з тильного боку біля основи пальця одразу дистальніше п’ястково-фалангового суглоба. Ведіть збоку до долонної поверхні, не проколюючи її.",
                "For a closed single-digit injury with intact perfusion. Check rotation, tendons and sensation on both sides. Prep the skin. Insert a 25–27 G needle dorsolaterally at the digit base just distal to the MCP joint. Advance alongside the digit towards, but not through, the palmar skin."),
            t("Лідокаїн 1% без адреналіну","Plain lidocaine 1%") to t(
                "Аспіруйте. У дитини, яка співпрацює, повільно вводьте приблизно 1 мл при виведенні голки з кожного боку, разом близько 2 мл = 20 мг. У дорослого орієнтир на один бік — 1 мл дорсально та 1,5 мл біля долонної гілки, до 5 мл сумарно. Використайте мінімальний об’єм без напруження тканин. Не перевищуйте вагову межу.",
                "Aspirate. In a cooperative child inject about 1 mL on withdrawal per side, about 2 mL = 20 mg total. Adult guide per side: 1 mL dorsal and 1.5 mL near the palmar branch, up to 5 mL in total. Minimise volume, avoid tissue distension and respect the weight ceiling."),
            t("Через 5–10 хв","After 5–10 min") to t(
                "Перевірте знеболення обох боків та подушечки пальця. Біль при ін’єкції, парестезія, збліднення або опір — припиніть введення. Після вправлення перевірте стабільність, ротацію, сухожилки, перфузію та контрольні знімки.",
                "Check both sides and the pulp. Stop injection for severe pain, paraesthesia, blanching or resistance. After reduction assess stability, rotation, tendons, perfusion and post-reduction films.")
        ),listOf(3,4)),
        Topic(t("Дистальний радіус","Distal radius"),t("Закритий перелом • блокада гематоми","Closed fracture • haematoma block"),listOf(
            t("Показання й межі","Selection") to t(
                "Свіжий закритий перелом зі зміщенням. Не застосовуйте при відкритому переломі, місцевій інфекції чи коагулопатії. Дитині — лише за співпраці й наявности педіятричного протоколу. У дослідженні дітей 5–16 років частині знадобилося додаткове знеболення або седація.",
                "Acute displaced closed fracture. Exclude open fractures, local infection and coagulopathy. Children require cooperation and a paediatric pathway. In a study of children aged 5–16 some needed additional medication or sedation."),
            t("Тильний доступ • IAEM","Dorsal approach • IAEM") to t(
                "Передпліччя в пронації, зап’ясток нейтрально. Стерильно. Звірте лінію перелому зі знімком. Через шкірну папулу приблизно на 1 см проксимальніше перелому спрямуйте голку 22 G дистально під кутом близько 30° до гематоми. За УЗД лінійним датчиком простежте кінчик до дефекту кортикального шару.",
                "Support the pronated forearm, wrist neutral. Use strict asepsis. Correlate the step with imaging. Through a skin wheal about 1 cm proximal to the fracture pass a 22 G needle distally at about 30° towards the haematoma. With longitudinal linear ultrasound follow the tip to the cortical break."),
            t("Підтвердіть положення","Confirm the target") to t(
                "Очікуйте аспірат із гематоми. Вільний потік свіжої крови, незрозуміле положення або відсутність підтвердження — зупиніться, перевірте під УЗД. Повільно порціями введіть лідокаїн 2% без адреналіну в гематому та біля окістя. Межа IAEM — 3 мг/кг, максимум 200 мг сумарно зі шкірною папулою.",
                "Expect haematoma aspirate. Stop for free-flowing fresh blood, uncertain position or an unconfirmed target and verify with ultrasound. Inject plain 2% lidocaine slowly in increments into the haematoma and adjacent periosteal area. IAEM ceiling 3 mg/kg, maximum 200 mg including skin infiltration."),
            t("Приклад перевірки дози","Dose check example") to t(
                "У дорослого 70 кг 6 мл 2% = 120 мг. У дитини 25 кг уся межа 75 мг, тобто лише 3,75 мл 2% до врахування попередніх доз. Це не цільова доза. За ниркової чи печінкової недостатности IAEM радить зменшення на 20% і індивідуальну оцінку.",
                "At 70 kg, 6 mL of 2% is 120 mg. At 25 kg the entire ceiling is 75 mg or just 3.75 mL of 2% before subtracting other doses. This is not a target. IAEM advises a 20% reduction with renal or hepatic impairment and individual assessment."),
            t("Через 10–15 хв","After 10–15 min") to t(
                "Перевірте біль при легкій тракції. Якщо ефект недостатній, перегляньте план. Не повторюйте повну дозу. Спостерігайте щонайменше 30 хв після ін’єкції.",
                "Test gentle traction. Reassess the plan if inadequate. Never repeat a full dose by default. Observe for at least 30 min after injection.")
        ),listOf(0,5)),
        Topic(t("Передній вивих плеча","Anterior shoulder"),t("Дорослі • внутрішньосуглобове введення","Adults • intra-articular injection"),listOf(
            t("Спочатку виключіть перелом","First exclude fracture") to t(
                "Для ізольованого переднього вивиху в дорослого. Оцініть пахвовий нерв, пульс і знімки. Перелом хірургічної шийки, значний зміщений фраґмент горбка чи суглобової западини потребує іншого плану. У дитини виключіть ушкодження фізи.",
                "For isolated adult anterior dislocation. Check axillary nerve, pulses and films. Surgical neck fracture, substantial displaced tuberosity or glenoid fragment require a different plan. Exclude physeal injury in children."),
            t("Латеральний доступ","Lateral approach") to t(
                "Асептично, у западині близько 2 см нижче латерального краю акроміона. Голка 20 G перпендикулярно до шкіри, далі медіяльно й трохи донизу під аспірацією. За сумніву підтвердьте УЗД. Після підтвердження суглобового положення аспіруйте гемартроз.",
                "Prep the depression about 2 cm below the lateral acromial edge. Insert a 20 G needle perpendicular to skin, directing medially and slightly inferiorly with aspiration. Verify with ultrasound if uncertain. Aspirate haemarthrosis once joint position is confirmed."),
            t("Одноразово • 15–20 хв до вправлення","Single injection • wait 15–20 min") to t(
                "Лідокаїн 1% без адреналіну 10–20 мл внутрішньосуглобово лише в межах сумарної дози. При 50 кг і межі 3 мг/кг доступно не більше 15 мл до віднімання попередніх доз. Після аналгезії — делікатна методика без важеля. Виражений спазм або біль — припиніть спробу.",
                "Intra-articular plain 1% lidocaine 10–20 mL only within the cumulative ceiling. At 50 kg and 3 mg/kg at most 15 mL remains before prior doses. Use gentle reduction without leverage once comfortable. Stop for marked spasm or pain.")
        ),listOf(6,22)),
        Topic(t("Кисть • блоки під УЗД","Hand • ultrasound blocks"),t("Серединний, ліктьовий і променевий нерви","Median, ulnar and radial nerves"),listOf(
            t("Виберіть нерв за зоною травми","Match nerve to territory") to t(
                "Серединний — долонна поверхня I–III та променевої половини IV пальця. На поперечному зрізі передпліччя знайдіть його між поверхневим і глибоким згиначами пальців.\n\nЛіктьовий — V та ліктьова половина IV пальця. Простежте нерв проксимально від ліктьової артерії до місця, де вони розходяться.\n\nПоверхнева гілка променевого — променева частина тилу кисти. Шукайте під плечопроменевим м’язом біля променевої артерії. Блок цієї гілки не знеболює глибокі структури зап’ястка.",
                "Median • palmar thumb, index, middle and radial half of ring finger. Scan transversely between FDS and FDP.\n\nUlnar • little finger and ulnar half of ring finger. Trace proximally until the nerve separates from the ulnar artery.\n\nSuperficial radial • dorsoradial hand. Look deep to brachioradialis near the radial artery. This branch alone misses deep wrist structures."),
            t("Техніка для підготовленого оператора","For trained ultrasound operators") to t(
                "Лінійний датчик, стерильний чохол, доплер. Ведіть голку в площині датчика поза судинами, постійно бачте кінчик. У дорослого після негативної аспірації введіть пробні 0,5 мл біля нерва. Розчин має відсувати нерв без його набряку. При втраті кінчика, парестезії, болю або опорі негайно припиніть введення.",
                "Linear probe, sterile cover and Doppler. Approach in plane, avoiding vessels. Keep the tip visible. In adults aspirate, then test with 0.5 mL adjacent to the nerve. Fluid should displace, never swell, the nerve. Stop for loss of tip view, paraesthesia, pain or resistance."),
            t("Діти • вибір методики","Children • technique selection") to t(
                "Звірте зону іннервації з місцем втручання. На екрані перевірте глибину до краю нерва та безпечний шлях. Потрібна нерухомість без примусу. Дозу в мг за педіятричним протоколом розподіліть між потрібними ділянками. Дослідження блокад передпліччя в дітей з травмами кисти невеликі.",
                "Match innervation to the procedure. Confirm depth to the nerve margin and a safe path on ultrasound. The child must remain still without restraint. Allocate the paediatric protocol dose in mg across all sites. Paediatric ED studies for hand injuries are small."),
            t("Плануйте сумарну дозу","Plan the combined dose") to t(
                "Приклад для дорослого — лідокаїн 1% без адреналіну по 5 мл периневрально на вибраний нерв, включно з пробою, порціями з повторною аспірацією. Три блоки по 5 мл — вже 150 мг. За маси 50 кг це вся гранична доза ще до інфільтрації шкіри. Не блокуйте всі нерви автоматично. Перевірте кожну потрібну зону перед маніпуляцією. Дітям ці фіксовані об’єми не переносити.",
                "Adult example • plain 1% lidocaine, 5 mL per selected nerve including the test dose, perineurally in increments with repeat aspiration. Three such blocks total 150 mg. This would use the entire ceiling at 50 kg even before skin infiltration. Select only necessary nerves. Test each territory before manipulation. Do not extrapolate fixed adult volumes to children.")
        ),listOf(7,8,9,23,24,25)),
        Topic(t("Стегно • fascia iliaca","Femur • fascia iliaca"),t("Аналгезія для шинування й транспортування","Analgesia for splinting and transport"),listOf(
            t("Мета • полегшити біль","Goal • pain relief") to t(
                "Перелом проксимального стегна в дорослого або ізольований перелом стегнової кістки в дитини. Блок не гарантує релаксації для вправлення вивиху стегна. Не застосовуйте цей алгоритм при судинному дефіциті, підозрі на компартмент-синдром, розчавленні, політравмі, місцевій інфекції чи неприйнятному ризику кровотечі. Не виконуйте блокаду за цією схемою після операції на стегнових судинах або якщо не розпізнаєте орієнтирів. За антикоагуляції чи неможливости повідомити про симптоми потрібна окрема оцінка ризику.",
                "Adult hip fracture or isolated paediatric femur fracture. This block cannot be relied on for hip dislocation reduction. Exclude vascular compromise, suspected compartment syndrome, crush injury, polytrauma, local infection and unacceptable bleeding risk. Do not use this pathway after femoral vascular surgery or if landmarks are unclear. Anticoagulation or inability to report symptoms requires individual risk assessment."),
            t("Під пахвинною зв’язкою • УЗД","Infrainguinal ultrasound approach") to t(
                "Лежачи на спині. Візуалізуйте стегнову артерію, нерв латеральніше, клубовий м’яз і його фасцію. Голка в площині датчика з латерального боку до точки під fascia iliaca латеральніше нерва. Орієнтир 1–2 см стосується дорослого. Підтвердьте відшарування фасції фізрозчином. При набуханні м’яза змініть положення. Під контролем кінчика вводьте повільно порціями з аспірацією перед кожною.",
                "Supine. Identify femoral artery, nerve lateral to it, iliacus and fascia iliaca. Approach in plane from lateral to a point under fascia iliaca lateral to the nerve (1–2 cm lateral in adults). Confirm fascial lift with saline. Reposition for muscle expansion. Inject incrementally with continuous tip view, aspirating before every aliquot."),
            t("Дорослі • приклад RCEM, додаток 3","Adults • RCEM Appendix 3 example") to t(
                "Бупівакаїн 0,25% без адреналіну одноразово 0,5 мл/кг ідеальної маси, не більше 40 мл за цією схемою та не більше 2 мг/кг. Якщо фактична маса менша за ідеальну, перевірте межу за меншою масою. Спочатку звірте концентрацію на ампулі. Об’єм для площинної блокади й токсична доза — різні величини. За фактичної та ідеальної маси 60 кг — 30 мл = 75 мг. Оцінка через 30 хв. Не повторюйте блок. Моніторинг щонайменше годину.",
                "Plain bupivacaine 0.25% once at 0.5 mL/kg ideal weight, capped here at 40 mL and never exceeding 2 mg/kg. If actual weight is lower, check the ceiling against that weight. Verify the ampoule strength before drawing up. The volume needed for fascial spread and the dose ceiling must be checked separately. When actual and ideal weights are both 60 kg, 30 mL = 75 mg. Reassess at 30 min. Do not repeat. Monitor for at least one hour."),
            t("Діти • схема UCSF","Children • UCSF pathway") to t(
                "Лише від 2 років і 15 кг, ASA I–II, GCS ≥14, без нейроваскулярного дефіциту та чинників високого ризику LAST. При ожирінні — ідеальна маса. Ропівакаїн 0,2% одноразово під фасцію, об’єми препарату до додавання 1–3 мл 0,9% NaCl.\n\n15–<20 кг • 12 мл\n20–<25 кг • 14 мл\n25–<30 кг • 16 мл\n30–<40 кг • 19 мл\n40–<50 кг • 22 мл\n50–<60 кг • 25 мл\n≥60 кг • 30 мл\n\nПеревірте суму в мг. 1 мл = 2 мг. Кардіомоніторинг ≥30 хв, далі за станом. Захистіть кінцівку від падіння через слабкість чотириголового м’яза.",
                "Only age ≥2 years and ≥15 kg, ASA I–II, GCS ≥14, without neurovascular deficit or high LAST risk. Use ideal weight in obesity. Single subfascial ropivacaine 0.2% dose, drug volumes before adding 1–3 mL of 0.9% saline.\n\n15–<20 kg • 12 mL\n20–<25 kg • 14 mL\n25–<30 kg • 16 mL\n30–<40 kg • 19 mL\n40–<50 kg • 22 mL\n50–<60 kg • 25 mL\n≥60 kg • 30 mL\n\nCross-check total mg. 1 mL = 2 mg. Cardiac monitoring ≥30 min, then as indicated. Prevent falls from quadriceps weakness.")
        ),listOf(1,2,10)),
        Topic(t("Дитина в ER","Child in the ED"),t("Співпраця • безпека • коли припинити","Cooperation • safety • escalation"), listOf(
            t("До першої спроби","Before the first attempt") to t(
                "Зважте дитину в кг. Порівняйте призначення в мг з об’ємом у мл незалежно двома працівниками. Залучіть батьків, поясніть послідовність, домовтеся про сигнал зупинки. Не утримуйте силоміць для пункції. Якщо дитина не може залишатися нерухомою, потрібні досвідчена педіятрична команда та план седації або операційної.",
                "Weigh in kg. Have two clinicians independently verify mg and mL. Involve the caregiver, explain each step and agree a stop signal. Avoid forceful restraint for injection. If the child cannot stay still, obtain experienced paediatric support and plan sedation or theatre."),
            t("Вибір за травмою","Select by injury") to t(
                "Палець — двобічний блок. Дистальний радіус у дитини, яка співпрацює, — розгляньте блокаду гематоми. Стегно — fascia iliaca для аналгезії. Надвиростковий перелом із порушеною перфузією, підозра на травму фізи або невправний вивих потребують термінового ортопедичного рішення. Уникайте повторних силових спроб.",
                "Digit • bilateral digital block. Distal radius in a cooperative child • consider haematoma block. Femur • fascia iliaca for analgesia. A poorly perfused supracondylar fracture, suspected physeal injury or irreducible dislocation requires urgent orthopaedic assessment. Avoid repeated forceful attempts.")
        ),listOf(3,5,10,11,14)),
        Topic(t("Після вправлення","After reduction"),t("Перфузія • нерви • шина • передача","Perfusion • nerves • splint • handover"),listOf(
            t("Повторна перевірка","Repeat examination") to t(
                "Одразу після репозиції та після шини перевірте пульс, колір, капілярне наповнення й доступні рухи. Запишіть, що неможливо оцінити через блок. Підтвердьте конгруентність і положення відламків на знімках. Задокументуйте препарат, дозу в мг і мл, час, бік, відповідь та інструкції для наступної зміни.",
                "Immediately after reduction and splinting check pulse, colour, refill and testable movement. Record which findings are obscured by the block. Confirm congruity and alignment on imaging. Document drug, mg, mL, time, side, response and handover instructions."),
            t("Не списуйте погіршення на блок","Escalate deterioration") to t(
                "Новий або проривний біль, біль при пасивному розтягненні, напруження тканин, погіршення перфузії чи прогресивний дефіцит — термінова повторна оцінка. Усуньте зовнішнє стискання, оцініть ішемію та компартмент-синдром. Не чекайте завершення блоку. Захистіть нечутливу кінцівку від тепла й тиску.",
                "New or breakthrough pain, passive stretch pain, tense swelling, poor perfusion or progressive deficit demand urgent reassessment. Release external compression and assess for ischaemia and compartment syndrome without waiting for the block to wear off. Protect the insensate limb from heat and pressure.")
        ),listOf(11,13)),
        ketamineTopic(uk),
        Topic("LAST",t("Системна токсичність місцевих анестетиків","Local anaesthetic systemic toxicity"), listOf(
            t("Стоп • допомога • кисень","Stop • help • oxygen") to t(
                "Оніміння навколо рота, шум у вухах, металевий присмак, збудження, судоми, гіпотензія або аритмія. Колапс можливий без продрому. Припиніть ін’єкцію, викличте реанімаційну команду. Забезпечте дихальні шляхи, оксигенацію й вентиляцію. При зупинці кровообігу почніть СЛР. Доручіть окремому членові команди записувати час, усі болюси та введений інфузійно об’єм ліпідної емульсії. При судомах надайте перевагу бензодіазепіну за протоколом.",
                "Perioral numbness, tinnitus, metallic taste, agitation, seizures, hypotension or arrhythmia. Collapse may occur without warning. Stop injection and call resuscitation support. Secure airway, oxygenation and ventilation. Start CPR for arrest. Assign a team member to record the time, every lipid bolus and the volume already infused. Prefer a benzodiazepine per seizure protocol."),
            t("Ліпідна емульсія 20% в/в • ASRA","20% IV lipid emulsion • ASRA") to t(
                "Розпочніть рано при серйозній токсичності.\n\nДо 70 кг включно • 1,5 мл/кг в/в за 2–3 хв, далі 0,25 мл/кг/хв. За маси <40 кг розгляньте інфузомат.\n\nПонад 70 кг • приблизно 100 мл за 2–3 хв, далі приблизно 250 мл за 15–20 хв.\n\nЯкщо нестабільність зберігається, повторіть болюс і подвойте швидкість інфузії. Після стабілізації гемодинаміки продовжуйте інфузію понад 15 хв. Сумарно не перевищуйте 12 мл/кг.",
                "Start early in serious toxicity.\n\nUp to 70 kg • 1.5 mL/kg IV over 2–3 min, then 0.25 mL/kg/min. Consider a pump below 40 kg.\n\nAbove 70 kg • approximately 100 mL over 2–3 min, then approximately 250 mL over 15–20 min.\n\nIf unstable repeat the bolus and double the infusion rate. Continue the infusion for more than 15 min after haemodynamic stability. Maximum cumulative dose 12 mL/kg."),
            t("Модифікована реанімація","Modified resuscitation") to t(
                "Якщо потрібен адреналін, розпочніть із дози <1 мкг/кг в/в. Уникайте вазопресину, β-блокаторів, блокаторів кальцієвих каналів і додаткових місцевих анестетиків. Після стабілізації спостерігайте ≥2 год після судом, 4–6 год після серцево-судинної нестабільности, після зупинки кровообігу — інтенсивна терапія.",
                "If epinephrine is needed, start with <1 microgram/kg IV. Avoid vasopressin, beta blockers, calcium channel blockers and further local anaesthetic. Once stable observe ≥2 h after seizure, 4–6 h after cardiovascular instability and provide critical care after cardiac arrest.")
        ),listOf(12))
    )
}

internal val blockReferences = listOf(
    "IAEM · Haematoma block, 2025" to "https://iaem.ie/download/198/adult/101802/haematoma-block-v1-1.pdf",
    "RCEM · Fascia iliaca, Appendix 3" to "https://rcem.ac.uk/wp-content/uploads/2026/08/Fascia-Iliaca-Block-in-the-Emergency-Department.pdf",
    "RCH Melbourne · Fascia iliaca" to "https://www.rch.org.au/clinicalguide/guideline_index/Fascia_iliaca_block_of_the_femoral_nerve/",
    "Perth Children’s Hospital · Digital block" to "https://pch.health.wa.gov.au/en/For-health-professionals/Emergency-Department-Guidelines/Digital-nerve-block",
    "MSD · Digital nerve block" to "https://www.msdmanuals.com/professional/injuries-poisoning/how-to-do-anesthesia-procedures/how-to-do-a-digital-nerve-block",
    "Bear et al. · J Hand Surg Am, 2015" to "https://pubmed.ncbi.nlm.nih.gov/25306504/",
    "MSD · Anterior shoulder dislocation" to "https://www.msdmanuals.com/professional/injuries-poisoning/how-to-reduce-dislocations-and-subluxations/how-to-reduce-anterior-shoulder-dislocations-using-the-fares-method",
    "ACEP · Median nerve" to "https://www.acep.org/sonoguide/nerve-blocks/median-nerve-block",
    "ACEP · Ulnar nerve" to "https://www.acep.org/sonoguide/nerve-blocks/ulnar-nerve-block",
    "ACEP · Radial nerve" to "https://www.acep.org/sonoguide/nerve-blocks/radial-nerve-block",
    "UCSF · Paediatric fascia iliaca" to "https://pemdrive.ucsf.edu/fascia-Iliaca-block",
    "BOASt · Arterial injury, 2026" to "https://www.boa.ac.uk/resource/diagnosis-and-management-of-arterial-injuries-associated-with-musculoskeletal-trauma.html",
    "ASRA · LAST checklist" to "https://asra.com/docs/default-source/guidelines-articles/local-anesthetic-systemic-toxicity-rgb.pdf",
    "BOASt · Compartment syndrome" to "https://www.boa.ac.uk/resource/boast-10-pdf.html",
    "BOASt · Paediatric supracondylar fractures" to "https://www.boa.ac.uk/resource/boast-11-pdf.html"
) + ketamineRefs + listOf(
    "RCH · Shoulder dislocations in children" to "https://www.rch.org.au/clinicalguide/guideline_index/fractures/Shoulder_Dislocations_-_Emergency_Department/",
    "Perth Children’s Hospital · Median nerve" to "https://pch.health.wa.gov.au/For-health-professionals/Emergency-Department-Guidelines/Median-nerve-block",
    "Perth Children’s Hospital · Ulnar nerve" to "https://pch.health.wa.gov.au/For-health-professionals/Emergency-Department-Guidelines/Ulnar-nerve-block",
    "Frenkel et al. · Paediatric forearm blocks" to "https://pubmed.ncbi.nlm.nih.gov/25803747/"
)

internal fun ketamineCards(tab: Int) = when (tab) {
    1 -> listOf(4, 5, 8, 9, 10, 11)
    2 -> listOf(6, 7, 8, 9, 10)
    3 -> listOf(9, 10)
    else -> listOf(0, 1, 2, 3, 8, 9, 10)
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun BlockScreen(lang: String, insets: PaddingValues, exit: () -> Unit, startAtKetamine: Boolean = false, source: (String) -> Unit) {
    val uk = lang=="uk"
    val pages = remember(uk) { topics(uk) }
    var selected by rememberSaveable { mutableIntStateOf(if(startAtKetamine) KETAMINE_PAGE else -1) }
    var parent by rememberSaveable { mutableIntStateOf(-1) }
    val indexState = rememberLazyListState()
    val topicState = rememberLazyListState()
    var currentPlate by rememberSaveable { mutableIntStateOf(0) }
    var ketamineTab by rememberSaveable { mutableIntStateOf(0) }
    val isKetamine = selected == KETAMINE_PAGE
    val plates = remember(selected,uk) { blockPlates(selected,uk) }
    val detail = remember(ketamineTab) { ketamineCards(ketamineTab) }
    fun open(i: Int) {
        parent = selected.takeIf { it in 0 until pages.lastIndex } ?: -1
        if (selected < 0) {
            currentPlate = 0
            ketamineTab = 0
            topicState.requestScrollToItem(0)
        }
        selected = i
    }
    fun back() {
        if (selected<0 || startAtKetamine && selected==KETAMINE_PAGE) exit() else {
            selected = parent
            parent = -1
        }
    }
    BackHandler(selected>=0) { back() }
    val section = pages.getOrNull(selected)
    val dose = selected == pages.size
    val list = when {
        selected < 0 -> indexState
        selected == pages.lastIndex || dose -> key(selected) { rememberLazyListState() }
        else -> topicState
    }
    TrackList(list)
    val heading = section?.title ?: if(dose) { if(uk)"Перевірка дози" else "Dose check" }
        else if(uk)"Знеболення при репозиції" else "Analgesia for reduction"
    LazyColumn(Modifier.widthIn(max=OrthoUi.ContentWidth).fillMaxSize().imePadding().screenEntrance(selected),
        state=list, contentPadding=orthoScrollPadding(insets), verticalArrangement=Arrangement.spacedBy(10.dp)) {
        item {
            DirectoryHeading(heading,lang,::back)
            if (selected != pages.lastIndex && !isKetamine) Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(10.dp)) {
                if (!dose) OutlinedButton(onClick={open(pages.size)},modifier=Modifier.weight(1f).heightIn(min=48.dp)) {
                    Text(if(uk)"Доза лідокаїну" else "Lidocaine dose")
                }
                FilledTonalButton(onClick={open(pages.lastIndex)}, modifier=Modifier.heightIn(min=48.dp),
                    colors=ButtonDefaults.filledTonalButtonColors(containerColor=MaterialTheme.colorScheme.errorContainer,
                    contentColor=MaterialTheme.colorScheme.onErrorContainer)) { Text("LAST") }
            }
        }
        if (dose) {
            item { DoseCheck(uk) }
            item { Text(if(uk)"1% = 10 мг/мл. 2% = 20 мг/мл. Врахуйте всі місця введення, зокрема шкірну інфільтрацію. Токсичність різних місцевих анестетиків додається. При змішуванні препаратів цей розрахунок непридатний."
                else "1% = 10 mg/mL. 2% = 20 mg/mL. Include skin infiltration and all injection sites. Toxicity is additive across agents. This calculation is not valid for mixed agents.") }
            item { OrthoListRow(R.drawable.ic_external,blockReferences[0].first){source(blockReferences[0].second)} }
        } else if (section == null) {
            item { Text(if(uk)"До блокади зафіксуйте нейроваскулярний статус. При загрозі ішемії не затримуйте відновлення кровоплину."
                else "Document neurovascular status before the block. Never delay reperfusion of a threatened limb.",
                color=MaterialTheme.colorScheme.error) }
            fun group(title: String, ids: List<Int>) {
                item(key="heading-${ids.first()}",contentType="heading") { OrthoSectionHeading(title) }
                items(ids.size,key={ "block-${ids[it]}" },contentType={ "topic" }) { offset ->
                    val i = ids[offset]
                    OrthoListRow(if(i==0) R.drawable.ic_exam else R.drawable.ic_library,pages[i].title,pages[i].area,
                        highlighted=i==0) { open(i) }
                }
            }
            group(if(uk)"Підготовка й седація" else "Preparation and sedation", listOf(0, KETAMINE_PAGE))
            group(if(uk)"Блокади за ділянкою" else "Blocks by region", listOf(1,2,3,4,5))
            group(if(uk)"Особливі ситуації та контроль" else "Special situations and review", listOf(6,7))
        } else {
            item { Text(section.area,style=MaterialTheme.typography.titleSmall,color=MaterialTheme.colorScheme.primary) }
            if (plates.isNotEmpty()) item(key="anatomy-$selected",contentType="anatomy") {
                BlockAtlas(plates,selected,uk,currentPlate) { currentPlate=it }
            }
            if (isKetamine) item(key="sedation-mode",contentType="mode") {
                FlowRow(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(6.dp)) {
                    val tabs = if(uk) listOf("Безпека","Дорослі","Діти","Дихальні шляхи")
                        else listOf("Safety","Adults","Children","Airway rescue")
                    tabs.forEachIndexed { tab,label ->
                        OrthoChoiceChip(tab == ketamineTab,{ ketamineTab=tab }) { Text(label) }
                    }
                }
                if (ketamineTab in 1..2) Text(
                    if(uk)"Лише після перевірки безпеки. Окремий лікар для седації, моніторинг, готовність до вентиляції. Звірте мг/кг, концентрацію та шлях введення."
                    else "Check safety first. Dedicated sedation clinician, monitoring and immediate ventilation capability. Verify mg/kg, concentration and route.",
                    style=MaterialTheme.typography.bodySmall,color=MaterialTheme.colorScheme.error)
            }
            if (isKetamine && ketamineTab in 1..2) item(key="sedation-check-$ketamineTab") {
                ArticleToolButton(if(ketamineTab==1) listOf("adult-iv","adult-im") else listOf("child-iv","child-im"),uk,source)
            }
            items(if(isKetamine) detail.size else section.parts.size,
                key={"section-$selected-${if(isKetamine) detail[it] else it}"},contentType={"instruction"}) { i ->
                val index = if (isKetamine) detail[i] else i
                val part=section.parts[index]
                OrthoCard {
                    Text(part.first,style=MaterialTheme.typography.titleMedium,
                        color=if(selected==pages.lastIndex || isKetamine && index==9) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary)
                    Text(part.second,style=MaterialTheme.typography.bodyMedium)
                    when {
                        selected==5 && index==2 -> ArticleToolButton(listOf("hip-adult"),uk,source)
                        selected==5 && index==3 -> ArticleToolButton(listOf("hip-child"),uk,source)
                        selected==pages.lastIndex && index==1 -> ArticleToolButton(listOf("last"),uk,source)
                        isKetamine && index==11 -> ArticleToolButton(listOf("pain"),uk,source)
                    }
                }
                if(isKetamine && index==7) {
                    Spacer(Modifier.height(10.dp))
                    SedationRanges(uk)
                }
            }
            item { OrthoSectionHeading(if(uk)"Джерела" else "References") }
            items(section.sources.size,contentType={"reference"}) { i ->
                val ref=blockReferences[section.sources[i]]
                OrthoListRow(R.drawable.ic_external,ref.first) { source(ref.second) }
            }
        }
    }
}
