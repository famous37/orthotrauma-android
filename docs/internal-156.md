# OrthoTrauma Test 156 · Android and Web

`1.3.0-internal.27` · `com.drshlemko.orthotrauma.internal` · [source](https://github.com/famous37/orthotrauma-android/commit/0d6d54f0b63b2f7efa74f2a85c0251c8046ac775) · [signed APK and verification reports](https://github.com/famous37/orthotrauma-android/actions/runs/50680351646/artifacts/17388386522)

| SHA-256 | Digest |
|---|---|
| APK | `eb82a0aa03e0c6fb889cbaed5c647f2fb487c92008c63155a64d2d0dbcd9da35` |
| Signing certificate | `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e` |

## Зміни

- Під час прокручування верхній рядок у препаратах, протоколах та інструментах займає місце згорнутої панелі. Заголовок обходить центральну камеру. Для широкого вирізу без місця обабіч залишено захисний відступ. Зворотний рух повертає загальну навігацію.
- Замість постійного перерахунку розмірів під час прокручування розміри оновлюються за зміни вікна, відступів або заголовка. Android зберігає напівпрозоре тло без розмиття рухомого тексту в кожному кадрі. У браузері враховано безпечну ділянку екрана та системне обмеження анімації.
- Пошук кешує підготовлений текст українською та англійською. Збережено послідовність точних збігів, збігів за початком слова та решти результатів. Поле лише зі знаками не повертає всього каталогу.
- Прибрано вимірювач кадрів і його обробник. Частоту оновлення й надалі обирає Android. Дані статей, атласу, каталогу ліків і модулі розрахунків збігаються зі збіркою 154.

## Verification

- [Android build and device tests](https://github.com/famous37/orthotrauma-android/actions/runs/50680351646) · 132 JVM tests with no skipped tests, failures or errors. Android Lint reported no issues. The APK passed v2 and v3 signature verification. Its certificate matches build 154 byte for byte.
- [Signed upgrade and screens](https://github.com/famous37/orthotrauma-android/actions/runs/50680351646/artifacts/17387843333) · Installation over signed build 154 succeeded without uninstalling. The offline checks passed for articles and navigation, the atlas, tourniquet, GCS, medicine reader, image viewer, ketamine, twelve block diagrams and Settings. The Controls card follows text size, the frame meter is gone and About identifies Dr. Vasyl Shlemko as the developer. An additional 66 paired captures passed the dock audit.
- [Android WebView fixture](https://github.com/famous37/orthotrauma-android/actions/runs/50679085403) · Both themes, edge-to-edge pixel checks, system bar visibility, bookmarking and reverse navigation. The isolated fixture serves a local test page.
- [Signed gesture runs](https://github.com/famous37/orthotrauma-android/actions/runs/50680927118) · English and Ukrainian, light and dark, Android 15, 1080 × 2400, 432 dpi. Both buttons stayed outside the reported camera rectangle (492, 0)–(610, 128). Touch targets were at least 48 dp. We checked 40 Ukrainian and 39 English screen captures against the Android accessibility tree. Bookmark selection changed the icon and restoring it returned the highlighted region to its initial appearance. Both the top arrow and Android Back returned to search.
- [Paired captures and frame data](https://github.com/famous37/orthotrauma-android/actions/runs/50680351646/artifacts/17387938056) · At the same scroll gesture, the upper edge of the two touch targets moved from y = 145 px on build 154 to y = 16 px on the amisulpride card and y = 18 px on the foot ulcer and enoxaparin pages. Both halves of the long Ukrainian protocol title are visible.
- [Article tools](https://github.com/famous37/orthotrauma-android/actions/runs/50680351646/artifacts/17388545913) · In both languages, the offline ketamine calculator accepted input, computed the expected result and reset correctly. The paediatric timing diagram opened.
- [Web regression run](https://github.com/famous37/orthotrauma-android/actions/runs/50680351652) · [Offline HTML in ZIP](https://github.com/famous37/orthotrauma-android/actions/runs/50680351652/artifacts/17388052951) · [Chrome screenshots](https://github.com/famous37/orthotrauma-android/actions/runs/50680351652/artifacts/17388561495). The reader toolbar starts 4 CSS pixels from the top with no inset and 52 CSS pixels from the top with a simulated 48-pixel safe area. Checks cover short scrolls, reversals, hit tests, translucency, reduced motion and duplicate actions in both languages and themes. The shared WebView and web directory tests exercise symbol-only searches, spaces and clearing the search.
- The separate local comparison of the two directory filters covered 1,672 combinations across 152 medicines and 86 protocols, with matching results in the same order. This check compares lookup logic independently of rendering.

## Scrolling on the emulator

The test ran two passes of three upward and three downward swipes in the enoxaparin reader after warm-up for each signed APK. The same virtual device ran 154 first, then 156. UI hierarchy dumps and screenshots were taken outside the timed section. The linked artifact includes the raw frame statistics and a separate Perfetto recording. All times are in milliseconds.

| Build / pass | Frame samples | UI median | UI p95 | Total median | Total p95 |
|---|---:|---:|---:|---:|---:|
| 154 / 1 | 57 | 3.08 | 8.26 | 463.42 | 615.87 |
| 154 / 2 | 54 | 2.89 | 15.48 | 445.70 | 585.25 |
| 156 / 1 | 63 | 4.21 | 11.06 | 410.96 | 577.90 |
| 156 / 2 | 62 | 3.85 | 12.87 | 393.99 | 562.20 |

The median elapsed time between intended vsync and completion was about 11–12% lower in the two runs. The UI thread median increased by about 1 ms. The software renderer (ANGLE / SwiftShader) missed every frame deadline on both builds. These runs cannot establish hardware frame rates or 120 Hz smoothness on a Pixel. Confirm with the same scroll sequence on a physical device before making performance claims.
