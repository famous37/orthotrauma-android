# Медикаменти / Medications · OrthoTrauma 1.3

[Дози й першоджерела / Regimens and references](medications/sources.md) · [Android та браузер / Android and browser](https://github.com/famous37/orthotrauma-android/actions/runs/50604086503) · [Перевірка статей / Guide checks](https://github.com/famous37/orthotrauma-android/actions/runs/50604086517)

## Українською

Тестовий розділ для лікаря. Кнопка з капсулою відкриває довідник. Зі статті можна перейти до пов’язаного протоколу. У протоколі відображаються переходи до окремих схем за показаннями. Повна картка доступна окремо.

1. Оберіть протокол або знайдіть препарат українською чи англійською. Зірочка зберігає препарат або протокол.
2. Звірте показання, шлях введення, форму препарату, протипоказання, алергії, функцію нирок і печінки, попередні дози та супутні ліки.
3. Для вагової схеми виберіть одиниці віку, введіть повний вік і виміряну масу. За потреби вкажіть додаткові дані. Перевірте саме ту схему, за якою виконуєте розрахунок. Зміна вхідних даних скидає результат.
4. Звірте разові й добові обмеження та концентрацію. Для схем зі змінними дозами окремий калькулятор виконує арифметику за введеним призначенням. За відсутності відповідної схеми не переносіть дозу з іншої групи.

**Межі застосування.** Вік у днях обмежено першими 28 днями життя. Автоматичні неонатальні схеми вимагають підтвердження доношеності. Для недоношених дітей, межових випадків, діалізу, нестабільної функції нирок і схем із терапевтичним моніторингом потрібна індивідуальна оцінка. Немає автоматичної перевірки всіх взаємодій чи алергій. Перед клінічним використанням потрібні незалежна лікарська й фармацевтична рецензія та звірка з локальними протоколами. Схеми різних настанов не слід комбінувати.

## English

This is an internal clinician reference. Use the capsule icon, search in either language, or follow a guide to a related protocol. A protocol links to selected regimens. Open the full monograph separately to review other indications. A star saves the entry.

1. Verify indication, formulation, route, allergies, organ function, previous doses and concurrent drugs.
2. Select age units and enter completed age and measured weight. Enter any additional information the regimen needs. Confirm the intended regimen. Editing an input clears the previous result.
3. Check concentration, dose limits and cumulative exposure. For variable prescriptions, the arithmetic tool requires clinician-selected inputs. Do not extrapolate an unavailable regimen to another group.

**Scope.** Age in days covers days 0–27. Automated neonatal calculations require confirmation of term birth. Prematurity, borderline cases, dialysis, unstable kidney function and therapeutic drug monitoring require individual assessment. The module has no comprehensive allergy or drug interaction checker. Independent clinical and pharmacy review and reconciliation with local protocols are pending. Keep the dose and timing from the same guideline.

## Охоплення / Coverage

| Показник / Measure | Кількість / Count |
|---|---:|
| Препарати / Medicines | 100 |
| Схеми з джерелами / Sourced regimens | 236 |
| Протоколи / Protocols | 20 |
| Кроки / Steps | 90 |
| Інтерактивні схеми на основі ілюстрацій статей / Interactive diagrams adapted from existing guides | 9 |
| Прямі переходи з протоколів до препаратів / Protocol-to-drug links | 60 |
| Окремі калькулятори / Standalone medication tools | 10 |
| Вбудовані розрахунки за масою / Embedded weight rules | 85 |
| Переходи до арифметики за призначенням / Prescription arithmetic links | 37 |

## Скриншоти браузера / Browser screenshots

The examples use fictional inputs. Captured offline from the application, with no device emulation claims for Android.

| Світла / Light | Темна / Dark |
|---|---|
| ![Розрахунок](medications/uk-light-dose.png) | ![Weight calculation](medications/en-dark-dose.png) |
| ![Відкритий перелом](medications/uk-light-map.png) | ![Open fracture](medications/en-dark-map.png) |

[Список / List](medications/uk-light-list.png) · [AMOLED · 320 px · 130%](medications/uk-amoled-list.png)

## Відтворення перевірок / Reproduce checks

The [shared assets](../app/src/main/assets/meds) supply the same catalogue, arithmetic, reader and CSS to the standalone file, PWA and local Android reader. The Android reader serves the bundled files through WebViewAssetLoader and blocks network loads. Reference URLs require a separate browser and connectivity. Only the saved identifiers are persisted by the module.

Run from the repository root with Node 22, playwright-core and Chrome. Set CHROME_BIN when the browser is outside the default installation. Prepare the web engine as in the [interface workflow](../.github/workflows/interface-review.yml).

```sh
node qa/medications.cjs
node qa/medication-index.cjs --check
(cd web && python3 assemble.py && node test.cjs dist/clinical.js)
node qa/medication-reader.cjs
node qa/dose-inputs.cjs
```

The data checks compare bilingual numeric tokens, routes, sources, article and protocol links and 660 weight-band boundary cases. The offline reader checks 130 screens per configuration using the standalone HTML and local Android asset paths in Chrome. The input suite exercises each rule and band, with 110 examples per language. These checks cover arithmetic and user interaction. They cannot establish the clinical appropriateness of a prescription or replace physical device testing.

Regenerate the [review index](medications/sources.md) with `node qa/medication-index.cjs` after a reviewed change to the catalogue.

## Перевірений файл / Verified offline file

[5f8c3f1](https://github.com/famous37/orthotrauma-android/commit/5f8c3f172cb6a68dc2fc6864f10e4dcf52a52f72) · [Interface-Offline](https://github.com/famous37/orthotrauma-android/actions/runs/50604086503/artifacts/17357585691)

- Android compile, lint, 93 JVM tests passed. The job checked that no APK or AAB was produced. No physical Android device or emulator run for this change.
- The browser job tested both languages, the existing 21 clinical forms, offline navigation and the new medication screens. The editorial check covered all 27 articles.
- The downloaded HTML was retested with both reader and dose input suites. All ten medication tools passed form submission, numeric display and reset checks in both languages. All 110 dose input examples per language passed.
- The downloaded file contains the exact Android catalogue, arithmetic, medication reader, tool definitions and shared medication stylesheet. Library, atlas, shortcuts, 71 diagrams and 55 clinical images also matched the repository.
- The catalogue and protocols link to 185 distinct source URLs. Some professional sites challenge direct automated access. Online full text may require opening a publisher or bibliographic record. Automated checks do not certify clinical content.

SHA-256 · `9d32302d049213cd0390fd293286d21de79726a8d60d93e9bcdb5b9e8ed6bc61`
