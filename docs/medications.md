# Медикаменти / Medications · OrthoTrauma 1.3

[Дози й першоджерела / Regimens and references](medications/sources.md) · [Перевірки / Checks](https://github.com/famous37/orthotrauma-android/actions/workflows/interface-review.yml?query=branch%3Aeditorial%2F1.3-illustrated-guides)

[39 протоколів для дорослих / 39 adult pathways](medications/adult-pathways.md) · [152 уточнення до статей / Section references](operative-checks.md)

[362 схеми дозування та їхні джерела / Dose review and source types](medications/dose-review.md)

## Звірка карток / Medication review

На 1 січня 2027 року всі 152 картки (362 схеми) мають двомовні примітки з датою й предметом звірки. Дата стосується конкретного питання в картці. Перед клінічним застосуванням потрібна незалежна перевірка й звірка з місцевими інструкціями.

As of 1 January 2027, all 152 monographs (362 regimens) include a dated bilingual note describing the specific topics reviewed. Independent clinical review and local product checks remain outstanding.

### Протимікробні препарати / Antimicrobials

| Огляд / Review | Препарати / Medicines | Схеми / Regimens |
| --- | ---: | ---: |
| [Цефазолін / Cefazolin](cefazolin11n.md) | 1 | 11 |
| [Цефуроксим – лінезолід / Cefuroxime to linezolid](11n2a.md) | 15 | 76 |
| [Ципрофлоксацин – тейкопланін / Ciprofloxacin to teicoplanin](11n2b.md) | 16 | 33 |
| [Кандидоз, CDI та інфекції шкіри / Candida, CDI and skin infection](antifungal11n3.md) | 9 | 20 |
| **Разом / Total** | **41** | **140** |

### Інші групи / Other groups

| Огляд / Review | Препарати / Medicines | Схеми / Regimens |
| --- | ---: | ---: |
| [Невідкладна терапія / Emergency care](emergency11o.md) | 25 | 58 |
| [Кісткова тканина й профілактика / Bone and prevention](bone11p.md) | 25 | 47 |
| [Діабет і лікування у відділенні / Diabetes and ward](ward11q.md) | 15 | 17 |
| **Разом / Total** | **65** | **122** |

### Знеболення й допоміжна терапія / Analgesia and adjuncts

| Огляд / Review | Препарати / Medicines | Схеми / Regimens |
| --- | ---: | ---: |
| [Парацетамол і метамізол / Paracetamol and metamizole](nonopioid11m.md) | 2 | 8 |
| [Опіоїди / Opioids](opi11m.md) | 6 | 14 |
| [НПЗП / NSAIDs](nsaid11m.md) | 10 | 20 |
| [Ад’юванти та гастропротекція / Adjuncts and gastroprotection](adjuvants11m.md) | 7 | 10 |
| **Разом / Total** | **25** | **52** |

### Гемостаз та антикоагулянти / Haemostasis and anticoagulation

| Огляд / Review | Препарати / Medicines | Схеми / Regimens |
| --- | ---: | ---: |
| [Далтепарин / Dalteparin](medication-review-11.md) | 1 | 4 |
| [Варфарин і реверсія / Warfarin and reversal](reversal11.md) | 5 | 8 |
| [Прямі пероральні антикоагулянти / Direct oral anticoagulants](doac11.md) | 4 | 13 |
| [Інші парентеральні антикоагулянти / Other parenteral anticoagulants](inject11.md) | 5 | 13 |
| [Антиаґреґанти, гемостаз і тромболізис / Antiplatelets, haemostasis and thrombolysis](haemo11.md) | 6 | 10 |
| **Разом / Total** | **21** | **48** |

На картці розгорніть «Першоджерела». Дата стосується лише перелічених під нею питань. Після змін у тексті, схемах, посиланнях чи самій позначці повторно звірте змінену картку перед оновленням її контрольної суми в `qa/medicine-reviews11.json`. Формули поза карткою перевіряються окремо.

Open **References** on the card. The date applies only to the listed topics. Recheck changes to the text, regimens, references or note before updating the corresponding digest in `qa/medicine-reviews11.json`. Calculations outside the card have separate tests.

## Українською

### Новий випадок · робоча версія

1. У вкладці «Медикаменти» натисніть «Новий випадок». Укажіть одиницю віку, повний вік і масу в кг. За потреби розгорніть «Функція нирок», «Алергії на ліки» й «Поточні препарати». Підтвердьте дані.
2. Під час перегляду картки застосунок порівнює препарат зі списками випадку. Відкриття картки не додає його до списку. Застереження з джерелами охоплюють [вибрані взаємодії](../app/src/main/assets/meds/review.js). Відсутність застереження не засвідчує безпечности. Перед введенням окремо перевірте анамнез, склад, усі препарати, показання, дозу, шлях і час.
3. Для інфузії оберіть одиниці дози й маси препарату, уведіть загальну кількість речовини та кінцевий об’єм. За наявности звірте граничну дозу й швидкість помпи. Розрахунок не підбирає дози та не керує обладнанням.
4. Щоб почати роботу з іншим пацієнтом, оберіть «Керувати», «Завершити» й підтвердьте очищення. Вихід із розділу або перезавантаження також очищає випадок.

**Ортопедія і травма** відкривається з головного екрана або через кнопку з капсулою. У восьми групах доступно 63 із 86 протоколів довідника. Пошук у цьому розділі враховує українські й англійські назви препаратів, скорочення та синоніми. Щоб перейти безпосередньо до потрібного розділу, скористайтеся пошуком або виберіть групу.

| Розділ | Що знайдете |
|---|---|
| Кінцівки | Компартмент-синдром, артеріальна травма, вивихи коліна, ліктя та стегна, розрив ахіллового сухожилка, переломи проксимального відділу стегна включно з прихованими, відкритий перелом, переломи кісточок |
| Кисть | Укушена рана, гнійний теносиновіт, відкрите ушкодження сухожилка згинача, дистальний відділ променевої кістки та човноподібна кістка |
| Тромбоз | Окремі алгоритми при підозрі на ТГВ і ТЕЛА, лікування підтвердженої ВТЕ та профілактика при іммобілізації, після планового протезування кульші чи коліна й після перелому стегна, ГІТ |
| Відділення | Деколонізація носіїв S. aureus, нудота і блювання, делірій, закреп на тлі опіоїдів, анемія, вибір заліза, трансфузія, перший епізод, рецидив і фульмінантна CDI |
| Кістка | Переломи хребців, вторинна профілактика, завершення лікування деносумабом, хвороба Педжета |
| Суглоби | Септичний артрит, Лайм-артрит, Candida-артрит, гострий напад подагри, уратознижувальна терапія, гонартроз, коксартроз |
| Інфекції | Оцінка операційної рани, MRSA шкіри та м’яких тканин, DAIR, Candida-остеомієліт, MRSA при інфекції стопи, клостридійний міонекроз, некротизуючі інфекції, GAS, Vibrio, піоміозит, остеомієліт, спондилодисцит, гонококовий артрит, целюліт і профілактика рецидивів |
| Гострі стани | Розчавлення, тяжка гіперкаліємія та біль після травми м’яких тканин |

- Спробуйте «набряк литки», «холодна стопа», «біль у пахвині», «ТЕЛА» або «Апфель».
- У шкалах Wells, Apfel, 4Ts і TRiP(cast) потрібно відповісти на кожне запитання. За зміни даних попередній результат зникає. У стаціонарі та після тяжкої травми не виключайте ВТЕ за шкалою Wells.
- У протоколі можна відразу перейти до потрібної шкали, схеми чи препарату. Кнопка «До дозування» розташована під застереженнями. Щоб переглянути інші показання, відкрийте повну картку.
- У браузері збережіть протокол чи препарат у головному пошуку або в його картці. У розділі «Медикаменти» виберіть відповідну вкладку й натисніть «Обране». Браузер зберігає лише ідентифікатори закладок.
- У статтях про компартмент-синдром, травму артерій, переломи проксимального відділу стегна, кісточок, дистального відділу променевої та човноподібної кісток кнопка з капсулою веде до профільного протоколу.

**Діабет і стопа** відкривається з головного екрана або з розділу «Медикаменти». На одному екрані зібрано 11 протоколів для дорослих. Є окремі маршрути для виразки й розвантаження, інфекції м’яких тканин, додаткового покриття MRSA, остеомієліту, ішемії, стопи Шарко, профілактики рецидиву, болісної нейропатії, операції, гіпоглікемії та перших дій при кетоацидозі.

- У головному пошуку введіть «діабетична стопа», «Шарко», «DFO», «SGLT2» або назву препарату. На вкладці «Протоколи» можна вибрати групу й перейти до схем лікування. Фільтри препаратів і протоколів незалежні.
- Оцінка IWGDF/IDSA враховує місцеві прояви, глибину інфекції, підтверджене ураження кістки й системні ознаки. Невідомі дані не прирівнюються до норми. Підозра на сепсис чи загрозу кінцівці потребує негайної оцінки незалежно від результату.
- Для оцінки динаміки введіть площу тієї самої виразки на початку та через 4 тижні у см². Використовуйте однаковий метод. За погіршення дійте негайно.
- Дозування в картці інсуліну стосується конкретної стаціонарної схеми ДКА. Автоматичного розрахунку інсуліну немає.

[Клінічні рішення](clinical-decisions.md#uk) містять стислий виклад 27 статей. У застосунку кнопка з назвою протоколу відкриває алгоритм. Якщо препарат має кілька показань, перехід із протоколу показує лише дотичні схеми. Повна монографія відкривається окремо.

1. Оберіть протокол або знайдіть препарат українською чи англійською. Зірочка зберігає препарат або протокол.
2. Звірте показання, шлях введення, форму препарату, протипоказання, алергії, функцію нирок і печінки, попередні дози та супутні ліки.
3. На картках із кількома схемами доступний відбір за показанням або шляхом введення. Для вагової схеми виберіть одиниці віку, введіть повний вік і виміряну масу. За потреби вкажіть додаткові дані. Перевірте саме ту схему, за якою виконуєте розрахунок. Зміна вхідних даних скидає результат.
4. Звірте разові й добові обмеження та концентрацію. Для схем зі змінними дозами окремий калькулятор виконує арифметику за введеним призначенням. За відсутності відповідної схеми не переносіть дозу з іншої групи.

**Межі застосування.** До 2 років використовуйте дні 0–27 або повні місяці. У проміжку після 27-ї доби до повного місяця автоматичний розрахунок недоступний. Автоматичні неонатальні схеми вимагають підтвердження доношеності. Для недоношених дітей, межових випадків, діалізу, нестабільної функції нирок і схем із терапевтичним моніторингом потрібна індивідуальна оцінка. Немає автоматичної перевірки всіх взаємодій чи алергій. Перед клінічним використанням потрібні незалежна лікарська й фармацевтична рецензія та звірка з локальними протоколами. Схеми різних настанов не слід комбінувати.

## English

### New case · development version

1. In Medications choose New case, enter completed age, age unit and weight in kg. Optionally open Kidney function, Drug allergies and Current medicines. Confirm the details.
2. Viewing a drug card compares the medicine with the case lists without adding it. Alerts cover [selected interactions](../app/src/main/assets/meds/review.js) with references. The absence of an alert does not establish safety. Independently review history, ingredients, all medicines, indication, dose, route and timing.
3. For infusions select dose and drug mass units, then enter total drug amount and final volume. Check the dose limit and pump rate when available. This arithmetic tool neither selects the dose nor controls the equipment.
4. Before switching patients choose Manage, End case and confirm clearing. Leaving Medications or reloading the reader also clears the case.

**Orthopaedics & trauma** opens from Home or the capsule tab. Eight groups provide direct access to 63 of the 86 protocols. Search by diagnosis, medicine or synonym in either language.

| Group | Pathways |
|---|---|
| Limbs | Compartment syndrome, arterial injury, elbow, knee and hip dislocations, Achilles rupture, proximal femoral fracture including occult injury, open fractures and ankle fractures |
| Hand | Human and animal bites, flexor sheath infection, flexor tendon laceration, distal radius and scaphoid fractures |
| VTE | Suspected DVT, suspected PE, confirmed VTE treatment, HIT, immobilisation, elective hip or knee replacement and prophylaxis after hip fracture surgery |
| Ward | S. aureus decolonisation, nausea and vomiting, delirium, opioid constipation, anaemia, iron replacement, transfusion and initial, recurrent or fulminant CDI |
| Bone | Vertebral fractures, secondary prevention, denosumab discontinuation, Paget disease |
| Joints | Septic arthritis, Lyme arthritis, Candida arthritis, gout flare, urate lowering and osteoarthritis of the hip and knee |
| Infection | Surgical site assessment, MRSA skin infection, DAIR, Candida osteomyelitis, foot infection with MRSA, clostridial myonecrosis, necrotising infection, GAS, Vibrio, pyomyositis, osteomyelitis, spondylodiscitis, gonococcal arthritis, cellulitis and recurrence prevention |
| Acute care | Crush injury, severe hyperkalaemia and pain after soft tissue injury |

- Try “calf swelling”, “cold foot”, “groin pain”, “Wells PE” or “Apfel”.
- Both Wells scores, Apfel, 4Ts and TRiP(cast) require an answer to every question. Any change clears the result. Do not rule out VTE by a Wells score alone in hospital or after significant trauma.
- Follow links to the relevant score, diagram or regimen. “Jump to doses” appears below the safety warnings. Open the full drug monograph for other indications.
- In the browser, save a protocol or drug from Home search or its card. Open the corresponding tab under Medications and select Saved. The bookmark list stores only entry IDs.
- The capsule button in the compartment syndrome, limb arterial injury, proximal femur, ankle, distal radius and scaphoid fracture guides opens the corresponding protocol.

**Diabetes & foot care** opens from Home or Medications. Eleven adult pathways cover ulcer care and offloading, soft tissue infection, MRSA coverage, osteomyelitis, ischaemia, Charcot foot, recurrence prevention, painful neuropathy, perioperative care, hypoglycaemia and initial DKA management.

- Search Home in either language for a medicine, Charcot, DFO or SGLT2. Filter protocols by clinical group and jump to indication-specific regimens. Medicine and protocol filters are independent.
- IWGDF/IDSA grading uses clinical findings, depth, confirmed bone infection and systemic signs. Unknown findings are never counted as normal. Escalate suspected sepsis or a threatened limb regardless of the result.
- Compare the same ulcer in cm² at baseline and week 4 using the same method. Deterioration requires immediate review.
- The regular insulin card is limited to a monitored inpatient DKA regimen. There is no automatic insulin calculation.

[Clinical decisions](clinical-decisions.md#en) summarises all 27 guides. In the app the named protocol button opens the pathway. Following the drug link reveals the regimens for that indication. Open the full monograph for other indications.

1. Verify indication, formulation, route, allergies, organ function, previous doses and concurrent drugs.
2. Filter multi-regimen cards by indication or route. Select age units and enter completed age and measured weight. Enter any additional information the regimen needs. Confirm the intended regimen. Editing an input clears the previous result.
3. Check concentration, dose limits and cumulative exposure. For variable prescriptions, the arithmetic tool requires clinician-selected inputs. Do not extrapolate an unavailable regimen to another group.

**Scope.** Age in days covers days 0–27. Before age 2 use days or completed months. During the interval between day 27 and one completed month an automatic calculation is unavailable. Automated neonatal calculations require confirmation of term birth. Prematurity, borderline cases, dialysis, unstable kidney function and therapeutic drug monitoring require individual assessment. The module has no comprehensive allergy or drug interaction checker. Independent clinical and pharmacy review and reconciliation with local protocols are pending. Keep the dose and timing from the same guideline.

## Охоплення / Coverage

| Показник / Measure | Кількість / Count |
|---|---:|
| Препарати / Medicines | 152 |
| Схеми з джерелами / Sourced regimens | 362 |
| Протоколи / Protocols | 86 |
| Кроки / Steps | 521 |
| Інтерактивні схеми на основі ілюстрацій статей / Interactive diagrams adapted from existing guides | 12 |
| Прямі переходи з протоколів до препаратів / Protocol-to-drug links | 185 |
| Зв’язки схем із показаннями / Indication-specific regimen links | 222 |
| Схеми з додатковими межами віку чи маси / Additional regimen age or weight limits | 48 |
| Клінічні інструменти / Clinical tools | 18 |
| Вбудовані розрахунки за масою / Embedded weight rules | 87 |
| Арифметика за призначенням / Prescription arithmetic controls | 36 |

<a id="clinical-tools"></a>

## Нові клінічні алгоритми й інструменти / New clinical pathways and tools

[15 нових протоколів](medications/adult-pathways.md#uk-hit) містять 91 крок. Ще один крок уточнює межі застосування TRiP(cast). До покажчика додано 11 препаратів і 24 нові схеми. Дві спільні схеми профілактики після протезування замінено чотирма окремими для кульші й коліна.

The [15 new adult pathways](medications/adult-pathways.md#en-hit) add 91 steps. An additional step clarifies TRiP(cast) eligibility. There are 11 new medicines and a net increase of 26 regimens, including separate prophylaxis records for hip and knee replacement.

| Напрям / Group | Українська | English |
|---|---|---|
| Травма / Trauma | [Прихований перелом стегна](medications/adult-pathways.md#uk-occult-hip) · [Лікоть після вправлення](medications/adult-pathways.md#uk-elbow-reduction) · [Розрив ахіллового сухожилка](medications/adult-pathways.md#uk-achilles) | [Occult hip fracture](medications/adult-pathways.md#en-occult-hip) · [Post-reduction elbow stability](medications/adult-pathways.md#en-elbow-reduction) · [Achilles rupture](medications/adult-pathways.md#en-achilles) |
| ВТЕ / VTE | [Ендопротезування кульші](medications/adult-pathways.md#uk-tha-vte) · [Ендопротезування коліна](medications/adult-pathways.md#uk-tka-vte) · [Перелом стегна](medications/adult-pathways.md#uk-fragility-vte) · [ГІТ](medications/adult-pathways.md#uk-hit) | [Elective THA](medications/adult-pathways.md#en-tha-vte) · [Elective TKA](medications/adult-pathways.md#en-tka-vte) · [Hip fracture surgery](medications/adult-pathways.md#en-fragility-vte) · [HIT](medications/adult-pathways.md#en-hit) |
| Анемія / Anaemia | [До операції](medications/adult-pathways.md#uk-preop-iron) · [Вибір в/в заліза](medications/adult-pathways.md#uk-iv-iron) · [Трансфузія](medications/adult-pathways.md#uk-postop-hb) | [Preoperative workup](medications/adult-pathways.md#en-preop-iron) · [IV iron selection](medications/adult-pathways.md#en-iv-iron) · [Transfusion](medications/adult-pathways.md#en-postop-hb) |
| Інфекція / Infection | [Глибина інфекції рани](medications/adult-pathways.md#uk-incision) · [MRSA шкіри та м’яких тканин](medications/adult-pathways.md#uk-mrsa-skin) | [Wound depth](medications/adult-pathways.md#en-incision) · [MRSA skin and soft tissue infection](medications/adult-pathways.md#en-mrsa-skin) |
| C. difficile | [Перший епізод](medications/adult-pathways.md#uk-cdi-first) · [Рецидив](medications/adult-pathways.md#uk-cdi-recur) · [Фульмінантний коліт](medications/adult-pathways.md#uk-cdi-shock) | [Initial episode](medications/adult-pathways.md#en-cdi-first) · [Recurrence](medications/adult-pathways.md#en-cdi-recur) · [Fulminant colitis](medications/adult-pathways.md#en-cdi-shock) |

| Завдання / Decision | Перехід / Open | Межі / Scope |
|---|---|---|
| Іммобілізація / Immobilisation | [TRiP(cast)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7152815/) · [CASTING](https://pubmed.ncbi.nlm.nih.gov/38368901/) | Спочатку перевірка відповідності критеріям, далі 14 складових. Окремий висновок при вагітності, після пологів, попередній ВТЕ або тяжкій тромбофілії. / Eligibility precedes 14 scored items. Special populations receive a separate interpretation. |
| ГІТ / HIT | [4Ts · ASH](https://www.hematology.org/-/media/hematology/files/education/clinicians/guidelines-quality/documents/ash_vte_hit_pocketguide.pdf#page=2) | Варіант ASH з вікном 5–14 діб. Шкала оцінює передтестову ймовірність. / The ASH pocket guide variant uses days 5–14 for the typical timing category. It estimates pretest probability. |
| Перша інфузія / First infusion | [Ferinject](https://www.medicines.org.uk/emc/medicine/24167) · [Monofer](https://www.medicines.org.uk/emc/product/5676/smpc) | Hb 50–&lt;130 г/л, маса 50–300 кг. Лише новий курс у відібраних дорослих. Виведено мг Fe та об’єм препарату до розведення. / Hb in g/L, body weight in kg. Restricted to new courses in eligible adults. The mL field describes the concentrate before dilution. |

**Зміна параметрів.** Результат зникає відразу після редагування. Повернення до анкети після вибору «поза умовами» вимагає нового заповнення. Перехід з картки заліза підставляє тільки конкретну форму препарату. Рішення про інфузію, розведення й моніторинг залишаються окремими кроками.

**Editing data.** The result clears on input. Returning from the out-of-scope TRiP(cast) branch clears previous answers. Opening iron planning from a medicine selects only the formulation. Eligibility, dilution and monitoring require separate review.

## Скриншоти браузера / Browser screenshots

| Інструмент / Tool | UA · 412 px | UA · 320 px · 130% | EN · 844 px |
|---|---|---|---|
| TRiP(cast) | [Світла](medications/ortho-trip-uk-light.png) | [AMOLED](medications/ortho-trip-uk-amoled.png) | [Landscape · dark](medications/ortho-trip-en-dark.png) |
| 4Ts · ASH | [Світла](medications/ortho-hit-uk-light.png) | [AMOLED](medications/ortho-hit-uk-amoled.png) | [Landscape · dark](medications/ortho-hit-en-dark.png) |
| Перша інфузія заліза / First IV iron infusion | [Світла](medications/ortho-iron-uk-light.png) | [AMOLED](medications/ortho-iron-uk-amoled.png) | [Landscape · dark](medications/ortho-iron-en-dark.png) |

[Відбір схеми · 412 px](medications/ortho-dose-filter-uk-light.png) · [AMOLED · 320 px](medications/ortho-dose-filter-uk-amoled.png) · [Route selection · landscape](medications/ortho-dose-filter-en-dark.png)

**Відкритий перелом довгої кістки / Open long bone fracture**

![Первинна оцінка, тактика й контроль](medications/decision-390-uk.png)

![Initial assessment, management and reassessment](medications/decision-768-en.png)


| Ортопедія і травма / Orthopaedics & trauma | Тромбоз / Venous thromboembolism |
|---|---|
| ![Вибір групи](medications/ortho-triage-uk-light.png) | ![Підозра, лікування та профілактика](medications/ortho-clot-uk-light.png) |
| ![Шкала Wells для ТГВ](medications/ortho-wells-uk-light.png) | ![Лікувальна схема після підтвердження ВТЕ](medications/ortho-treatment-uk-light.png) |

[Тяжка гіперкаліємія після розчавлення](medications/ortho-hyperkalaemia-uk-light.png) · [Severe hyperkalaemia](medications/ortho-hyperkalaemia-en-dark.png)

[English · landscape](medications/ortho-triage-en-dark.png) · [AMOLED · 320 px · 130%](medications/ortho-clot-uk-amoled.png)

| Діабет і стопа / Diabetes & foot care | Інфекція / Foot infection |
|---|---|
| ![Вибір протоколу](medications/diabetes-hub-uk-light.png) | ![Невідкладні дії](medications/diabetes-infection-uk-light.png) |
| ![Оцінка тяжкости](medications/diabetes-grade-uk-light.png) | ![Схеми за тяжкістю](medications/diabetes-regimens-uk-light.png) |

[English · landscape · dark](medications/diabetes-hub-en-dark.png)

У прикладах використано змодельовані дані. Знімки Android доступні у [звіті про версію 138](internal-138.md).

The examples use fictional data. See the [build 138 report](internal-138.md) for Android emulator screenshots.

### Попередній інтерфейс / Earlier interface

| Світла / Light | Темна / Dark |
|---|---|
| ![Розрахунок](medications/uk-light-dose.png) | ![Weight calculation](medications/en-dark-dose.png) |
| ![Відкритий перелом](medications/uk-light-map.png) | ![Open fracture](medications/en-dark-map.png) |

[Список / List](medications/uk-light-list.png) · [AMOLED · 320 px · 130%](medications/uk-amoled-list.png)

## Відтворення перевірок / Reproduce checks

The [shared assets](../app/src/main/assets/meds) supply the same catalogue, arithmetic, reader and CSS to the standalone file, PWA and local Android reader. The Android reader serves the bundled files through WebViewAssetLoader and blocks network loads. Reference URLs require a separate browser and connectivity. Only the saved identifiers are persisted by the module.

Run from the repository root with Node 22, playwright-core and Chrome. Set CHROME_BIN when the browser is outside the default installation. Prepare the web engine as in the [interface workflow](../.github/workflows/interface-review.yml).

```sh
node qa/clinical-copy.cjs
node qa/decision-index.cjs --check
node qa/section-index.cjs --check
node qa/pathway-index.cjs --check
node qa/medications.cjs
node qa/medication-index.cjs --check
node qa/dose-review.cjs --check
(cd web && python3 assemble.py && node test.cjs dist/clinical.js)
python3 qa/verify-medication-bundle.py
node qa/medication-reader.cjs
node qa/dose-inputs.cjs
```

The data checks compare bilingual numeric tokens, routes, sources, article and protocol links, 147,456 TRiP(cast) combinations, 81 ASH 4Ts combinations, 1,168 Wells and Apfel combinations, 405 IWGDF/IDSA input combinations, 49,551 ulcer-area comparisons and 672 weight-band boundary cases. The offline reader checks 258 screens per configuration using the standalone HTML and local Android asset paths in Chrome. The input suite exercises each rule and band, with 112 examples per language. These checks cover arithmetic and user interaction. They cannot establish the clinical appropriateness of a prescription or replace physical device testing.

Regenerate the [review index](medications/sources.md) with `node qa/medication-index.cjs` after a reviewed change to the catalogue. Rebuild the clinical summary index with `node qa/decision-index.cjs` after edits to article summaries, sources or linked protocol titles. Use `node qa/section-index.cjs` and `node qa/pathway-index.cjs` to refresh the clinical additions and adult pathways. The zero-based `evidence` indices on individual sections identify sources for each new closing paragraph within that article.

## Перевірка версії 138 / Build 138 verification

[Android, браузер та клінічні статті / Android, browser and guides](internal-138.md) · [Chrome](https://github.com/famous37/orthotrauma-android/actions/runs/50632468085) · [Offline HTML](https://github.com/famous37/orthotrauma-android/actions/runs/50632468085/artifacts/17369270498)

## Архів перевірки / Previous verification

[5bdaf66](https://github.com/famous37/orthotrauma-android/commit/5bdaf66ec5ad84671e848d471ccb918c893205f5) · [Android + Chrome](https://github.com/famous37/orthotrauma-android/actions/runs/50628703714) · [Editorial checks](https://github.com/famous37/orthotrauma-android/actions/runs/50628702652) · [Offline HTML](https://github.com/famous37/orthotrauma-android/actions/runs/50628703714/artifacts/17367825229)

| Перевірка / Check | Результат / Result |
|---|---|
| Android JVM | 100/100 · 16 suites · 0 skipped |
| Android Lint | 0 errors · 118 warnings · 1 hint |
| Chrome | 258 screens in each of six configurations · local Android assets and offline HTML · UA light 412 × 915, UA AMOLED 320 × 680 at 130%, EN dark 844 × 390 |
| Статті / Articles | 27 bilingual guides · 320, 390, 768 and 1280 px |
| Модулі й дози / Modules and doses | 21 modules in both languages · 112 dose inputs per language · 672 boundary cases · 362 regimen fingerprints |

APK та AAB не створювалися. Перевірки не охоплювали емулятор чи фізичний Android-пристрій. [Аудит схем](medications/dose-review.md) описує джерела, розбіжності й межі клінічної перевірки.

No APK or AAB was produced. No emulator or physical Android device was used. The [dose review](medications/dose-review.md) documents the evidence and its limits. Independent clinical and pharmacy review is pending.

Завантажений із GitHub файл / Downloaded GitHub artifact · `OrthoTrauma-1.3.0-offline.html` · 10,445,163 bytes

SHA-256 `2b51f29665283de27a2cf962a87795d244eb7bc4afc64634734b9a9cfc87b558`
