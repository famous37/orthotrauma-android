# OrthoTrauma · Перевірка інтерфейсу / Interface audit

20 грудня 2026 · `editorial/1.3-illustrated-guides` · [Вихідна точка / Starting point](https://github.com/famous37/orthotrauma-android/commit/8ecbea13da47ef7fd079b107eb86462006e1b826)

## Android · 153

[Підписана збірка 1.3.0-internal.24](https://github.com/famous37/orthotrauma-android/actions/runs/50667313210) пройшла 124 тести JUnit без пропусків і Lint без зауважень. В окремому тесті підтверджено оновлення зі збірки 151 до 153. Для перевірки жестів CI повторно використав цей APK та звірив SHA-256 перед встановленням.

`756c249eae1ecbc1b16205de23d2efd90f0677aaf27df75e3688cc7fc862ee33`

[Попередній запуск](https://github.com/famous37/orthotrauma-android/actions/runs/50668776348) зупинився до встановлення APK. WindowManager повернув порожні координати вирізу для всіх шести профілів. Після скидання примусового розміру дисплея API 35 показав екран 1080 × 2400, 432 dpi та верхній виріз від (492, 0) до (610, 128). Якщо виріз недоступний, сценарії жестів тепер продовжуються, а наприкінці тест окремо фіксує відсутнє покриття.

[Перший успішний прогін](https://github.com/famous37/orthotrauma-android/actions/runs/50669778190) перевірив український інтерфейс у світлій і темній темах. Кнопка повернення у статтях змістилася з 383 і 424 px до 49 px відповідно та залишилася збоку від вирізу. Під час читання ховаються рядок стану й нижня панель. Зворотний жест повертає їх. Перемикання розділів зберігає режим читання.

[Повторний тест підписаного APK](https://github.com/famous37/orthotrauma-android/actions/runs/50670646723) пройшов на двох незалежних емуляторах. Для кожної мови в обох темах перевірено браузер, статтю, згортання та повторне відкриття панелей, переходи між розділами, системну кнопку повернення, пошук, картку препарату та повернення до результатів. У WebView кнопка закладки може мати назву в полі text або content-desc. Тест читає обидва поля.

Перевірка нижньої панелі за парами PNG/XML із двох запусків охопила 135 станів. На 111 екранах з видимою панеллю було по п’ять окремих кнопок без перекриття. Ділянки натискання мали розмір 134–135 × 135 px. На 108 екранах вибрано одну вкладку. На трьох екранах налаштувань активної вкладки немає. Ще 24 стани без панелі охоплюють читання, показ ілюстрацій та меню.

## Web · UA / EN

Після короткого прокручування довідник медикаментів інколи рахував координати від краю екрана, хоча під вирізом залишалася недоступна зона. Спільний модуль тепер враховує цю зону, повну висоту кнопок 48 CSS px та кінцеве положення верхньої панелі. У WebView він використовує відступ, отриманий від Android.

[Перевірка у Chrome](https://github.com/famous37/orthotrauma-android/actions/runs/50670387092) пройшла для обох мов. Перевірено 74 маршрути у 12 конфігураціях від 320 до 1280 CSS px, світлу, темну й AMOLED-теми, масштаб тексту 85–130%, заповнення й скидання 21 форми. Окремі перевірки охопили 258 екранів розділу медикаментів, зв’язки між протоколами та препаратами, офлайн PWA й автономний HTML.

Новий сценарій моделює верхній відступ 48 px і нижній 24 px. Він перевіряє часткове прокручування, короткий рух у зворотному напрямку без розгортання панелі, повернення панелей і перехід на початок. Для картки препарату, протоколу, статті й GCS перевірено координати кнопок, натискання в центрі, прозорість фону та режим зменшеного руху. Тест вимірює альфа-канал кольору фону, оскільки браузер може повертати як rgba(), так і color(srgb).

[Архів офлайн-версії](https://github.com/famous37/orthotrauma-android/actions/runs/50670387092/artifacts/17383952358) · SHA-256 розпакованого HTML

`319b1e0a1fec86912411e331d13b0f0b38945be8d735aed6fccc77b777e1b468`

## Android WebView · поточний код

[Ізольована перевірка WebView](https://github.com/famous37/orthotrauma-android/actions/runs/50670679857) пройшла українською у світлій і темній темах. У тестовій debug-збірці браузер отримав локальну сторінку з кольоровою смугою вздовж лівого краю. WebView починався з y = 0. Контрольні пікселі смуги були видимі на висоті верхніх кнопок і в нижніх 24 dp екрана. Перевірено додавання та вилучення закладки, зворотне прокручування й картку препарату з оновленим кодом. Додатково перевірено 29 пар PNG/XML, з них 23 з відкритою нижньою панеллю.

Цей сценарій відтворює взаємодію з локальною сторінкою в застосунку. Оформлення сторонніх сайтів залежить від їхніх власних стилів.

## Межі перевірки / Limits

У журналі тесту прокручування збірки 153 на емуляторі з програмною графікою 27 із 27 кадрів пропустили термін відображення. Окреме вимірювання в застосунку зафіксувало 16 із 16 запізнілих кадрів. Функціональні тести встановлюють правильність переходів і доступність кнопок. Для кількісної оцінки плавности на 60 або 120 Гц потрібне вимірювання на фізичному пристрої.

The signed 153 APK was tested as built. The shared reader correction is in branch source and is not embedded in that APK. No new signed release or production deployment was made. Chrome coverage includes the mobile PWA, the standalone page and the Android web assets. Emulator frame times cannot establish real-device performance.

## Повторна перевірка / Reproduction

- `[reader-qa]` runs the signed APK on separate Ukrainian and English emulators when the reader workflow or a watched QA script changes.
- `[webview-qa]` runs a debug-only local article through the native browser and tests the current medication assets. The fixture never modifies the signed artifact.
- `[ui-web]` runs the interface workflow for web changes. After assembly, `cd web && node ui-test.cjs` includes the toolbar checks.
- Extract each Android screen artifact to its own directory. Run `python3 qa/check_dock_captures.py DIRECTORY ...` on the paired PNG and XML captures. The default density is 432 dpi. Use `--density` for other pixels-per-dp ratios.
