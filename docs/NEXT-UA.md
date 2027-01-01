# OrthoTrauma · план наступної версії

Робоча гілка `dev/orthotrauma-next`. Початкова ревізія `e24169319e1b5e65cbf3af6f963046ec1a067862` з `editorial/1.3-illustrated-guides` відповідає коду 158. Тег v1.3.0 містить попередній код 157. У main залишився код 1.0.3. Для продовження слід брати останню ревізію робочої гілки.

Для внутрішнього тестування погоджено підписаний APK **OrthoTrauma Test 1.3.0-internal.34 (164)**. [Звіт і файл для встановлення](internal164/README.md). Стабільний випуск потребує окремого погодження. Google Play і GitHub Pages залишаються без змін.

Клінічний навіґатор (1) відкладено. Операційний асистент (2) і режим обмежених ресурсів (3) вилучено з плану. Не дублювати статті з вебсайту. Зберегти українську й англійську мови та автономну роботу основного довідника.

## Відновлення з GitHub

Після кожної завершеної частини зберігати код, дані, перевірки й опис змін у робочій гілці. Створити нову контрольну гілку на тому самому коміті та звірити обидва ідентифікатори на GitHub. Попередні контрольні гілки залишати без змін.

| Контрольна гілка | Стан |
| --- | --- |
| [01](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/01) | Чергування та браузер, af72b3d |
| [02](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/02) | Нагадування, вкладки та завантаження, 407abd4 |
| [03](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/03) | Рентґенологічний атлас і перевірки, c918fb9 |
| [04](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/04) | Інтерактивні вимірювання та калібрування, dc328f8 |
| [05a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/05a) | Калькулятори травми й зрощення, f5f6529 |
| [05b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/05b) | Критерії FRI, PJI за Parvizi 2018 та EBJIS 2021, 7f5888a |
| [05c1](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/05c1) | Суглоби, травми хребта й повторні переломи, 2d20d29 |
| [05c2](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/05c2) | Розмітка ампутаційних клаптів за UW, 301ef7c |
| [05c3](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/05c3) | Інфільтрація лідокаїном, розведення та поділки шприца, 9dc2a38 |
| [06a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/06a) | Спільні дані у картках препаратів, 28b6c3f |
| [06b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/06b) | Оцінка функції нирок у випадку, 233eef7 |
| [06c](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/06c) | Алергії, дублювання й вибрані взаємодії, f2e8711 |
| [06d](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/06d) | Звірка інфузії та обмежень випадку, c911841 |
| [07a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/07a) | Двомовна медична документація, TXT і DOCX, 0e9cd6b |
| [07b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/07b) | Автономний PDF для друку й пошуку, 4094bff |
| [07c](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/07c) | Редактор і збереження документів в Android, 20e7020 |
| [07d](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/07d) | Ширина статей і перевірки навіґації, 1ac3f43 |
| [08a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/08a) | Спільний реєстр статей і книжок, 4ad7ca7 |
| [08b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/08b) | Пошук і переходи у вебверсії, 0e2d055 |
| [08c](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/08c) | Автономні словники та керування версіями, 0aeaf83 |
| [08d](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/08d) | Покажчик і словники в Android, 34f0d18 |
| [09a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/09a) | Двомовний пошук і підказки для виправлення помилок, 4ed9540 |
| [09b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/09b) | Голосовий пошук із переглядом запиту, 551fc4c |
| [09c](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/09c) | Віджет і швидкі дії з головного екрана, d03f605 |
| [09d](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/09d) | Головний екран, доступність і відновлення читання, 24e94e5 |
| [10a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/10a) | Навчальні картки та інтервальне повторення, bd53218 |
| [10b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/10b) | Навчальні заняття у вебверсії та спільний екран, 06a3331 |
| [10c](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/10c) | Навчання в Android та перевірка всього набору, 43723dd |
| [11a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11a) | Ілюстрації, ліцензійні записи й дозволи Android, b255767 |
| [11b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11b) | Дозування і дублювання ліків, 59c8e0a |
| [11c](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11c) | Межі ІМТ і перевірка 35 калькуляторів, e9012f5 |
| [11d](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11d) | Мовні пари, числа та адреси джерел, 829467a |
| [11e](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11e) | Окремі клінічні питання та сила рекомендацій, f884629 |
| [11f](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11f) | Журнал змін і повідомлення про помилку, 206a54b |
| [11g](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11g) | Далтепарин і вікові межі, 18dc6e7 |
| [11h](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11h) | Варфарин і невідкладна реверсія, 0c1a382 |
| [11i](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11i) | Прямі пероральні антикоагулянти, a8800ce |
| [11j](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11j) | Парентеральні антикоагулянти, c2d6571 |
| [11k](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11k) | Антиаґреґанти, гемостаз і тромболізис, 1edd8a4 |
| [11l](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11l) | Дата й предмет звірки в картках препаратів, 24004ca |
| [11l-search](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11l-search) | Пріоритет точних збігів у загальному пошуку, 20adebe |
| [11m1](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11m1) | Парацетамол і метамізол, 382bcc1 |
| [11m2](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11m2) | Опіоїди й перевірка попередніх ліків, 449a812 |
| [11m3](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11m3) | НПЗП, добові межі та ниркові застереження, 166e7ab |
| [11m3a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11m3a) | Уточнення перевірки НПЗП за віком та масою, b983289 |
| [11m4](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11m4) | Допоміжна терапія й підсумок знеболення |
| [privacy-notifications](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/privacy-notifications) | Політика конфіденційности, 744aced |
| [11n1](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11n1) | Цефазолін, a144708 |
| [11n2a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11n2a) | Цефуроксим – лінезолід, 0b2af46 |
| [11n2b](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11n2b) | Ципрофлоксацин – тейкопланін, 6e3b430 |
| [11n3](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11n3) | Протигрибкові засоби, CDI та інфекції шкіри, cba681e |
| [11o](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11o) | Невідкладна терапія, 2935d08 |
| [11p](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11p) | Кісткова тканина й профілактика, fd4109c |
| [11q](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11q) | Діабет і лікування у відділенні, 3a2dd20 |
| [11r](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/11r) | Перевірки до пакування Android |
| [12a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12a) | Конфіґурація внутрішнього варіянту 159 |
| [12a-jvm](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12a-jvm) | 168 тестів JVM без пакування |
| [12b-sdk](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12b-sdk) | Android SDK 37.1 і контроль пакування |
| [12c-manifest](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12c-manifest) | Зведені маніфести Android |
| [12d-browser](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12d-browser) | Пошук на сторінці й жести WebView |
| [12e-compat](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12e-compat) | Редактор нотаток на Android 10 |
| [12f-widget](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12f-widget) | Двомовний віджет і доступність |
| [12g-packs](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12g-packs) | Відновлення налаштувань словника |
| [12h-gradle](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12h-gradle) | Повна перевірка Gradle без пакування |
| [12i-apk](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12i-apk) | Підписаний OrthoTrauma Test 159 |
| [12j-device](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12j-device) | Встановлення, оновлення й автономний запуск |
| [12k-apk-audit](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12k-apk-audit) | Звірення підписаного пакета |
| [12l-retest](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12l-retest) | Перевірка збереженої позиції й прокручування |
| [12m-compat](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12m-compat) | Сумісність зі стабільною версією |
| [12n-webview](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12n-webview) | Редактор на Android 10 і 11 |
| [12o-download](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12o-download) | Окремий тестовий випуск на GitHub |
| [12p-evidence](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12p-evidence) | Знімки екрана з емуляторів |
| [12q-verified](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/12q-verified) | Підсумкова перевірка тестового APK |
| [13a-site](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13a-site) | Пряме відкриття drshlemko.com |
| [13b-device](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13b-device) | Перевірка вебсторінок і переходу 159 → 160 |
| [13c-layout](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13c-layout) | Панелі браузера та закріплені елементи |
| [13d-fullscreen](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13d-fullscreen) | Повноекранний режим і пошук книжок |
| [13e-catalog](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13e-catalog) | Пошук у каталозі й знімки з Android 15 |
| [13f-sticky](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13f-sticky) | Перевірка закріплених панелей |
| [13g-systemui](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13g-systemui) | Системна підказка Android 17 |
| [13h-evidence](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13h-evidence) | Відтворювані перевірки розташування |
| [13i-download](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13i-download) | Тестова версія 160 |
| [13j-verified](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/13j-verified) | Перевірений APK і знімки екрана |
| [14a](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14a) | Тестова версія 161 і перевірка маніфесту |
| [14b-toolbar](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14b-toolbar) | Оновлення й повноекранний режим поруч із мовою |
| [14c-edge](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14c-edge) | Прозорі панелі, жести й перевірка оновлення |
| [14d-check](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14d-check) | Окремі перевірки маніфесту |
| [14e-night](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14e-night) | Темна тема на Android 17 |
| [14f-compact](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14f-compact) | Перевірка компактного екрана |
| [14g-proof](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14g-proof) | Перевірка прозорости за знімками Android |
| [14h-nav](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14h-nav) | Синє меню сайту й нижній край сторінки |
| [14i-home](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14i-home) | Перевірка головної сторінки у Chromium |
| [14i-recheck](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14i-recheck) | Повторна перевірка того самого APK і вимірювання гортання |
| [14j-evidence](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14j-evidence) | Знімки й перевірки підписаної збірки |
| [14k-download](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14k-download) | Тестовий випуск OrthoTrauma 161 |
| [14l-verified](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/14l-verified) | Перевірений файл і звіт |
| [15a-shadows](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/15a-shadows) | Синхронне згортання тіней і відступи меню статті |
| [15b-regression](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/15b-regression) | Перевірки країв екрана й меню статті |
| [15c-download](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/15c-download) | Тестовий випуск 162 |
| [15d-verified](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/15d-verified) | Знімки екрана й перевірка завантаження |
| [16a-status](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/16a-status) | Приховування рядка стану під час читання |
| [16b-article](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/16b-article) | Перевірка розділу 05 у двох мовах |
| [16c-download](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/16c-download) | Тестовий випуск 163 |
| [16d-verified](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/16d-verified) | Знімки та стани системних панелей |
| [17a-full](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/17a-full) | Верхній край у ручному повноекранному режимі |
| [17b-catalog](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/17b-catalog) | Перевірка пошуку в українському каталозі |
| [17c-download](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/17c-download) | Тестовий випуск 164 |
| [17d-verified](https://github.com/famous37/orthotrauma-android/tree/checkpoint/orthotrauma-next/17d-verified) | Перевірка підписаного APK і знімки з емуляторів |

Для відновлення частини 17d-verified в окремій локальній гілці з чистого робочого каталогу виконати

```sh
git fetch origin refs/heads/checkpoint/orthotrauma-next/17d-verified
git switch -c restore/orthotrauma-next-17d-verified FETCH_HEAD
```

## Частина 1 · чергування (4), браузер (10), перевірки (12)

- Додано 10 контрольних списків, 52 дії, застереження та 26 посилань на джерела. Обидва інтерфейси читають спільний файл app/src/main/assets/duty_checklists.json. Кожен список веде до наявної статті. Позначка описує виконану дію, кількість позначок не визначає готовности пацієнта до переведення чи виписки.
- Додано шість незалежних таймерів. Відлік починається натисканням кнопки. Окреме нагадування через 1–1440 хв від початку встановлює лікар. Зупинка, вилучення й очищення всього випадку потребують підтвердження. Час, огляди та позначки зберігаються лише в пам’яті сеансу. На вебсторінці можливе призупинення відліку під час сну пристрою. У разі розбіжности годинників з’являється застереження.
- Нагадування діють у відкритому застосунку чи на активній сторінці. Сповіщення у фоні на Android додано в частині 2. Ці таймери не можна використовувати як єдиний засіб контролю критичних строків.
- Android має оновлення потягуванням донизу біля початку сторінки, пошук збігів, введення адреси, зупинку завантаження й копіювання посилання. Підтримку вкладок додано в частині 2. Зовнішні адреси відкриваються в системному браузері за підтвердженням.
- Незалежна клінічна перевірка контрольних списків і перевірка інтерфейсу на Android ще попереду. У робочій гілці не змінювали номера версії.

### Відтворення перевірок

Для окремих тестів Kotlin на JVM потрібні BrowserPolicy.kt, BrowserPull.kt, DutyTimer.kt та класи BrowserActionsTest, BrowserPolicyTest, DutyTimerTest із JUnit 4.13.2. Перевірку DutySessionTest залишено для середовища Android з Compose. Також виконати `python tools/check_library.py`, `python tools/check_icons.py` і `git diff --check`.

Вебперевірка використовує Python Playwright і Chromium. Передайте шлях до локальної тестової сторінки у `python qa/duty_web.py path/to/index.html`. За потреби вкажіть виконуваний файл через CHROMIUM. Для першого прогону використано локальні ресурси опублікованої 1.3.0, підмінено app.js і стилі та додано на початок library.js масив даних у globalThis.orthoDutyLists і код web/duty.js, як у web/assemble.py. Перевірено 320 px при 130%, 390 і 1280 px при 100%. Це не перевірка майбутнього пакета.

## Частина 2 · фонові нагадування та браузер Android

Реалізація у вихідному коді від 29 грудня 2026 року. Android-пакет ще не створювався.

- У розділі «Чергування» розгорнути «Таймери випадку», увімкнути «Фонові нагадування» і, за запитом, надати дозвіл. Типово функція вимкнена. Android отримує строк, випадковий ідентифікатор, номер таймера й мову. Повідомлення не містить імені, діягнозу чи клінічних показників. Після початку нового випадку попередні нагадування скасовуються.
- Фонові сповіщення плануються через AlarmManager.setAndAllowWhileIdle. Android може затримати їх. Не використовувати як єдиний сигнал для критичних строків. Після завершення процесу випадок не відновлюється. Можливе загальне повідомлення про завершення сеансу. Перезавантаження телефона стирає заплановані нагадування. У вебверсії діють лише нагадування активної вкладки.
- Лічильник вкладок у браузері й меню відкривають список. Доступні нова вкладка, перехід, дублювання адреси, закриття однієї чи всіх вкладок, редагування адреси поточної сторінки, пошук в історії. Тривале натискання на звичайне внутрішнє посилання пропонує відкрити його окремо.
- Межа у 12 вкладок запобігає необмеженому зростанню пам’яті. Одночасно працює один WebView. Інші вкладки зберігають адресу, назву, позицію та до 100 переходів у пам’яті. Повторне завантаження може вимагати мережі. Незбережений стан форм, положення всередині вбудованої читанки та відновлення після завершення процесу не гарантуються.
- Вбудовані сторінки обмежено наявними дозволеними HTTPS-доменами. Для сторонніх сайтів пропонується зовнішній браузер після підтвердження. Загальнодоступні PDF, JPEG, PNG, WebP до 256 МіБ можна зберегти через системний діалог Android. Перевіряються ім’я, тип, початкові байти, обсяг і перенаправлення. Завантажувач не копіює cookies з WebView. Застосунок не запитує загального доступу до файлів.
- Політику конфіденційности оновлено як робочу редакцію. Перед стабільним випуском замінити дату й посилання на остаточну версію в PrivacyPolicy.kt та обох копіях тексту.

### Виконані перевірки

Пройшли 25 тестів JVM класів BrowserActionsTest, BrowserPolicyTest, BrowserTabsTest, BrowserDownloadPolicyTest, DutyTimerTest і DutyAlarmPlanTest. Вони охоплюють обробку адрес, переходи, граничні умови, типи файлів, час і правила сповіщення. Один тест перебирає 10 000 дій із вкладками з фіксованим початковим значенням генератора. Синтаксис 73 файлів Kotlin перевірено через Kotlin PSI. Ці перевірки не підтверджують компіляції Android, роботи WebView, дозволів чи системної доставки на пристрої.

[Сценарії для внутрішнього тестування](../qa/ANDROID-STAGE-2.md)

## Частина 3 · рентґенологічний атлас (5)

- Спільний двомовний переглядач Android і вебверсії. 7 ділянок, 28 випадків, 41 зображення, 72 векторні позначення. Містить 8 клінічних серій та 2 набори еталонних проєкцій. 35 зображень беруться з наявних статей без дублювання. Додано 6 ориґінальних JPEG Mikael Häggström за CC0 1.0 з описами й відомостями про походження.
- Пошук обома мовами, фільтри, порівняння в межах ділянки, незалежне збільшення до 6×, пересування і повноекранний режим. Натискання на назву орієнтира наближає вибрану структуру. Авторські позначення перемикаються окремо від вбудованих у джерело стрілок.
- Для знимків з різних випадків показано окреме застереження. Еталонні проєкції плеча й гомілковостопного суглоба ілюструють кісткові співвідношення. В описах збережено обставини обстеження й обмеження інтерпретації. Під знимком подано методику, опис, висновок, посилання на відповідну статтю, якщо вона є, джерело та ліцензію.
- Вхід із головної сторінки, пошуку та атласу класифікацій. На Android локальний переглядач має окремий перелік дозволених ресурсів. Нових дозволів немає.

### Відтворення перевірок

- `node tools/check_radiology.cjs` звіряє реєстр, склад і порядок серій, двомовні поля, координати, структуру посилань і ліцензії, розміри еталонів та SHA-256 усіх файлів. Скрипт працює офлайн.
- `python qa/radiology_web.py web/dist/index.html` з Playwright і Chromium перевіряє вебінтерфейс і локальні ресурси Android за допомогою імітації адрес WebView. Ширина 320 і 1280 px, українська й англійська мови, масштаб шрифту 130% і 100%. Перевіряються завантаження всіх зображень, пошук, вибір пари, позначення, масштаб, переходи й повернення.
- У JVM до попередніх тестів долучено RadiologyRoute.kt і RadiologyRouteTest.kt. Разом 28 тестів. Окремо перевірено синтаксис 76 файлів Kotlin.
- Перевірки локальної вебверсії використовують попередній готовий clinical.js. Компіляція Android, випробування WebView на пристрої та незалежна клінічна рецензія ще попереду. [Сценарії й вимоги до рецензії](../qa/ANDROID-STAGE-3.md).

## Частина 4 · вимірювання на знимку (5)

- Вхід із рентґенологічного атласу або окремого знимка. Є 12 інструментів, 41 послідовна підказка до точок обома мовами та 15 джерел. Геометрію та описи методик Android і вебверсія використовують спільно.
- Відстань і кут за трьома точками, кути Кобба, Бауманна, Белера, Ґіссана, шийково-діяфізарний кут, радіяльний нахил, ліктьова варіянтність, присередній механічний кут нижньої кінцівки mHKA, абсолютне відхилення механічної осі MAD та TAD. Для mHKA використано спільний центр коліна. Для дуги понад 90° у методиці Кобба передбачено вибір суміжного кута.
- Координати зберігаються відносно ориґіналу. Є поворот, пересування, збільшення до 12×, лупа, точне зміщення клавішами, скасування й повторення дій. Масштаб перегляду не змінює калібрування.
- У міліметрах вимірюються лише відкалібровані знимки користувача. Для TAD потрібні два різні файли, окремі калібрування проєкцій, однаковий відомий діяметр ґвинта й підтвердження відповідности проєкцій. Сума формується до округлення. Перевірка однакових файлів не встановлює особи пацієнта, відповідности двох проєкцій або правильности вибору орієнтирів.
- Локальне відкриття нерухомих JPEG, PNG і WebP до 20 МіБ, 16 Мп і 8192 px на бік. DICOM не підтримується. У межах сеансу знимки й розмітка перебувають у пам’яті. Вихід або повторне створення екрана може завершити сеанс. Додано опис до обох робочих копій політики конфіденційности.

### Відтворення перевірок

- `node tools/check_geometry.cjs` перевіряє 30 геометричних прикладів у 900 варіянтах, знаки й напрямки, калібрування, TAD, вироджені випадки, двомовні підказки та структуру посилань. Є 12 методик інтерфейсу й один допоміжний внутрішній кут HKA.
- `python qa/measurements_web.py web/dist/index.html` із Pillow, Playwright і Chromium перевіряє розмітку, жести, заміну знимка, поворот, калібрування, скасування дій та обидві проєкції TAD. Тести працюють на синтетичних сітках у вебінтерфейсі й на автономній сторінці з імітацією системного вибору файла.
- Регресійні перевірки атласу з частини 3 збережено. Пройдено 32 модульні тести JVM. Синтаксична перевірка охоплює 77 файлів Kotlin. Локальна вебперевірка використовує раніше підготовлений clinical.js.
- Випробування Android, системного вибору файлів, реальної похибки та незалежна клінічна перевірка ще попереду. [Сценарії для перевірки на пристрої](../qa/ANDROID-STAGE-4.md).

## Частина 5a · травма й зрощення (6)

- Зіставлено 21 основний калькулятор і 18 інструментів розділу препаратів. Додано три двомовні інструменти зі спільними обчисленнями Kotlin, джерелами, поясненнями та пошуком. У головному каталозі тепер 24 калькулятори.
- TRISS для дорослих використовує коефіцієнти MTOS 1995 і зважений RTS. Для ретроспективного аудиту. Потрібні достовірні показники, допустимий ISS і визначений механізм травми. У формі пояснено обмеження моделі.
- mRUST враховує чотири кортикальні контури. Можна порівняти два огляди протягом сеансу. Зміна боку чи кістки скидає попередні оцінки. Якщо контур не видно, підсумку немає. Звичайний RUST залишається окремо.
- NUSS за таблицею Calori та співавт. (2014) для встановленого незрощення довгої кістки. Окремо показано внесок кістки, м’яких тканин і чинників пацієнта. Для відсутніх, неоднозначних чи непридатних для оцінювання даних є пояснення без бала. Автоматичних лікувальних рішень немає.
- У вебверсії виправлено додавання рентґенологічного атласу до обраного з результатів пошуку.
- Пройдено 68 модульних тестів JVM. Перевірено синтаксис 82 файлів Kotlin. Для локальних тестів вебверсії підготовлено рушій Kotlin/JS 2.1.20 з оновлених джерел. У проєкті Gradle залишається 2.1.21. Перевірено каталог, автономний вебінтерфейс і три нові шкали двома мовами, зокрема на ширині 320 px зі шрифтом 130 % та 1280 px зі шрифтом 100 %.
- Додаткові перевірки: `node qa/trauma_scores.cjs web/dist/clinical.js` та `python qa/trauma_scores.py web/dist/index.html`. Охоплено всі 256 комбінацій оцінок mRUST, межі груп NUSS, допустимі значення ISS і зміну коефіцієнтів TRISS.
- Незалежна фахова перевірка та [сценарії Android](../qa/ANDROID-STAGE-5A.md) ще попереду. Внутрішню збірку не створено.

## Частина 5b · критерії інфекції (6)

- До розділу інфекції додано три двомовні форми. Рушій спільний для Android і вебверсії. У каталозі 27 інструментів. Стаття FRI та форма FRI мають різні ідентифікатори для пошуку, обраного й історії. Зі статті є прямий перехід до форми.
- FRI за [консенсусом](https://pubmed.ncbi.nlm.nih.gov/28867644/) та [уточненням 2020 року](https://pmc.ncbi.nlm.nih.gov/articles/PMC7608516/). Окремо показано підтверджувальні та орієнтовні ознаки. Перевіряється строк після перелому для кількісної гістології.
- [Parvizi 2018](https://pubmed.ncbi.nlm.nih.gov/29551303/). Ориґінальна бальна модель для хронічної інфекції кульшового чи колінного ендопротеза в дорослих. Спочатку великі критерії. У передопераційному режимі приховано операційні знахідки. У разі сухої пункції не використовуються попередні синовіяльні результати. Взаємозамінні показники не додаються двічі. За неповних даних достатній для підтвердження бал позначено як нижню межу.
- [EBJIS 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7954183/). Три категорії за визначенням EBJIS. Якщо класифікувати випадок неможливо, форма пояснює причину. Застосовано обережніші обмеження за супутнього запалення та для віднесення до малоймовірної інфекції. Пороги сонікації стосуються лише неконцентрованої рідини.
- Незаповнені поля можна явно позначити як невідомі. Висновок містить підстави й застереження, які потрапляють і до копійованого тексту. Жодних призначень.
- Пройдено 85 тестів JVM, синтаксичну перевірку 89 файлів Kotlin та 3190 перевірок обома мовами у Kotlin/JS. Команди для повторення з локальним вебрушієм — `node qa/infection_criteria.cjs web/dist/clinical.js` і `python qa/infection_criteria.py web/dist/index.html`. Перевірено ширини 320 і 1280 px зі шрифтом 130 %, пошук, зміну етапу, копіювання й очищення.
- Залишаються [випробування на Android](../qa/ANDROID-STAGE-5B.md) та незалежна клінічна перевірка. Внутрішню збірку не створено.

## Частина 5c1 · суглоби, хребет і повторні переломи (6)

- Додано 7 інструментів, тепер їх 34. Український та англійський інтерфейси працюють з одними визначеннями Kotlin. Додано пошукові відповідники та переходи зі статей.
- Клініцист переносить оцінки із заповнених форм. SPADI NRS для плеча, MEPS для ліктя, mHHS для кульші та Lysholm для коліна. Для SPADI використано середнє двох відсотків із правилами Breckenridge і McAuley. Для mHHS збережено вихідну суму з 91 та показано результат множення на 1,1 з округленням до цілого. Тексти пацієнтських анкет не відтворено. Інтерфейс не є валідованим перекладом опитувальника.
- Порівняння двох оглядів одного боку діє протягом сеансу. Зміна боку, вихід або скидання очищають попереднє обстеження. Копіюється зміна бала з напрямком шкали. Числова зміна не оголошується клінічно значущою.
- [TLICS](https://pmc.ncbi.nlm.nih.gov/articles/PMC2779435/) і [SLIC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7491911/) обчислюються окремо для одного рівня. Форма розрізняє непевний стан зв’язок після обстеження та відсутність надійних даних. Невідповідність поправки SLIC неврологічному стану зупиняє розрахунок.
- [NOGG 2024](https://www.nogg.org.uk/full-guideline/section-4-intervention-thresholds-and-strategy) для вторинної профілактики після низькоенерґетичного перелому. Орієнтири Великої Британії позначено. Для десятирічної ймовірности є посилання на офіційний FRAX без передавання даних. Калькулятор FRAX у застосунок не вбудовано.
- Пройдено 101 тест JVM і перевірено синтаксис 96 файлів Kotlin. Для локального рушія Kotlin/JS 2.1.20 виконано 28 422 перевірки через `node qa/clinical_outcomes.cjs web/dist/clinical.js`. Інтерфейс перевірено через `python qa/clinical_outcomes.py web/dist/index.html` на ширині 320 та 1280 px зі шрифтом 130 %. Автономні вебсценарії пройдено.
- [Сценарії Android](../qa/ANDROID-STAGE-5C1.md) та незалежна фахова перевірка залишаються перед випуском. Інсталяційні пакети не створювалися.

## Частина 5c2 · розмітка клаптів (6)

- Загалом 35 інструментів. Перехід до розмітки з розділу ампутацій і через двомовний пошук. Дві методики UW мають окремі вихідні точки вимірювання. [Довгий задній клапоть гомілки](https://orthop.washington.edu/sites/default/files/files/tprintSkinFlapsText.pdf) та [рівні передній і задній клапті стегна](https://orthop.washington.edu/sites/default/files/files/AK1printskifl.pdf).
- Діяметр вимірюють на обраному рівні остеотомії. Для гомілки потрібен передньозадній розмір. Обвід не перераховується на діяметр. Зміна методики очищає попередні дані. Редагування виміру скидає підтвердження. Технічна межа введення 30–500 мм призначена для захисту від помилок одиниць.
- Міліметри й сантиметри, цілі показники на вході в міліметрах, точність до половини міліметра для розрахованих відстаней. Смуги показують співвідношення довжин. Рівень ампутації, кровопостачання та можливість закриття без натягу клініцист оцінює окремо.
- Пройдено 105 тестів JVM. Перевірено синтаксис 98 файлів Kotlin. `node qa/flap_geometry.cjs web/dist/clinical.js` охоплює 1 884 комбінації. `python qa/flap_geometry.py web/dist/index.html` перевіряє обидві методики та мови, зміну одиниць, пошук, копіювання, скидання й захист від неповних даних.
- [Випробування на Android](../qa/ANDROID-STAGE-5C2.md) і фахова перевірка перед клінічним використанням ще попереду. Збірку не створено.

## Частина 5c3 · місцева анестезія та розведення (6)

- Оновлено дві наявні форми. У загальному каталозі 35 інструментів, у розділі препаратів 18. Перерахунок спільний для автономної вебверсії та локальних ресурсів Android.
- Перевірка разової інфільтрації лідокаїном без адреналіну у здорового дорослого. Враховано вже введену кількість у мг або мл з концентрацією 0,5 % чи 1 %. Додатковий об’єм можна перевірити окремо. Для вже досягнутої межі доступний перехід до LAST навіть без зазначення наступної концентрації. Якщо йдеться лише про плян, попередження це уточнює. Інші місцеві анестетики та неповні відомості блокують розрахунок. Обмеження окремої методики в розділі блокад збережено.
- Розведення готового розчину однієї речовини. Для кожної концентрації окремо обирають мг/мл, мкг/мл або % маса/об’єм. Результат містить кінцевий об’єм, перераховані концентрації та кількість речовини. Якщо об’єми не відповідають обраним поділкам, автоматичного округлення немає. Сумісність і придатність розчину перевіряє фахівець. [Покажчик джерел](medications/sources.md) оновлено.
- `node qa/med_safety.cjs` охоплює дев’ять пар одиниць та 132 300 перевірок об’ємів за поділками шприца. `python qa/med_safety.py web/dist/index.html` перевіряє обидві мови, 320 та 1280 px, шрифт 130 %, відсутність мережевих запитів та скидання даних. У Chrome окремо перевірено локальні ресурси Android і вебверсію. Перевірки `qa/medications.cjs`, `qa/calc-dose-audit.cjs`, `qa/clinical-integration-149.cjs`, `qa/med-tools.cjs` та `qa/dose-inputs.cjs` пройдено.
- [Сценарії для Android](../qa/ANDROID-STAGE-5C3.md) відкладено до внутрішньої збірки. Клінічне застосування потребує окремої фахової перевірки.

## Частина 06a · Спільні дані у картках препаратів (7)

- Новий випадок відкривається зі списку чи картки. Після підтвердження вік і маса застосовуються в межах цього розділу. Фільтруються також схеми без розрахунку дози. МНВ, день лікування, CrCl, призначена доза й підтвердження залишаються окремими. Для ручних розрахунків перенесення маси потребує окремого натискання.
- Випадок залишається тільки в оперативній пам’яті до завершення, виходу з розділу або перезавантаження. Нового пацієнта слід починати з чистого випадку. Оновлено обидва описи конфіденційности.
- `python qa/med_case.py web/dist/index.html` перевіряє всі 152 картки і 362 схеми для трьох вікових груп, скасування змін, скидання, повернення й відсутність даних у сховищах. Пройдено 4 344 перевірки відбору в Chrome для двох мов, автономної вебверсії та локальних ресурсів Android. [Випробування на пристрої](../qa/ANDROID-STAGE-6.md) ще попереду.

## Частина 06b · Оцінка функції нирок у випадку (7)

- У розділі «Функція нирок» можна вказати стан і креатинін у мг/дл або мкмоль/л. Зміна одиниць скидає число. Зміна віку чи маси очищає ниркові показники. Оцінку CrCl за Кокрофтом–Ґолтом показано окремо від рекомендацій конкретного препарату. Джерела [NHS SPS](https://sps.nhs.uk/articles/calculating-kidney-function/) і [NKF](https://www.kidney.org/professionals/kdoqi/cockcroft-gault-equation-estimating-creatinine-clearance).
- Для дітей, нестабільної функції, діялізу, невідомого стану чи непридатного методу числової оцінки немає. Потрібно підтвердити відповідність використаної маси та стабільність креатиніну. Вік 18–120 років, маса 25–250 кг і граничні лабораторні числа є технічними межами вводу, клінічну придатність фахівець оцінює окремо.
- У випадку для вагової схеми еноксапарину при ТГВ збережено незалежне введення CrCl. Якщо оцінка недоступна, округлення змінює інтервал або цифри не узгоджуються з точністю введення, розрахунок дози блокується. Залишено попередні межі конкретної схеми. [Lovenox](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59) і [Clexane](https://www.medicines.org.uk/emc/product/1695/smpc). Інші дози автоматично не коригуються.
- Пройдено `node qa/case_renal.cjs` із 14 420 числовими перевірками та `python qa/med_case_renal.py web/dist/index.html` для обох інтерфейсів у Chrome. Повторено перевірку відбору схем 06a.

## Частина 06c · Алергії, дублювання й вибрані взаємодії (7)

- У редакторі випадку є два окремі списки з пошуком українською й англійською. Стани «невідомо», «немає», записи з каталогу та неповний перелік розрізняються. Повторне внесення препарату позначається. Відкриття картки лише зіставляє препарат з випадком, без змін списку.
- Збіг алергії або повторний запис блокує кнопки розрахунку цієї картки. Довідкові схеми залишаються видимими. 18 правил охоплюють вибрані комбінації. Попередження згруповано за проблемою з окремими джерелами. Відсутність попереджень не визначає сумісности. За наявности алергії потрібно перевірити склад та попередню реакцію, включно з перехресними реакціями й допоміжними речовинами поза автоматичною перевіркою.
- [Правила та джерела](../app/src/main/assets/meds/review.js) включають NICE CG183, NG5, інструкції DailyMed і британські SmPC, FDA і NHS SPS. Додатково зіставляється амоксицилін з комбінацією, яка містить клавуланат. Час, шлях, дозу та придатність поєднань оцінює клініцист.
- `node qa/case_review.cjs` перевіряє структуру повідомлень, 27 посилань, 152 найменування і всі 11 476 різних пар. Правила спрацювали для 258 пар. Це тест реалізації вибраних правил. Незалежна клінічна перевірка залишається обов’язковою. `python qa/med_case_review.py web/dist/index.html` охоплює списки, застереження, повернення, зміну та завершення випадку.

## Частина 06d · Звірка інфузії та обмежень випадку (7)

- Розрахунок безперервної інфузії за масою підтримує мкг/кг/хв, мкг/кг/год і мг/кг/год. Кількість препарату в кінцевому об’ємі вводять у мг або мкг. Можна вказати граничну дозу в тих самих одиницях, що й призначення, та незалежно звірити запляноване значення помпи у мл/год. Відсутність кожної з цих перевірок показано окремо. [Розрахунки доз](https://www.ncbi.nlm.nih.gov/sites/books/NBK430836/).
- Цілі числа для точної звірки до округлення. Невідповідність помпи, перевищення введеної межі та відсутність підтримки точного порівняння зупиняють відповідний розрахунок. Зміна одиниць очищає залежні поля. Помпою застосунок не керує. Введені межі, сумісність і точність обладнання перевіряє фахівець.
- Перевірки віку, маси, алергій та окремих обмежень активного випадку для пов’язаних форм. Окремий захист від приховування попередження про вже введену граничну дозу лідокаїну. Маса для ручного розрахунку може відрізнятися від маси випадку, тоді показується застереження.
- Пройдено 11 520 перерахунків у `node qa/case_infusion.cjs`, перевірки меж, введення й скидання в `python qa/med_case_infusion.py web/dist/index.html`. Перший повний прохід старого сценарію не задав обов’язкових одиниць. Його оновлено зі збереженням очікуваного результату та перевірки скидання. Повторний прогін `qa/medication-reader.cjs` пройдено для 258 екранів у кожній із шести конфіґурацій. Звірено всі 10 файлів локального розділу з переліком дозволених ресурсів WebView.
- Усі частини 06 реалізовано в робочій гілці. [Випробування Android](../qa/ANDROID-STAGE-6.md) і незалежна подвійна фахова перевірка попереду. Інсталяційних пакетів не створено.

## Частина 07a · Двомовна медична документація, TXT і DOCX (8)

- Вісім шаблонів для огляду, опису знимків, репозиції, операції, призначень, виписки, рекомендацій і направлення. У 32 розділах 143 поля. Окремі записи для повторних нейроваскулярних оглядів, імплантатів та призначень.
- Усі поля порожні на початку. «Невідомо», «Не оцінено» та «Не стосується» лікар вибирає явно. Пропуски ключових полів позначено в документі й у списку з переходом до поля. Мова заголовків і вибраних варіянтів змінюється незалежно від авторського тексту.
- Пошук з головної сторінки. Лише одна знеособлена чернетка в оперативній пам’яті, без автозбереження. Перегляд і підтвердження перед копіюванням або завантаженням TXT і редагованого DOCX. Нове редагування скидає підтвердження. Оновлено обидві копії політики конфіденційности.
- Пройдено `node qa/note_templates.cjs`, `node qa/note_model.cjs`, `python qa/note_docx.py --render` та `python qa/notes_ui.py web/dist/index.html web/OrthoTrauma-1.3.0-offline.html` у Chromium без мережі. Перевірено повернення назад, зміни мови, пропуски, ізоляцію чернетки й вміст завантажених файлів.

## Частина 07b · Автономний PDF для друку й пошуку (8)

- Один і той самий переглянутий документ можна зберегти як PDF на A4. Вбудовано два накреслення DejaVu Sans з ліцензією. Окремого доступу до мережі або друкарської служби не потрібно. Шрифти відтворюються командою `python tools/notes_font.py`.
- Нумерація сторінок, перенесення довгих записів, заголовок разом із початком поля. Якщо шрифт не має символу, редактор попереджає й залишає повний текст для TXT або DOCX.
- Пройдено `python tools/notes_font.py --check` і `python qa/note_pdf.py` для восьми шаблонів двома мовами, з перевіркою пошуку, меж сторінок, довгих записів і відмови для непідтримуваних символів. У вебтесті обох офлайн-варіянтів звірено завантажений PDF з уведеними даними. Оновлено перевірку складу автономного HTML.

## Частина 07c · Редактор і збереження документів в Android (8)

- Окремий локальний екран із головної сторінки й пошуку. Спільні шаблони й експорт у трьох темах, масштаб 85–130%. Тільки вісім дозволених ресурсів, без мережі й вебсховища. Канал приймає повідомлення тільки з конкретної локальної сторінки головного фрейму. Глобальна навіґація не обходить підтвердження виходу.
- Ручне копіювання до 192 КіБ і системний вибір місця збереження файлу до 8 МіБ. Після повороту Android може відновити одну чернетку з оперативної пам’яті в режимі редагування. Ліміт серіалізованого запису й умови очищення описано в [перевірках для пристроїв](../qa/ANDROID-STAGE-7.md). Дозвіл на експорт не відновлюється. Після виходу чи завершення процесу чернетки немає.
- Дев’ять модульних тестів JVM, синтаксичний розбір 101 файлу Kotlin без помилок. Перевірено відповідність усіх ресурсів, приймання 48 справжніх експортованих файлів і 16 текстових копій кодом JVM. У Chromium з підміною каналу Android пройдено три конфіґурації, зокрема відновлення чернетки, скасування й помилку експорту. Перевірено обидві вебверсії та шестисторінкові документи DOCX обома мовами.
- Застосунок для Android не складено. Перевірка на пристрої, системне збереження, поворот екрана й незалежна фахова перевірка шаблонів попереду.

## Частина 07d · Ширина статей і перевірки навіґації (12)

- Під час перевірки документації на окремому мобільному профілі Chromium нульова ширина одиниці `ch` звузила статтю до однієї літери в рядку. Додано запасні розміри для тексту й числових колонок змісту та джерел. Гранична ширина статті залишається 720 пікселів.
- Виправлено застарілі очікування тестів. У каталозі вже 35 калькуляторів, а в двох статтях є додаткові посилання на протокол седації. Перевірено обидва додаткові переходи й повернення. Додано перевірку ширини статті та копіювання переглянутого документа зі службовими позначками пропусків до ізольованого буфера обміну Chromium.
- Пройдено `qa/quick-offline.cjs` (82 переходи з поверненням, 126 порівнянь на мову), `qa/interface-quick.cjs` (обидві мови, дві теми) і `qa/guide-directory.cjs` (108 дій, 126 ілюстрацій і 27 випадків на мову). Наступна частина 8 — відповідності розділів застосунку, статей і книжок.

## Частина 08a · Спільний реєстр статей і книжок (9)

- 27 автономних статей пов’язано з 64 унікальними ресурсами. У покажчику 21 публікація, 29 переходів до АО, 11 розділів Кемпбелла та 3 розділи дитячої травматології двома мовами. Для 24 зв’язків є локалізовані переходи до конкретних розділів блогу.
- [Походження, мовні варіянти й адресація](connections.md). Зареєстровано 108 зв’язків та 88 основних адрес без копіювання текстів і книжок. У браузері вибірково перевірено переходи для кожного типу джерел. Для 27 тем є принаймні одна публікація та одне дотичне книжкове джерело.
- Виконано `python qa/connections.py` із 16 негативними перевірками, зокрема для повторів, підміни мови й помилок у нумерації.

## Частина 08b · Пошук і переходи у вебверсії (9)

- Покажчик відкривається з браузера, переліку статей або результатів пошуку на головній. Є двомовний пошук за темою, назвою та сторінкою, фільтри за джерелом, закладки з поверненням вилученої позиції й переходи до автономних статей. У кожній з 27 статей доступна добірка дотичних джерел.
- В обох вебваріянтах перевірено 64 позиції та 216 двомовних переходів у статтях, пошук, фільтри й закладки за допомогою `qa/connections_web.py`. Перевірено ширину 320, 390 і 1280 пікселів, світлу й темну теми, текст до 130%. Тест звіряє адреси без виходу в мережу. Віддалене читання потребує інтернету.

## Частина 08c · Автономні словники та керування версіями (9)

- Три словники по 55 термінів із двомовними назвами охоплюють травму й невідкладні стани, верхню та нижню кінцівки. Додано 361 пошукове слово чи словосполучення та 197 зв’язків з усіма 27 статтями. Словники мають 46 748 байтів вихідних даних та входять до застосунку. Пошук на головній і в покажчику враховує вибір користувача.
- Вебверсія тримає на пристрої тільки версію та контрольну суму вибраного словника. Є розмір, кількість термінів, оновлення через нову редакцію застосунку, підтвердження вимкнення й ізоляція помилок. Синхронізовано обидві копії політики конфіденційности.
- Перевірки `qa/connection_packs.py`, `qa/dictionaries_web.py` і `qa/verify-medication-bundle.py` охоплюють цілісність, мову, пошук із головної, повернення зі статті, зміну версії, помилки сховища та зміну одного байта. [Оновлення даних](connections.md).

## Частина 08d · Покажчик і словники в Android (9)

- Додано вхід із головного пошуку, браузера, переліку статей і кожної з 27 статей. Фільтри враховують джерело й поточну тему. Зі словникової статті можна перейти до довідника. Стан пошуку, вибір розділу й позиція початкової статті зберігаються в пам’яті на час переходів.
- Блог відкривається у вбудованому браузері, книжки за перевіреними адресами передаються системному браузерові. Для трьох словників передбачено перевірку розміру, версії й контрольної суми. Основна перевірка даних `tools/check_library.py` тепер також охоплює спільний покажчик і словники.
- Пройдено 22 модульні тести JVM, звірено 216 маршрутів, три словники й три пошкоджені копії. Синтаксичний розбір 104 файлів Kotlin без помилок. Пройдено вебперевірки обох мов, швидких дій, переходів і порівнянь. [Сценарії на Android](../qa/ANDROID-STAGE-8.md) залишено до етапу 12. APK і AAB не формували.
- Частини 08a–08d завершено у вихідному коді. Наступна частина 9 охоплює інтерфейс і доступність.

## Частина 09a · Двомовний пошук і підказки для виправлення помилок (10)

- Спільний покажчик містить 555 додаткових назв і скорочень для 27 статей та 35 калькуляторів. Доступний на головній, у статтях і в переліку калькуляторів. Точний збіг додає дотичний результат без дублювання.
- Якщо збігів немає, пошук пропонує до трьох варіянтів із довідника. Заміна лише за вибором користувача. Для чисел, одиниць дозування й коротких скорочень виправлення не пропонуються. Медикаменти й клінічні значення лишаються без змін.
- Перевірено п’ять тестів SearchAssist на JVM та `qa/search_assist.py` без мережі обома мовами. Для 2 578 пошукових запитів порівняно відповідники та підказки Kotlin і JavaScript.

## Частина 09b · Голосовий пошук із переглядом запиту (10)

- На головній сторінці додано голосове введення українською й англійською. Кожен сеанс починається окремою дією після попередження про можливе мережеве опрацювання звуку. Розпізнана фраза потребує перевірки та вставлення. Застосунок не просить нового дозволу на запис аудіо. У разі помилки чи скасування можна продовжити ручне введення.
- Синхронізовано політику конфіденційности, додано піктограму й оновлено перевірку вебфайлів. Чотири модульні тести VoiceQuery та `qa/voice_search.py` з імітацією розпізнавання перевіряють відмову, відсутність сервісу, скасування й запізнілі відповіді. Живе диктування й поведінка після повороту екрана потребують перевірки на пристрої.

## Частина 09c · Віджет і швидкі дії з головного екрана (10)

- Адаптивний віджет Android і ярлики застосунку відкривають чергування, атлас класифікацій, калькулятори або статті. Для малого розміру передбачено піктограми зі звуковими підписами TalkBack. Мова й тема успадковуються із застосунку. На віджет не потрапляють історія, назви прочитаних статей чи дані огляду.
- Приймаються лише відомі дії без адрес. Зайнятий екран потребує підтвердження переходу. Дію можна скасувати, зокрема під час редагування чернетки. У встановленій вебверсії до наявних ярликів додано калькулятори й статті. Кількість видимих ярликів залежить від оболонки.
- Пройдено `qa/quick_widget.py` та п’ять тестів QuickTarget на JVM. Перевірка вигляду й оновлення в системній оболонці Android залишена до етапу 12.

## Частина 09d · Головний екран, доступність і відновлення читання (10)

- Порядок шести розділів можна змінювати окремими кнопками й повернути до початкового. У компактному режимі видно назви. Під час активного огляду «Чергування» з поясненням тимчасово стає першим. Порядок, записаний на пристрої, не змінюється.
- Панелі можна залишити видимими під час читання. Картку продовження з назвою розділу можна перемістити під поле пошуку. Після вимкнення історії збережені позиції стираються. Вебверсія читає старі записи й за зміни розташування блоків може повернутися до початку потрібного розділу.
- Три тести HomeOrder на JVM і шість сценаріїв `qa/home_order.py` для двох локальних вебверсій охоплюють порядок, фокус, масштаб тексту до 130 %, перезапуск, попередній формат записів та очищення. [Перевірки етапу 9 і сценарії для телефона](../qa/ANDROID-STAGE-9.md).

## Частина 10a · Навчальні картки та інтервальне повторення (11)

- Джерелом відповідей є локальний довідник. Є 27 випадків, 54 ситуації з вибором тактики й 55 зображень, а також по 20 нових запитань з анатомії, остеосинтезу й типових помилок. Усього 196 двомовних карток. Для кожного нового запитання перевіряється відповідність заголовка та індексу розділу.
- Самооцінка визначає наступне повторення. «Ще раз» повертає картку за 10 хвилин, «Складно» за добу, «Знаю» за 3, 7, 14, 30, 60 або 90 днів. Окреме сховище містить лише відомі ідентифікатори карток та числа. Немає відомостей з огляду чи історії пошуку.
- Перевірки `node qa/learning_model.cjs`, `python tools/check_library.py` і `python qa/guide-safety.py` охоплюють прив’язку до джерел, мовні пари, чергу повторень, пошкоджені записи й очищення. Повторну клінічну перевірку першоджерел заплановано на етап 11.

## Частина 10b · Навчальні заняття у вебверсії та спільний екран (11)

- «Навчання» доступне на головній сторінці, у пошуку й переліку статей. Можна вибрати один із шести напрямів, тему, режим і довжину заняття. Під час паузи заняття залишається у пам’яті до виходу з розділу. Після відкриття пояснення доступні оцінки й час до наступного повторення.
- Зображення доступні без мережі зі збільшенням 2× і 4× та відомостями про джерело й ліцензію. Після заняття можна одразу повторити складні картки. У статистиці є окреме очищення з підтвердженням. Оновлено обидві копії політики конфіденційности.
- `qa/learning_web.py` перевіряє обидві локальні вебверсії, зміну мови без втрати поточної картки, паузу, пропуск, повторення, відновлення, скасування очищення, обидві теми, ширину 320 і 1100 пікселів та роботу за недоступного сховища.

## Частина 10c · Навчання в Android та перевірка всього набору (11)

- Додано входи з головної сторінки, пошуку та переліку статей. Локальний екран має окреме сховище й отримує лише параметри відображення, потрібні файли довідника, навчальні матеріяли та зображення. Підтримано системне повернення з перегляду зображення й із заняття.
- Пройдено три тести LearningRoute на JVM і перевірку синтаксису Kotlin. В ізольованому Chromium відтворено сторінку для Android. Через інтерфейс звірено запитання, відповіді й джерела на 196 картках двома мовами та декодовано 55 зображень. Перевірку в системному WebView і на телефоні залишено до внутрішньої збірки.
- Додано порівняння навчальних файлів під час майбутньої перевірки пакетів. [Команди та сценарії для пристроїв](../qa/ANDROID-STAGE-10.md).

## Частина 11a · Ілюстрації, ліцензійні записи й дозволи Android (12)

- Звірено 61 растрове зображення, 86 векторних схем, 75 піктограм і дозволи вихідного маніфесту Android. Перевірено відповідність ресурсів у двох локальних вебверсіях.
- Додано перевірку `qa/assets_permissions11.py`. [Огляд](assets-permissions-11.md) розмежовує автоматичні перевірки, ручне звіряння з оригіналами та перевірку зведеного маніфесту під час пакування.

## Частина 11b · Дозування і дублювання ліків (12)

- Уточнено за інструкцією ALTAN інтервали в/в парацетамолу, застереження щодо сумарної дози й відбору об’єму для дітей. Перетин категорій у таблиці інструкції при CrCl 50 мл/хв позначено окремо. Оновлено лише сім залежних контрольних записів.
- Узгоджено блокування окремого розрахунку за дублювання амоксициліну або поєднання місцевих анестетиків. Довідка доступна навіть тоді, коли автоматичний розрахунок заблоковано.
- [Обсяг клінічної перевірки й джерела](medication-review-11.md). Новий тест охоплює 49 001 значення маси, граничні значення кліренсу та 14 комбінацій з урахуванням порядку. Контрольні суми 362 схем виявляють зміни, але не засвідчують клінічної правильности всіх призначень.

## Частина 11c · Межі ІМТ і перевірка 35 калькуляторів (12)

- Виправлено показ ІМТ дорослих та дитячих перцентилів, якщо округлення створювало видимість переходу в наступну категорію. Інтерпретація використовує неокруглений показник.
- [Перевірка 35 калькуляторів](scores-11.md) охопила 245 полів. Відтворено 1 986 двомовних сценаріїв на JVM та в Kotlin/JS. Результати й рішення про відхилення вхідних даних збіглися. Запуск спільного обчислювального коду на JVM не охоплює інтерфейсу Android.

## Частина 11d · Мовні пари, числа та адреси джерел (12)

- [Перевірка структурованих даних](content-audit-11.md) охоплює 6 019 мовних пар, з них 1 627 із числами. Для 39 розбіжностей між знаками нерівности й словесними межами зіставлено запис порогів.
- Додано відтворюваний перелік 856 різних адрес із посиланнями на всі 1 450 місць використання. Перевірка синтаксису не встановлює доступности сторінок, рівнозначности перекладів або чинности рекомендацій.

## Частина 11e · Окремі клінічні питання та сила рекомендацій (12)

- Для 27 статей під відповідним джерелом показано предмет і дату звірки одного питання, вид документа та, якщо наведено, оригінальну оцінку авторів. Попередня дата редакції статті збережена. [Пояснення](source-reviews-11.md).
- На обох локальних вебверсіях пройдено всі статті двома мовами без мережі. Перевірено відповідність посилань, порядок, перемикання мови й відображення на ширині 320 і 1280 пікселів. Синтаксис Kotlin перевірено окремо.

## Частина 11f · Журнал змін і повідомлення про помилку (12)

- До налаштувань обох платформ додано спільний журнал змін українською та англійською. Кількість контрольованих мовних пар зросла до 6 027.
- Із налаштувань або статті можна відкрити поштову чернетку. До теми листа зі статті входить лише її публічний ідентифікатор і позначка застосунку про помилку. Дані випадку, запит, історія, вкладення не додаються. Без поштової програми можна скопіювати адресу. Уточнено обидві копії політики конфіденційности.
- `qa/support11.py` перевіряє склад посилання та відсутність мережевих запитів у Chromium на обох локальних вебверсіях. Поштову програму під час тестів не викликали. Поведінку Android із поштовою програмою й без неї перевірити на пристрої.

## Частина 11g · Далтепарин і вікові межі (12)

- Для далтепарину звірено чотири схеми, застереження щодо нейроаксіальних процедур, початкові дози в дітей і моніторинг за [інструкцією та рекомендаціями](medication-review-11.md). Уточнено підпис першої вікової групи, підтвердження перед розрахунком і повідомлення біля результату. Меж застосування й коефіцієнтів дози не розширювали.
- Додано 216 вікових сценаріїв до тесту `qa/medication_boundaries11.cjs`, перевірено локальні ресурси Android у Chromium обома мовами. Оновлено чотири контрольні записи й обидва покажчики схем.
- Продовжити за [покажчиком джерел](medications/dose-review.md). Повторні перевірки `qa/medication-index.cjs`, `qa/pathway-index.cjs` та `qa/dose-review.cjs` виконувати з `--check`.

## Частина 11h · Варфарин і невідкладна реверсія (12)

- Звірено [вісім схем](reversal11.md) для п’яти препаратів. З протоколу реверсії можна перейти до протаміну для НФГ і еноксапарину. Додано едоксабан до розділу інгібіторів Ха.
- Розрахунок KCENTRA враховує запис про алергію на гепарин, попередній запис КПК і невідповідність переліку антикоагулянтів. Формула показує фактичну розрахункову масу. Додано 90 перевірок граничних значень дози.

## Частина 11i · Прямі пероральні антикоагулянти (12)

- Звірено [13 схем](doac11.md) для апіксабану, ривароксабану, дабігатрану й едоксабану. Перевірено 25 вагових груп і 66 граничних значень.
- У дитячих розрахунках додано перевірку ниркової функції за препаратом і віком, уточнено умови початкової терапії й лікарські форми. Зміна даних скидає попередній результат. Обидві мови перевірено в Chromium на локальних ресурсах Android і у двох вебверсіях.

## Частина 11j · Парентеральні антикоагулянти (12)

- Звірено [13 схем](inject11.md) для НФГ, еноксапарину, фондапаринуксу, арґатробану й бівалірудину. Додатково звірено протипоказання для далтепарину. Запис про реакцію на гепарин тепер перевіряється для обох низькомолекулярних гепаринів.
- У картці НФГ перевірка призначеного дитячого болюса враховує вік, масу й межу кількости одиниць. Для фондапаринуксу додано контроль ниркової функції. Пройдено 216 вікових сценаріїв еноксапарину, 10 001 значення маси для фондапаринуксу та окремі перевірки болюса й інтерфейсу.

## Частина 11k · Антиаґреґанти, гемостаз і тромболізис (12)

- Звірено [10 схем](haemo11.md) для шістьох препаратів. Уточнено застереження щодо десмопресину, аспірину, клопідогрелю, транексамової кислоти й альтеплази та дозування за фактичним вмістом фібриногену у флаконі.
- У випадку з розрахованим CrCl нижче порога, нестабільною функцією нирок або записом про можливе поєднання з глюкокортикоїдом автоматичне дозування десмопресину зупиняється до звірки. Перевірено зміну даних поточного випадку, підтвердження та відсутність старого результату.
- [Покажчик звірених питань](medications.md) охоплює 48 схем 21 препарату цієї групи, враховуючи далтепарин з 11g. Оновлено тест форм `qa/dose-inputs.cjs` для окремої перевірки дитячих ниркових показників.

## Частина 11l · Дата й предмет звірки в картках препаратів (12)

- Додано українські та англійські пояснення до 21 картки в розділі «Першоджерела». Дата стосується зазначених питань. У решті 131 картки та 86 протоколах позначка відсутня.
- Контрольна сума охоплює кожну таку картку разом з дозуванням, обома текстами, датою та посиланнями. Зміна потребує повторної звірки.
- У Chromium перевірено розгортання й згортання, обидві мови та перенесення тексту при 130% у ресурсах Android і двох вебваріянтах. Окремий тест загального пошуку виявив, що непрямий збіг у каталозі книжок випереджає калькулятор за запитом `renal`.

## Частина 11l-search · Пріоритет точних збігів у загальному пошуку (12)

- Загальне посилання на статті й книжки розташовано після точних збігів за ключем, назвою чи синонімом. Для `renal` першим іде калькулятор функції нирок, далі розрахунок для медикаментів. Запит `enoxaparin CrCl` веде до розрахунку для еноксапарину.
- Запити «книжки» й `books` відкривають каталог без фільтра, «словник» та `offline dictionaries` — керування словниками. Запит про конкретний термін зберігається при переході.
- Перевірено 20 тестів пошуку Kotlin в ізольованому середовищі JVM з підставленими ідентифікаторами ресурсів. У двох локальних вебваріянтах перевірено пошук, підказки, 165 двомовних термінів і повернення до запиту. Після одноразового перевищення часу відкриття офлайн-файлу повторна перевірка пройшла з тим самим лімітом. Інтерфейс Android на пристрої ще належить перевірити.

## Частина 11m1 · Парацетамол і метамізол (12)

- Звірено [вісім схем](nonopioid11m.md). Для розрахунків парацетамолу за масою додано облік попередніх доз за 24 год та перевірку сумарної межі при зміні шляху введення.
- Додано двомовні застереження для поєднань парацетамолу з варфарином і метамізолу з аспірином. Випробувано граничну суму й мінімальне перевищення для 49 001 значення маси.

## Частина 11m2 · Опіоїди й перевірка попередніх ліків (12)

- Уточнено [14 схем для шістьох опіоїдів](opi11m.md). Додано перевірку сумісности кількох опіоїдів у переліку. Для морфіну передбачено окреме застереження щодо лінезоліду й блокування стандартного розрахунку при ненадійній або суттєво зниженій нирковій функції.
- Для назальної форми фентанілу узгоджено підтвердження першої дози, концентрації та стану дитини. Підпис результату розрізняє об’єм для обох ніздрів та об’єм для заповнення розпилювача.

## Частина 11m3 · НПЗП, добові межі та ниркові застереження (12)

- Переглянуто [20 схем для 10 НПЗП](nsaid11m.md). Відокремлено застереження щодо ризику в старшому віці від зменшеної дози кеторолаку за інструкцією. Для целекоксибу наведено джерело, що містить обидві потрібні дитячі форми.
- Додано перевірку дублювання НПЗП перед дитячим розрахунком, попередження про взаємодію аспірину з ібупрофеном і видиму межу за 24 год для дитячого ібупрофену. Звірено пороги CrCl, включно з дробовими значеннями на межах.

## Частина 11m3a · Уточнення перевірки НПЗП за віком та масою (12)

- Повторна перевірка 11m3 виявила хибне повідомлення про блокування розрахунку в дорослому випадку. Тепер при дублюванні НПЗП повідомлення про блокування з’являється лише за наявности відповідного вікові й масі обчислення. Саме застереження про поєднання препаратів збережено для всіх вікових груп.
- Перевірено на штучних даних перехід з дорослої картки на дитячу за незмінного переліку препаратів. Для відновлення використовуйте 11m3a або новішу редакцію.

## Частина 11m4 · Допоміжна терапія й підсумок знеболення (12)

- Звірено [10 схем для семи препаратів](adjuvants11m.md). Для габапентину та прегабаліну враховано ниркову функцію й окремий статус діялізу. Для дулоксетину оцінку ШКФ відокремлено від CrCl. Перевірка переліку враховує дулоксетин із ципрофлоксацином, поєднання габапентину й прегабаліну та баклофен з опіоїдами.
- У групі знеболення [позначено предмет і дату звірки](medications.md) для 25 карток із 52 схемами. Разом з гемостазом — 46 карток і 100 схем. В інших шістьох групах залишаються 106 карток і 262 схеми, окремі питання в них уже перевірялися.
- У Chromium на локальних ресурсах Android та у двох вебваріянтах перевірено обидві мови, позначки й попередження в поточному випадку. Для 11 476 пар препаратів перевірено симетричність і відповідність 27 правилам, за якими позначено 289 пар. Окремо перевірено 112 прикладів дозування кожною мовою. Факт проходження тестів не є клінічним погодженням.
- Для відновлення використовуйте цю або новішу редакцію. Встановлення на пристрої, перевірка посилань, що не відкрилися безпосередньо, та звірка з місцевими інструкціями залишаються окремими завданнями.

## Додаткова звірка політики конфіденційности · 31 грудня 2026

- В обох двомовних копіях § 6 усунено розбіжність: основний маніфест декларує `INTERNET` і `POST_NOTIFICATIONS`, а не лише `INTERNET`. Дозволи й код застосунку не змінено.
- Під час уже заплянованого внутрішнього тестування перевірити на чистому встановленні Android 13+: нагадування типово вимкнені; відмова в дозволі, повторне надання дозволу й вимкнення нагадувань; відсутність даних пацієнта в сповіщеннях. Звірити об’єднаний маніфест кожної збірки з остаточним текстом політики. Ці перевірки на пристрої ще не виконано; APK не створено, стабільний випуск не змінено.

## Частина 11n1 · Цефазолін · 1 січня 2027

[11 схем і джерела](cefazolin11n.md). У випадку додано ниркове застереження без автоматичної заміни чи відтермінування першої дози. Перевірки — `node qa/cefazolin11n.cjs`, `python qa/haemostasis_case11.py`. Решту 40 препаратів цієї групи (129 схем) опрацьовано нижче.

## Частина 11n2a · Протимікробна терапія від цефуроксиму до лінезоліду · 1 січня 2027

[15 карток, 76 схем](11n2a.md). Для ванкоміцину з гентаміцином або піперациліном/тазобактамом застосунок нагадує звірити шлях уведення. Сам перелік ліків не розрізняє внутрішньовенного й ентерального застосування.

## Частина 11n2b · Антибіотики від ципрофлоксацину до тейкопланіну · 1 січня 2027

[16 карток, 33 схеми](11n2b.md). Додано застереження щодо фторхінолонів із системними кортикостероїдами й еритроміцину з колхіцином. Уточнено додаткову дозу ертапенему після гемодіялізу та розбіжність між інструкцією до оксациліну й настановою IDSA.

## Частина 11n3 · Завершення протимікробної групи · 1 січня 2027

[Звірка](antifungal11n3.md) · 9 карток, 20 схем. Уточнено гемодіяліз, взаємодії й межі застосування препаратів. Позначено предмет звірки в усіх картках цієї групи. Тест — `node qa/antifungal11n3.cjs`.

## Частина 11o · Невідкладна терапія · 1 січня 2027

[Звірка](emergency11o.md) · 25 карток, 58 схем. Уточнено критичні відмінності шляхів уведення, вікові обмеження, показання до налоксону, кетаміну й магнію. Тест — `node qa/emergency11o.cjs`.

## Частина 11p · Кісткова тканина й профілактика · 1 січня 2027

[Звірка](bone11p.md) · 25 карток, 47 схем. Уточнено повторну оцінку лікування бісфосфонатами, застереження до стероїдів, профілактику сказу й правця. Тест — `node qa/bone11p.cjs`.

## Частина 11q · Діабет і лікування у відділенні · 1 січня 2027

[Звірка](ward11q.md) · 15 карток, 17 схем. Уточнено контроль калію, гіпоглікемію, інтервали між ліками та безпеку внутрішньовенного заліза. Тест — `node qa/ward11q.cjs`.

## Частина 11r · Наскрізна перевірка · 1 січня 2027

[Звіт і відтворення](verification11r.md) · [Предмет звірки карток](medications.md). Позначки охоплюють 152 картки й 362 схеми. Звірено обчислення на JVM і в обох мовах браузерної версії. Підтверджено відповідність спільних файлів, двомовних приміток та ілюстрацій. На пристрої застосунок ще не випробувано.

## Частина 12а · Підготовка без пакування · 1 січня 2027

Для внутрішнього варіянту зарезервовано код 159, назву 1.3.0-internal.29 та окремий ідентифікатор. Публічний варіянт залишено на коді 158. [Сценарії перевірки](../qa/ANDROID-STAGE-12.md) і [контроль конфіґурації](../qa/internal12.py). Попередні сценарії пакування не запускалися.

## Частина 12a-jvm · Перевірки поза Android SDK · 1 січня 2027

[Автономний запуск](../qa/jvm12.py) охопив 33 із 44 тестових класів. Пройдено 168 тестів, включно з попередніми 150. Весь набір Gradle не стартував через неприйняту в середовищі ліцензію Android SDK Platform 37.1. Зведений маніфест та інсталяцію не перевірено. Остання зміна прикладного коду й конфіґурації — 4018413. Пакетів не створено, публічні канали не змінено.

## Частина 12b-sdk · Android SDK 37.1 і контроль пакування · 1 січня 2027

Платформу 37.1 встановлено через SDK Manager після підтвердження ліцензії. Додано [перевірку завдань Gradle](../qa/no-package.gradle) для тестів, Android Lint і зведення маніфестів. Пакування застосунку, підписання, встановлення й публікація блокуються перед виконанням. [Відтворення перевірок](../qa/ANDROID-STAGE-12.md).

## Частина 12c-manifest · Зведені маніфести Android · 1 січня 2027

Обидва зведені маніфести пройшли перевірку дозволів і компонентів. Початкові сценарії не враховували додані AndroidX службові компоненти. Тепер перевіряються точна назва й рівень захисту внутрішнього дозволу, окремий захист приймача профілів та адреса провайдера ініціялізації. Шість тестів охоплюють правильний приклад і відхилення 29 неприпустимих змін. Нових запитів дозволів до користувача немає.

## Частина 12d-browser · Пошук на сторінці й жести WebView · 1 січня 2027

У першому запуску Gradle пройшли 247 тестів із 44 класів. Після попереджень компілятора переведено пошук на сторінці на TextFieldState. Запит лишається в пам’яті поточного WebView. Для довгого вставленого тексту збережено обмеження у 256 кодових одиниць UTF-16 без розриву суроґатної пари. Уточнено обробку тривалого натискання й оновлення свайпом. Додано тест на межу вводу. Kotlin debug скомпільовано без попереджень. В автономному наборі пройшли 169 тестів із 33 класів.

## Частина 12e-compat · Редактор нотаток на Android 10 · 1 січня 2027

Lint для debug і release двічі позначив той самий виклик у NoteScreen. Метод налаштування захоплення вмісту для WebView тепер викликається з API 30. Вікно редактора зберігає FLAG_SECURE, а автозаповнення редактора та збереження його стану засобами View вимкнено з API 26. Уточнено створення URI редактора й листа для зворотного зв’язку та відновлення налаштувань словника після помилки запису. Перевірено вебчастину редактора на ширинах 320, 390 і 760 із двома мовами. Поведінку на фізичному пристрої ще не перевіряли.

## Частина 12f-widget · Двомовний віджет і доступність · 1 січня 2027

Загальні параметри віджета лишаються чинними від API 26. Для Android 12 та новіших окремо задано кількість клітинок і попередній перегляд. Зберігається один опис на кнопку, навіть коли підпис заховано. Піктограми позначено як декоративні. Вимкнено поділ ресурсів за мовами, щоб українські й англійські підписи були доступні без додаткового завантаження. Порядок швидких дій фіксований. Додаткові повідомлення про відкриття клінічних інструментів для ранжування не надсилаються, тому підказку ReportShortcutUsage вимкнено лише для функції публікації ярликів.

Перевірено [чотири дії віджета й п’ять ярликів вебзастосунку](../qa/quick_widget.py). Після оновлення редактора й віджета 248 тестів у 44 класах пройшли без пропусків.

## Частина 12g-packs · Відновлення налаштувань словника · 1 січня 2027

Увімкнення й оновлення словника записує його версію, вимкнення вилучає ключ. Після невдалого запису відновлюється попереднє значення у пам’яті. Для цього збережено перевірку результату commit(). [Вісім перевірок](../qa/pack_storage12.py) охоплюють успішний і невдалий запис за трьох початкових станів, застарілу зміну та відмову читання даних. Вони виконують функцію changePack на JVM із модельованим сховищем. Запускати за допомогою `python -B qa/pack_storage12.py` з тим самим KOTLIN_COMPILER_DIR, що й для jvm12.py.

## Частина 12h-gradle · Повна перевірка Gradle без пакування · 1 січня 2027

[Підсумки та відтворення](../qa/ANDROID-STAGE-12.md) · [Звірка результатів](../qa/gradle12.py). Остання зміна застосунку — 793b7ee. Gradle завершив перевірку успішно. Усі 248 тестів із 44 класів пройшли без пропусків. У звітах Lint для debug і release немає зауважень. Звірено обидва зведені маніфести. Інсталяційних пакетів не створено. Залишилися тільки перевірки, що потребують встановлення застосунку.

## Частина 12i-apk · Підписаний OrthoTrauma Test 159 · 1 січня 2027

Після дозволу на тестовий APK [побудовано](https://github.com/famous37/orthotrauma-android/actions/runs/53158722737) лише внутрішній варіянт 1.3.0-internal.29 із попередньою ідентичністю підпису. Стабільна версія має іншу назву пакета.

## Частина 12j-device · Встановлення, оновлення й автономний запуск · 1 січня 2027

На Android 15 і 17 відтворено перехід із 1.3.0-internal.28 без очищення сховища. Українська мова й позначка обраної статті збереглися. На чистій системі перевірено двомовну форму в статті та чотири швидкі переходи. [Перший запуск](https://github.com/famous37/orthotrauma-android/actions/runs/53159415904) виявив помилки сценаріїв навіґації й прокручування.

## Частина 12k-apk-audit · Звірення підписаного пакета · 1 січня 2027

За допомогою [qa/apk159.py](../qa/apk159.py) перевірено контрольну суму, підписи v2 і v3, маніфест, правила резервного копіювання та байтову тотожність 53 файлів ресурсів у каталозі assets.

## Частина 12l-retest · Перевірка збереженої позиції й прокручування · 1 січня 2027

Після повернення до каталогу тест перевіряє вибрану статтю на збереженій позиції та обидві панелі. Під час навантаження жести виконуються на полях поза картками й покликаннями. [Повторний запуск](https://github.com/famous37/orthotrauma-android/actions/runs/53160083436) використовує той самий підписаний файл.

## Частина 12m-compat · Сумісність зі стабільною версією · 1 січня 2027

До окремого набору перевірок додано одночасне встановлення стабільного й тестового пакетів, незалежність вибору мови, поворот екрана в редакторі та відкриття навчального розділу зі збільшеним системним шрифтом.

## Частина 12n-webview · Редактор на Android 10 і 11 · 1 січня 2027

У вихідних образах Google APIs редактор показував повідомлення про недоступність WebView. Збережено окремі перевірки безпечного повернення з цього стану та повторного відкриття редактора на емуляторах AOSP з оновленим компонентом із Android SDK. Системний компонент до APK не додається.

## Частина 12o-download · Окремий тестовий випуск на GitHub · 1 січня 2027

[OrthoTrauma Test 159](https://github.com/famous37/orthotrauma-android/releases/tag/test-1.3.0-internal.29) позначено як попередній випуск. [Публікація](https://github.com/famous37/orthotrauma-android/actions/runs/53161005857) перевіряє результати випробувань, сертифікат, версію, розмір контрольного списку та точну суму SHA-256. Файл за прямим покликанням побайтово збігся з перевіреним APK. Усі сім файлів стабільного випуску v1.3.0 зберегли свої контрольні суми.

## Частина 12p-evidence · Знімки екрана з емуляторів · 1 січня 2027

Збережено десять ориґінальних знімків із перевірок Android 15 і 17. Серед них чотири стани переходу із коду 158 на 159, обидві мови шкали коми Глазго, медикаменти, атлас, темна тема та розгорнута ілюстрація.

## Частина 12q-verified · Підсумкова перевірка тестового APK · 1 січня 2027

[Звіт і пряме завантаження](internal159/README.md). Успішні всі вісім основних сценаріїв Android 15 і 17 та п’ять окремих перевірок сумісности. На Android 10 і 11 зі старим WebView 74 або 83 редактор попереджає про недоступність, з оновленим WebView 124 на образах AOSP він відкривається. На Android 17 перевірено WebView 145. Прямі покликання на APK та його контрольну суму перевірено незалежним завантаженням.

## Частина 13a-site · Пряме відкриття drshlemko.com · 1 січня 2027

Кнопка браузера одразу відкриває https://www.drshlemko.com/. Вилучено каталог перед сайтом, лічильник, перемикач вкладок і команду відкриття в новій вкладці. У меню залишилися історія, пошук та інструменти сторінки. Панелі розташовано поза видимою ділянкою WebView. У повноекранному режимі повертайтеся системним жестом «Назад». [Підписаний тестовий варіянт 160](https://github.com/famous37/orthotrauma-android/actions/runs/53162390129).

## Частина 13b-device · Перевірка вебсторінок і переходу 159 → 160 · 1 січня 2027

До випробувань додано [сценарій для сайту](../qa/site160.py) з вимірюванням меж WebView, перевірку повідомлення без мережі та оновлення зі збереженням мови й обраної статті. Усі 248 модульних тестів пройшли, Lint не знайшов зауважень у debug та release. Підписаний пакет звірено з вихідними ресурсами.

## Частина 13c-layout · Панелі браузера та закріплені елементи · 1 січня 2027

На емуляторах GitHub перехід до сайту спричинив перевірку трафіку Google. Окремо перевіряємо межі підписаного застосунку та розташування закріплених елементів на тестовій сторінці в тимчасовому налагоджувальному варіянті. Код сторінки не входить до підписаного APK.

## Частина 13d-fullscreen · Повноекранний режим і пошук книжок · 1 січня 2027

На Android 15 відкрито сторінку drshlemko.com і медичну бібліотеку, збережено знімки. До повторної перевірки додано обробку системної підказки Android, яка з’являється під час першого переходу на весь екран. Пошук українського каталогу окремо перевірено в Chromium за чотирьох розмірів вікна.

## Частина 13e-catalog · Пошук у каталозі й знімки з Android 15 · 1 січня 2027

Збережено знімки із завантаженого сайту на Android 15. На локальній копії українського каталогу поле пошуку приймало введення за ширини 320, 390, 411 та 760 CSS-пікселів. У портретному положенні відтворено прокручування до ділянки перед блоком «Від перекладача».

## Частина 13f-sticky · Перевірка закріплених панелей · 1 січня 2027

Сценарій qa/sticky160.py порівнює знімки Android до й після прокручування сторінки в налагоджувальному варіянті. Перевірено однакові межі вікна, кольори обох панелей і зміну вмісту між ними.

## Частина 13g-systemui · Системна підказка Android 17 · 1 січня 2027

Сценарій розпізнає системне сповіщення про перший запуск повноекранного режиму за назвою, пакетом і кнопкою для Android 15 і 17. Підписаний APK не змінено.

## Частина 13h-evidence · Відтворювані перевірки розташування · 1 січня 2027

Збережено PNG та XML для Android 15 і 17. Скрипт qa/sticky160.py підтверджує межі вікна й зміну вмісту між закріпленими елементами.

## Частина 13i-download · Тестова версія 160 · 1 січня 2027

[Випуск 1.3.0-internal.30](https://github.com/famous37/orthotrauma-android/releases/tag/test-1.3.0-internal.30). Перед публікацією перевірено вісім автономних сценаріїв і два випробування меж вебсторінки та повноекранного режиму. Стабільний пакет має окремий ідентифікатор.

## Частина 13j-verified · Перевірений APK і знімки екрана · 1 січня 2027

[Підсумковий звіт](internal160/README.md). На емуляторах Android 15 і 17 пройшли вісім автономних сценаріїв та чотири перевірки вікна сайту й тестової сторінки. Безпосередньо сайт завантажився на Android 15. На частину запитів Google відповідав перевіркою трафіку. Файл із GitHub ідентичний підписаному APK 160.

## Частина 14 · Вбудований браузер і тестова версія 161 · 1 січня 2027

[Знімки екрана, результати й APK](internal161/README.md). Сторінка drshlemko.com займає всю висоту екрана. Кнопки оновлення й повноекранного режиму розміщено поруч із перемикачем мови. Обидві панелі зникають під час гортання донизу й повертаються зі зміною напрямку. Перевірено меню самого сайту, панелі застосунку та збереження мови й обраного під час оновлення з версії 160 на Android 15 і 17.

## Частина 15 · Згортання тіней · 1 січня 2027

[OrthoTrauma Test 162](internal162/README.md). Після приховування панелей у світлій і темній темах на обох краях екрана залишається початковий колір сторінки. Меню статті про компартмент-синдром враховує розташування годинника та системних жестів.

## Частина 16 · Рядок стану під час читання · 1 січня 2027

[OrthoTrauma Test 163](internal163/README.md). У вбудованому браузері системний рядок стану ховається разом із панелями застосунку. Меню статті займає верхню позицію. Перевірено видимість рядка стану на Android 15 і 17.

## Ручний повноекранний режим

[OrthoTrauma Test 164](internal164/README.md). На drshlemko.com у режимі «На весь екран» панель пошуку бібліотеки й меню статті закріплюються біля верхнього краю. Гортання вгору залишає цей режим активним. Для виходу натисніть «Назад».

## Решта роботи

| Частина | Наступна дія | Що перевірити |
| --- | --- | --- |
| Перевірка на фізичному пристрої | Тестовий APK 164 | Дозволи, сповіщення на заблокованому екрані, віджет із TalkBack, реальні завантаження, робота з файлами й відновлення після браку пам’яті. [Перелік перевірок](../qa/ANDROID-STAGE-12.md) |
