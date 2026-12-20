# Лікоть, п’ята й кисть · Elbow, heel and hand

[Три статті / Three guides](OrthoTrauma-guides-07.html) · [Усі статті / All guides](OrthoTrauma-guides-all.html) · [Тексти та джерела / Text and references](../app/src/main/assets/library.json)

У кожній новій статті є вісім етапів операції, критерії вибору лікування, контроль репозиції, подальше спостереження й навчальний випадок. Знімки різних пацієнтів і порівняння на анатомічному препараті позначено окремо. Векторні схеми показують просторові співвідношення. Для визначення розмірів і планування фіксації потрібні знімки конкретного пацієнта.

В Android та інтерактивній браузерній версії натисніть рядок під схемою. Кільце виділить відповідний номер. Щоб змінити орієнтир, натисніть інший підпис. Повторне натискання знімає виділення. Кнопка 2× залишає вибраний номер у полі зору. Розгорніть «Джерело ілюстрації», щоб переглянути авторів і відомості про використання знімка.

Each new guide covers treatment selection, eight operative steps, checks, follow-up and a clinical case. Photographs from separate cases and the cadaveric comparison are labelled. The diagrams show relative positions and are not drawn to scale.

In Android and the interactive browser app, select a caption to highlight its number. Select it again to clear the highlight. The 2× button keeps the highlighted number visible. Open **Image source** for attribution and changes. The downloadable editorial proofs above provide static figures and bilingual captions.

## Перегляд у браузері · Browser screenshots

Offline Chromium, 412 × 915 and 915 × 412 CSS pixels. The clinical examples include operative photography.

| Стаття / Guide | Клінічне зображення / Clinical image | Схема / Diagram |
| --- | --- | --- |
| Ліктьовий відросток · Olecranon | [UA · dark](illustrated-operations/olecranon-report.png) | [UA · dark](illustrated-operations/olecranon-wide.png) |
| П’яткова кістка · Calcaneus | [EN · dark](illustrated-operations/calcaneus-report.png) | [EN · dark](illustrated-operations/calcaneus-wide.png) |
| Перелом Беннетта · Bennett fracture | [EN · light](illustrated-operations/bennett-report.png) | [EN · light](illustrated-operations/bennett-wide.png) · [2×](illustrated-operations/bennett-zoom.png) |
| Бічне плато · Lateral tibial plateau | [UA · light](illustrated-operations/lateral-tibial-plateau-report.png) | [Frosch et al., Fig. 1 e–f, attribution and changes](operative-series.md) |

## Перевірки · Checks

The Android and web readers share 27 guides, 254 sections, 100 numbered steps in 15 guides, 71 diagrams with 274 labelled points, and 55 clinical illustrations. This edition adds 14 published clinical images and 11 original diagrams. Eight earlier guides received their first diagram. All 21 calculators use the existing formulas.

- [Android unit tests and lint](https://github.com/famous37/orthotrauma-android/actions/runs/50600034198/job/156132636180) covered ordering and zoom bounds. All 93 tests passed. No APK, emulator or physical-device test was part of this review.
- [Editorial proofs](https://github.com/famous37/orthotrauma-android/actions/runs/50599784279) covered the two languages at widths of 320, 390, 768 and 1280 CSS pixels.
- [Browser interface](https://github.com/famous37/orthotrauma-android/actions/runs/50600343418) covers navigation, the clinical engine, the standalone browser file and interactive labels. The landmark test includes initial opening from a caption, changing labels, zooming, alignment and the collapsed image credits.
- Offline tests checked 126 unique images, 125 alternatives for comparison, and the return path from 64 shortcuts in each language. The seven guides with images embedded in the sequence of steps were also checked at six screen sizes per language, with text sizes from 85% to 130%.

Run from the repository root after [web assembly](../web/README.md) with Playwright Core and Chrome available. Set CHROME_BIN if needed.

```sh
python3 tools/check_library.py
python3 tools/check_illustrations.py
node qa/operative-images.cjs
node qa/quick-offline.cjs
node qa/landmarks.cjs
```

## Клінічна бібліотека · 20 грудня 2026

У 24 попередніх статтях перевірено обидві мовні версії, виділені терміни та порядок числових значень. Після редакції збережено відповідність чисел у розділах, підписах і поясненнях. Формули калькуляторів залишено без змін.

- **Фотографії.** Уточнено, що видно ліворуч і праворуч, коли на телефоні важко розрізнити літери окремих панелей. В операційній серії про бічне плато розмежовано звичайний доступ, розширення з остеотомією та фіксацію надвиростка. [Frosch et al., рис. 1 і 4](https://link.springer.com/article/10.1007/s00068-020-01422-0).
- **Шкала RUST.** Додано до тексту клінічну різницю між 1, 2 й 3 балами для окремого кортикального шару. При суцільному містку первинна лінія перелому ще може проглядатися в корі. [Leow et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC5009237/).
- **Політравма.** У розділах про дозу транексамової кислоти та КТ усього тіла уточнено, що описаний алгоритм стосується дорослих. [NICE NG39](https://www.nice.org.uk/guidance/ng39/chapter/Recommendations), [European guideline on major bleeding](https://doi.org/10.1186/s13054-023-04327-7).
- **Пошкодження підколінної артерії.** Оновлено посилання на [Joint Trauma System, Vascular Injury, с. 23](https://jts.health.mil/assets/docs/cpgs/Vascular_Injury_09_Apr_2025_ID46_v1.2.pdf#page=23).

## Editorial checks

The review covered both language versions of the 24 existing articles. It addressed unclear panel references, the distinction between clinical cases and separate techniques, point definitions for RUST and adult scope of the polytrauma pathway. It did not alter calculators.

HTTP probes of 152 distinct original article references returned 92 responses with status 200, 55 with 203, two with 403, one with 404 and two with 503. The vascular injury protocol was replaced with the current JTS document. Two unavailable secondary sources and an inaccessible publisher redirect were replaced with topic-specific open literature. The [Oxford Academic article with IDSA Table 4](https://academic.oup.com/cid/article/59/2/e10/2895845) returned 403 to the automated client. The guide also links to the [official IDSA guideline](https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/). Status codes measure reachability from a single environment. They do not establish clinical accuracy or guarantee access on a particular device. An independent specialist review is still warranted.

## Ліктьовий відросток · Olecranon

Групи A, B–C і D–E належать до однієї серії правого ліктя. Знімки лівого ліктя з пластиною та фото розмітки наведено як окремі приклади. Оригінальні позначки збережено, кадри розділено вздовж меж панелей. На фото доступу залишено лише ділянку кінцівки та прилегле поле.

The right elbow series comprises panels A, B–C and D–E. The left elbow plate and the positioning photograph are separate examples. Original panel and side markers were retained. The positioning image is limited to the limb and adjacent field. All copies are at original pixel scale. SHA-256 values below identify the original figure and then the offline copy.

### 1/8 · Правий лікоть до операції · Right elbow before surgery

Bing Du, Yu Su, Teng Ma, Shuai Ji, Yao Lu, Kun Zhang, Zhong Li, Ming Li. [10.3389/fbioe.2023.1203244 · Fig. 7 A](https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/10.3389/fbioe.2023.1203244/full#F7) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Published figure](https://www.frontiersin.org/files/Articles/1203244/xml-images/fbioe-11-1203244-g007.webp) · Crop `323x436+3+4` · [WebP](../app/src/main/res/drawable-nodpi/study_ole_fracture.webp) · lossless
- SHA-256 original `c5311839f53058198479fe9b666d3d8ee251ebfe9410b9a09b0dda19c0293ed3`
- SHA-256 WebP `b663a9b3882b1fd1440507fdcec2c5f4123f7de0d73ba58838d9769e09011a68`

### 1/8 · Інший випадок · фіксація пластиною · Separate case · plate fixation

Xiang Yu, Qi Li, Yu-Zhi Li, Hai-Jian Lu, Rong-Guang Ao, Bing-Li Liu. [10.3389/fsurg.2024.1500317 · Fig. 2 f–g](https://www.frontiersin.org/journals/surgery/articles/10.3389/fsurg.2024.1500317/full#F2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Published figure](https://www.frontiersin.org/files/Articles/1500317/xml-images/fsurg-11-1500317-g002.webp) · Crop `1079x525+816+581` · [WebP](../app/src/main/res/drawable-nodpi/study_ole_plate.webp) · quality 89
- SHA-256 original `54fcf10823151dbd34b666ac990bec3aef3d86353237bc105c1347a22b8f31a5`
- SHA-256 WebP `1a5f1d49e53f3cc7436711981a838b6a9c6fe3d9c98f0c537b2f3a4300fc854b`

### 2/8 · Задня поверхня ліктя · Posterior elbow landmarks

Xiang Yu, Qi Li, Yu-Zhi Li, Hai-Jian Lu, Rong-Guang Ao, Bing-Li Liu. [10.3389/fsurg.2024.1500317 · Fig. 1 d](https://www.frontiersin.org/journals/surgery/articles/10.3389/fsurg.2024.1500317/full#F1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Published figure](https://www.frontiersin.org/files/Articles/1500317/xml-images/fsurg-11-1500317-g001.webp) · Crop `929x434+548+273` · [WebP](../app/src/main/res/drawable-nodpi/study_ole_position.webp) · quality 89
- SHA-256 original `1e28f6734aa7dcfc1d33e43d4ae68a7f5f0d8eb240fdc16e28e5b4ab60dc4f8a`
- SHA-256 WebP `20220c95e7c5b99da1c4dc884279ca63d064ba8776ad2e40f8aff050d1961d3e`

### 7/8 · Правий лікоть · контроль фіксації · Right elbow · fixation check

Bing Du, Yu Su, Teng Ma, Shuai Ji, Yao Lu, Kun Zhang, Zhong Li, Ming Li. [10.3389/fbioe.2023.1203244 · Fig. 7 B–C](https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/10.3389/fbioe.2023.1203244/full#F7) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Published figure](https://www.frontiersin.org/files/Articles/1203244/xml-images/fbioe-11-1203244-g007.webp) · Crop `652x436+328+4` · [WebP](../app/src/main/res/drawable-nodpi/study_ole_wire.webp) · lossless
- SHA-256 original `c5311839f53058198479fe9b666d3d8ee251ebfe9410b9a09b0dda19c0293ed3`
- SHA-256 WebP `b83b23cd382e5791c5db4596ceaa83f9840a65edb427399aa931187b19ef9640`

### 8/8 · Правий лікоть · подальше спостереження · Right elbow · follow-up

Bing Du, Yu Su, Teng Ma, Shuai Ji, Yao Lu, Kun Zhang, Zhong Li, Ming Li. [10.3389/fbioe.2023.1203244 · Fig. 7 D–E](https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/10.3389/fbioe.2023.1203244/full#F7) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Published figure](https://www.frontiersin.org/files/Articles/1203244/xml-images/fbioe-11-1203244-g007.webp) · Crop `715x436+980+4` · [WebP](../app/src/main/res/drawable-nodpi/study_ole_follow.webp) · lossless
- SHA-256 original `c5311839f53058198479fe9b666d3d8ee251ebfe9410b9a09b0dda19c0293ed3`
- SHA-256 WebP `a8caac2af07eb00cf6e81aa79249284f30ce4ee0fa2a03510da5ed3137b2cb01`

## Перелом п’яткової кістки · Calcaneal fracture

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Авторські позначки та орієнтацію збережено. Перший приклад, проведення пластини й післяопераційні знімки стосуються одного пацієнта. Підняття фасетки та її компресію показано на двох інших прикладах.

Feng et al. show the same patient before surgery, during plate insertion and after fixation. Elevation and compression are illustrated with two separate operative examples. The full elevating manoeuvre figure and the screw fixation panels were scaled to 1152 pixels wide. Other panels retain the published pixel size. Crops are width × height + left + top. Metadata was removed and all panels encoded as WebP. Clinical captions are original bilingual text.

### 1/8 · Права п’ята · втиснення задньої фасетки · Right heel · posterior facet depression

Yongzeng Feng, Xiaolong Shui, Jianshun Wang, Leyi Cai, Yang Yu, Xiaozhou Ying, Jianzhong Kong, Jianjun Hong. [10.1186/s12891-016-1122-8 · Fig. 2 a–c](https://link.springer.com/article/10.1186/s12891-016-1122-8#Fig2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs12891-016-1122-8/MediaObjects/12891_2016_1122_Fig2_HTML.gif) `567x732` · Crop `567x238+0+0` · [WebP](../app/src/main/res/drawable-nodpi/study_calc_in.webp) `567x238`
- SHA-256 original `dc13d6018898db84b79df7b142b66cb5a2bfebade31921762ce432adb8c6fc88`
- SHA-256 WebP `68fb49ece39094794cc6786447b92c11bfe81276803a24a5a245c359449479fb`

### 5/8 · Підняття фасетки · окремий випадок · Facet elevation · separate case

Ayman Youssef Eltabbaa, Mahmoud Abdelmonem El-Rosasy, Mohammed Roshdy El-Tabbakh, Mostafa Naguib Elfakhrany. [10.1186/s10195-022-00680-5 · Fig. 2 A–D](https://link.springer.com/article/10.1186/s10195-022-00680-5#Fig2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs10195-022-00680-5/MediaObjects/10195_2022_680_Fig2_HTML.jpg) `1592x1548` · Full figure · [WebP](../app/src/main/res/drawable-nodpi/study_calc_lift.webp) `1152x1120`
- SHA-256 original `58199d72b50640e55d706955ceb9659eaff6e37845db4fccd159b1bab9bf8b39`
- SHA-256 WebP `ffd3d13337f39e812248af3bf99a01a5ed844a986e212b6d71a34def68103d47`

### 6/8 · Компресія фасетки · інший пацієнт · Facet compression · different patient

Mohammad Reza Bahaeddini, Arian Rahimi Konjkav, Amir Aminian, Pouria Tabrizian, Sajad Noori Gravand, Shayan Amiri, Mohammad Sadegh Mirjalily, Hamed Tayyebi, Farid Najd Mazhar. [10.1186/s12891-024-07873-5 · Fig. 1 a–b](https://link.springer.com/article/10.1186/s12891-024-07873-5#Fig1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs12891-024-07873-5/MediaObjects/12891_2024_7873_Fig1_HTML.png) `2008x727` · Crop `1336x727+0+0` · [WebP](../app/src/main/res/drawable-nodpi/study_calc_lag.webp) `1152x627`
- SHA-256 original `582b610144b29fe16279fdc234aa3cc3be68bc01efed1d884559414817c0700d`
- SHA-256 WebP `244c23ed10a2516d9fffac38a07b75d3f4168ea360bb5249f10ceda9f5692570`

### 7/8 · Права п’ята · проведення пластини · Right heel · plate insertion

Yongzeng Feng, Xiaolong Shui, Jianshun Wang, Leyi Cai, Yang Yu, Xiaozhou Ying, Jianzhong Kong, Jianjun Hong. [10.1186/s12891-016-1122-8 · Fig. 2 d–f](https://link.springer.com/article/10.1186/s12891-016-1122-8#Fig2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs12891-016-1122-8/MediaObjects/12891_2016_1122_Fig2_HTML.gif) `567x732` · Crop `567x242+0+245` · [WebP](../app/src/main/res/drawable-nodpi/study_calc_plate.webp) `567x242`
- SHA-256 original `dc13d6018898db84b79df7b142b66cb5a2bfebade31921762ce432adb8c6fc88`
- SHA-256 WebP `f5c83cfcf5f80fb16a5bde56f3f24da3d5a7190ab76c97eeaa6208761f4bc9bc`

### 8/8 · Права п’ята · після фіксації · Right heel · after fixation

Yongzeng Feng, Xiaolong Shui, Jianshun Wang, Leyi Cai, Yang Yu, Xiaozhou Ying, Jianzhong Kong, Jianjun Hong. [10.1186/s12891-016-1122-8 · Fig. 2 g–i](https://link.springer.com/article/10.1186/s12891-016-1122-8#Fig2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs12891-016-1122-8/MediaObjects/12891_2016_1122_Fig2_HTML.gif) `567x732` · Crop `567x238+0+494` · [WebP](../app/src/main/res/drawable-nodpi/study_calc_out.webp) `567x238`
- SHA-256 original `dc13d6018898db84b79df7b142b66cb5a2bfebade31921762ce432adb8c6fc88`
- SHA-256 WebP `0d96ad772b618056a5a4ace2cd77121b6886b36f7f5123a35e77d3904373ad14`

## Перелом Беннетта · репозиція та фіксація спицями · Bennett fracture · reduction and K-wire fixation

Рисунок Yin демонструє порівняння на анатомічному препараті. Флюороскопія та післяопераційні знімки Wang належать одному дорослому пацієнту. Первинна рентгенограма Wong показує окремий випадок.

Yin shows a cadaveric comparison. The two Wang illustrations show patient 23 in [Table 2](https://link.springer.com/article/10.1186/s13018-021-02600-5/tables/2), an adult with a Bennett fracture. The initial radiograph from Wong is a separate case.

### 1/8 · Лінія перелому біля основи великого пальця · Fracture line at the thumb base

Philip Kin-Wai Wong, Tarek N. Hanna, Waqas Shuaib, Stephen M. Sanders, Faisal Khosa. [10.1186/s12245-015-0075-2 · Fig. 7](https://link.springer.com/article/10.1186/s12245-015-0075-2#Fig7) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs12245-015-0075-2/MediaObjects/12245_2015_75_Fig7_HTML.gif) · Full figure · [WebP](../app/src/main/res/drawable-nodpi/study_ben_base.webp)
- Збережено весь рисунок 7. Збережено орієнтацію та позначки. Формат WebP. Full figure 7. Orientation and annotations retained. WebP copy.
- SHA-256 original `f60fe0dc090b9d0b44fc467c753f61aad4a89eddc5759067017cfa88afb166fe`
- SHA-256 WebP `05ee58625a05a3b2341e572d0365decc111dc6b8e671c260d5b6164b0c841204`

### 3/8 · Коли флюороскопія приховує сходинку · When fluoroscopy conceals a step

Yaobin Yin, Yanqing Wang, Zhilong Wang, Wenrui Qu, Wen Tian, Shanlin Chen. [10.1186/s12891-020-03867-1 · Fig. 2](https://link.springer.com/article/10.1186/s12891-020-03867-1#Fig2) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs12891-020-03867-1/MediaObjects/12891_2020_3867_Fig2_HTML.png) · Full figure · [WebP](../app/src/main/res/drawable-nodpi/study_ben_step.webp)
- Збережено весь рисунок 2. Зменшено розмір. Збережено орієнтацію та позначки. Формат WebP. Full figure 2. Downscaled. Orientation and annotations retained. WebP copy.
- SHA-256 original `37219f4ac0ad421d10a29fbdfc25c26dd336ca50392686f59901d9952b7c12bb`
- SHA-256 WebP `bac707e334f7168617a062a1e6525a951cc71f8a30364d4cfdbb9f3f021f8bc8`

### 6/8 · Поєднання двох напрямків фіксації · Combined wire trajectories

Wu Wang, Min Zeng, Junxiao Yang, Long Wang, Jie Xie, Yihe Hu. [10.1186/s13018-021-02600-5 · Fig. 1 g–h](https://link.springer.com/article/10.1186/s13018-021-02600-5#Fig1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs13018-021-02600-5/MediaObjects/13018_2021_2600_Fig1_HTML.png) · Crop 647×453 +0+457 · [WebP](../app/src/main/res/drawable-nodpi/study_ben_pins.webp)
- Вибрано кадри рисунка 1 g–h. Збережено орієнтацію та позначки. Формат WebP. Selected panels of figure 1 g–h. Orientation and annotations retained. WebP copy.
- SHA-256 original `88e64409b1d1dd3221b3c4412f75f13caded1b5b63352e88faa1172e6c6ecea9`
- SHA-256 WebP `5daece6d055d87be122d6e3e4cf5c1029e51074e0fe1bd26068dce7f088b8493`

### 8/8 · Контроль після іммобілізації · Check after immobilisation

Wu Wang, Min Zeng, Junxiao Yang, Long Wang, Jie Xie, Yihe Hu. [10.1186/s13018-021-02600-5 · Fig. 1 i–j](https://link.springer.com/article/10.1186/s13018-021-02600-5#Fig1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- [Original](https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs13018-021-02600-5/MediaObjects/13018_2021_2600_Fig1_HTML.png) · Crop 646×453 +650+457 · [WebP](../app/src/main/res/drawable-nodpi/study_ben_check.webp)
- Вибрано кадри рисунка 1 i–j. Збережено орієнтацію та позначки. Формат WebP. Selected panels of figure 1 i–j. Orientation and annotations retained. WebP copy.
- SHA-256 original `88e64409b1d1dd3221b3c4412f75f13caded1b5b63352e88faa1172e6c6ecea9`
- SHA-256 WebP `bb20da884eecc9871945ce104db635295d724985aeeb12781295ac5f1d8c8f80`
