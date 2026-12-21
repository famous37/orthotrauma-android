# OrthoTrauma 1.3.0 · 158

[Web UA / EN](https://famous37.github.io/orthotrauma-android/) · [Release notes](release.md) · [Google Play notes](play.txt)

## Distribution

| Channel | Package | Update source |
|---|---|---|
| GitHub | OrthoTrauma-158.apk | GitHub Releases |
| Google Play | OrthoTrauma-Play-158.aab | Google Play |
| Browser | OrthoTrauma-Web-1.3.0.zip | Extract and open the HTML file |

Both production Android packages use `com.drshlemko.orthotrauma`. The separate internal application uses `com.drshlemko.orthotrauma.internal`. Do not upload the APK or the emulator test package to Google Play. Use the signed AAB. The Play Console review is separate.

[Source for Android build 158](https://github.com/famous37/orthotrauma-android/tree/f0c90f22da8b4c5ed8fe10e06c147b0545431c4d) · The original v1.3.0 tag remains on build 157.

## Verification

- [Upgrade from 157 to 158](https://github.com/famous37/orthotrauma-android/actions/runs/50697755971) · Installed the production APK in place, opened the Ukrainian open long bone fracture article and tested rapid scrolling on both Android profiles.

- [Android packaging](https://github.com/famous37/orthotrauma-android/actions/runs/50697755971) · 132 passed, no failures, errors or skipped tests. Lint found no issues.
- APK signature schemes v2 and v3 verified. The signed AAB passed jarsigner verification. The upload certificate is self-signed, without a timestamp authority. The certificate digest matches the permanent key used in 1.0.3. The Google Play app signing key can differ from the upload key.
- All 12 content assets and all 72 PNG/WebP resources matched the signed test build 158 byte for byte, comparing image hashes with multiplicity.
- [Browser tests](https://github.com/famous37/orthotrauma-android/actions/runs/50683723773/job/156394916168) · Chrome tested English and Ukrainian, offline PWA and standalone HTML, short and reverse scroll, transparency and hit targets. GitHub Pages was unavailable. The linked public site serves the tested static files. The published home page and language switch were verified in Chrome.
- [Installation over 1.0.3](https://github.com/famous37/orthotrauma-android/actions/runs/50684033610/job/156395901611) · The emulator installed the published APK 103, then applied APK 157 with the existing installation retained.
- [Play store captures](https://github.com/famous37/orthotrauma-android/actions/runs/50685325523) · The emulator used a universal APK generated from the Play bundle with a disposable emulator key. The screenshots are from build 157. Build 158 fixes the article scrolling crash.

## SHA-256

```
7e30c950b5e656e6280a8294dc7cb4076d1e0c81f8e4211e68f843a6ec787b51  OrthoTrauma-158.apk
38385acbb2152096f8f89709686d55fb9b7d3f3ac98fb98095c1273f67b9917b  OrthoTrauma-Play-158.aab
5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e  signing certificate
```

These checks cover software behaviour and packaging. They do not establish independent clinical validation or replace local prescribing protocols.
