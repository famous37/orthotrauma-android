# OrthoTrauma Web

Responsive bilingual PWA for mobile and desktop. Clinical calculations are compiled from Android Kotlin sources; WHO and CDC tables, notes, worked examples, references and validation are shared. Clinical input is kept only in page memory. The guided fracture atlas, 27 bundled guides, On call and the temporary bilateral neurovascular form work offline. For an offline file without a server, use OrthoTrauma-1.4.0-offline.html after assembly. The compass opens drshlemko.com. Its menu offers the online library and a separate tab. The site has a dedicated viewport to prevent the app bars from covering site controls. Browser isolation prevents the app from tracking navigation or scroll inside the site. Reload opens the selected starting page again. Full screen uses the browser API where available and a compact reading layout for the website elsewhere.

Build with JDK 17, Gradle 8.11.1, Python 3 + Pillow and Node 22:
```sh
cd web
gradle browserProductionWebpack
python3 assemble.py
node test.cjs dist/clinical.js
python3 -m http.server 8000 --directory dist
```

GitHub Pages serves the root of gh-pages. For 1.4.0 the release workflow verifies the compiled engine, checks all 35 modules in both languages and prepares web/stable-1.4.0 for fast-forward publication. To test a served build with Python Playwright and Chromium, run `python3 qa/browser140.py http://localhost:8000 /tmp/ortho-screens` from the repository root. The offline shell becomes available after a successful first online visit; external articles still require internet. No independent clinical validation is implied by software tests.

## Illustrated guides

Choose a numbered caption to open its diagram, then use the label list to change the highlighted landmark. The 2× control keeps the selected number in view. Open **Image source** below a clinical image for authorship, licence and changes to the original.

Виберіть підпис із номером під схемою. У вікні перегляду можна перемикати орієнтири й збільшувати зображення. Відомості про авторів, ліцензію та зміни до клінічного зображення доступні в розділі **Джерело ілюстрації**.

After assembly, run `node qa/landmarks.cjs` from the repository root to check the offline document in both languages. This test also runs as part of `node qa/interface.cjs`.

## Web 1.4.0 verification

[Published site](https://famous37.github.io/orthotrauma-android/) · [Pages deployment](https://github.com/famous37/orthotrauma-android/actions/runs/53183224916) · [Release build](https://github.com/famous37/orthotrauma-android/actions/runs/53183136262)

The published Pages revision is `5c1d5f9874d4ccea271daacb29f159fe2cda4e4e`. The downloaded `OrthoTrauma-Web-1.4.0.zip` matched SHA-256 `21e2fb78445e12df7336d438e0905b004fc8f834b819bbd831040cc8668d2112`. Unzip the archive before opening the standalone HTML file.

Checks used Chromium with emulated phone and tablet viewports and desktop layouts. Physical devices and other browser engines were outside this run.

- On the public site, the Ukrainian phone profile (390 × 844) and English desktop profile (1366 × 850) opened the online library and the acute compartment syndrome article. The app controls stayed outside the website viewport. Full screen preserved the article scroll position. The installed shell opened offline after the initial online load.
- The offline interface suite checked 88 routes in each of 12 language and display combinations, including portrait, landscape, tablet, desktop, dark, light and AMOLED modes.
- All 35 calculation forms completed and reset in both languages. The tests compare the screen output with the shared Kotlin engine. The medication checks also exercised the dedicated heparin confirmation control.
- The downloaded offline edition passed content and image checks, 10 quick actions per language and theme, and 274 interactive landmarks across 71 illustrations. The reading position was restored within one CSS pixel in the quick-action tests.
- With native fullscreen disabled, seven layouts between 320 and 1440 CSS pixels passed checks for panel separation, exit controls and language persistence at 130% text size.

To repeat the viewport checks with a local server on port 8000, use Python Playwright with Chromium and run these commands from the repository root. Set CHROMIUM to select an installed browser executable. The first test needs internet for drshlemko.com. The second replaces only the third-party frame with a fixture.

```sh
python3 qa/browser140.py http://localhost:8000 /tmp/ortho-screens
python3 qa/browser140_fallback.py http://localhost:8000
```
