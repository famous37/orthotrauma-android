# OrthoTrauma Test 1.3.0-internal.18 · 147

[Android](https://github.com/famous37/orthotrauma-android/actions/runs/50653641104) · [Web](https://github.com/famous37/orthotrauma-android/actions/runs/50653641192) · [Перевірка статей / Editorial checks](https://github.com/famous37/orthotrauma-android/actions/runs/50653641115)

## Українська

- **Статті.** У всіх 27 статтях оновлено розбір клінічного випадку. 67 посилань ведуть від конкретних рішень до відповідних джерел. У браузері доступні ті самі 108 швидких дій, що й на Android.
- **Зміст.** Пошук за словами з тексту, з опису знімка чи з підпису до схеми працює обома мовами. Виберіть «Ілюстрації», щоб переглянути зображення поточної статті. У збільшеному вигляді можна зіставити два зображення та виділити орієнтир на схемі. Виправлено [11 схем](diagram-review-147.md).
- **Медикаменти.** Уточнено [21 картку і 18 протоколів](medications/rx-safety.md). Усі 18 інструментів можна знайти на головному екрані. Виправлено зміщення списку під час натискання на назву препарату зі збільшеним шрифтом. Розрахунки показують одиниці та повідомляють про помилку біля відповідного поля.
- **Калькулятори.** У LRINEC видно оцінку кожного показника. Виберіть одиниці перед введенням. Для кількости лейкоцитів на мікролітр вводьте ціле число без розділювача тисяч. Уточнено застереження для GCS, ниркової функції та витяжіння.

## English

- **Guides.** All 27 case discussions have been revised, with 67 links from individual decisions to their sources. The web reader now includes the same 108 quick actions as Android.
- **Contents.** Search in either language across sections, study reports and diagram labels. Choose Figures to view the images for the current guide. Inspect landmarks or compare two images in the viewer. [Eleven diagrams](diagram-review-147.md) have been revised.
- **Prescribing.** Updates cover [21 monographs and 18 pathways](medications/rx-safety.md). Home search finds all 18 medication tools. List rows now keep their positions during taps with large text. Forms show units and identify invalid fields.
- **Calculations.** LRINEC shows each component. Select units before entering a result. Enter white cells per microlitre as a whole number without a thousands separator. Guidance has been refined for GCS, renal function and traction.

## Обсяг перевірки / Validation scope

Це внутрішня тестова версія для фахового перегляду. Автоматизовані тести перевіряють обчислення, навігацію та узгодженість даних. Незалежна клінічна перевірка всіх рекомендацій і дозувань залишається відкритою.

This internal test version is intended for professional review. Automated tests cover calculations, navigation and data consistency. Independent clinical validation of all recommendations and doses remains outstanding.

## Збірка та перевірки / Build and checks

| Перевірка / Check | Результат / Result |
| --- | --- |
| [Код збірки / Build source](https://github.com/famous37/orthotrauma-android/commit/6ee6939acb9ad86d12ca3baacf8fd01d53777375) | `6ee6939` · `editorial/1.3-illustrated-guides` |
| [APK](https://github.com/famous37/orthotrauma-android/actions/runs/50653641104/artifacts/17376614064) | `com.drshlemko.orthotrauma.internal` · 147 · 8 294 183 bytes |
| [Офлайн-HTML / Offline HTML](https://github.com/famous37/orthotrauma-android/actions/runs/50653641192/artifacts/17376394485) | 10 864 965 bytes · UA / EN |
| [Android JUnit & lint](https://github.com/famous37/orthotrauma-android/actions/runs/50653641104/artifacts/17376982780) | 118/118 · 0 errors · 133 warnings and 1 hint unchanged from build 146 |
| [Chromium](https://github.com/famous37/orthotrauma-android/actions/runs/50653641192/job/156300593771) | 74 routes × 6 profiles × 2 languages · 21 clinical modules · 224 dose-input cases |
| [Статті / Guides](https://github.com/famous37/orthotrauma-android/actions/runs/50653641115/job/156300593958) | 27 guides · 254 sections · 54 decisions · 71 diagrams · 274 landmarks · 55 studies |
| [Медикаменти / Medicines](medications/sources.md) | 152 medicines · 362 regimens · 86 protocols · 18 tools · 2526 paired texts checked for quantities and units |
| [Підпис / Signing](https://github.com/famous37/orthotrauma-android/actions/runs/50653641104/job/156300735751) | APK Signature Scheme v2 and v3 · certificate matches [146](https://github.com/famous37/orthotrauma-android/actions/runs/50649446033) |

SHA-256

| Файл / Item | SHA-256 |
| --- | --- |
| APK | `ccc5db3817fafb7756d9393e88d5ccdea293ee56bdad44daf004ffaaad70314a` |
| HTML | `f21da4d2bdb5ea2277458a23c95a302075c31135e9cd9bbbfc56cb3561031713` |
| Сертифікат / Certificate | `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e` |

Завантаження архівів GitHub Actions потребує входу в GitHub і доступне протягом терміну їх зберігання. / GitHub Actions artifact downloads require sign-in and are available for the artifact retention period.

## Android 15

[Випробування APK / Installed application test](https://github.com/famous37/orthotrauma-android/actions/runs/50653641104/job/156302547018) · [62 знімки екрана / 62 screenshots](https://github.com/famous37/orthotrauma-android/actions/runs/50653641104/artifacts/17376784404)

Емулятор Android 15, режим польоту. Перевірено перемикання мов, галерею, збільшення, переходи між клінічними рішеннями й розділами, повернення назад, локальний WebView, чергування, атлас, калькулятор і блокади. Встановлення поверх 146 на фізичному телефоні не перевіряли. Сертифікати обох завантажених APK збігаються побайтно.

Android 15 emulator in airplane mode. Tested language switching, gallery, zoom, decision links, back stack, local WebView, on-call flows, atlas, calculator and block diagrams. The downloaded APK certificates match byte for byte. An in-place upgrade over 146 on physical hardware was not tested.

![Швидкі дії, галерея, схема й медикаменти на Android 15](ui-1.3/review-147/android.png)

## Offline HTML

Перевірено обидві мови, 64 переходи до суміжних інструментів і 126 зіставлень ілюстрацій для кожної мови. / Both languages passed 64 linked returns and 126 image comparisons each in the downloaded HTML.

![Quick actions, gallery, LRINEC and infusion calculator in the offline file](ui-1.3/review-147/web.png)
