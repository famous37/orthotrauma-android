# Етап 11. Перевірка 35 клінічних калькуляторів

30 грудня 2026 року · Українська й англійська версії · Синтетичні дані

## Результат

У 1 986 перевірках збіглися рішення про видачу результату в Kotlin/JVM та Kotlin/JS. Для 228 прийнятих наборів збіглися також текст результату, інтерпретація, код категорії за його наявності й застереження про перевищення межі вантажу для витяжіння. У 1 758 випадках обидва рушії не видали результату. Мовні версії того самого прикладу враховано окремо.

Виявлено розбіжність між округленим ІМТ і категорією. Для маси 57 кг та зросту 151 см розрахунок дає 24,9989 кг/м². Тепер перед межею відображається `<25 kg/m²`, а при точному значенні 25 — `25 kg/m²`. Для дітей окремо перевірено покази поблизу P5, P85, P95, 120 % від P95 та ІМТ 35 кг/м². Значення 119,999 % від P95 не повинно виглядати як досягнення 120 %.

## Охоплення

Тест [scores11.cjs](../qa/scores11.cjs) порівнює перелік ідентифікаторів із `library.json` і каталогом вебверсії. Для кожного інструмента задано контрольний результат або категорію. Для кожного з 245 полів є перевірка неприпустимого значення та пропуску. Тест перевіряє наявність підписів обома мовами та синтаксис 92 унікальних HTTPS-адрес джерел. Доступність сторінок за цими адресами він не перевіряє.

| Розділ | Ідентифікатори |
| --- | --- |
| Гемодинаміка, перфузія, тиск | `shock`, `abi`, `api`, `delta` |
| Тяжкість травми | `rts`, `gcs`, `iss`, `niss`, `triss`, `mess` |
| Зрощення, витяжіння, хребет, пластика | `rust`, `mrust`, `nuss`, `traction`, `tlics`, `slic`, `flap` |
| Антропометрія | `infant`, `bmi_child`, `bmi` |
| Інфекція та функція нирок | `fri-criteria`, `pji`, `ebjis`, `lrinec`, `renal` |
| Функція кінцівок | `spadi`, `meps`, `mhhs`, `lysholm`, `DASH`, `QuickDASH`, `lefs` |
| Ризики й контрольні дати | `refracture`, `caprini`, `follow` |

Додатково перевірено обидві гілки рівняння CKD-EPI для кожної статі, кліренс за Кокрофтом і Голтом, межі віку та тривалости ішемії в MESS, кількість пропусків у DASH і QuickDASH, роки 2000 і 2100, перехід через кінець року та вихід за 9999 рік. Для NUSS і TRISS є окремі приклади, коли сукупність введених даних виключає обчислення.

## Відтворення

Потрібні Node.js, JDK 17 і `kotlinc`. У корені репозиторію вкажіть шлях до актуального `clinical.js`, згенерованого з тих самих вихідних файлів. Для окремого запуску Kotlin/JS вилучіть `--jvm`. Якщо компілятор Kotlin з бібліотеками встановлено у вигляді JAR, можна вказати їхню теку змінною `KOTLIN_COMPILER_DIR` замість `kotlinc`.

```sh
set -e
engine=web/dist/clinical.js
node qa/scores11.cjs "$engine" --jvm
for test in web/test.cjs qa/trauma_checks.cjs qa/trauma_scores.cjs qa/flap_geometry.cjs qa/infection_criteria.cjs qa/clinical_outcomes.cjs
do
  node "$test" "$engine"
done
```

[Scores11.kt](../qa/Scores11.kt) запускає функції з каталогу Android у тимчасовій теці. Формули, форматування чисел і роботу з датами взято з коду застосунку. Перевірка не потребує збирання APK. Також пройшли наявні тести вебверсії для всіх 35 модулів, тяжкости травми, геометрії клаптів, інфекцій, функції суглобів, хребта й вторинної профілактики переломів.

Обидві платформи використовують спільні формули. Збіг результатів доповнює вибіркове звірення з джерелами. Для клінічної валідації потрібен незалежний розгляд методик і прикладів. Екрани на пристрої та лікарські засоби до цієї перевірки не входили.

## Джерела для контрольних прикладів

- CDC. [Категорії ІМТ дорослих](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html), [категорії ІМТ дітей і підлітків](https://www.cdc.gov/bmi/child-teen-calculator/bmi-categories.html), [таблиці LMS](https://www.cdc.gov/growthcharts/cdc-data-files.htm).
- [NIDDK, CKD-EPI 2021](https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults) та [Cockcroft і Gault, 1976](https://pubmed.ncbi.nlm.nih.gov/1244564/).
- Institute for Work & Health. [DASH](https://www.dash.iwh.on.ca/sites/dash/files/downloads/dash_scoring_2010.pdf) та [QuickDASH](https://dash.iwh.on.ca/sites/dash/files/downloads/QuickDASH_scoring_2010.pdf).
- [MESS, таблиця 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC9482680/), [Western Trauma Association, індекс артеріального тиску](https://www.westerntrauma.org/western-trauma-association-algorithms/evaluation-and-management-of-peripheral-vascular-injury/note-e/), [BOASt, компартмент-синдром, 2025](https://www.boa.ac.uk/static/d0432d40-5d99-4b64-9952f6eb1b60c166/BOASTCompartmentSyndromeSeptember-2025.pdf).
- [Parvizi та співавт., критерії перипротезної інфекції, 2018](https://pubmed.ncbi.nlm.nih.gov/29551303/).
