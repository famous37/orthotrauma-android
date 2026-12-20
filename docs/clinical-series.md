# Переломи на клінічних знімках · Fractures on clinical images

[Чотири статті / Four guides](OrthoTrauma-guides-05.html) · [Усі статті / All guides](OrthoTrauma-guides-all.html)

У застосунку відкрийте статтю та натисніть «Клінічні знімки». Для порівняння збільште знімок і натисніть піктограму двох панелей. Першими у списку будуть інші знімки цієї статті. Серії шийки стегнової кістки та вертлюгової ділянки показують по одному випадку. У статті про зап’ясток перші два знімки належать одному пацієнтові. Рентгенограми ключиці демонструють три різні випадки.

Open a guide and select Clinical images. Enlarge an image and use the two-panel icon to compare it with another. The current guide comes first in the selector. Each hip series shows one case. Only the first two scaphoid films form a follow-up pair. The clavicle films show three separate cases.

Навчальні копії у WebP. Збережено орієнтацію, пропорції та наявні авторські позначки. Метадані вилучено. Кожне зображення поширюється на умовах відповідної ліцензії нижче. Це навчальні приклади для фахової рецензії. Для клінічної інтерпретації потрібне повне дослідження.

Teaching copies in WebP preserve orientation, aspect ratio and original annotations. Metadata removed. Each image retains the licence or dedication shown below, including ShareAlike for the relevant files. These examples are for professional review. Clinical interpretation requires the full diagnostic series.

[Публікація серії кисті / Original wrist series · Jarraya et al.](https://doi.org/10.1155/2013/370169)

## Офлайн-порівняння · Offline comparison

Скриншоти вебверсії в Chromium. Підписи розрізняють контроль того самого пацієнта та зображення різних пацієнтів. Автори, ліцензії й посилання на повнорозмірні оригінали наведені нижче.

Screenshots from the offline web edition in Chromium. The titles distinguish follow-up images from separate cases. See the corresponding source tables below for image attribution and licensing.

| Шийка стегнової кістки · Femoral neck | Човноподібна кістка · Scaphoid |
|---|---|
| [![Знімки та КТ](clinical-series/uk-femoral-neck.png)](clinical-series/uk-femoral-neck.png) | [![Знімки з інтервалом 12 днів](clinical-series/uk-scaphoid.png)](clinical-series/uk-scaphoid.png) |
| **Вертлюгова ділянка · Trochanteric region** | **Ключиця · Clavicle** |
| [![Overview and dedicated views](clinical-series/en-trochanteric.png)](clinical-series/en-trochanteric.png) | [![Separate cases of clavicle fracture](clinical-series/en-clavicle.png)](clinical-series/en-clavicle.png) |

### Перевірки · Verification

- [Android JVM and lint](https://github.com/famous37/orthotrauma-android/actions/runs/50593730497/job/156113049716) · 89/89 tests, 0 lint errors, 106 warnings. No APK or AAB. Native display and gestures on a physical device still require verification.
- [Editorial review](https://github.com/famous37/orthotrauma-android/actions/runs/50593730485) · 20 bilingual guides, 177 sections, 60 diagrams and 21 clinical images. Captions, source links, licences, numeric consistency and image hashes were checked. This does not constitute independent clinical peer review.
- The offline Chromium test in `qa/quick-offline.cjs` exercised all 42 related links with return navigation, 81 distinct images and the initial comparison for every new image in each language. The other images from the same article must appear first in the selector.
- [Web interface](https://github.com/famous37/orthotrauma-android/actions/runs/50593730497/job/156113049883) · 67 routes in 12 viewport, language and theme combinations (804 checks), 46 text sizes, all 21 forms completed and reset per language.

Offline HTML · GitHub Actions · SHA-256 `61c311744213a1b0b8703a773839486b4978b1e123672d526914a3d4a8003fea`

## Перелом шийки стегнової кістки в літньому віці · Femoral neck fracture in older adults

| Знімок / Image | Джерело / Original | Автор / Author | Ліцензія / Licence | Зміни / Changes |
|---|---|---|---|---|
| [Шийка стегна · первинні знімки · Femoral neck · initial films](../app/src/main/res/drawable-nodpi/study_neck_ap.webp) | [X-ray of mildly compressed hip fracture, annotated.jpg](https://commons.wikimedia.org/wiki/File:X-ray_of_mildly_compressed_hip_fracture,_annotated.jpg) | Mikael Häggström, M.D. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |
| [Шийка стегна · підтвердження на КТ · Femoral neck · CT confirmation](../app/src/main/res/drawable-nodpi/study_neck_ct.webp) | [CT of mildly compressed hip fracture, annotated.png](https://commons.wikimedia.org/wiki/File:CT_of_mildly_compressed_hip_fracture,_annotated.png) | Mikael Häggström, M.D. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |
| [Той самий випадок · фіксація Hansson · Same case · Hansson pin fixation](../app/src/main/res/drawable-nodpi/study_neck_fix.webp) | [X-ray of Hansson pins for mildly compressed hip fracture.jpg](https://commons.wikimedia.org/wiki/File:X-ray_of_Hansson_pins_for_mildly_compressed_hip_fracture.jpg) | Mikael Häggström, M.D. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |

### Клінічні джерела / Clinical references

- [NICE CG124 · Hip fracture management, §§ 1.1–1.8](https://www.nice.org.uk/guidance/cg124/chapter/Recommendations)
- [AAOS · Management of Hip Fractures in Older Adults](https://www.aaos.org/globalassets/quality-and-practice-resources/hip-fractures-in-the-elderly/hipfxcpg.pdf)
- [AO Surgery Reference · Impacted subcapital fracture, cannulated screws](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/femoral-neck-fracture-subcapital-impacted-or-nondisplaced/cannulated-screws)
- [AO Surgery Reference · Assessment and imaging](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/further-reading/patient-assessment)
- [Injury · Occult femoral neck fractures and CT sensitivity](https://pubmed.ncbi.nlm.nih.gov/27771042/)

## Вертлюгові переломи стегнової кістки · Trochanteric fractures of the femur

| Знімок / Image | Джерело / Original | Автор / Author | Ліцензія / Licence | Зміни / Changes |
|---|---|---|---|---|
| [Таз · складка над переломом · Pelvis · skin fold over the fracture](../app/src/main/res/drawable-nodpi/study_troch_ap.webp) | [Skin folds over a hip fracture.jpg](https://commons.wikimedia.org/wiki/File:Skin_folds_over_a_hip_fracture.jpg) | Mikael Häggström, M.D. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |
| [Вертлюги · прицільні проєкції · Trochanters · dedicated views](../app/src/main/res/drawable-nodpi/study_troch_body.webp) | [Skin folds close to a hip fracture.jpg](https://commons.wikimedia.org/wiki/File:Skin_folds_close_to_a_hip_fracture.jpg) | Mikael Häggström, M.D. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |
| [Вертлюги · корональна КТ · Trochanters · coronal CT](../app/src/main/res/drawable-nodpi/study_troch_ct.webp) | [CT of a pertrochanteric fracture.jpg](https://commons.wikimedia.org/wiki/File:CT_of_a_pertrochanteric_fracture.jpg) | Mikael Häggström, M.D. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |

### Клінічні джерела / Clinical references

- [NICE CG124 · Hip fracture management, §§ 1.1–1.8](https://www.nice.org.uk/guidance/cg124/chapter/Recommendations)
- [AAOS · Management of Hip Fractures in Older Adults](https://www.aaos.org/globalassets/quality-and-practice-resources/hip-fractures-in-the-elderly/hipfxcpg.pdf)
- [AO/OTA · 31A1.3, posteromedial involvement](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/trochanteric-fracture-simple-pertrochanteric-with-posteromedial-involvement/definition)
- [AO/OTA · Multifragmentary fracture, lateral wall](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/trochanteric-fracture-multifragmentary-pertrochanteric-incompetent-lateral-wall/definition)
- [AO Surgery Reference · Reduction and nailing](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/trochanteric-fracture-intertrochanteric/nailing-short-nail)

## Перелом середньої третини ключиці в дорослих · Adult midshaft clavicle fracture

| Знімок / Image | Джерело / Original | Автор / Author | Ліцензія / Licence | Зміни / Changes |
|---|---|---|---|---|
| [Ліва ключиця · зміщення уламків · Left clavicle · fragment displacement](../app/src/main/res/drawable-nodpi/study_clav_left.webp) | [Dislozierte Claviculafraktur links.jpg](https://commons.wikimedia.org/wiki/File:Dislozierte_Claviculafraktur_links.jpg) | Ramessos | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Зменшено до 1400 пікселів завширшки, конвертовано у WebP. Resized to 1400 pixels wide and converted to WebP. |
| [Інший випадок · пластина · Different case · plate fixation](../app/src/main/res/drawable-nodpi/study_clav_plate.webp) | [Clavicula mit Platte.JPG](https://commons.wikimedia.org/wiki/File:Clavicula_mit_Platte.JPG) | renato bär (Rbaer) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |
| [Інший випадок · інтрамедулярний фіксатор · Different case · intramedullary fixation](../app/src/main/res/drawable-nodpi/study_clav_fixed.webp) | [Clavicula fracture fixed.png](https://commons.wikimedia.org/wiki/File:Clavicula_fracture_fixed.png) | Ophirh22 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |

### Клінічні джерела / Clinical references

- [AAOS · Treatment of Clavicle Fractures](https://www.aaos.org/globalassets/quality-and-practice-resources/clavicle-fractures/clavicle-fractures-cpg.pdf)
- [AO Surgery Reference · Nonoperative rehabilitation](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/clavicle-fractures/diaphyseal-wedge-fragmentary-wedge/nonoperative-treatment)
- [Current concepts in the treatment of midshaft clavicle fractures in adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC8423531/)
- [NCBI Bookshelf · Clavicle fractures](https://www.ncbi.nlm.nih.gov/books/NBK507892/)

## Перелом човноподібної кістки зап’ястка · Scaphoid fracture of the wrist

| Знімок / Image | Джерело / Original | Автор / Author | Ліцензія / Licence | Зміни / Changes |
|---|---|---|---|---|
| [Човноподібна кістка · перший знімок · Scaphoid · initial film](../app/src/main/res/drawable-nodpi/study_scaph_ap.webp) | [Scaphoid fracture - barely visible on initial X-ray.jpg](https://commons.wikimedia.org/wiki/File:Scaphoid_fracture_-_barely_visible_on_initial_X-ray.jpg) | Mohamed Jarraya, Daichi Hayashi, Frank W. Roemer, Michel D. Crema, Luis Diaz, Jane Conlin, Monica D. Marra, Nabil Jomaah, Ali Guermazi | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |
| [Той самий випадок · через 12 днів · Same case · 12 days later](../app/src/main/res/drawable-nodpi/study_scaph_late.webp) | [Scaphoid fracture with a radiolucent line after 12 days.jpg](https://commons.wikimedia.org/wiki/File:Scaphoid_fracture_with_a_radiolucent_line_after_12_days.jpg) | Mohamed Jarraya, Daichi Hayashi, Frank W. Roemer, Michel D. Crema, Luis Diaz, Jane Conlin, Monica D. Marra, Nabil Jomaah, Ali Guermazi | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |
| [Інший випадок · перелом перешийка · Different case · waist fracture](../app/src/main/res/drawable-nodpi/study_scaph_arrow.webp) | [X-ray of scaphoid fracture.png](https://commons.wikimedia.org/wiki/File:X-ray_of_scaphoid_fracture.png) | Gilo1969 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Конвертовано у WebP зі збереженням розмірів. Converted to WebP at the original dimensions. |

### Клінічні джерела / Clinical references

- [BSSH · Acute scaphoid fracture standards](https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/Scaphoid%20standards.pdf)
- [BSSH / GIRFT · Scaphoid pathway](https://www.bssh.ac.uk/_userfiles/pages/files/professionals/GIRFT/GIRFT-scaphoid.pdf)
- [EFORT Open Reviews · Acute scaphoid fractures](https://pmc.ncbi.nlm.nih.gov/articles/PMC7047900/)
- [SWIFFT · Lancet, 2020](https://pubmed.ncbi.nlm.nih.gov/32771106/)
- [Jarraya et al. · Radiographically occult and subtle fractures](https://doi.org/10.1155/2013/370169)

## SHA-256 · Wikimedia Commons originals

The hashes below identify the downloaded originals. The Android and web teaching copies have their own SHA-256 entries in [library.json](../app/src/main/assets/library.json).

~~~text
31020222f97ec887f57bcca73f64a9438be4d89cd4d53f35b64f5ff8e637cfe0  X-ray of mildly compressed hip fracture, annotated.jpg
9951b750282728203196a718da4926758f4e9d1aeb4a62d170bb2970650c33b4  CT of mildly compressed hip fracture, annotated.png
da44337d528c76e488e8efc75c469216284eee9d00a88f9f1f04229de5081b21  X-ray of Hansson pins for mildly compressed hip fracture.jpg
95268d43750e3c8eb0a2e90e00c40f0699f3e5ba20ca83d519b8661717d71137  Skin folds over a hip fracture.jpg
fde24a3b2e2a960257fa165468f4a52bb308216cddb00b44f294864172df4428  Skin folds close to a hip fracture.jpg
767541bc398980edcf009a008a79360874852fd3adb2401657ca54abcf8e9198  CT of a pertrochanteric fracture.jpg
7084d5f34e729a53e4e421901241b8e5c4179f7f5602c369e501cb2458e5edc9  Dislozierte Claviculafraktur links.jpg
bcdd8ed9e89cee18f98d39a32c370f7ef47e5f9a5d46dcf5abf29f86fab08c6a  Clavicula mit Platte.JPG
84e0a1694d9b1a212793244a3459249d5c7ad1f39d80aff47d68ce15599c8a65  Clavicula fracture fixed.png
1262662fe2504b462b4336069c05d7b9be5a20d92adc0b26a890c265da1f95af  Scaphoid fracture - barely visible on initial X-ray.jpg
3c3475ed1288e37df27162b04829fd4e2f881b9fefe8c6f4d45390c5a7aa9abb  Scaphoid fracture with a radiolucent line after 12 days.jpg
53b5f30bfbef3ac29c6e45d6f4349986e5e98c1cc67d4a959661e73ce172b14e  X-ray of scaphoid fracture.png
~~~
