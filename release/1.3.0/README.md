# OrthoTrauma 1.3.0 · 157

[Web UA / EN](https://famous37.github.io/orthotrauma-android/) · [Release notes](release.md) · [Google Play notes](play.txt)

## Distribution

| Channel | Package | Update source |
|---|---|---|
| GitHub | OrthoTrauma-157.apk | GitHub Releases |
| Google Play | OrthoTrauma-Play-157.aab | Google Play |
| Browser | OrthoTrauma-Web-1.3.0.zip | Extract and open the HTML file |

Both production Android packages use `com.drshlemko.orthotrauma`. The separate internal application uses `com.drshlemko.orthotrauma.internal`. Do not upload the APK or the emulator test package to Google Play. Use the signed AAB. The Play Console review is separate.

## Verification

- [Android packaging](https://github.com/famous37/orthotrauma-android/actions/runs/50683993343) · 132 passed, no failures, errors or skipped tests. Lint found no issues.
- APK signature schemes v2 and v3 verified. The signed AAB passed jarsigner verification. The upload certificate is self-signed, without a timestamp authority. The certificate digest matches the permanent key used in 1.0.3. The Google Play app signing key can differ from the upload key.
- All 12 content assets and all 72 PNG/WebP resources matched the signed test build 156 byte for byte, comparing image hashes with multiplicity.
- [Browser tests](https://github.com/famous37/orthotrauma-android/actions/runs/50683723773/job/156394916168) · Chrome tested English and Ukrainian, offline PWA and standalone HTML, short and reverse scroll, transparency and hit targets. GitHub Pages was unavailable. The linked public site serves the tested static files. The published home page and language switch were verified in Chrome.
- [Installation over 1.0.3](https://github.com/famous37/orthotrauma-android/actions/runs/50684033610/job/156395901611) · The emulator installed the published APK 103, then applied APK 157 with the existing installation retained.
- [Play store captures](https://github.com/famous37/orthotrauma-android/actions/runs/50685325523) · The emulator used a universal APK generated from the Play bundle with a disposable emulator key. The original signed AAB is unchanged.

## SHA-256

```
521697e850767f23109f1fa4bd7f2b273c458a617cb2851e233e5f9e15c1b7f8  OrthoTrauma-157.apk
39b119c877c62c04b02ba2ae42d02bbf75cf8c5862902db3ee24129577b21a55  OrthoTrauma-Play-157.aab
5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e  signing certificate
```

These checks cover software behaviour and packaging. They do not establish independent clinical validation or replace local prescribing protocols.
