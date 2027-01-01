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
