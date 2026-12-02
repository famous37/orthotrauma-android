# OrthoTrauma
Native Android clinical reference by Dr. Vasyl Shlemko. https://www.drshlemko.com/

## Language
Ukrainian for uk/en device locales, English for other locales. Top-right selector overrides and persists.

## Release signing
Use the permanent PKCS12 key (alias orthotrauma). NEVER commit the key or passwords.
Certificate SHA-256: 5D:E2:03:FE:3E:DD:88:34:41:08:D5:88:96:98:41:8A:58:86:48:F8:7B:B8:37:9C:30:1F:4C:29:61:9B:4C:6E
Set GitHub Actions repository secrets ORTHO_KEYSTORE_BASE64 and ORTHO_KEYSTORE_PASSWORD.
CI builds and tests debug; workflow_dispatch or version tags build signed GitHub APK and Play AAB. Tag v0.1.0-alpha.2 for initial release. Increase versionCode for every release. GitHub APK checks releases on foreground at most once per 24 hours and manually in Settings; Play build excludes GitHub APK update feature.
Android verifies APK signatures when installing updates. Back up the original key offline. Play App Signing should use the same app signing certificate if cross-channel updates are required.

## Content
Eight indexed links to author website. Article text and tables cached after first visit; images and interactive modules not yet included. Clinical materials require independent verification.
