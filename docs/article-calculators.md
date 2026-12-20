# OrthoTrauma · Розрахунки у статтях / In-article calculations

Розробник / Developer  
**Dr. Vasyl Shlemko** · Orthopaedic and Trauma Surgeon

20.12.2026 · `editorial/1.3-illustrated-guides` · Android і Web, українська й англійська

## Де шукати

Дванадцять розрахунків доступні поруч з відповідними клінічними кроками. Кетамін має п’ять варіантів, блокада fascia iliaca — два. Ще п’ять охоплюють ліпідну емульсію, глюкозу, діурез, середній артеріяльний тиск та інфузію транексамової кислоти.

| Стаття | Доступні дії |
|---|---|
| Знеболення при репозиції → Кетамін | У вкладках «Дорослі» й «Діти» виберіть в/в або в/м. Для дорослих окремий розрахунок у розділі аналгезії. Дві шкали часу для дітей показують початок і тривалість седації. |
| Вивихи, перелом дистального радіуса | Перехід до розділу безпеки седації з поверненням до статті. |
| Стегно → Fascia iliaca | Окремі схеми для бупівакаїну в дорослих і ропівакаїну в дітей. |
| LAST | Початковий болюс, інфузія та сумарна межа ліпідної емульсії 20%. |
| Розчавлення → Внутрішньоклітинний перерозподіл калію | Об’єм розчину для початкових 25 г глюкози за концентрацією з етикетки (10%, 20% або 50%). Доза інсуліну, швидкість введення й подальша профілактика гіпоглікемії потребують окремої перевірки. |
| Розчавлення → Інфузійна терапія за цільовим діурезом | Виміряний діурез у мл/год і мл/кг/год. Смуга й точка порівнюють цільовий діапазон і виміряне значення. |
| Травма хребта → Цільові межі середнього артеріяльного тиску | Оцінка MAP за одночасно виміряними систолічним і діастолічним тисками. |
| Політравма → Транексамова кислота | Дві фази лікування та розрахунок помпи для другої фази за кінцевим об’ємом розчину. |

## Приклади роботи / Examples

Синтетичні дані для перевірки інтерфейсу. / Synthetic test data, for interface review only.

| Android · EN | Android · UA | Web · UA |
|---|---|---|
| ![Initial dose in light theme](article-tools/en-iv.png) | ![Початкова доза у темній темі](article-tools/uk-iv.png) | ![Діурез і цільовий діапазон](article-tools/article-crush-uk-light.png) |

![Початок та тривалість дії кетаміну в дітей](article-tools/timing-uk-light.png)

## Межі застосування

Калькулятори працюють локально. Значення й результат зберігаються лише у відкритій формі. Після зміни даних попередній результат зникає, а підтвердження скидається. Зміна шляху введення очищає поля. Після закриття форми дані потрібно ввести знову.

Для першої дози кетаміну в статті про репозицію обрано обмежену область автоматичного розрахунку. Для дорослих це 18–64 роки та 40–120 кг, для дітей 13–215 повних місяців та 7–50 кг. Це межі реалізації. Вони не встановлюють показань чи протипоказань. Окремі вікові пороги в довіднику ліків стосуються наведених там схем. У картці препарату наведено схему від 12 місяців, а у статті про репозицію розрахунок доступний з 13 повних місяців. Перед використанням звірте показання та шлях введення з місцевим протоколом і призначенням.

Для в/в введення передбачено концентрації 10 і 50 мг/мл, для в/м — 50 і 100 мг/мл. За інших концентрацій розрахунок об’єму не підтримується. Об’єм менше 0,1 мл або такий, що не відображається точно до 0,01 мл, не виводиться як округлена доза. Для аналгезії наведено об’єм препарату, який набирають для приготування інфузії. Повторне введення потребує переоцінки. Немає автоматичного призначення повторних доз, загальної анестезії чи поєднання схем.

Перевірка обчислень та інтерфейсу не замінює незалежного клінічного погодження перед впровадженням.

## Clinical sources and scope

In **Articles → Analgesia for reduction → Ketamine**, choose Adults or Children and an initial route. The adult acute pain form is separate. Limits for automation are 18–64 years and 40–120 kg for adults, 13–215 completed months and 7–50 kg for children. These application limits do not establish clinical contraindications. The calculator withholds volumes below 0.1 mL and volumes that cannot be represented exactly to 0.01 mL. Reassess before considering any repeat dose.

The forms hold inputs only while open. Changing an input invalidates the answer and confirmation. Selecting another route clears the previous fields. Independent clinical and pharmacy review remains necessary before clinical deployment.

- [IAEM adult sedation](https://iaem.ie/download/198/adult/101115/procedural-sedation-of-adults-in-the-emergency-department-v1-1.pdf) and [RCEM table 1](https://rcem.ac.uk/wp-content/uploads/2021/10/Pharmacological_Agents_for_Procedural_Sedation_and_Analgesia_October_2020_Revised_230421.pdf) support the adult IV pathway and the selected low end of the IM range. The adult pain-only calculation follows [ACEP](https://www.acep.org/addictionmedicine/newsroom/jan2021/sub-dissociative-dose-ketamine-in-the-emergency-department).
- [RCH Melbourne](https://www.rch.org.au/clinicalguide/guideline_index/Ketamine_use_for_procedural_sedation/) provides the paediatric dosing and timing estimates. [KETALAR prescribing information](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14e8f864-8b8a-4e7e-8439-e510d3107063) informs concentration checks. The calculator excludes anaesthetic induction.
- [RCEM fascia iliaca, Appendix 3](https://rcem.ac.uk/wp-content/uploads/2026/08/Fascia-Iliaca-Block-in-the-Emergency-Department.pdf) supplies the adult ideal-weight method. The article caps volume at 40 mL and checks the lower of actual and ideal weight for the mass ceiling. [UCSF paediatric femur pathway](https://pemdrive.ucsf.edu/fascia-Iliaca-block) supplies the 0.2% ropivacaine weight bands. Displayed volume excludes added saline.
- [ASRA LAST checklist](https://asra.com/docs/default-source/guidelines-articles/local-anesthetic-systemic-toxicity-rgb.pdf) supplies the two initial lipid regimens. At the exact 70 kg boundary the app uses the weight-based [RCUK schedule](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines). The total includes every bolus and all infused volume.
- [UK Kidney Association, section 16.3](https://guidelines.ukkidney.org/hyperkalaemia/11-1-ii-hyperkalaemia-in-hospital/11-1-4-ii-hyperkalaemia-in-hospital-16-1-16-6/) lists equivalent volumes for 25 g of glucose in adult hyperkalaemia. The initial prescription is distinct from any subsequent glucose infusion. No insulin dose or infusion rate is generated.
- [AAST consensus](https://tsaco.bmj.com/content/7/1/e000836) supplies urine output targets. [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK538226/) supplies the estimated MAP formula. [AO Spine/Praxis](https://pmc.ncbi.nlm.nih.gov/articles/PMC10964894/) grades augmentation targets as weak recommendations with very low certainty. This tool does not direct vasopressor titration.
- [European trauma guideline, recommendation 23](https://doi.org/10.1186/s13054-023-04327-7) supplies the two-stage adult TXA regimen. The pump calculation is only for a fresh, prescribed 1 g maintenance infusion over eight hours after the loading dose. Adjusted prescriptions are excluded.

## Перевірка / Verification

| Перевірка | Результат |
|---|---|
| [Android · модульні тести й Lint](https://github.com/famous37/orthotrauma-android/actions/runs/50674745925/job/156366606168) | 131/131 тестів у 21 наборі, без пропусків. Lint без зауважень. |
| [Android · API 35](https://github.com/famous37/orthotrauma-android/actions/runs/50674519181) | Кетамін у режимі польоту. Перевірено перехід зі статей, початкову в/в дозу для дорослих, скидання, закриття й обидві дитячі шкали. EN у світлій темі, UA у темній. Цей прогін передував додаванню перерахунку глюкози. |
| [Web · Chrome](https://github.com/famous37/orthotrauma-android/actions/runs/50674745925/job/156366605891) | Усі 12 розрахунків у темах light, dark, AMOLED із шрифтом 130%. Перевірено підтвердження, зміну шляху введення й очищення даних. Загальні тести охопили 74 маршрути кожною мовою, прокручування та прозорість панелей. |
| [Редакційна перевірка статей](https://github.com/famous37/orthotrauma-android/actions/runs/50673943766) | 27 двомовних статей, 254 розділи. Перевірено структуру, навігацію й відображення за ширини 320, 390, 768 і 1280 пікселів. |
| [Контроль обчислень](../qa/article-math.cjs) | 55 554 перевірки чисел, меж та відхилення некоректних значень у двох мовних версіях. Тест виконано локально на модулі з готового HTML. |

Reproduce the numerical check from the repository root after the Web build with `node qa/article-math.cjs web/dist/clinical.js`. The direct check uses integer arithmetic for ketamine mass and volume, verifies size limits and compares locale-specific results. The on-device check uses an isolated debug build with synthetic inputs in airplane mode.

[Offline Web build](https://github.com/famous37/orthotrauma-android/actions/runs/50674745925/artifacts/17386206604) · GitHub Actions artifacts are retained for a limited period.

SHA-256 of `OrthoTrauma-1.3.0-offline.html`  
`38df0f1b6464048b3717dd14caf7764b05b1e8f6c831b978ee06dd84a8c3dc28`

The clinical rules and chart coordinates are shared through Kotlin and Kotlin/JS. Android and Web present the same values with locale-specific decimal separators. The existing signed 153 artifact predates this work. No new release or deployment to the public site is implied.

## Android 154

[OrthoTrauma Test 1.3.0-internal.25](https://github.com/famous37/orthotrauma-android/actions/runs/50675836026/artifacts/17386047343) · [Вихідний код / Source](https://github.com/famous37/orthotrauma-android/commit/880d1cc68e07c71b12aedc5de0691a372ff8a0b6) · [GitHub Actions](https://github.com/famous37/orthotrauma-android/actions/runs/50675836026)

| Перевірка / Check | Результат / Result |
|---|---|
| Package | `com.drshlemko.orthotrauma.internal` |
| [Android tests and Lint](https://github.com/famous37/orthotrauma-android/actions/runs/50675836026/job/156370159826) | 131/131 PASS · No lint issues |
| [Upgrade and offline reader](https://github.com/famous37/orthotrauma-android/actions/runs/50675836026/job/156371910991) | PASS · Android 15, 153 → 154, UA/EN navigation, diagrams, zoom, local WebView |
| [Offline article calculator](https://github.com/famous37/orthotrauma-android/actions/runs/50675836026/job/156371910970) | PASS · Android 15, signed APK, ketamine IV, reset and paediatric timing in EN light and UA dark |
| Android signing | v2 + v3 · Same signing certificate as internal.24 (153) |
| Certificate SHA-256 | `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e` |
| APK SHA-256 | `d5436861b3a1243ba104ec093714de5df008cead7ffb9b79aacd9ea558e5ab3b` |

Розпакуйте архів і перевіряйте контрольну суму самого APK. / Verify the extracted APK. GitHub Actions retains the ZIP for a limited time.
