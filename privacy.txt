# OrthoTrauma — Privacy Policy / Політика конфіденційності

Development draft / Робоча редакція · 30 December 2026 / 30 грудня 2026 року.
Developer / Розробник: Dr. Vasyl Shlemko / Д-р Василь Шлемко.
Android · com.drshlemko.orthotrauma · com.drshlemko.orthotrauma.internal
Privacy contact / Контакт: drvasylshlemko@gmail.com.

## English

1. Scope and purpose
OrthoTrauma is an educational and professional orthopaedic reference for medical professionals and adult learners. This policy covers the Android application, including its Google Play and GitHub distributions. No account or registration is required.

2. Local clinical calculations
The native calculators process entered clinical values on the device, without transmitting them to a server. The app has no patient record database, no dedicated cloud synchronisation, and no fields for patient names or identifiers. Temporary calculator state can be retained by Android during screen or process restoration; it is not a patient record. Do not enter identifiable patient information into website searches, web forms, feedback or email.

The optional medication case keeps age, weight, optional kidney function data, medication lists and reported drug allergies in memory within Medications. It does not save case data to history or device storage. Ending the case, leaving Medications or reloading the reader clears the case. Switching screens, language or theme may also discard it. Confirm the current case before each calculation.

Radiograph measurements use only the image you explicitly select through the system picker. Use de-identified files without patient labels or identifying metadata. Images, calibration data and points are processed locally in memory. The measurement tool does not upload them, modify the original file or keep a patient archive. Closing the tool or recreating the screen can discard the session. The system picker and document providers may retain their own recent items.

3. Local storage and retention

Clinical documentation drafts remain in the editor’s memory. The editor does not save them to app storage or upload them. Use de-identified information only. Android can temporarily retain one draft in memory across screen rotation. Leaving the editor, a reload, a large draft or process termination can discard entries. No export authorisation is restored. Keyboard services may process text under their own policies. After review, you can explicitly copy text or save a file. Clipboard history, downloads and the chosen storage provider (including cloud storage) are outside the editor’s control. Manage access to these copies and delete them separately.

Language, theme, font size, favorite calculator, classification and guide IDs, bookmarks, browsing history (up to 100 entries), and GitHub update preferences and last-check time are stored in app-private storage. WebView may retain first-party cookies, site storage and cache. Bookmarks and browsing history remain until removed or app data is cleared; history is limited to the most recent 100 entries. Android backup is disabled in the app manifest. Use History → Clear all history, remove bookmarks individually, or Android Settings → Apps → OrthoTrauma → Storage → Clear storage to erase all local app data, including WebView data. Uninstalling normally removes local app data. Clearing local records does not delete records held by websites or other providers.

The device also stores pinned tool IDs, the order and layout of home sections, and preferences for reading controls, handedness and haptic feedback. Up to 12 recently opened local resource IDs and the reading position in each guide are stored locally. This history contains no clinical inputs or results. Settings → Controls lets you clear it or disable it without deleting pins or bookmarks. Copy result sends the displayed result, its explanation and applicable caution to the system clipboard only at your request. Other apps may be able to read clipboard contents.

Optional offline dictionaries are bundled. The app stores the selected version and checksum on this device until you disable the dictionary or clear local data. Searching the directory does not contact a website. Opening an online publication or book sends a request to its provider.

Learning stores card IDs, attempt counts, self-ratings, the last review time and spacing levels locally. These determine when to review each card. Learning uses the bundled case library and images. It does not read examination data, drafts or imported images. Clear progress under Learning → My progress to remove the review schedule and ratings independently of bookmarks and reading history. Device and browser profiles have separate progress.

Optional voice search starts only when you select Start. Your device or browser speech service may process audio online under its own privacy policy. Do not dictate patient information. OrthoTrauma does not record or keep audio. You can review or discard the recognised text. Only inserting the phrase runs a local search. Typing is always available.

The internal test APK has separate storage. Its GitHub updater is disabled. Offline articles are bundled with the app. Local searches stay on the device until you explicitly choose website search. RUST comparison is temporary. No measurements or answers are stored in favorites.

On call. Case timers, checklist marks, neurovascular examination entries and their local timestamps remain in volatile memory for the current case. Starting a new case and confirming the reset clears those entries. Ending the session or closing the application process can discard them. There are no patient identifier fields, server uploads or automatic chart exports. Record the findings separately in the clinical record.

Optional background reminders use Android’s local alarm and notification services. You enable them in Case timers. Where required, Android requests permission to show notifications. The system schedules the time and receives a random identifier, a reminder slot and the language. Notifications contain no patient details. Delivery may be delayed. Starting a new case or switching reminders off cancels pending reminders. If Android ends the process, a pending reminder may instead say that the previous session ended. Cases are not restored after the process ends.

Up to 12 open tabs, their back and forward lists and scroll positions are held in memory. Android may restore the current page address and title when recreating the screen. Closing a tab keeps its entries in the browsing history. Clearing all browsing history also closes all tabs. Bookmarks, WebView cache and cookies are separate. Find in page and history filtering are local.

The fracture atlas runs locally. Favorites keep only the classification identifier. Answers may temporarily survive screen recreation. They are not sent to websites or included in bookmarks.

4. Internet and website content
Internet access is used to open the author's website, its Blogger-hosted content, AO Surgery Reference and links selected by the user. Requests can disclose IP address, browser/device information, language, requested pages and search terms to website operators and their infrastructure providers. First-party cookies and web storage may be used by websites; third-party cookies are disabled in the embedded WebView. Sites can load third-party resources or use their own analytics, cookies, forms and services. These practices may involve additional data collection and retention under the relevant site's policies. Native calculator entries are not attached to website requests. External links and user-initiated sharing are handled by other apps/services and their privacy policies. Relevant policies: https://policies.google.com/privacy and https://www.aofoundation.org/ (AO's privacy information).

Downloads require your confirmation. For supported public files the app requests the file from its host, checks it in temporary private storage and opens the Android save dialog. Your chosen destination may be a cloud provider. The saved copy remains there until you remove it. Clearing history does not remove downloads. The app asks for confirmation before handing an unsupported download link to an external browser.

5. Updates and distribution
The GitHub APK can optionally check public GitHub releases, no more than once per 24 hours automatically while in use, or on manual request. Such HTTPS requests can disclose IP address and routine request metadata to GitHub. Automatic checks can be disabled in Settings. GitHub's privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement. The Google Play build disables the GitHub updater; Google Play manages distribution and updates under Google's privacy policy.

6. Advertising, disclosure and security
The native app contains no dedicated advertising SDK, advertising identifier access, analytics SDK, or developer-operated account/clinical data upload service. The developer does not sell personal data. Website operators may process data independently as described above. The base manifest declares Internet access (INTERNET) and permission to post notifications (POST_NOTIFICATIONS). On Android 13 and later, enabling background reminders can prompt for notification permission. No runtime access to contacts, camera, microphone, location or Health Connect is requested. The app prohibits cleartext network traffic and blocks mixed content in WebView. No security method is absolute. Google Play and Android may separately process installation, diagnostics or other information under their own settings and policies.

7. Contact, rights and changes
If you select Open email draft, OrthoTrauma passes the developer's email address and a subject to your mail app. From a guide, the subject includes the public article identifier. No case data, searches, notes or attachments are added. You can edit or discard the draft. Your email provider may store drafts according to its own settings.

For privacy questions or requests concerning access, correction or deletion of information held by the developer, contact drvasylshlemko@gmail.com. If you contact the developer, your email address and message are used to respond and may be retained as necessary for that purpose, legal obligations or security; you can request deletion. Website-provider retention is governed by their policies. Do not send patient-identifiable information. The app is not directed at children. This policy may be revised as functionality changes; the effective date will be updated.

## Українська

1. Сфера дії та призначення
OrthoTrauma — освітній і професійний довідник з ортопедії та травматології для медичних фахівців і дорослих, які навчаються. Політика поширюється на Android-застосунок, зокрема версії Google Play та GitHub. Реєстрація й обліковий запис не потрібні.

2. Локальні клінічні розрахунки
Вбудовані калькулятори обробляють введені клінічні показники на пристрої без передавання їх на сервер. Застосунок не має бази медичних карток, окремої хмарної синхронізації чи полів для імен та ідентифікаторів пацієнтів. Android може тимчасово зберігати стан калькулятора для відновлення екрана або процесу; це не медична картка. Не вводьте ідентифікаційні дані пацієнтів у пошук на сайті, вебформи, відгуки чи електронні листи.

За бажанням у розділі «Медикаменти» можна тимчасово задати вік, масу, показники функції нирок, поточні препарати та алергії на ліки для одного випадку. Ці дані залишаються в оперативній пам’яті й не записуються в історію або сховище пристрою. Завершення випадку, вихід із розділу або перезавантаження очищає дані. Зміна екрана, мови або теми також може їх скинути. Перед кожним розрахунком звіряйте поточний випадок.

Для вимірювань на знимку застосунок відкриває вибраний вами файл через системне вікно. Використовуйте знеособлені зображення без підписів і метаданих, що дають змогу встановити особу. Переглядач обробляє знимки, масштаб і точки в пам’яті пристрою. Він не передає їх на сервер, не змінює ориґіналів і не створює архіву пацієнтів. У разі виходу або повторного створення екрана дані сеансу можуть зникнути. Системне вікно й постачальники файлів можуть вести власні списки нещодавніх документів.

3. Локальне зберігання та видалення

Чернетки медичної документації залишаються в оперативній пам’яті редактора. Редактор не записує їх у сховище застосунку й не надсилає на сервер. Вводьте лише знеособлені дані. Під час повороту екрана Android може тимчасово утримувати одну чернетку в оперативній пам’яті. У разі виходу, перезавантаження, завеликого обсягу або завершення процесу записи можуть зникнути. Підтвердження експорту не відновлюється. Служби клавіятури можуть обробляти текст за власними правилами. Після перевірки можна окремою дією скопіювати текст або зберегти файл. Історія буфера обміну, завантажені файли й вибране сховище (зокрема хмарне) перебувають поза контролем редактора. Доступ до цих копій і їх вилучення контролює користувач.

Мова, тема, розмір шрифту, ідентифікатори обраних шкал, класифікацій і статей, закладки, історія перегляду (до 100 записів), налаштування і час перевірки оновлень GitHub зберігаються у приватному сховищі застосунку. WebView може зберігати власні cookies сайтів, вебсховище та кеш. Закладки й історія зберігаються до видалення або очищення даних; історія обмежена останніми 100 записами. Резервне копіювання Android вимкнене в маніфесті. Історію можна очистити в розділі «Історія», закладки — видалити окремо. Для видалення всіх локальних даних, включно з WebView, скористайтеся налаштуваннями Android → Застосунки → OrthoTrauma → Сховище → Очистити дані. Видалення застосунку зазвичай видаляє локальні дані. Очищення локальних записів не видаляє дані, що зберігаються вебсайтами чи іншими службами.

На пристрої також зберігаються ідентифікатори закріплених інструментів, порядок і вигляд розділів головного екрана, налаштування панелей читання, режиму лівої руки й тактильного відгуку. Історія містить до 12 ідентифікаторів нещодавно відкритих матеріалів. Для кожної статті зберігається місце читання. Введені клінічні дані й результати в цю історію не потрапляють. У розділі «Налаштування → Керування» можна очистити або вимкнути історію та позиції читання, зберігши закріплені інструменти й закладки. Кнопка «Копіювати результат» за вашою дією передає результат із поясненням і застереженням до системного буфера обміну. Його вміст може бути доступний іншим застосункам.

Офлайн-словники входять до застосунку. На пристрої зберігаються версія й контрольна сума вибраного словника, доки ви не вимкнете його або не очистите локальні дані. Пошук у покажчику відбувається без мережі. Відкриття онлайн-публікації чи книжки надсилає запит на відповідний сайт.

У розділі «Навчання» на пристрої зберігаються ідентифікатори карток, кількість спроб, самооцінки, час останнього повторення та рівні інтервалів. За ними визначається час наступного повторення. Для навчання використовуються вбудовані випадки й зображення. Дані огляду, чернетки та імпортовані зображення до навчання не потрапляють. «Навчання → Моя статистика → Очистити прогрес» стирає оцінки й розклад повторень, зберігаючи закладки та історію читання. Застосунок і кожен профіль браузера зберігають поступ окремо.

Голосовий пошук починається лише після натискання «Почати». Служба розпізнавання мовлення на пристрої чи в браузері може опрацьовувати аудіо через інтернет за власною політикою конфіденційности. Не диктуйте даних пацієнтів. OrthoTrauma не записує й не зберігає аудіо. Розпізнаний текст можна перевірити або відхилити. Пошук на пристрої починається після вставлення фрази. Ручне введення завжди доступне.

Тестовий APK має окреме сховище. Перевірку оновлень GitHub у ньому вимкнено. Офлайн-статті входять до складу застосунку. Локальні запити залишаються на пристрої, доки ви явно не виберете пошук на сайті. Порівняння RUST тимчасове. Обране зберігає лише посилання на матеріали й шкали без результатів та відповідей.

У режимі чергування таймери, позначки в контрольних списках і результати нейроваскулярних оглядів із часом запису залишаються в оперативній пам’яті лише для поточного випадку. Щоб вилучити їх, почніть новий випадок і підтвердьте очищення. Після завершення сеансу чи закриття процесу застосунку записи можуть зникнути. Полів для ідентифікаторів пацієнта, передавання результатів на сервер і автоматичного експорту до медичної картки немає. Окремо внесіть результати огляду в медичну документацію.

Фонові нагадування можна ввімкнути в розділі «Таймери випадку». За потреби Android запитує дозвіл на сповіщення. Система планує час нагадування й отримує випадковий ідентифікатор, номер таймера та мову. Сповіщення не містить даних пацієнта. Можлива затримка. Початок нового випадку або вимкнення фонових нагадувань скасовує попередні сповіщення. Якщо Android завершить процес, може надійти повідомлення про завершення попереднього сеансу. Дані випадку після завершення процесу не відновлюються.

У пам’яті зберігаються до 12 відкритих вкладок, переходи між сторінками та позиції читання. Під час відтворення екрана Android може відновити адресу й назву поточної сторінки. Після закриття вкладки записи в історії залишаються. Очищення всієї історії закриває всі вкладки. Закладки, кеш і файли cookie WebView зберігаються окремо. Пошук на сторінці та в історії відбувається на пристрої.

Атлас переломів працює на пристрої. В обраному зберігається лише ідентифікатор класифікації. Відповіді можуть тимчасово зберігатися під час відновлення екрана. Вони не потрапляють до закладок і не передаються на вебсайти.

4. Інтернет і вебвміст
Інтернет використовується для відкриття авторського сайту, матеріалів на платформі Blogger, AO Surgery Reference та вибраних користувачем посилань. Запити можуть передавати IP-адресу, відомості про браузер і пристрій, мову, запитані сторінки та пошукові запити операторам сайтів і постачальникам їхньої інфраструктури. Сайти можуть використовувати власні cookies і вебсховище; сторонні cookies у вбудованому WebView вимкнені. Вебсайти можуть завантажувати сторонні ресурси, використовувати власну аналітику, форми та служби, які обробляють і зберігають дані відповідно до їхніх політик. Введені у нативні калькулятори дані не додаються до вебзапитів. Зовнішні посилання та поширення за ініціативою користувача обробляють інші застосунки й служби. Політики: https://policies.google.com/privacy та https://www.aofoundation.org/ (інформація про конфіденційність AO).

Завантаження потребує вашого підтвердження. Для підтримуваних загальнодоступних файлів застосунок надсилає запит до сайту, перевіряє файл у тимчасовому приватному сховищі й відкриває системне вікно збереження. Ви можете вибрати хмарне сховище. Копія залишатиметься там, доки ви її не вилучите. Очищення історії не вилучає завантажених файлів. Перш ніж передати посилання на непідтримуваний файл зовнішньому браузеру, застосунок запитає підтвердження.

5. Оновлення та поширення
APK із GitHub може перевіряти публічні релізи GitHub автоматично не частіше ніж раз на 24 години під час користування або за ручним запитом. HTTPS-запити можуть передавати GitHub IP-адресу та звичайні метадані запиту. Автоперевірку можна вимкнути в налаштуваннях. Політика GitHub: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement. У збірці Google Play зовнішню перевірку GitHub вимкнено; поширення й оновлення здійснює Google Play відповідно до політики Google.

6. Реклама, розкриття даних і безпека
Нативний застосунок не містить спеціальних рекламних SDK, доступу до рекламного ідентифікатора, SDK аналітики або сервісу розробника для облікових записів чи завантаження клінічних даних. Розробник не продає персональні дані. Оператори сайтів можуть обробляти дані самостійно, як описано вище. Основний маніфест декларує доступ до інтернету (INTERNET) й дозвіл на сповіщення (POST_NOTIFICATIONS). На Android 13 і новіших версіях увімкнення фонових нагадувань може спричинити запит дозволу на сповіщення. Доступ до контактів, камери, мікрофона, геолокації чи Health Connect не запитується. Незашифрований мережевий трафік заборонено, змішаний вміст WebView блокується. Абсолютної безпеки не існує. Google Play і Android можуть окремо обробляти дані встановлення, діагностики та інші відомості відповідно до своїх налаштувань і політик.

7. Контакти, права та зміни
Після вибору «Відкрити чернетку» OrthoTrauma передає поштовій програмі адресу розробника й тему листа. Якщо чернетку відкрито зі статті, тема містить її публічний ідентифікатор. Дані випадку, запити, нотатки та вкладення не додаються. Чернетку можна змінити або відкинути. Поштова служба може зберігати чернетки відповідно до власних налаштувань.

З питань конфіденційності, доступу, виправлення або видалення інформації, якою володіє розробник, звертайтеся на drvasylshlemko@gmail.com. Якщо ви пишете розробнику, адреса електронної пошти та зміст повідомлення використовуються для відповіді й можуть зберігатися за потреби для цієї мети, правових зобов'язань або безпеки; ви можете попросити про видалення. Строки зберігання даних операторами сайтів визначають їхні політики. Не надсилайте ідентифікаційні дані пацієнтів. Застосунок не орієнтований на дітей. Політика може оновлюватися зі змінами функціональності; дата чинності буде змінена.
