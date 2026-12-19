# OrthoTrauma 1.3.0-internal.1

19 грудня 2026 року · 19 December 2026

[APK і підпис / APK and signature](https://github.com/famous37/orthotrauma-android/actions/runs/50521277334/job/155887132905) · [Android 15](https://github.com/famous37/orthotrauma-android/actions/runs/50522501757) · [HTML і PWA / HTML and PWA](https://github.com/famous37/orthotrauma-android/actions/runs/50522247630/job/155890041148) · [Chromium](https://github.com/famous37/orthotrauma-android/actions/runs/50522501715) · [Атлас і джерела / Atlas and sources](atlas-1.3.md)

## Українська

- **Підпис і оновлення.** Сертифікат APK збігається з 1.1 і 1.2, чинний до 19 квітня 2054 року. Підписи APK v2 та v3 перевірено. Розмір зменшився з 11 569 413 до 7 535 532 байтів (34,9 %). Підпис AAB перевірено окремо. Це пакет для іншого ідентифікатора застосунку в Google Play.
- **Android.** Пройдено 47 із 47 модульних тестів. На емуляторі Pixel 6 з Android 15 у режимі польоту перевірено оновлення OrthoTrauma Test із коду 120 до 130 без видалення застосунку. Збереглися українська мова й обрана стаття. Перевірено пошук, калькулятор, два послідовні нейроваскулярні огляди, переклад змін і очищення випадку.
- **Атлас.** Перевірено 17 схем за віком і ділянкою, доступність кожного запитання й усіх 75 завершень, зокрема двох винятків. Зіставлено тексти й адреси джерел. Усього 80 посилань на 78 різних адрес. Емулятор пройшов дитячий фільтр для ліктя, пошук Garden, перехід III → IV, поворот екрана, зміну мови, повернення жестом, невизначену відповідь та відкриття закладки без відновлення випадку.
- **Вбудований браузер.** Перевірено повідомлення про втрату мережі, повторну спробу, довідку про жести, вхід і вихід з повноекранного режиму, перехід до офлайн-бібліотеки. Після відновлення з’єднання сайт відкрився. Сторінка прокручувалась і відновилася після повернення з головного екрана. Під час окремого запуску сайт переспрямував браузер на зовнішню перевірку Google. Застосунок запитав дозволу на перехід. [Окремо перевірено](https://github.com/famous37/orthotrauma-android/actions/runs/50523583018) перехід назад і вперед жестами по заголовку та відновлення історії після зміни вкладки. Для цього тесту використано дві локальні сторінки в окремій налагоджувальній збірці Android у режимі польоту. Тестові сторінки не входять до підписаного APK.
- **Браузерна версія.** PWA працювала після відключення мережі за ширини 320 px. Окремий HTML перевірено з локального файла за ширини 1280 px. За ширини 360 та 1366 px пройдено кожною мовою всі 75 завершень і 51 шлях із непевною ознакою, 16 статей та порівняння двох оглядів за 32 показниками для обох верхніх і 34 для обох нижніх кінцівок. Додатково на 10 екранах, у двох мовах і п’яти розмірах вікна перевірено відсутність горизонтального переповнення зі шрифтом 130 %.
- **Спільні дані.** Перевірено 21 інструмент обома мовами, 19 362 обчислення на штучних даних та 66 векторних ресурсів. Уміст атласу й статей збігається в APK, AAB, HTML та PWA.

Android Lint показав 0 помилок і 43 попередження. Серед них є рекомендації Kotlin, зауваження щодо стану Compose, розміру екрана, роботи WebView та доступности. На фізичному телефоні збірку не перевіряли. Примусове завершення процесу відтворення WebView і роботу за тривалого поганого зв’язку не моделювали. Незалежна клінічна рецензія та звірення з місцевими протоколами залишаються окремим етапом.

## English

**Android.** The tested APK has the same certificate as 1.1 and 1.2, valid through 19 April 2054. Both v2 and v3 signatures verified. The Play bundle uses the separate Play application ID and the same self-signed certificate. The Java verifier reported no public CA chain. APK size fell by 34.9%. All 47 unit tests passed. Android Lint reported zero errors and 43 warnings, including Kotlin suggestions, unused resources, Compose state, window sizing, WebView and accessibility notices.

The Android 15 Pixel 6 emulator upgraded from build 120 to 130 in airplane mode, retaining Ukrainian and the favorited guide. Tests covered search, calculator access, two serial exams and a new case. The atlas test checked the paediatric elbow filter, Garden III and IV, rotation, language switching, a simulated swipe, uncertainty and reopening a bookmark without prior answers. WebView tests covered offline failure, retry, gesture help, fullscreen exit, fallback to local guides, reconnection, scrolling and reopening the website. A subsequent live history check encountered a Google verification redirect. The application displayed its external navigation prompt. The [history test](https://github.com/famous37/orthotrauma-android/actions/runs/50523583018) exercised both title swipes and restored navigation after a tab switch on two in-memory pages using an isolated debug build in airplane mode. The signed release APK contains no test pages.

**Browser.** Chromium exercised a cached offline PWA at 320 px and a standalone HTML file at 1280 px. Each language at 360 and 1366 px covered all 75 terminal paths and 51 uncertainty paths, earlier-answer revision, sources, 16 guides and two serial exams for each region with all 32 and 34 bilateral findings. Ten routes were checked for horizontal overflow at 130% font size in both languages across five viewport sizes. Both builds share the same atlas and guide content. Automated checks covered 66 icon resources, 21 tools and 19,362 synthetic calculations.

**Provenance and limits.** The archived APK is the exact binary installed during testing. Its original parallel web job encountered a timing issue in the search test. The revised test waits for the destination view. The archived web build also incorporates the subsequent small-screen typography adjustments. The archive verifies both producing jobs and checks each platform’s source tree against the tested commit. No physical hardware, forced renderer termination, prolonged unreliable connection or independent clinical validation is claimed. Third-party page availability may change. No Play or public site deployment.

## SHA-256

| Файл / File | Байтів / Bytes | SHA-256 |
| --- | ---: | --- |
| OrthoTrauma-1.3.0-internal.apk | 7,535,532 | `fb12b1d6168febdb2e55a1fc8d719e496242a1eb7b798da91cf7d101a03cc381` |
| OrthoTrauma-1.3.0-Play-internal.aab | 7,203,332 | `4d3a6bc8302e3416af6baefab1ae253b35180d000dceb72280dd9649cd2bbf02` |
| OrthoTrauma-1.3.0-offline.html | 629,955 | `dc90be55748ba3277b3325aa070a5f54ed5ebc1ae359629e5c354252d87fef33` |

Certificate SHA-256 — `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e`
