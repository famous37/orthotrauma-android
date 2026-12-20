package com.drshlemko.orthotrauma

import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp

internal data class BlockPlate(val image: Int, val title: String, val legend: String, val path: String, val child: String)

internal fun blockPlates(topic: Int, uk: Boolean): List<BlockPlate> {
    fun t(a: String, b: String) = if (uk) a else b
    return when (topic) {
        1 -> listOf(
            BlockPlate(R.drawable.block_digit, t("Палець • тил кисти","Digit • dorsal view"),
                t("1  П’ястково-фаланговий суглоб\n2  Проксимальна фаланга\n3  Перший вхід збоку\n4  Вхід з протилежного боку",
                  "1  MCP joint\n2  Proximal phalanx\n3  First dorsolateral entry\n4  Opposite entry"),
                t("Покладіть кисть долонею донизу. Знайдіть суглоб і обидва краї основи пальця. Пунктир показує рівень зрізу на наступній схемі. Вводьте голку з тилу одразу дистальніше суглоба окремо з кожного боку.",
                  "Rest the hand palm down. Identify the joint and both edges of the finger base. The dashed line marks the next cross-section. Enter dorsally just distal to the joint, separately on each side."),
                t("Перевірте перфузію. Для дитини, яка може тримати кисть нерухомо, PCH описує голку 25 G. Якщо набряк приховує орієнтири, змініть план.",
                  "Check perfusion. PCH describes a 25 G needle for a cooperative child. Change the plan if swelling obscures the landmarks.")),
            BlockPlate(R.drawable.block_digit_section, t("Палець • поперечний зріз","Digit • cross-section"),
                t("1  Напрямок з тилу до долоні\n2  Фаланга\n3  Пальцевий нерв біля артерії\n4  Кінчик поза судинно-нервовим пучком",
                  "1  Dorsal to palmar path\n2  Phalanx\n3  Digital nerve beside artery\n4  Tip outside the neurovascular bundle"),
                t("Тильна поверхня вгорі. Ведіть голку вздовж бічної поверхні фаланги до підшкірного шару біля долонної шкіри. Зупиніться до проколу шкіри. Після негативної аспірації вводьте повільно під час виведення. Повторіть з іншого боку.",
                  "Dorsum above. Pass alongside the phalanx to the subcutaneous plane near the palmar skin. Stop short of the skin. Aspirate and, if negative, inject slowly on withdrawal. Repeat on the other side."),
                t("Глибину задає товщина пальця. За опору, парестезії, сильного болю чи збліднення тканин негайно припиніть ін’єкцію.",
                  "Depth depends on finger thickness. Stop injection immediately for resistance, paraesthesia, severe pain or blanching."))
        )
        2 -> listOf(
            BlockPlate(R.drawable.block_wrist, t("Зап’ясток • тильні орієнтири","Wrist • dorsal landmarks"),
                t("1  Променева кістка\n2  Тильна сходинка перелому\n3  Вхід проксимальніше перелому\n4  Напрямок до гематоми",
                  "1  Radius\n2  Dorsal fracture step\n3  Entry proximal to fracture\n4  Path towards haematoma"),
                t("Передпліччя в пронації. Зіставте сходинку зі знімками. У дорослого для цього варіанта вхід приблизно на 1 см проксимальніше перелому. Оберіть безпечний проміжок між сухожилками розгиначів.",
                  "Pronate the forearm. Match the step to imaging. For this adult pattern enter about 1 cm proximal to the fracture. Select a safe interval between extensor tendons."),
                t("Спершу відрізніть метафізарний перелом від ушкодження фізи. Окрему дитячу схему дивіться на кроці 3.",
                  "Distinguish a metaphyseal fracture from physeal injury first. See step 3 for a paediatric example.")),
            BlockPlate(R.drawable.block_radius, t("Дорослі • поздовжній зріз","Adults • longitudinal view"),
                t("1  Тильний вхід\n2  Близько 30° до шкіри\n3  Кінчик у гематомі\n4  Дефект кортикального шару",
                  "1  Dorsal entry\n2  About 30° to skin\n3  Tip in haematoma\n4  Cortical break"),
                t("Дистальний напрямок праворуч. Ведіть кінчик до гематоми над кортикальною сходинкою. Поєднайте ознаки на зображенні з аспірацією. За сумніву, відсутности очікуваного аспірату або вільного потоку крови зупиніться й уточніть положення.",
                  "Distal is to the right. Aim for the haematoma at the cortical break. Correlate imaging with aspiration. Stop and recheck if uncertain, if the expected aspirate is absent or if blood flows freely."),
                t("Не переносьте дорослий кут, відстань від перелому чи об’єм на дитину.",
                  "Do not extrapolate this adult angle, entry distance or volume to children.")),
            BlockPlate(R.drawable.block_radius_child, t("Діти • метафіз і зона росту","Children • metaphysis and physis"),
                t("1  Вхід під УЗ-контролем\n2  Кінчик у гематомі метафіза\n3  Відкрита зона росту\n4  Епіфіз",
                  "1  Ultrasound-guided entry\n2  Tip in metaphyseal haematoma\n3  Open physis\n4  Epiphysis"),
                t("Лінійний датчик поздовжньо з тилу. Намітьте шлях від проксимального краю датчика в його площині. Перевірте глибину до гематоми на екрані. Зупиніться в гематомі, уникайте фізи, суглоба й сухожилків.",
                  "Align the linear probe longitudinally on the dorsum. Plan an in-plane path from its proximal edge. Check the depth on screen. Stop in the haematoma, avoiding the physis, joint and tendons."),
                t("Це приклад закритого метафізарного перелому. Якщо не видно кінчика або дитина рухається, зупиніться. При підозрі на ушкодження фізи потрібен окремий ортопедичний план.",
                  "Example of a closed metaphyseal fracture. Stop if the tip disappears or the child moves. Suspected physeal injury requires a separate orthopaedic plan."))
        )
        3 -> listOf(
            BlockPlate(R.drawable.block_shoulder, t("Плече • латеральний вхід","Shoulder • lateral entry"),
                t("1  Латеральний край акроміона\n2  Близько 2 см донизу в дорослого\n3  Западина в місці входу\n4  Головка, зміщена допереду й донизу",
                  "1  Lateral acromial edge\n2  About 2 cm below in adults\n3  Hollow at entry site\n4  Anteroinferiorly displaced head"),
                t("Ліве плече спереду. Лише для підтвердженого переднього вивиху в дорослого. Визначте латеральний край акроміона та западину під ним. Позначена відстань стосується шкіри, а глибину визначають окремо.",
                  "Left shoulder, anterior view. Confirm adult anterior dislocation. Palpate the lateral acromial edge and depression below it. The distance shown is a skin landmark. Determine depth separately."),
                t("При першому травматичному вивиху зробіть знімки, виключіть ушкодження проксимальної фізи. Перевірте пахвовий нерв до й після вправлення.",
                  "Image a first traumatic dislocation and exclude proximal physeal injury. Check axillary nerve function before and after reduction.")),
            BlockPlate(R.drawable.block_joint, t("Дорослі • суглобова порожнина","Adults • joint cavity"),
                t("1  Акроміон\n2  Голка крізь дельтоподібний м’яз\n3  Суглобова порожнина навпроти западини\n4  Проєкція зміщеної головки",
                  "1  Acromion\n2  Needle through deltoid\n3  Joint cavity opposite glenoid\n4  Displaced head in projection"),
                t("З латерального боку ведіть голку медіяльно й трохи донизу з аспірацією. Ціль — порожнина суглоба. Зупиніться після підтвердження внутрішньосуглобового положення. За сумніву візуалізуйте кінчик під УЗД до введення препарату.",
                  "Advance medially and slightly inferiorly from the lateral side with aspiration. Stop on confirming an intra-articular position. If uncertain, localise the tip with ultrasound before injecting."),
                t("Дорослий доступ і об’єм тут не застосовуйте. Метод знеболення визначає педіятрична команда з урахуванням знімків і потреби в седації.",
                  "Do not apply this adult route or volume. Choose analgesia and assess sedation needs with the paediatric team after imaging."))
        )
        4 -> listOf(
            BlockPlate(R.drawable.block_median, t("Серединний нерв","Median nerve"),
                t("1  Поверхневий згинач пальців\n2  Серединний нерв\n3  Глибокий згинач пальців\n4  Кінчик поза нервом",
                  "1  Flexor digitorum superficialis\n2  Median nerve\n3  Flexor digitorum profundus\n4  Extraneural tip"),
                t("Права рука долонею догори. Ведіть датчик від зап’ястка проксимально до появи нерва між згиначами. Після доплера оберіть вільний шлях у площині датчика. Тут показано вхід із променевого боку. Кінчик має залишатися біля зовнішнього краю нерва.",
                  "Right palm up. Scan proximally from the wrist until the nerve lies between the flexors. Use Doppler to choose an unobstructed in-plane route. Radial entry is shown. Stop adjacent to the outer nerve margin."),
                t("PCH описує під УЗД шлях з ліктьового боку до променевого. Виміряйте глибину до краю нерва. При репозиції ізольованого блоку серединного нерва може бути недостатньо.",
                  "PCH describes an ultrasound-guided ulnar-to-radial path. Measure the depth to the nerve margin. A median block alone may be inadequate for manipulation.")),
            BlockPlate(R.drawable.block_ulnar, t("Ліктьовий нерв","Ulnar nerve"),
                t("1  Ліктьовий згинач зап’ястка\n2  Ліктьовий нерв\n3  Ліктьова артерія\n4  Кінчик поза нервом",
                  "1  Flexor carpi ulnaris\n2  Ulnar nerve\n3  Ulnar artery\n4  Extraneural tip"),
                t("Знайдіть артерію з доплером. Ведіть датчик проксимально до розходження нерва й артерії. Вхід з ліктьового краю датчика, у його площині. Зупиніться поруч з нервом під ліктьовим згиначем зап’ястка, до судини.",
                  "Identify the artery with Doppler. Scan proximally until nerve and artery separate. Enter in plane at the ulnar edge. Stop beside the nerve deep to flexor carpi ulnaris, short of the vessel."),
                t("У дитини простежте нерв і судини на всьому шляху. Якщо безпечного проміжку немає, змініть рівень сканування або спосіб знеболення.",
                  "Trace the nerve and vessels throughout the planned route. If no safe window exists, change scan level or analgesic technique.")),
            BlockPlate(R.drawable.block_radial, t("Поверхнева гілка променевого нерва","Superficial radial nerve"),
                t("1  Плечопроменевий м’яз\n2  Поверхнева гілка\n3  Променева артерія\n4  Кінчик поза нервом",
                  "1  Brachioradialis\n2  Superficial radial branch\n3  Radial artery\n4  Extraneural tip"),
                t("Середня третина передпліччя. Знайдіть нерв під плечопроменевим м’язом латеральніше від артерії. Оберіть зріз із чітким розділенням структур. Ведіть голку з променевого боку в площині датчика. Підтвердьте поширення навколо нерва без його набряку.",
                  "At mid-forearm find the branch deep to brachioradialis, lateral to the artery. Select a level with clear separation. Enter in plane from the radial edge. Confirm spread beside the nerve without nerve swelling."),
                t("Лише за чіткої візуалізації й наявности педіятричного протоколу. Ця гілка забезпечує чутливість шкіри. Для глибокої маніпуляції на зап’ястку потрібне додаткове знеболення.",
                  "Use only with a clear view and a paediatric protocol. This is a cutaneous branch. Deep wrist manipulation requires additional analgesia."))
        )
        5 -> listOf(
            BlockPlate(R.drawable.block_hip, t("Пахвинна ділянка • орієнтири","Groin • surface landmarks"),
                t("1  Передня верхня клубова ость\n2  Лобковий горбок\n3  Датчик нижче пахвинної зв’язки\n4  Вхід з латерального краю датчика",
                  "1  Anterior superior iliac spine\n2  Pubic tubercle\n3  Probe below inguinal ligament\n4  Lateral probe edge entry"),
                t("Праве стегно, пацієнт на спині. Покладіть датчик поперечно. Знайдіть артерію, вену та нерв. Зліва на схемі латеральний бік. Перевірте судини доплером. Намітьте шлях від латерального краю до клубової фасції.",
                  "Right hip, supine. Scan transversely. Identify artery, vein and nerve. Lateral is on the left. Check vessels with Doppler. Plan the path from the lateral edge towards fascia iliaca."),
                t("Зафіксуйте положення кінцівки без зусилля. Перевірте глибину фасції та розташування судин на власному УЗ-зрізі дитини.",
                  "Support the limb without force. Determine fascial depth and vessel position on the child's own scan.")),
            BlockPlate(R.drawable.block_iliaca, t("Клубова фасція • цільовий шар","Fascia iliaca • target plane"),
                t("1  Клубова фасція\n2  Клубовий м’яз\n3  Стегновий нерв\n4  Кінчик під фасцією латеральніше нерва",
                  "1  Fascia iliaca\n2  Iliacus\n3  Femoral nerve\n4  Tip under fascia, lateral to nerve"),
                t("Ведіть голку в площині датчика зліва направо на схемі. Зупиніться між фасцією і м’язом. Підтвердьте відшарування фасції пробним введенням фізрозчину. При набуханні м’яза, опорі чи втраті кінчика зупиніться й перевірте положення.",
                  "Advance in plane, left to right on this diagram. Stop between fascia and muscle. Confirm fascial lift with a saline test. Stop and recheck for muscle swelling, resistance or loss of tip view."),
                t("Критерій глибини — розділення шарів під УЗД. Відстань до нерва індивідуальна. Виберіть дитячу схему за віком і масою нижче.",
                  "Depth is confirmed by visible plane separation. Nerve distance is individual. Use the paediatric age and weight pathway below."))
        )
        else -> emptyList()
    }
}

@Composable
internal fun BlockAtlas(plates: List<BlockPlate>, topic: Int, uk: Boolean, current: Int, choose: (Int) -> Unit) {
    var zoom by rememberSaveable(topic) { mutableStateOf(false) }
    val plate = plates[current]
    val painter = painterResource(plate.image)
    val action = if (uk) "Збільшити схему" else "Enlarge diagram"
    OrthoCard {
        Row(Modifier.fillMaxWidth(),horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            plates.indices.forEach { step ->
                val label = (if (topic == 4) { if (uk) "Нерв" else "Nerve" }
                    else if (uk) "Крок" else "Step") + " " + (step + 1)
                val active = step == current
                FilledTonalButton(onClick = { choose(step) },
                    modifier = Modifier.weight(1f).heightIn(min=48.dp).semantics { selected = active },
                    contentPadding = PaddingValues(4.dp),
                    colors = ButtonDefaults.filledTonalButtonColors(
                        containerColor = if (active) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant,
                        contentColor = if (active) MaterialTheme.colorScheme.onPrimary else MaterialTheme.colorScheme.onSurfaceVariant)) {
                    Text(label)
                }
            }
        }
        Text(plate.title,style=MaterialTheme.typography.titleMedium,color=MaterialTheme.colorScheme.primary)
        Image(painter, plate.title, Modifier.fillMaxWidth().aspectRatio(1.6f)
            .clip(RoundedCornerShape(12.dp)).clickable(role = Role.Button, onClickLabel = action) { zoom = true })
        Text(plate.legend,style=MaterialTheme.typography.bodyMedium)
        Text(plate.path,style=MaterialTheme.typography.bodyMedium)
        Text(if(uk) "Діти" else "Children",style=MaterialTheme.typography.titleSmall,color=MaterialTheme.colorScheme.primary)
        Text(plate.child,style=MaterialTheme.typography.bodyMedium)
        Text(if (uk) "Схема без масштабу. Торкніться, щоб збільшити." else "Not to scale. Tap to enlarge.",
            style=MaterialTheme.typography.bodySmall,color=MaterialTheme.colorScheme.onSurfaceVariant)
    }
    if (zoom) BlockViewer(painter, plate.title, uk, plate.image) { zoom = false }
}
