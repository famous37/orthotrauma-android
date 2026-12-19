# OrthoTrauma 1.1.0-internal.1

## Українська

Тестовий випуск для Android та браузера. Код версії Android 110. Стабільний випуск 1.0.3 залишається доступним окремо.

| Файл | Використання |
| --- | --- |
| OrthoTrauma-1.1.0-internal.apk | Встановіть **OrthoTrauma Test** поруч з основним застосунком. Пакет com.drshlemko.orthotrauma.internal має власні налаштування та закладки. |
| OrthoTrauma-1.1.0-Play-internal.aab | Пакет com.drshlemko.orthotrauma для завантаження в канал внутрішнього тестування Google Play. Його не потрібно встановлювати вручну. |
| OrthoTrauma-1.1.0-offline.html | Відкрийте завантажений файл у браузері. Калькулятори й статті доступні одразу. Збереження обраного при роботі з файлом залежить від браузера. |
| OrthoTrauma-1.1.0-PWA.zip | Розпакуйте на окремому HTTPS-сайті або localhost. Після першого успішного завантаження та встановлення сервісного воркера довідник працює без мережі. |

У тестовому APK та в AAB вимкнено перевірку оновлень через GitHub. Перенесення обраного з основного застосунку до окремого APK не відбувається. Для наступних оновлень тестового APK зберігайте ідентифікатор пакета й сертифікат та збільшуйте код версії.

### Що перевірити

1. У режимі польоту знайдіть «рентґен», «Пулюй», «X-ray» або «зрощення». Відкрийте RUST і додайте до обраного. Вебпошук запускається окремою кнопкою.
2. Знайдіть «compound fracture». Відкрийте статтю, перемкніть мову й додайте до обраного. Перезапустіть застосунок і перевірте обидві закладки. На головній сторінці видно останні чотири обрані матеріали.
3. Для RUST оберіть великогомілкову кістку, введіть 2, 2, 1, 1 і візьміть обстеження за основу. Введіть 3, 2, 2, 1. Порівняння має показати 6 і 8. Зміна кістки або скидання прибирає попереднє обстеження. Обране зберігає назву інструмента без показників.
4. У калькуляторі ниркової функції для тесту введіть 69 років, чоловічу стать і 1,64 мг/дл креатиніну. Результат відображення eGFR має становити 45 мл/хв/1,73 м², G3a. Перевірте альтернативні одиниці та перемикання мов.
5. Перегляньте статті зі збільшеним шрифтом і в темній темі. Посилання на зовнішні джерела й повний сайт потребують мережі.

### Межі перевірки

Вісім двомовних статей містять 32 розділи з посиланнями на джерела. Дата перегляду позначає звірення з джерелами. Перед застосуванням у клінічній роботі потрібна незалежна фахова рецензія та звірення з місцевими протоколами. Для тестування використовуйте синтетичні дані.

## English

Android and web internal build, version code 110. Use the **OrthoTrauma Test** APK alongside the stable app. It has a separate package and its own local settings. The Play bundle retains the production application ID for the internal testing track. Neither build checks GitHub for updates. For future test APK upgrades retain the package ID and certificate and increment the version code.

Open the standalone HTML in a browser for immediate offline reading and calculations. Local-file bookmark persistence varies by browser. The PWA is a separate deployment package for HTTPS or localhost. Its offline cache needs a successful first visit. Opening source links or searching the website requires a connection.

### Acceptance checks

1. In airplane mode, search for “X-ray”, “Пулюй” or “зрощення”. Open RUST and bookmark the tool. Web search requires a separate action.
2. Search for “compound fracture”, open the guide, change language and bookmark it. Restart and check both favorites. Home displays up to four shortcuts.
3. For the same tibia, compare 2/2/1/1 with 3/2/2/1. Expect totals of 6 and 8. Changing bone or resetting must clear the previous assessment. Favorites must never retain clinical measurements.
4. Check a synthetic eGFR example, male aged 69, creatinine 1.64 mg/dL. Expect a displayed 45 mL/min/1.73 m² and G3a. Check alternate units and language switching.
5. Review the guides in dark mode and with enlarged text.

The eight bilingual guides contain 32 sections with source links. Review dates refer to source checks. Independent clinical review and local protocol checks are outstanding. Use synthetic test data only.

## Build and signature

- Run the internal workflow on test/1.1-internal. The release branch and public deployment are independent.
- The workflow assembles unsigned products before accessing the existing signing credentials. It verifies both products against the original certificate.
- Certificate SHA-256 `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e`
- The device check installs the recorded APK by workflow run ID, checks the Android source tree, verifies the APK and disables connectivity before launch.
- Software tests establish reproducible behavior. They cannot validate treatment recommendations.
