# Ілюстровані статті OrthoTrauma · Illustrated guides

[Відкрити матеріали першого етапу / Stage 1 proof](OrthoTrauma-guides-01.html) · [Дані / Source text](../app/src/main/assets/library.json)

## Етап 1 · Невідкладна травма кінцівки

Редакційна гілка `editorial/1.3-illustrated-guides` походить від [1.3.0-internal.1](https://github.com/famous37/orthotrauma-android/commit/dee9fbe7375ad6f87b106e8e4cd3ccd5bcbe9f04). Встановлена версія 1.3 цих змін не містить. Для рецензії завантажте HTML і відкрийте локально. Перемикач біля заголовка веде до тієї самої статті іншою мовою. Приклади навчальні, без даних пацієнтів.

| Стаття | Що перевірити на рисунку | Клінічне питання |
| --- | --- | --- |
| Відкритий перелом довгої кістки | Шкірна рана, косий рановий канал, щілина перелому | Чи змінює значне забруднення термін хірургічної обробки? |
| Гострий компартмент-синдром | Поперечний зріз гомілки, межа між задніми ложами | Як зміниться ΔP при падінні діастолічного тиску? |
| Ушкодження артерії | Напрям кровоплину через тимчасовий шунт | Чи достатньо пальпувати асиметричний пульс після вправлення вивиху коліна? |

У кожному матеріалі нагальні рішення видно одразу. Лише відповідь до навчального випадку розгортається окремо. Усі схеми оригінальні й умовні. Вони пояснюють просторові співвідношення без масштабу, розмітки розрізів чи техніки встановлення шунта.

## Джерела й межі застосування / Sources and scope

- **Відкриті переломи / Open fractures.** [AAOS](https://www.orthoinfo.org/diseases--conditions/broken-bones/open-fractures/) — зв’язок рани з переломом. [BOAST](https://www.boa.ac.uk/resource/boast-4-pdf.html) — маршрутизація, терміни обробки й покриття. [CDC](https://www.cdc.gov/tetanus/hcp/clinical-guidance/) — профілактика правця. Антибіотикопрофілактика залежить від регіонального протоколу.
- **Компартмент-синдром / Compartment syndrome.** [BOAST, 2025](https://www.boa.ac.uk/resource/boast-10-pdf.html) — огляди, пороги тиску, декомпресія та пізнє звернення. [AO Surgery Reference, §§ 5–6](https://surgeryreference.aofoundation.org/cmf/reconstruction/further-reading/compartment-syndrome-in-the-leg) — анатомія гомілки. [NICE NG37, § 1.2.7](https://www.nice.org.uk/guidance/ng37/chapter/recommendations) — нагляд після перелому великогомілкової кістки.
- **Артеріальна травма / Arterial injury.** [NICE NG37, §§ 1.2.1–6](https://www.nice.org.uk/guidance/ng37/chapter/recommendations) — показання до ревізії, шунтування та дитячий виняток. [BOAST, 2026](https://www.boa.ac.uk/resource/diagnosis-and-management-of-arterial-injuries-associated-with-musculoskeletal-trauma.html) — асиметрія пульсу, реваскуляризація, післяопераційний нагляд. [Feliciano](https://pmc.ncbi.nlm.nih.gov/articles/PMC5877918/) — тимчасові шунти.

## Подальші етапи / Proposed next stages

| Етап | Матеріали / Guides | Акцент / Focus |
| --- | --- | --- |
| 2 | Надвиростковий перелом у дітей, дистальний відділ променевої кістки, кісточки, вивихи | Огляд до і після репозиції, орієнтири на знімках / Pre- and post-reduction checks and imaging landmarks |
| 3 | Політравма, тазове кільце, хребет, тривале стиснення, ампутація | Пріоритети й передавання пацієнта / Priorities and handover |
| 4 | FRI, септичний артрит, некротизувальна інфекція, RUST | Забір матеріалу, терміновість втручання, ознаки зрощення / Sampling, urgency and union assessment |

## English

This is a source-only editorial branch for professional review. The installed APK and the hosted website remain unchanged. Open the local HTML proof to read the three guides, follow the language links or reveal a case discussion. No patient information is included. All three original diagrams are schematic and omit operative landmarks and procedural detail. Independent clinical review, local protocol checks and native Android rendering remain pending.

The reader uses the same bilingual sections, key phrases and legends on Android and the web. Native vector drawables are the single source for illustration geometry. The proof uses inline SVG and needs no scripts or network connection. Use the guidance links above to review the clinical assumptions. The 13 remaining guides retain their original wording.

## Перевірки без збірки / Source-only checks

- `python3 tools/check_library.py` — усі 16 статей і двомовні поля.
- `python3 tools/check_illustrations.py` — відповідність зображень, підписів, фраз і клінічних випадків.
- `python3 tools/guide_proof.py` — оновлення окремого HTML для рецензії.
- [Chromium](https://github.com/famous37/orthotrauma-android/actions/runs/50526025147) — документ і функція відображення статті окремо від застосунку. Перевірка не запускає Gradle, не створює APK, AAB чи PWA й не публікує сайт.
