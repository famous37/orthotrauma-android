// Each group is one published case, not an inferred pairing. Coordinates are
// percentages of the uncropped source frame; they never depend on screen size.
globalThis.orthoRadCases=[
 ['shoulder','Плечовий суглоб','Shoulder',[
  ['Еталонні співвідношення','Alignment reference','normal_shoulder_ap'],
  ['Задній вивих плеча','Posterior shoulder dislocation','shoulder'],
  ['Перелом проксимального відділу плечової кістки','Proximal humeral fracture','ph_ct'],
  ['Фіксація двома пластинами','Dual-plate fixation','ph_fix'],
  ['Остеонекроз головки після фіксації','Humeral head osteonecrosis after fixation','ph_avn'],
  ['Зміщений перелом ключиці','Displaced clavicular fracture','clav_left'],
  ['Інтрамедулярна фіксація ключиці','Intramedullary clavicular fixation','clav_fixed'],
  ['Дистальна третина діафіза плечової кістки','Distal third humeral shaft fracture','shaft_in','shaft_out']
 ]],
 ['elbow','Лікоть','Elbow',[
  ['Лікоть дорослого · норма','Normal adult elbow','normal_elbow_ap','normal_elbow_lat'],
  ['Перелом ліктьового відростка','Olecranon fracture','ole_fracture','ole_wire','ole_follow'],
  ['Накісткова фіксація ліктьового відростка','Olecranon plate fixation','ole_plate'],
  ['Надвиростковий перелом у дитини','Paediatric supracondylar fracture','elbow']
 ]],
 ['wrist','Зап’ясток і кисть','Wrist and hand',[
  ['Зап’ясток дорослого · норма','Normal adult wrist','normal_wrist_pa','normal_wrist_lat'],
  ['Перелом Коллеса','Colles fracture','radius'],
  ['Прихований перелом човноподібної кістки','Subtle scaphoid fracture','scaph_ap','scaph_late'],
  ['Перелом перешийка човноподібної кістки','Scaphoid waist fracture','scaph_arrow'],
  ['Перелом Беннетта','Bennett fracture','ben_base'],
  ['Фіксація основи першої п’ясткової кістки','First metacarpal base fixation','ben_pins','ben_check']
 ]],
 ['hip','Таз і стегно','Pelvis and hip',[
  ['Перелом шийки стегнової кістки','Femoral neck fracture','neck_ap','neck_ct','neck_fix'],
  ['Черезвертлюговий перелом','Pertrochanteric fracture','troch_ap','troch_body','troch_ct'],
  ['Діястаз лобкового симфізу','Pubic symphysis diastasis','pelvis']
 ]],
 ['knee','Коліно','Knee',[
  ['Перелом бічного плато великогомілкової кістки','Lateral tibial plateau fracture','plat_ct','plat_fix'],
  ['Багатоуламковий перелом плато','Comminuted plateau fracture','plat_map'],
  ['Ушкодження підколінної артерії','Popliteal artery injury','popliteal']
 ]],
 ['ankle','Гомілковостопний суглоб і стопа','Ankle and foot',[
  ['Співвідношення у вилці суглоба','Ankle mortise alignment','normal_ankle_mortise'],
  ['Перелом малогомілкової кістки','Fibular fracture','ankle'],
  ['Внутрішньосуглобовий перелом п’яткової кістки','Intra-articular calcaneal fracture','calc_in','calc_out']
 ]],
 ['spine','Хребет','Spine',[
  ['Переломовивих C6–C7','C6–C7 fracture-dislocation','cervical']
 ]]
];
globalThis.orthoRadFrames={
// Modality, short series label and switchable targets, all in the original orientation.
 shoulder:['XR + CT','Знимок і КТ','Radiograph and CT',[28.6,57,'Головка плечової кістки на КТ','Humeral head on CT'],[79,49,'Головка на прямому знимку','Head on frontal view']],
 ph_ct:['XR + CT','Первинне дослідження','Initial imaging',[40,42,'Головка та горбки на реконструкції','Head and tuberosities on reconstruction']],
 ph_fix:['FL','Контроль фіксації','Fixation check',[30,30,'Гвинти в головці','Head screws'],[69,60,'Додаткова пластина','Supplementary plate']],
 ph_avn:['XR','Пізнє ускладнення','Late complication',[90,25,'Контур головки на останньому знимку','Head contour on final view']],
 clav_left:['XR','Ліва ключиця','Left clavicle',[49,28,'Проміжний уламок','Intermediate fragment'],[65,39,'Бічний уламок','Lateral fragment']],
 clav_fixed:['XR','Після фіксації','After fixation',[52,41,'Внутрішньокістковий фіксатор','Intramedullary device']],
 shaft_in:['XR','До операції','Preoperative',[14,50,'Кутове зміщення','Angulation'],[72,70,'Зміщення за шириною','Translation']],
 shaft_out:['XR','Через 2 доби','Day 2',[13,87,'Дистальний кінець пластини','Distal plate end'],[73,58,'Гвинти діафіза','Shaft screws']],
 ole_fracture:['XR','До операції','Preoperative',[35,60,'Зміщений ліктьовий відросток','Displaced olecranon']],
 ole_wire:['XR','Після фіксації','After fixation',[24,62,'Спиці на бічній проєкції','Pins on lateral view'],[71,60,'Перехрест дроту','Wire crossover']],
 ole_follow:['XR','3 міс. і 1 рік','3 months and 1 year',[28,62,'Конструкція через 3 місяці','Implants at 3 months'],[72,68,'Після вилучення конструкції','After implant removal']],
 ole_plate:['XR','Після фіксації','After fixation',[70,76,'Пластина на ліктьовій кістці','Ulnar plate']],
 elbow:['XR','Бічна проєкція','Lateral view',[45,42,'Зона перелому','Fracture site'],[72,56,'Ліктьовий відросток','Olecranon']],
 radius:['XR','Три проєкції','Three views',[55,54,'Тильний нахил дистального фраґмента','Dorsal angulation of distal fragment'],[16,54,'Дистальний відділ променевої кістки','Distal radius']],
 scaph_ap:['XR','Перший знимок','Initial view',[42,58,'Перешийок човноподібної кістки','Scaphoid waist'],[54,43,'Головчаста кістка','Capitate']],
 scaph_late:['XR','Через 12 днів','After 12 days',[39,61,'Виразна лінія перелому','More conspicuous fracture line']],
 scaph_arrow:['XR','Прицільний знимок','Dedicated view',[46,36,'Щілина перелому','Fracture gap']],
 ben_base:['XR','Основа першої п’ясткової кістки','First metacarpal base',[45,65,'Внутрішньосуглобовий перелом','Intra-articular fracture']],
 ben_pins:['FL','Під час операції','Intraoperative',[32,56,'Перехрест спиць у проєкції','Projected wire crossing']],
 ben_check:['XR','Контрольний знимок','Follow-up',[31,73,'Спиці під пов’язкою','Pins under the dressing']],
 neck_ap:['XR','До операції','Preoperative',[22,38,'Перехід головки в шийку','Head–neck junction'],[65,43,'Друга проєкція','Second projection']],
 neck_ct:['CT','Корональна КТ','Coronal CT',[43,41,'Переривання кортикального контуру','Cortical interruption']],
 neck_fix:['XR','Після фіксації','After fixation',[30,29,'Фіксатори в шийці','Pins across the neck'],[81,20,'Кінці фіксаторів у головці','Pin tips in the head']],
 troch_ap:['XR','Оглядовий знимок','Pelvic view',[17,51,'Ділянка правих вертлюгів','Right trochanteric region']],
 troch_body:['XR','Прицільні знимки','Additional views',[23,48,'Лінія перелому між вертлюгами','Intertrochanteric fracture line']],
 troch_ct:['CT','Корональна КТ','Coronal CT',[38,53,'Щілина перелому','Fracture gap'],[49,69,'Малий вертлюг','Lesser trochanter']],
 pelvis:['XR','Пряма проєкція','AP view',[49,89,'Розходження лобкових кісток','Separation of pubic bones']],
 plat_ct:['XR + CT','До операції','Preoperative',[33,56,'Бічне плато','Lateral plateau'],[82,78,'Лінія перелому на аксійному зрізі','Fracture line on axial CT']],
 plat_fix:['FL','Після фіксації','After fixation',[30,42,'Субхондральна опора','Subchondral support'],[84,64,'Бічна пластина','Lateral plate']],
 plat_map:['XR + CT','КТ та знимок','CT and radiograph',[40,37,'Уламки бічного плато','Lateral plateau fragments']],
 popliteal:['CTA','КТ-ангіографія','CT angiography',[76,65,'Обрив контрастування праворуч на зображенні','Contrast cut-off on the right of the image'],[21,64,'Неперервний хід судини для порівняння','Continuous vessel for comparison']],
 ankle:['XR','Пряма проєкція','Frontal view',[59,56,'Коса лінія перелому','Oblique fracture line'],[76,68,'Верхівка присередньої кісточки','Medial malleolar tip']],
 calc_in:['XR + CT','До операції','Preoperative',[18,42,'Задня суглобова фасетка','Posterior facet'],[82,45,'Суглобова поверхня на КТ','Articular surface on CT']],
 calc_out:['XR + CT','Після фіксації','After fixation',[15,55,'Фіксація п’яткової кістки','Calcaneal fixation'],[84,46,'Суглобова поверхня на КТ','Articular surface on CT']],
 cervical:['CT','Саґітальна КТ','Sagittal CT',[23,61,'Зміщення на рівні C6–C7','Translation at C6–C7']]
};
