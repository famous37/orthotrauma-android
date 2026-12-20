# OrthoTrauma 1.3 · Клінічна перевірка / Clinical review

20.12.2026 · [Перегляд 148 / Review 148](https://github.com/famous37/orthotrauma-android/commit/1a4962b0989d4ad5c76bcc8da289e87ea6c0d0e7) · [Точність розрахунку 149 / Precision update 149](https://github.com/famous37/orthotrauma-android/commit/09a09fa6581c55e9e5a7e12e52edc6032aa6e251)

[Збірка 150 / Build 150](https://github.com/famous37/orthotrauma-android/commit/6dfe8fd54f905eb2eba27ab6e6b8e4f4764836d7) зберігає клінічні дані й формули версії 149. Зміни стосуються повзунка шрифту та інструментів перевірки. / Clinical data and calculations are unchanged from 149. Build 150 updates the font slider and verification tools.

## Обсяг / Coverage

| Матеріал / Content | Перевірено / Reviewed | Зміни та контроль / Changes and checks |
|---|---:|---|
| [Клінічні статті / Guides](guides.md) | 27 | 254 розділи, 27 клінічних випадків, 108 швидких дій. Оновлено всі статті. / 254 sections, 27 cases, 108 quick actions. All articles revised. |
| [Ілюстрації / Figures](../OrthoTrauma-guides-all.html) | 71 + 55 | 274 анатомічні орієнтири, 691 пара підписів і фрагментів опису досліджень. / 274 landmarks, 691 paired figure and imaging-report fields. |
| [Класифікації / Classification atlas](atlas.md) | 17 | 51 крок, 75 результатів, 26 змінених пар тексту. / 51 steps, 75 outcomes, 26 revised text pairs. |
| [Невідкладні процедури / Emergency procedures](procedures.md) | 10 + 1 | Блокади, седація та контроль кровотечі. 15 схем на обох платформах. / Blocks, sedation and haemorrhage control with 15 diagrams on both platforms. |
| [Протоколи / Protocols](protocols.md) | 86 | 520 кроків, 184 зв’язки з препаратами. Переглянуто 778 пар, змінено 95 пар у 68 протоколах. / 520 steps, 184 drug links. Of 778 bilingual pairs, 95 changed in 68 protocols. |
| [Невідкладна допомога / Acute medicines](acute-medicines.md) | 60 | 145 схем / regimens |
| [Протиінфекційні засоби / Anti-infectives](anti-infectives.md) | 42 | 141 схема / regimens |
| [Інші препарати / Other medicines](other-medicines.md) | 50 | 76 схем / regimens |
| [Схеми з джерелами / Dose source map](../medications/dose-review.md) | 362 | Оновлено 140 із 152 карток. Змінено текст поля дози в 67 схемах 56 препаратів. / 140 of 152 monographs revised. Dose wording changed in 67 regimens across 56 medicines. |
| [Калькулятори / Calculators](calculators.md) | 21 + 18 | 87 правил розрахунку за масою для 48 препаратів, 32 вагові діапазони, 36 ручних розрахунків. / 87 weight rules across 48 medicines, 32 weight bands and 36 manual calculator links. |

## Де зміни впливають на рішення

- **Перфузія і компартмент-синдром.** Непропорційний біль та біль при пасивному розтягненні є окремими сигналами небезпеки. В уточненнях щодо дитячого ліктя розділено відсутність пульсу і порушення перфузії. [Статті й настанови](guides.md)
- **Еноксапарин.** Для лікування гострого ТГВ у дорослих з переходом на варфарин потрібно ввести абсолютний CrCl у мл/хв. За значення нижче 15 розрахунок блокується. Граничні значення 15 і 30 перевірені окремо. Нестабільна функція нирок і діаліз виключають цю схему. Окремо звірено нейроаксіальні інтервали з [інструкцією Lovenox](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59) та [ASRA](https://rapm.bmj.com/content/early/2025/09/16/rapm-2024-105766).
- **Антибіотики.** При CrCl від 10 до <11 мл/хв таблиця [UCSF](https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis) та [інструкція цефепіму](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=57517a0e-ec1b-4605-a7cc-7e3801158ec9) дають різні підтримувальні дози для тяжкої інфекції. Розбіжність винесено в картку. Для дитячих розрахунків [цефалексину](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2506895d-f3e0-4be9-95cb-7a6fd44de46d) додано умову нормальної функції нирок.
- **Діти.** Для апіксабану зіставлено вік у днях із днем курсу після початкової антикоагуляції. Де відомі лише повні місяці, потрібно звірити точну дату народження. Це стосується й порога 6 тижнів для АКДП. [Перевірки калькуляторів](calculators.md)
- **Сказ.** Уточнено значення попередньої вакцинації та документованої серологічної відповіді за імуносупресії. Рекомендації CDC і ВООЗ викладено окремо. [CDC Yellow Book](https://www.cdc.gov/yellow-book/hcp/travelers-with-additional-considerations/immunocompromised-travelers.html)
- **Лідокаїн і LAST.** Розділено межі для інфільтрації та блокад. Уточнено строгі межі ASRA і правила повторних болюсів під час зупинки кровообігу. У збірці 149 виправлено два виявлені випадки заниження залишку на 1 мг через округлення. [Методика й джерела](procedures.md)

## Clinical decisions affected

- **Limb assessment.** Pain out of proportion and pain on passive stretch each trigger urgent assessment. The paediatric elbow guide distinguishes pulselessness from impaired perfusion.
- **Enoxaparin.** Adult DVT treatment with warfarin overlap requires absolute CrCl in mL/min. The calculation is unavailable below 15. The interval changes at 30. Patients on dialysis or with unstable renal function require another plan. Updated neuraxial removal and postoperative restart intervals are linked to the US label and ASRA.
- **Antibiotics.** The cefepime monograph highlights different severe-infection maintenance schedules at CrCl 10 to <11 mL/min in the UCSF table and US label. Both paediatric cephalexin weight calculations specify normal renal function.
- **Children.** Apixaban treatment day is checked against postnatal age and the initial anticoagulation period. Where only completed months are known, confirm exact age. This also applies to the six-week DTaP threshold.
- **Rabies.** Prior immunisation, documented response and subsequent immune decline determine post-exposure management. CDC and WHO guidance remain distinct.
- **Lidocaine and LAST.** Infiltration and block ceilings are separate. Strict ASRA thresholds and RCUK arrest bolus limits are explicit. Build 149 corrects two observed cases of a 1 mg underestimate caused by binary floating point.

## Межі перевірки / Limitations

Це редакційна й програмна перевірка внутрішньої тестової версії. У каталозі препаратів і протоколів 414 різних адрес джерел. Число адрес не означає стільки ж незалежно вивчених повних публікацій. Частина текстів була доступна за індексованими уривками або рівнозначними таблицями. Повторної інтерпретації первинних діягностичних зображень, звірки з усіма торговими формами в Україні й незалежного затвердження хірургом та клінічним фармацевтом не проводили. Перед впровадженням потрібна фахова перевірка локальних протоколів, вікових меж, концентрацій, протипоказань і функції органів.

This is an editorial and software review of an internal test build. The drug and protocol catalogue contains 414 distinct source URLs. Some references were available only as indexed passages or equivalent tables. Full-text access to every publication, reinterpretation of original diagnostic images, verification against every locally marketed preparation and independent clinical or pharmacy sign-off were outside this review. Local protocols, formulations, eligibility, contraindications and organ function require professional confirmation before deployment.

[Каталог / Catalogue](../../app/src/main/assets/meds/catalog.js) · [Формули / Formulae](../../app/src/main/assets/meds/math.js) · [Перевірка доз / Dose checks](../../qa/calc-dose-audit.cjs) · [Перевірка процедур / Procedure checks](../../qa/clinical-integration-149.cjs)
