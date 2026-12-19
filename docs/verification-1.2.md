# OrthoTrauma 1.2.0-internal.1

## Перевірка внутрішнього випуску

- [Android](https://github.com/famous37/orthotrauma-android/actions/runs/50518326055) пройшов 41 із 41 модульного тесту. Android Lint повернув 0 помилок і 44 попередження. Кількість і категорії попереджень залишилися такими самими, як у 1.1. Сертифікат збігається з 1.1 і чинний до 19 квітня 2054 року.
- [Емулятор Android 15](https://github.com/famous37/orthotrauma-android/actions/runs/50518812993) працював у режимі польоту. Після встановлення 1.2 поверх 1.1 збереглися українська мова й обрана стаття. Тест охопив пошук, відкриття калькулятора, порівняння двох оглядів, перемикання мови та очищення випадку.
- [Браузер](https://github.com/famous37/orthotrauma-android/actions/runs/50519160216) пройшов перевірки всіх 21 інструмента двома мовами. Chromium перевірив автономну PWA за ширини 320 px і локальний HTML за ширини 1280 px, зокрема зміни одиниць, збереження обраного та порівняння RUST.
- [Додаткова перевірка HTML](https://github.com/famous37/orthotrauma-android/actions/runs/50519388969) охопила по 16 статей із джерелами, дві послідовні оцінки всіх 32 показників верхніх і 34 показників нижніх кінцівок, переходи між записами й очищення. Кожну мову перевірено окремо за ширини 360 і 1366 px.
- Додатковий сценарій у qa/trauma_checks.cjs перевіряє 19 362 обчислення на штучних даних, зокрема округлення та граничні значення.

Фізичний пристрій не тестували. Клінічні матеріали потребують незалежної фахової рецензії. Публічну версію, Google Play і GitHub Pages не оновлювали.

## Verification notes

The archived Android files come from [the signed build](https://github.com/famous37/orthotrauma-android/actions/runs/50518326055). The exact APK was installed over the verified 1.1 APK in [the offline upgrade test](https://github.com/famous37/orthotrauma-android/actions/runs/50518812993). The package ID stayed com.drshlemko.orthotrauma.internal and the version code increased from 110 to 120. The Ukrainian language preference and the earlier bookmarked guide survived the upgrade. The emulator then compared two synthetic radial pulse findings, changed language and cleared the case.

The APK verified under v2 and v3. The same certificate as in 1.1 is valid through 19 April 2054. The AAB signature verified with the same pinned, self-signed Android certificate. The Java verifier reported that the certificate has no public CA chain. The bundle uses the separate Play application ID. All 41 Android unit tests passed. Lint reported 0 errors and 44 warnings including 29 Kotlin extension suggestions, 6 unused resources and existing WebView and accessibility warnings.

The [web build](https://github.com/famous37/orthotrauma-android/actions/runs/50519160216) includes the narrow-screen comparison layout. It uses unchanged Android and shared clinical sources. The browser suite covered all 21 modules in both languages, the offline PWA at 320 px, standalone HTML at 1280 px, unit conversions, saved items and RUST. The [additional HTML test](https://github.com/famous37/orthotrauma-android/actions/runs/50519388969) checked 16 articles and source links in Ukrainian and English at 360 and 1366 px. For both regions, the test populated every bilateral field in two successive assessments, reviewed the changes and confirmed that examination values were absent from browser storage. A separate script checks 19,362 synthetic calculations, including critical boundaries and rounding.

The archive workflow compares all clinical assets and the privacy policy, verifies build provenance, and checks the digests below before creating an unpublished draft. Screenshots use synthetic data only. No physical device or independent clinical validation is claimed. The build has not been submitted to Google Play.

## SHA-256

| File | SHA-256 |
| --- | --- |
| OrthoTrauma-1.2.0-internal.apk | `a2d10522f68479d6c552e3eea7a86d45f964a274b624b6366847bef73ea67881` |
| OrthoTrauma-1.2.0-Play-internal.aab | `2b5bf85560664470c7ce29fba275b8837bbb682f759926adb08620e7d29f2993` |
| OrthoTrauma-1.2.0-offline.html | `f70075f39408ac4d8ebed7804abf5ca084bd316494aea6b3a1fea8fb0c673025` |

Certificate SHA-256 — `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e`
