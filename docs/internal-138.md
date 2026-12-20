# OrthoTrauma Test · 1.3.0-internal.9 (138)

[Код / Source](https://github.com/famous37/orthotrauma-android/commit/653155d7d5dee4d35b77300a346e81c445280b43) · [Збірка / Build](https://github.com/famous37/orthotrauma-android/actions/runs/50633219683) · [Підписаний APK / Signed APK](https://github.com/famous37/orthotrauma-android/actions/runs/50633219683/artifacts/17369460933)

## Що перевірити в застосунку

1. Відкрийте **Клінічна практика → Статті → Відкритий перелом довгої кістки**. Угорі видно первинну оцінку, тактику та контроль.
2. У блоці **Що змінює тактику** розгорніть «Після обробки неможливо одразу закрити дефект». Під рішенням доступні перехід до відповідного розділу та перелік джерел.
3. У статті про перелом Беннетта перейдіть від оцінки розміру уламка до показань до конверсії й опису доступу Ваґнера. Зміст враховує ілюстрації між етапами. Розгорніть джерела під текстом, щоб побачити назву документа й номер у бібліографії.
4. Перейдіть до **Протоколи й дози** з головної сторінки. Для статей, шкал і ліків можна шукати терміни будь-якою з двох мов.

Текст, знімки, калькулятори та бібліографія зберігаються на пристрої. Для відкриття зовнішніх публікацій потрібне з’єднання.

## Reader walkthrough

1. Open **Clinical practice → Articles → Open long bone fracture**. Assessment, management and reassessment appear above the other tools.
2. Expand either finding under **What changes management**. Follow the section button to the relevant discussion or open the source list below the action.
3. Try the Bennett fracture guide. Section jumps account for photographs and radiographs between operative steps. Section references use the numbering of the full bibliography.
4. Return to **Protocols and doses**. Search either language from the home screen. Article text, images, scores, medicines and reference labels work offline. External publications require connectivity.

## Обсяг редакції / Scope

| Матеріал / Content | Кількість / Count |
|---|---:|
| Статті та клінічні випадки / Guides with cases | 27 |
| Розділи / Sections | 254 |
| Зміни основного тексту проти 8b3969f / Sections with body edits since 8b3969f | 109 UA · 102 EN |
| Нові клінічні ситуації / New decision branches | 54 |
| Розділи з джерелами під текстом / Sections with inline evidence | 152 |
| Записи бібліографії / Guide citations | 234 |
| Унікальні адреси / Distinct guide reference URLs | 205 |
| Схеми й анатомічні орієнтири / Diagrams and landmarks | 71 · 274 |
| Клінічні зображення / Clinical images | 55 |
| Протоколи, препарати, схеми / Protocols, medicines and regimens | 86 · 152 · 362 |

[Клінічні рішення / Decisions](clinical-decisions.md) · [Джерела за розділами / Section references](operative-checks.md) · [Аудит доз / Regimen review](medications/dose-review.md)

## Підпис і вміст / Signature and contents

| Android | Значення / Value |
|---|---|
| Package | `com.drshlemko.orthotrauma.internal` |
| APK | `OrthoTrauma-1.3.0-internal.9.apk` · 13,786,222 bytes |
| Supported Android | API 26+ |
| Signing schemes | v2, v3 |
| APK SHA-256 | `d2d0716530cb486f887c527844fd46f62fc71b616701cdf38cf6432ab78218c6` |
| Certificate SHA-256 | `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e` |

Усі 12 файлів каталогу й читача в assets збігаються зі збереженою версією коду. Ізольований тестовий пакет підписано постійним ключем OrthoTrauma.

The 12 files under assets match the source checkout byte for byte. The internal package uses the existing OrthoTrauma signing certificate.

## Перевірки / Checks

- [Android JVM and Lint](https://github.com/famous37/orthotrauma-android/actions/runs/50633219683/job/156236649200) · 101/101 tests, no skipped tests. Lint reported 0 errors, 118 warnings, 1 hint.

- [Android 15 · API 35](https://github.com/famous37/orthotrauma-android/actions/runs/50633219683/job/156237731875) · Pixel 6 emulator in airplane mode. Launched the signed APK in English, switched to Ukrainian, expanded a clinical finding, jumped to a section, returned to the article list, opened the medication WebView, returned home and checked dark mode. The test checks that both panels are visible on returning from the collapsed reader.
- [Офлайн-читач / Offline reader](https://github.com/famous37/orthotrauma-android/actions/runs/50632468085) · 258 screens per configuration. Chrome loaded local Android assets and single-file HTML at 320 px with 130% text, 412 px in light mode and 844 px in dark landscape mode. Both languages passed 112 dose inputs each.
- [Статті / Guides](https://github.com/famous37/orthotrauma-android/actions/runs/50632468065) · All 27 guides in both languages passed the editorial and screen checks at 320, 390, 768 and 1280 px. Branch tests cover the displayed finding and action, reference URLs and exact destination.
- [Браузерний файл / Offline browser file](https://github.com/famous37/orthotrauma-android/actions/runs/50632468085/artifacts/17369270498) · `fd48c45` · 10,560,085 bytes · SHA-256 `35af569baf3d4530691b5e983db7624fd6f0c93e284692d397d0c0bf9c7a55f2`. The final Android navigation fix leaves browser code and clinical data unchanged.

Ці перевірки охоплюють програмну логіку, відображення та узгодженість текстів. Незалежну клінічну й фармацевтичну рецензію не проводили. Тестування на фізичному пристрої не проводили.

The checks cover implementation, layout and content consistency. Independent specialist and pharmacy review and physical device testing are pending.

## Android 15 · Режим польоту / Airplane mode

| Інтерфейс / Interface | Навігація / Navigation |
|---|---|
| ![Головна сторінка](internal-138/02-home-uk.png) | ![Відкритий перелом](internal-138/05-reader-uk.png) |
| ![Перехід до розділу](internal-138/07-branch-open-uk.png) | ![Розділ після переходу](internal-138/08-section-uk.png) |
| ![Панелі після повернення до статей](internal-138/08b-list-restored-uk.png) | ![Медикаменти](internal-138/09-medications-uk.png) |
| ![English home](internal-138/01-home-en.png) | ![Темна тема](internal-138/11-home-dark-uk.png) |

## Браузер / Browser

| Українська | English |
|---|---|
| ![Головна](internal-138/uk-light-home.png) | ![Home](internal-138/en-dark-home.png) |
| ![Читач](internal-138/uk-dark-reader.png) | ![Reader](internal-138/en-light-reader.png) |
| ![Клінічна ситуація](internal-138/branches-390-uk.png) | ![Decision branch](internal-138/branches-390-en.png) |
