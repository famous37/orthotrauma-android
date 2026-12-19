# Internal 1.1.0 build verification

## Artifacts

The [Android job](https://github.com/famous37/orthotrauma-android/actions/runs/50516049770/job/155870708404) produced the APK used in the device checks and its matching Play bundle. The browser test in that run caught an offline navigation bug. The [subsequent build](https://github.com/famous37/orthotrauma-android/actions/runs/50516311688) retested unchanged Android sources and passed the corrected browser checks. The draft keeps the exact APK installed on the emulator.

| File | SHA-256 |
| --- | --- |
| OrthoTrauma-1.1.0-internal.apk | `3f5bc5cd07d7f4b7ec0a5c566ed01516a25f8a6eb20f37a84755ca5ab2283e84` |
| OrthoTrauma-1.1.0-Play-internal.aab | `1f3251f4c8d4e5fe5aafdc74fe0b4726f411b3d68619cc23c3a3274f0658cf2a` |
| OrthoTrauma-1.1.0-offline.html | `66b411f979173b7af5ac2d2073b158f5861a52a6b7186ef6a9e00064c7646a46` |

## Results

- Android JUnit passed 30 of 30 tests. Android lint had 0 errors and 44 warnings, including Kotlin style, dependencies, unused resources and a WebView feature guard.
- The APK verified under v2 and v3. Both Android outputs matched the pinned signing certificate. The extracted application IDs are distinct.
- The shared Kotlin engine passed browser tests for 16 tools in Ukrainian and English. Chromium tested offline PWA navigation at 320 px and offline standalone HTML at 1280 px. The scenarios included a bookmarked article reload, switching language, unit conversions, eGFR, RUST comparison and reset, local storage and a 130% text setting.
- The 8 bilingual articles, 32 sections and 16 tool alias lists matched across the APK, bundle, PWA and standalone HTML.
- Device test evidence is recorded in [the archive manifest](../qa/archive.json). Use the device run ID under GitHub Actions for screenshots and the test log.

## Scope

No physical-device qualification, independent medical review or Google Play upload is implied. Use the test package for evaluation. Avoid patient identifiers. The website and underlying publication links still need a network connection.

[Android 15 device run](https://github.com/famous37/orthotrauma-android/actions/runs/50516647741) passed in airplane mode with the signed APK. It exercised first launch, the offline reader, switching languages, bookmarks after process restart, searching for an English term in Ukrainian and opening the renal calculator.
