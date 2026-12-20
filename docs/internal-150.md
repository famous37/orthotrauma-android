# OrthoTrauma Test · 1.3.0-internal.21 (150)

20.12.2026 · [Код збірки / Build source](https://github.com/famous37/orthotrauma-android/commit/6dfe8fd54f905eb2eba27ab6e6b8e4f4764836d7) · [Android](https://github.com/famous37/orthotrauma-android/actions/runs/50658954572) · [Browser](https://github.com/famous37/orthotrauma-android/actions/runs/50658954586) · [Джерела та обсяг / Evidence and scope](clinical-148/README.md)

## Українська

Тестовий пакет `com.drshlemko.orthotrauma.internal` можна встановлювати поверх перевіреної версії 147. Для браузера відкрийте файл HTML без підключення до мережі. Посилання на зовнішні джерела потребують інтернету.

- **Статті й протоколи.** Оновлено 27 статей і 68 із 86 протоколів. Уточнено критерії невідкладної оцінки кінцівки, чутливість і перфузію після репозиції, вибір антибіотиків, профілактику венозної тромбоемболії та безпеку нейроаксіальних процедур.
- **Препарати.** Переглянуто 362 схеми й оновлено 140 із 152 карток. Для 56 препаратів змінено текст у 67 полях дозування. Частина змін стосується формулювання, показань і моніторингу. Для лікування гострого ТГВ еноксапарином у дорослих з переходом на варфарин калькулятор вимагає абсолютний кліренс креатиніну. Розрахунок враховує межі 15 та 30 мл/хв.
- **Знеболення й джгут.** У браузері доступні 10 тем знеболення, 10 етапів контролю кровотечі й 15 схем з Android. Обидві версії використовують спільні формули й тексти. Уточнено розмежування інфільтрації та блокад. У двох тестових випадках усунено заниження залишку лідокаїну на 1 мг.
- **Дані.** У разі аварійного завершення процесу WebView екран медикаментів повідомляє про втрату введених даних і пропонує повторне відкриття.

## English

Install the internal APK over verified build 147, or open the standalone HTML offline. External evidence links require internet access.

- **Guides and pathways.** Revised all 27 articles and 68 of 86 protocols. The clinical review covered limb assessment, neurovascular findings after reduction, antimicrobial selection, VTE prevention and neuraxial precautions.
- **Medicines.** Reviewed 362 regimens and revised 140 of 152 monographs. The dose fields of 67 regimens across 56 medicines changed, including wording and scope. The enoxaparin tool for adult acute DVT with warfarin overlap now requires absolute creatinine clearance, with separate checks at 15 and 30 mL/min.
- **Analgesia and bleeding control.** The browser now shares 10 analgesia topics, 10 haemorrhage control steps and 15 procedural diagrams with Android. Infiltration and block limits are distinguished. Integer arithmetic eliminates a 1 mg underestimate of remaining lidocaine in two test cases.
- **Recovery.** If the WebView renderer exits, the medication reader explains the loss of entered values and offers to reopen.

## Файли / Files

[Чернетка GitHub Releases / Unpublished GitHub draft](https://github.com/famous37/orthotrauma-android/releases/tag/untagged-f24e5a52a4f4f16e9313) · [SHA256SUMS.txt](clinical-148/SHA256SUMS.txt) · [Архівація / Archive](https://github.com/famous37/orthotrauma-android/actions/runs/50660367398) · [Звірка трьох файлів / Three-file verification](https://github.com/famous37/orthotrauma-android/actions/runs/50660737944)

| Файл / Item | Розмір / Bytes | SHA-256 |
|---|---:|---|
| [OrthoTrauma-1.3.0-internal.21.apk](https://github.com/famous37/orthotrauma-android/actions/runs/50658954572/artifacts/17378414778) | 8 563 115 | `1a3d3fef2a817fd5a4975d75f69fe744062309728803549cbbf425a99a0206fb` |
| [OrthoTrauma-150-UA-EN.html](https://github.com/famous37/orthotrauma-android/actions/runs/50658954586/artifacts/17379840642) | 11 068 968 | `755399a39775c37941847e32dddaceab725f4b19fb269cc573a5d0d85fa99d96` |
| Сертифікат / Certificate | v2 + v3 | `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e` |

HTML в архіві Actions має назву `OrthoTrauma-1.3.0-offline.html`. Перейменування не змінює контрольної суми. / The Actions archive uses the original HTML filename. The bytes are identical.

## Результати / Verification

| Перевірка / Check | Результат / Result |
|---|---|
| [Android JUnit і Lint](https://github.com/famous37/orthotrauma-android/actions/runs/50658954572/artifacts/17379172597) | 122/122 · 0 skipped · 0 failures · 0 issues in Lint |
| [Підпис та оновлення / Signing and upgrade](https://github.com/famous37/orthotrauma-android/actions/runs/50658954572/job/156319088162) | 147 → 150 · same certificate · APK Signature Scheme v2 + v3 · 12 packaged assets identical to source |
| [Android 15](https://github.com/famous37/orthotrauma-android/actions/runs/50658954572/artifacts/17380325671) | API 35 emulator · airplane mode · Ukrainian and English · native reader, medication WebView, contents, atlas, procedure steps, diagrams and zoom |
| [Chrome](https://github.com/famous37/orthotrauma-android/actions/runs/50658954586/job/156317204495) | 74 routes × 6 viewport profiles × 2 languages · 108 quick actions · 126 article images · 224 dose input checks |
| [Медикаменти / Medicines](../qa/medication-reader.cjs) | 258 screens × 6 Chrome profiles including local Android resources and standalone HTML · 320 px at 130%, 844 px landscape, 412 px portrait |
| [Межі доз / Dose boundaries](../qa/medications.cjs) | 672 cases · 2,535 pairs checked for quantities and units · 147,456 TRiP(cast) combinations |
| [Маса / Weight](clinical-148/calculators.md) | 8,915,186 synthetic checks over 87 rules, including 891 expected refusals in gaps between bands |
| [Лідокаїн / Lidocaine](clinical-148/procedures.md) | 168,007 combinations per platform against an independent integer bound |

## Екрани / Screens

Зображення з Android 15 та офлайн-HTML. Введені значення синтетичні. / Captures from Android 15 and the offline browser. Input values are synthetic.

| Android · UA | Android · EN |
|---|---|
| ![Блокада гематоми](clinical-148/screens/android-radius-uk.png) | ![Digital block](clinical-148/screens/android-digit-en.png) |

| Web · UA | Web · EN |
|---|---|
| ![Блокада серединного нерва](clinical-148/screens/web-hand-uk.png) | ![Lidocaine calculator](clinical-148/screens/web-lidocaine-en.png) |
| ![Компартмент-синдром](clinical-148/screens/web-compartment-uk.png) | ![Ketamine](clinical-148/screens/web-ketamine-en.png) |

## Android Lint · 147 → 150

| Категорія / Category | 147 | 150 | Зміна / Change |
|---|---:|---:|---|
| VectorRaster | 86 | 0 | Менші базові розміри зі збереженням пропорцій і контурів / Reduced intrinsic sizes with preserved geometry |
| UseKtx | 33 | 0 | Kotlin extensions |
| UnusedResources | 5 | 0 | Видалено невикористані ресурси / Removed unused resources |
| GradleDependency | 3 | 0 | Оновлено інструменти та бібліотеки / Updated toolchain and libraries |
| SetJavaScriptEnabled | 2 | 0 | Один обґрунтований локальний виняток / One documented, narrowly scoped exception |
| DataExtractionRules | 1 | 0 | Виключення даних із резервних копій та перенесення / Backup and transfer exclusions |
| ObsoleteSdkInt | 1 | 0 | Ресурс значка перенесено відповідно до мінімального API / Launcher resource aligned with minimum API |
| VectorPath | 1 | 0 | Розділено незалежні контури / Separated independent subpaths |
| ClickableViewAccessibility | 1 | 0 | Батьківський контейнер спостерігає за рухом без перехоплення дотиків / Parent observes motion without intercepting touches |
| **Попередження / Warnings** | **133** | **0** | |
| AutoboxingStateCreation · Hint | 1 | 0 | `mutableIntStateOf` |

Без загального вимкнення правил чи файлу виключень Lint. [Локальний виняток](../app/src/main/java/com/drshlemko/orthotrauma/ReaderSettings.kt) стосується лише ввімкнення JavaScript для переглядачів. Для довідника ліків заблоковано мережу, локальні файли й довільні адреси. Дозволено лише визначені вбудовані ресурси. Тести та звіт Lint перевіряються до складання підписаного APK.

There is no global lint disable or baseline. The single annotated helper enables required reader scripts. The medication WebView blocks network loads and arbitrary file and content access, and serves only listed assets. Tests and the lint report gate APK assembly.

Попередження про застарілі інструменти `sdkmanager`, Kotlin/JS і залежності Webpack у журналах CI не входять до 133 зауважень Android Lint. / The CI log still reports toolchain notices from `sdkmanager`, Kotlin/JS and Webpack dependencies. The table above covers Android Lint findings.

## Відтворення перевірок / Reproducing the checks

Порівняння двох копій HTML з однаковим скомпільованим ядром виявило єдину відмінність у порядку ключів 74 піктограм та розмірів 55 знімків. Після впорядкування лише цих ключів файли ідентичні. Збережено оригінал GitHub Actions з указаною вище контрольною сумою.

The comparison uses the same compiled engine for the distributed HTML and a local repack. Only the key order of the 74 icons and the 55 image dimensions differed. Sorting these two dictionaries produced a byte match. The distributed artifact retains the original Actions hash.

```sh
node qa/calc-dose-audit.cjs --all-weights
node qa/clinical-integration-149.cjs web/dist/clinical.js
python3 qa/verify-medication-bundle.py OrthoTrauma-150-UA-EN.html web/OrthoTrauma-1.3.0-offline.html
node qa/quick-offline.cjs OrthoTrauma-150-UA-EN.html
node qa/medication-reader.cjs OrthoTrauma-150-UA-EN.html
```

## Межі перевірки / Limitations

Оновлення перевірено на емуляторі Android 15. Фізичний Pixel не тестували. Клінічна перевірка редакційна. Для частини джерел були доступні лише індексовані уривки або рівнозначні таблиці. Потрібна незалежна перевірка лікарем і клінічним фармацевтом з урахуванням місцевих протоколів та інструкцій препаратів.

The upgrade was tested on an Android 15 emulator. Physical Pixel testing remains outstanding. This is an editorial clinical review. Some references were available only through indexed excerpts or equivalent tables. Independent medical and pharmacy validation against local protocols and available products is still required.
