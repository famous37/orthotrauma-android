# Безпека призначень / Prescribing safety

20.12.2026 · [Каталог / Catalogue](../../app/src/main/assets/meds/catalog.js) · [Перевірки / Checks](../../qa/rx-safety.cjs)

Оновлено 21 картку препарату та 18 алгоритмів обома мовами. У 64 записів змінилися контрольні суми, оскільки кожна схема враховує спільні застереження своєї картки. Зміни тексту самих схем стосуються лише двох режимів профілактики — еноксапарину й дальтепарину. Дози препаратів та формули розрахунку в каталозі збережено.

The update covers 21 monographs and 18 pathways in both languages. Shared monograph precautions contribute to each regimen fingerprint, accounting for 64 updated fingerprints. Two regimen texts changed, both for thromboprophylaxis. Enoxaparin and dalteparin now state the additional neuraxial restrictions. Drug amounts and calculation rules in the catalogue are unchanged.

| Рішення / Decision | Підстава / Evidence |
|---|---|
| При нейроаксіальній анестезії відлік від операції, пункції й видалення катетера ведуть окремо. Для дальтепарину враховано довший інтервал із конкретної інструкції після 5000 МО. / Apply the surgical, puncture and catheter intervals together. The FRAGMIN label specifies a longer wait after 5000 IU than the general low-dose LMWH interval. | [ASRA 5th ed.](https://doi.org/10.1136/rapm-2024-105766) · [FRAGMIN §§2.2, 5.1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=23527b8b-9b28-4e6d-9751-33b143975ac7) · [LOVENOX §5.1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59) |
| Після ендопротезування уточнено дії при підозрі на спінальну гематому. / New neurological findings after neuraxial procedures require emergency evaluation. | [ASRA · Spinal epidural haematoma](https://asra.com/the-asra-family/special-interest-groups/education-in-regional-anesthesia-sig/education-in-regional-anesthesia-sig-article/legacy-b-blog-posts/2021/08/20/spinal-epidural-hematoma-a-problem-based-learning-discussion) |
| Гостра ГІТ під час лікування варфарином. Окреме застереження про гепарин у складі KCENTRA. / Acute HIT while taking warfarin and the heparin content of KCENTRA. | [ASH recommendation 3.5](https://www.hematology.org/-/media/hematology/files/clinicians/guidelines/vte/ash-teaching-slide-setvtehitpdffinal71923.pdf#page=23) · [KCENTRA §§4, 5.2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eee1afb8-324c-42e4-8bf0-f0c9da5e6d42) · [JANTOVEN §5.6](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=19a69a72-ac5d-45d5-a94d-a5aaecbe4730) |
| При інфекції імплантата перевірте взаємодію рифампіцину з антикоагулянтами. / Review anticoagulation before rifampicin therapy for implant infection. | [ELIQUIS §7.2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418a-acb6-c5450daae9b0) · [XARELTO §7.3](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610) |
| Кальцій і цефтріаксон. Вікова межа за інструкцією кальцію глюконату. / Ceftriaxone and IV calcium, using the age cut-off in the calcium gluconate label. | [Calcium gluconate §5.2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f28e9871-d546-4b48-ac3d-aead0d4c0449) · [MHRA](https://www.gov.uk/drug-safety-update/ceftriaxone-rocephin-incompatible-with-solutions-containing-calcium) |
| Безпечне зберігання транексамової кислоти та перевірка концентрації й шляху введення. / Separate tranexamic acid from local anaesthetics and confirm strength and route. | [FDA · Tranexamic acid](https://www.fda.gov/drugs/drug-safety-and-availability/fda-provides-update-health-care-professionals-about-risk-inadvertent-intrathecal-spinal) |
| Пригнічення дихання на тлі опіоїдів та габапентиноїдів. Нагляд після налоксону. / Respiratory depression with opioids and gabapentinoids, including observation after naloxone. | [FDA · Gabapentinoids](https://www.fda.gov/safety/medical-product-safety-information/neurontin-gralise-horizant-gabapentin-and-lyrica-lyrica-cr-pregabalin-drug-safety-communication) · [AHA · Opioid overdose](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation/) |
| ДКА в дорослих. Рідина, корекція калію перед інсуліном, ознаки усунення ацидозу. Перегляд лікування для профілактики гіпоглікемії та невідкладна корекція мають різні пороги. / Adult DKA fluids, potassium before insulin and resolution criteria. Medication review and rescue treatment for hypoglycaemia use separate thresholds. | [Consensus report](https://doi.org/10.1007/s00125-024-06183-8) · [ADA 2027 §16.13](https://diabetesjournals.org/care/article/50/Supplement_1/S6/173035/Summary-of-Revisions-Standards-of-Care-in-Diabetes) · [JBDS 01](https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_01_Hypo_Guideline_with_QR_code_January_2023.pdf) |

## Межі перевірки / Review scope

Автоматичні тести охоплюють 152 препарати, 362 схеми та 86 протоколів. Зіставлено 2526 пар текстів щодо числових значень із поширеними одиницями. Окремі тести перевіряють критичні інтервали та наявність застережень. Повна незалежна клінічна перевірка всіх схем залишається необхідною перед впровадженням.

Automated tests cover 152 drugs, 362 regimens and 86 protocols. The supplementary check compares common numeric quantities and units across 2526 bilingual text pairs and checks selected timing and safety statements. All regimens still require independent clinical validation before deployment.

```sh
node qa/rx-safety.cjs
node qa/medications.cjs
node qa/medication-index.cjs --check
node qa/pathway-index.cjs --check
node qa/dose-review.cjs --check
```
