# OrthoTrauma Web

Responsive bilingual PWA for mobile and desktop. Clinical calculations are compiled from Android Kotlin sources; WHO and CDC tables, notes, worked examples, references and validation are shared. Clinical input is kept only in page memory. The guided fracture atlas, 27 bundled guides, On call and the temporary bilateral neurovascular form work offline. For an offline file without a server, use OrthoTrauma-1.3.0-offline.html after assembly. External site articles open in their original browser tabs, rather than cross-origin frames.

Build with JDK 17, Gradle 8.11.1, Python 3 + Pillow and Node 22:
```sh
cd web
gradle browserProductionWebpack
python3 assemble.py
node test.cjs dist/clinical.js
python3 -m http.server 8000 --directory dist
```

GitHub Pages: select GitHub Actions in repository Settings → Pages. The web workflow builds, tests all 21 modules, and deploys only on success. The offline shell becomes available after a successful first online visit; external articles still require internet. No independent clinical validation is implied by software tests.

## Illustrated guides

Choose a numbered caption to open its diagram, then use the label list to change the highlighted landmark. The 2× control keeps the selected number in view. Open **Image source** below a clinical image for authorship, licence and changes to the original.

Виберіть підпис із номером під схемою. У вікні перегляду можна перемикати орієнтири й збільшувати зображення. Відомості про авторів, ліцензію та зміни до клінічного зображення доступні в розділі **Джерело ілюстрації**.

After assembly, run `node qa/landmarks.cjs` from the repository root to check the offline document in both languages. This test also runs as part of `node qa/interface.cjs`.
