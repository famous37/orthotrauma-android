package com.drshlemko.orthotrauma

internal val ketamineRefs: List<Pair<String, String>> = listOf(
    "IAEM · Procedural sedation of adults in the ED" to
        "https://iaem.ie/download/198/adult/101115/procedural-sedation-of-adults-in-the-emergency-department-v1-1.pdf",
    "RCEM · Adult procedural sedation and analgesia, table 1" to
        "https://rcem.ac.uk/wp-content/uploads/2021/10/Pharmacological_Agents_for_Procedural_Sedation_and_Analgesia_October_2020_Revised_230421.pdf",
    "Royal Children’s Hospital Melbourne · Ketamine for procedural sedation" to
        "https://www.rch.org.au/clinicalguide/guideline_index/Ketamine_use_for_procedural_sedation/",
    "Perth Children’s Hospital · Ketamine sedation" to
        "https://www.healthywa.wa.gov.au/sitecore/content/Hospitals/PCH/Home/For-health-professionals/Emergency-Department-Guidelines/Ketamine-sedation",
    "DailyMed · KETALAR, prescribing information" to
        "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14e8f864-8b8a-4e7e-8439-e510d3107063",
    "ACEP · Procedural sedation in the ED, fasting and monitoring" to
        "https://www.acep.org/siteassets/uploads/uploaded-files/acep/clinical-and-practice-management/clinical-policies/clinical-policy-procedural-sedation-and-analgesia-in-the-emergency-department.pdf",
    "ACEP · Sub-dissociative ketamine for acute pain" to
        "https://www.acep.org/painmanagement/newsroom/jan2021/sub-dissociative-dose-ketamine-in-the-emergency-department"
)

internal fun ketamineTopic(uk: Boolean): Topic {
    fun t(ua: String, en: String) = if (uk) ua else en
    return Topic(
        t("Кетамін", "Ketamine"),
        t("Дисоціативна седація при репозиції · дорослі й діти віком понад 12 місяців",
            "Dissociative sedation for reduction · adults and children over 12 months"),
        listOf(
            t("Команда · не проводьте седацію наодинці", "Team · never sedate alone") to t(
                "Окремий лікар із допуском до седації, навичками маскової вентиляції та інтубації відповідає за дихальні шляхи. Другий лікар виконує репозицію. Медсестра безперервно спостерігає й веде запис. Для дитини потрібні навички педіатричної реанімації.\nБез команди або засобів реанімації забезпечте аналгезію, іммобілізацію та терміново залучіть допомогу. При ішемії негайно організуйте відновлення кровоплину.",
                "A credentialed sedation physician skilled in bag-mask ventilation and intubation manages the airway. A second doctor reduces the injury. A dedicated nurse monitors and records observations. Children require paediatric resuscitation skills.\nWithout the team or rescue equipment, provide analgesia, splint and obtain urgent support. Arrange immediate restoration of flow in a threatened limb."),
            t("Коли обрати іншу тактику", "When to change the plan") to t(
                "Для короткої болючої репозиції у стабільного пацієнта ASA I–II. Протипоказання — гіперчутливість до препарату або стан, за якого зростання АТ небезпечне.\nШок, ASA ≥ III, складні дихальні шляхи, значуща респіраторна інфекція, кров у ротоглотці чи активний психоз потребують індивідуального плану зі старшим лікарем та анестезіологом. Діти ≤12 місяців поза цією схемою. До 3 місяців RCH вважає седацію кетаміном протипоказаною.",
                "For a short painful reduction in a stable ASA I–II patient. Contraindications include hypersensitivity and conditions in which a rise in BP poses a serious hazard.\nShock, ASA ≥ III, a difficult airway, significant respiratory infection, blood in the pharynx or active psychosis require senior and anaesthetic review. This pathway excludes infants ≤12 months. RCH contraindicates ketamine sedation below 3 months."),
            t("Перед введенням", "Before dosing") to t(
                "Оцініть дихальні шляхи, супутні хвороби, попередню седацію, ліки, останню їжу й ризик аспірації. В екстреній ситуації тривалість голодування сама по собі не визначає час втручання. Отримайте згоду, зафіксуйте пульс, чутливість і рухи кінцівки.\nПеревірте кисень, відсмоктувач, мішок із маскою, повітроводи та набір для інтубації відповідного розміру. Узгодьте план виклику допомоги.",
                "Assess airway, comorbidities, previous sedation, medications, last intake and aspiration risk. Fasting time alone should not delay an emergency procedure. Obtain consent and document distal pulses, sensation and movement.\nCheck oxygen, suction, bag-mask, airway adjuncts and intubation equipment sized for the patient. Agree how to call for help."),
            t("Моніторинг і перевірка дози", "Monitoring and dose check") to t(
                "До введення запишіть вихідні показники. Безперервно стежте за рухами грудної клітки, прохідністю дихальних шляхів, SpO₂, ЕКГ та кривою EtCO₂. Записуйте АТ, пульс, ЧД, SpO₂ і рівень седації щонайменше кожні 5 хв та після кожної дози.\nУдвох звірте масу в кг, шлях, дозу в мг і кінцеву концентрацію. Об’єм у мл = доза в мг ÷ мг/мл. Кетамін 100 мг/мл не вводьте в/в нерозведеним. Фіксуйте час та сумарну дозу.\n\nПередайте колезі для незалежної перевірки показання, шлях, дозу в мг і об’єм шприца в мл. Після розведення підпишіть шприц із кінцевою концентрацією. Розрахунок першої дози для репозиції не застосовуйте для індукції загальної анестезії.",
                "Record baseline observations. Continuously observe airway patency, chest movement, SpO₂, ECG and waveform capnography. Record BP, pulse, respiratory rate, SpO₂ and sedation level at least every 5 min and after each dose.\nCross-check weight in kg, route, dose in mg and final concentration with a colleague. Volume in mL = dose in mg ÷ mg/mL. Never give undiluted 100 mg/mL ketamine IV. Log each dose, time and cumulative amount.\n\nHave a colleague independently verify indication, route, dose in mg and syringe volume in mL. After dilution label the syringe with its final concentration. The first-dose calculation for reduction does not cover induction of general anaesthesia."),
            t("Дорослі · в/в, переважний шлях", "Adults · IV preferred") to t(
                "1 мг/кг в/в протягом щонайменше 60 с. Початок дії через 30–60 с, пік через 1–2 хв. Дисоціація може тривати до 30 хв. За ослаблення ефекту під час процедури — 0,25–0,5 мг/кг в/в через 5–10 хв після попередньої дози, лише після повторної оцінки.\nДля літніх пацієнтів RCEM наводить знижену початкову дозу 10–30 мг в/в загалом. При крихкості потрібен індивідуальний план.",
                "1 mg/kg IV over at least 60 s. Onset 30–60 s, peak 1–2 min. Dissociation can last up to 30 min. If effect wanes during the procedure, reassess before giving 0.25–0.5 mg/kg IV 5–10 min after the previous dose.\nFor older adults RCEM lists a reduced initial IV dose of 10–30 mg total. Individualise the plan in frailty."),
            t("Дорослі · в/м як альтернатива", "Adults · IM alternative") to t(
                "Коли в/в доступ утруднений і є план невідкладного доступу, за протоколом RCEM можна обрати 4 мг/кг в/м. Якщо через 10 хв дисоціація недостатня, після переоцінки — 2 мг/кг в/м одноразово. Ця схема використовує нижню межу діапазону RCEM. Не додавайте в/в дозу в очікуванні ефекту в/м.",
                "If IV access is difficult and a rescue access plan is in place, one option is 4 mg/kg IM. If dissociation is inadequate at 10 min, reassess before one further 2 mg/kg IM dose. This pathway uses the lower end of the RCEM range. Do not add an IV dose while awaiting IM effect."),
            t("Діти понад 12 місяців · в/в", "Children over 12 months · IV") to t(
                "1–1,5 мг/кг в/в за 1–2 хв. Початок дії приблизно через 1 хв, ефект 10–20 хв. Якщо потрібно підтримати седацію — по 0,25–0,5 мг/кг в/в з інтервалом щонайменше 10 хв після оцінки ефекту.\nЯкщо потрібно перевищити сумарно 2,5 мг/кг, зупиніться й перегляньте тактику через вищий ризик ускладнень. Гранична сумарна доза за RCH — 4,5 мг/кг. Не титруйте до цієї межі.",
                "Give 1–1.5 mg/kg IV over 1–2 min. Onset about 1 min, effect 10–20 min. For maintenance if needed, reassess before increments of 0.25–0.5 mg/kg IV at intervals of at least 10 min.\nIf more than 2.5 mg/kg total would be needed, pause and reconsider the plan because adverse events increase. RCH sets a cumulative ceiling of 4.5 mg/kg. Do not titrate toward this limit."),
            t("Діти понад 12 місяців · в/м", "Children over 12 months · IM") to t(
                "Якщо встановити в/в доступ складно — 4 мг/кг в/м. Початок дії через 3–4 хв, ефект 15–30 хв. Якщо через 10 хв дисоціація недостатня, після оцінки стану можна одноразово повторити 2 мг/кг в/м. Сумарно не більше 6 мг/кг в/м за RCH. Не комбінуйте схеми в/в і в/м.",
                "If IV access is difficult, give 4 mg/kg IM. Onset 3–4 min, effect 15–30 min. If dissociation remains inadequate at 10 min, reassess before a single additional 2 mg/kg IM dose. RCH cumulative IM maximum 6 mg/kg. Do not combine IV and IM schedules."),
            t("Коли починати репозицію", "When to start reduction") to t(
                "Переконайтеся, що немає цілеспрямованої відповіді на голос і дотик, а вентиляція та гемодинаміка стабільні. Очі можуть бути відкриті, можливі ністагм, підвищений тонус і мимовільні рухи. Це не показання до повторної дози. Кетамін не забезпечує міорелаксації.\nБезпосередньо перед маніпуляцією назвіть ушкоджену кінцівку й бік, узгодьте сигнал для зупинки. При цілеспрямованому опорі чи недостатньому ефекті припиніть маніпуляцію, перевірте препарат, шлях, дозу й час. За невдачі залучіть анестезіолога.",
                "Confirm loss of purposeful response to voice and touch with stable ventilation and circulation. Open eyes, nystagmus, increased tone or involuntary movements alone do not warrant redosing. Ketamine does not provide muscle relaxation.\nImmediately before manipulation confirm the injured limb and side and agree a stop signal. Stop if the patient resists purposefully or sedation is inadequate. Check drug, route, dose and timing. Seek anaesthetic support if unsuccessful."),
            t("Апное, обструкція, ларингоспазм", "Apnoea, obstruction, laryngospasm") to t(
                "Зупиніть процедуру, покличте допомогу. Відкрийте дихальні шляхи, висуньте нижню щелепу, видаліть видимі виділення, подайте 100% кисень. При апное чи неефективній вентиляції негайно вентилюйте мішком із маскою вдвох. При ларингоспазмі забезпечте щільне прилягання маски і позитивний тиск.\nЗа стійкого спазму чи неможливості оксигенації негайно переходьте до алгоритму невідкладного забезпечення дихальних шляхів з готовністю до міорелаксації й інтубації.",
                "Stop the procedure and call for help. Open the airway, apply jaw thrust, suction visible secretions and give 100% oxygen. For apnoea or inadequate ventilation start two-person bag-mask ventilation immediately. For laryngospasm ensure a tight mask seal and positive pressure.\nPersistent spasm or inability to oxygenate requires immediate escalation to the emergency airway algorithm with readiness for paralysis and intubation."),
            t("Пробудження та виписка", "Recovery and discharge") to t(
                "Зменште шум і світло, заспокойте пацієнта. При блюванні поверніть на бік з урахуванням травм, застосуйте відсмоктувач. Продовжуйте моніторинг до відновлення. Повторно перевірте кровообіг, чутливість і рухи після репозиції та іммобілізації.\nВиписка після відновлення вихідного рівня свідомості, дихання, стабільних показників і вікових функцій, за контрольованих болю та нудоти. Потрібні дорослий супровід і письмові інструкції. Не керувати авто 24 год. При порушенні дихання, утрудненому пробудженні чи повторному блюванні — негайна допомога.",
                "Reduce noise and light, provide reassurance. For vomiting, turn laterally with appropriate trauma precautions and suction. Maintain monitoring through recovery. Recheck circulation, sensation and movement after reduction and splinting.\nDischarge after return to baseline alertness, breathing, stable observations and age-appropriate function with pain and nausea controlled. Ensure a responsible adult escort and written advice. No driving for 24 h. Seek emergency care for abnormal breathing, difficulty waking or repeated vomiting."),
            t("Окремо · лише аналгезія в дорослих", "Separate indication · adult analgesia only") to t(
                "Для гострого болю в дорослого — 0,1–0,3 мг/кг в/в інфузійно за 15 хв з оцінкою ефекту. Така доза не забезпечує надійної дисоціації чи нерухомості для репозиції. Врахуйте всі раніше введені препарати. Поєднання з опіоїдами, бензодіазепінами чи іншими депресантами ЦНС підвищує ризик пригнічення дихання.",
                "For acute pain in adults, infuse 0.1–0.3 mg/kg IV over 15 min and reassess. This dose does not reliably provide dissociation or immobility for reduction. Review all prior medications. Opioids, benzodiazepines and other CNS depressants increase the risk of respiratory depression.")
        ),
        ketamineRefs.indices.map { 15 + it }
    )
}
