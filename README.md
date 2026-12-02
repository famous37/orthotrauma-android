# OrthoTrauma
Clinical Reference by Dr. Vasyl Shlemko — https://www.drshlemko.com/

Alpha 5: Offline calculator module with GCS, ISS/NISS, MESS, Caprini 2013 weighted worksheet scoring, LRINEC, CKD-EPI 2021, Cockcroft–Gault, cefazolin adult non-dialysis UCSF reference, DASH/QuickDASH scoring, LEFS, RUST and clinician-selected follow-up dates. Not a substitute for clinical judgment. No questionnaire reproduction or patient data storage. References and limitations in each tool.

Alpha 4: Immersive fullscreen hides all native and system chrome; Android Back exits reader fullscreen without navigating. Compact single-row controls, translucent native surfaces, transparent system bars, original website content remains unchanged. Browser actions are in the top-right overflow menu.

Alpha 3: Native bilingual Android navigation with original website pages, website search and topics, bookmarks, history, sharing, zoom, fullscreen, dark/AMOLED native chrome, GitHub updater. Article titles and original interactive content come directly from the website. No automatic medical translation. Website theme is independent of native theme. A complete offline article library is not yet implemented.

## Signing
Use existing permanent PKCS12 key, alias orthotrauma. Keep key private. GitHub Actions secrets ORTHO_KEYSTORE_BASE64 and ORTHO_KEYSTORE_PASSWORD. Same applicationId and certificate as Alpha 2. CI tests and signs APK/AAB; Play build disables external updater.
