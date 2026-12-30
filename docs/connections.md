# OrthoTrauma · реєстр пов’язаних матеріалів

Джерело для обох інтерфейсів — [catalog.json](../app/src/main/assets/connections/catalog.json). Кожний ресурс має сталий ідентифікатор, дві назви, перелік пов’язаних локальних статей і точні адреси доступних мов. Англійська назва допомагає шукати українську книжку. Вона не означає, що книжку можна прочитати англійською. Це додаткова література, не джерела окремих клінічних тверджень. Наявні списки першоджерел статей лишаються окремо.

## Походження й адресація

- [Клінічні теми](https://www.drshlemko.com/p/dr.html). Каталог від 27.12.2026 та доповнення з опублікованого покажчика станом на 30.12.2026. Для 21 двомовної публікації збережено окремі адреси з параметром lang. Серед доповнень ампутації, незрощення, тромбопрофілактика й діабетична стопа. У відповідному контексті до п’яти публікацій додається локалізований ідентифікатор розділу. Поза контекстом відкривається початок статті.
- [АО · Принципи лікування переломів](https://github.com/famous37/ao-fracture-reader/commit/5ca27e5a0914d4e21bcc9df40e9ffe6b35456b90). Підстава — зміст native/manifest.json у пакеті читача та код відкриття сторінки. У полі page номер аркуша від 1 до 1076. Фраґмент #p=354&r=3 веде до надрукованої сторінки 331 «Відкриті переломи». Параметр r слід зберігати.
- [Кемпбелл · Оперативна ортопедія](https://github.com/famous37/campbell-ua-reader/commit/23551c6e75998b0fded9a2360c7bcbe7b10f1463). Звірено зміст і навіґацію build_ao.py та publish-labels.yml. Фраґмент #s=4217 вказує на друковану сторінку 4217 «Гострі вивихи». Читач перетворює її на аркуш 4234. Тут page порожнє. Не обчислювати позицію додаванням сталої поправки.
- [АО · Дитяча травматологія](https://github.com/famous37/ao-pediatric-reader/blob/e85605a749ce83bbea1618416f328c0b5a8c2621/scripts/build_navigation.py). Звірено український і англійський маршрути анатомічного розділу дистального відділу плечової кістки. У свіжих вкладках перевірено перехід #meta і картки вибору лікування 13-M/3.1 II та III–IV обома мовами.

## Оновлення

1. Звірити зміст і підтримувані мови в опублікованому джерелі. Незмінний ідентифікатор залишити при зміні адреси. Розширювати список guides замість дублювання рядка.
2. Звірити кілька переходів у порожній вкладці та після попереднього читання. Друкований номер і внутрішня позиція можуть відрізнятися. Якщо фраґмент не веде до відповідного підрозділу, залишити посилання на статтю або вилучити невідповідний зв’язок.
3. Оновити дату в reviewed. Запустити `python qa/connections.py`. Перевірка поза мережею охоплює структуру даних, мови, формати адрес, межі, дублікати й усі відповідності. Вона не гарантує доступности чужого сервера чи незмінности розділів після оновлення.

Перевірка 30.12.2026 включала вибіркові живі переходи, серед них аркуш 354 АО, сторінка 4217 Кемпбелла, анатомічний розділ АО та розділи про коліно, лікоть і плечову кістку в публікаціях сайту. Вміст книжок та статей до реєстру не копіюється.

## Offline dictionaries

The trauma, upper limb and lower limb files contain original bilingual terms, search words and local guide IDs. Search words can be related concepts or examples. They are not definitions, interchangeable diagnoses or instructions. The dictionaries do not include book pages, patient data or new treatment recommendations.

They ship inside the application. The app keeps a local version and digest per selected dictionary. Enablement only affects the on-device index. Disabling a dictionary removes its selection and keeps guides and bookmarks. Publishing a changed file requires incrementing its integer version. A changed version or digest stays inactive until the user selects that edition. The size is the exact number of UTF-8 bytes of the corresponding file, including line endings. It is not an estimate of storage saved by disabling it.

### Updating terms

1. Edit the corresponding JSON file in `app/src/main/assets/connections/packs`, keep LF line endings and increment its version. Check the bilingual wording and the linked guide IDs.
2. Run `python web/dictionaries.py --write-manifest` and review the diff, including the counts and byte sizes. Commit the changed file and its manifest together. The web exporter checks the manifest without rewriting it.
3. Run `python qa/connection_packs.py` and `python qa/connections.py`. Review any expected change to fixture counts. Test the exported web page and single-file copy with `qa/dictionaries_web.py` and `qa/connections_web.py`, passing both HTML paths and setting CHROMIUM if necessary.

The website and standalone HTML use Web Crypto for SHA-256 at activation and on restoring a selection. If verification is unavailable, dictionaries stay inactive. Local guides remain usable. The checks detect inconsistent assets and are independent of application signing.
