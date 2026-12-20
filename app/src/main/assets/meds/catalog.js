globalThis.medCatalog={
 "drugs": [
  {
   "id": "paracetamol",
   "name": [
    "Парацетамол",
    "Paracetamol"
   ],
   "group": "pain",
   "use": [
    "Пероральна аналгезія при слабкому болю. В/в коротким курсом при помірному післяопераційному болю, якщо ентеральне введення неможливе.",
    "Oral analgesia for mild pain. Short-course IV therapy for moderate postoperative pain when enteral dosing is not feasible."
   ],
   "avoid": [
    "Тяжка печінкова недостатність, алергія на парацетамол або пропацетамол. Врахуйте всі комбіновані засоби.",
    "Severe hepatocellular failure or allergy to paracetamol or propacetamol. Include combination products in the total."
   ],
   "organ": [
    "При CrCl 10–50 мл/хв інтервал ≥6 год, при <10 мл/хв ≥8 год. При хронічній хворобі печінки, алкоголізмі, недоїданні або дегідратації діє нижча з меж за масою та 3 г/добу.",
    "At CrCl 10–50 mL/min leave ≥6 h between doses, below 10 mL/min ≥8 h. In chronic liver disease, alcoholism, malnutrition or dehydration use the lower of the weight limit and 3 g/day."
   ],
   "watch": [
    "Підсумуйте дози всіма шляхами. При заміні форми застосуйте нижчу добову межу. В/в ≥15 хв з інтервалом ≥4 год, до 4 доз за 24 год. При масі ≤10 кг відберіть об’єм шприцом, не підвішуйте цілий пакет. Ці схеми не для недоношених.",
    "Count all routes together. When switching use the lower daily limit. IV over ≥15 min, spacing ≥4 h, at most 4 doses in 24 h. At ≤10 kg use a syringe, never hang the whole bag. These regimens exclude preterm neonates."
   ],
   "forms": [
    "Суспензія 120 мг/5 мл, таблетки 500 мг. В/в 10 мг/мл. Вказуйте і мг, і мл.",
    "Oral suspension 120 mg/5 mL, tablets 500 mg. IV solution 10 mg/mL. Specify both mg and mL."
   ],
   "refs": [
    [
     "Paracetamol ALTAN 10 mg/mL · UK SmPC §§4.1–4.4",
     "https://www.medicines.org.uk/emc/product/13649/smpc"
    ],
    [
     "MSF · Paracetamol oral · Dosage and precautions",
     "https://medicalguidelines.msf.org/en/viewport/EssDr/english/paracetamol-acetaminophen-oral-16684400.html"
    ]
   ],
   "doses": [
    {
     "for": [
      "Доношені новонароджені до 1 місяця",
      "Term neonates under 1 month"
     ],
     "age": "neonate",
     "route": "PO",
     "dose": [
      "10 мг/кг 3–4 рази на добу, до 40 мг/кг/добу. Неонатальна схема лише для доношених. Підсумовуйте експозицію за всіма шляхами введення.",
      "10 mg/kg 3–4 times daily, maximum 40 mg/kg/day. Term neonates only. Include exposure from all routes."
     ],
     "ref": 1,
     "calc": {
      "per": 10,
      "cap": null,
      "minKg": 2,
      "maxKg": 5,
      "minMonths": 0,
      "maxMonths": 1,
      "unit": "mg",
      "term": true,
      "neonatal": true
     },
     "protocols": [
      "paediatric-analgesia"
     ]
    },
    {
     "for": [
      "Діти від 1 місяця, <50 кг, без тяжкого гострого недоїдання",
      "Children from 1 month, <50 kg, without severe acute malnutrition"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "15 мг/кг 3–4 рази на добу, до 60 мг/кг/добу. При тяжкому гострому недоїданні потрібна менша доза, калькулятор не застосовувати.",
      "15 mg/kg 3–4 times daily, up to 60 mg/kg/day. Severe acute malnutrition requires a lower dose, do not use the calculator."
     ],
     "ref": 1,
     "calc": {
      "per": 15,
      "cap": null,
      "minKg": 3,
      "maxKg": 49.999,
      "minMonths": 1,
      "maxMonths": 216,
      "unit": "mg"
     },
     "protocols": [
      "paediatric-analgesia"
     ]
    },
    {
     "for": [
      "Дорослі ≥50 кг без чинників гепатотоксичності",
      "Adults ≥50 kg without hepatotoxicity risk factors"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "1 г 3–4 рази на добу за потреби, максимум 4 г/добу.",
      "1 g 3–4 times daily as needed, maximum 4 g/day."
     ],
     "ref": 1,
     "protocols": [
      "multimodal-analgesia"
     ],
     "limits": {
      "minKg": 50
     }
    },
    {
     "for": [
      "Доношені новонароджені, немовлята й діти ≤10 кг",
      "Term neonates, infants and children ≤10 kg"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "7,5 мг/кг (0,75 мл/кг) за ≥15 хв, до 30 мг/кг/добу.",
      "7.5 mg/kg (0.75 mL/kg) over ≥15 min, up to 30 mg/kg/day."
     ],
     "ref": 0,
     "calc": {
      "per": 7.5,
      "cap": 75,
      "minKg": 1,
      "maxKg": 10,
      "minMonths": 0,
      "maxMonths": 216,
      "unit": "mg",
      "term": true,
      "neonatal": true,
      "strength": 10
     }
    },
    {
     "for": [
      "Маса >10–33 кг",
      "Weight >10 to 33 kg"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "15 мг/кг (1,5 мл/кг) за ≥15 хв, до 60 мг/кг/добу, не більше 2 г/добу.",
      "15 mg/kg (1.5 mL/kg) over ≥15 min, up to 60 mg/kg/day, maximum 2 g/day."
     ],
     "ref": 0,
     "calc": {
      "per": 15,
      "cap": 495,
      "minKg": 10.001,
      "maxKg": 33,
      "minMonths": 1,
      "maxMonths": 1560,
      "unit": "mg",
      "strength": 10
     },
     "protocols": [
      "multimodal-analgesia"
     ]
    },
    {
     "for": [
      "Маса >33–50 кг",
      "Weight >33 to 50 kg"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "15 мг/кг (1,5 мл/кг) за ≥15 хв, до 60 мг/кг/добу, не більше 3 г/добу.",
      "15 mg/kg (1.5 mL/kg) over ≥15 min, up to 60 mg/kg/day, maximum 3 g/day."
     ],
     "ref": 0,
     "calc": {
      "per": 15,
      "cap": 750,
      "minKg": 33.001,
      "maxKg": 50,
      "minMonths": 12,
      "maxMonths": 1560,
      "unit": "mg",
      "strength": 10
     },
     "protocols": [
      "multimodal-analgesia"
     ]
    },
    {
     "for": [
      "Маса >50 кг",
      "Weight >50 kg"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "1 г за ≥15 хв. До 4 г/добу, при ризику гепатотоксичності до 3 г/добу.",
      "1 g over ≥15 min. Limit 4 g/day or 3 g/day with hepatotoxicity risk factors."
     ],
     "ref": 0,
     "protocols": [
      "multimodal-analgesia"
     ],
     "limits": {
      "overKg": 50
     }
    }
   ],
   "keywords": "acetaminophen ацетамінофен panadol панадол"
  },
  {
   "id": "ibuprofen",
   "name": [
    "Ібупрофен",
    "Ibuprofen"
   ],
   "group": "pain",
   "use": [
    "Слабкий або помірний гострий біль після травми за стабільної гемодинаміки, без кровотечі та дегідратації.",
    "Mild to moderate acute traumatic pain with stable haemodynamics, no bleeding and adequate hydration."
   ],
   "avoid": [
    "Уникайте при дегідратації, шлунково-кишковій кровотечі, реакції на аспірин чи інші НПЗП. Перевірте антикоагулянти.",
    "Avoid with dehydration, GI bleeding or reactions to aspirin or other NSAIDs. Review anticoagulants."
   ],
   "organ": [
    "Уникайте при тяжкій нирковій недостатності. При хворобі печінки оцініть гемостаз, контролюйте трансамінази.",
    "Avoid advanced kidney disease. Assess haemostasis and monitor transaminases in liver disease."
   ],
   "watch": [
    "Не поєднуйте з іншими НПЗП. При вагітності з 20 тижнів обмежити, з 30 тижнів уникати.",
    "Do not combine with other NSAIDs. Limit from 20 weeks of gestation and avoid from 30 weeks."
   ],
   "forms": [
    "Таблетки 400 мг. Дитяча суспензія різної концентрації.",
    "400 mg tablets. Paediatric suspensions vary in concentration."
   ],
   "refs": [
    [
     "DailyMed · Ibuprofen tablets · Dosage and administration, warnings",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4831785a-cde2-79a2-e063-6294a90a9a40"
    ],
    [
     "Royal Children’s Hospital · Acute pain management · Analgesic dosing",
     "https://www.rch.org.au/clinicalguide/guideline_index/Acute_pain_management/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Гострий біль у дорослого",
      "Adult acute pain"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "400 мг кожні 4–6 год за потреби найкоротшим курсом. За цією схемою не більше 2400 мг/добу.",
      "400 mg every 4–6 h as needed for the shortest course. This schedule gives at most 2400 mg/day."
     ],
     "ref": 0,
     "protocols": [
      "multimodal-analgesia"
     ]
    },
    {
     "for": [
      "Діти старші 3 місяців",
      "Children over 3 months"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "10 мг/кг з їжею кожні 6–8 год, до 400 мг за прийом. За добу до 30 мг/кг, не більше 2400 мг.",
      "10 mg/kg with food every 6–8 h, up to 400 mg per dose. Limit 30 mg/kg/day and 2400 mg/day."
     ],
     "ref": 1,
     "calc": {
      "per": 10,
      "cap": 400,
      "minKg": 5,
      "maxKg": 120,
      "minMonths": 4,
      "maxMonths": 216,
      "unit": "mg"
     },
     "protocols": [
      "paediatric-analgesia"
     ]
    }
   ],
   "keywords": "nurofen нурофен"
  },
  {
   "id": "naproxen",
   "name": [
    "Напроксен",
    "Naproxen"
   ],
   "group": "pain",
   "use": [
    "Тендиніт, бурсит, гострий напад подагри або симптомний гонартроз. Для поліартикулярного ювенільного ідіопатичного артриту застосовуйте окрему вагову схему.",
    "Tendinitis, bursitis, acute gout or symptomatic knee osteoarthritis. Use the separate weight-based regimen for polyarticular juvenile idiopathic arthritis."
   ],
   "avoid": [
    "Уникайте при активній виразці, реакції на НПЗП і після коронарного шунтування. Варфарин збільшує ризик кровотечі.",
    "Avoid with active ulcer, NSAID reactions and around coronary bypass. Warfarin increases bleeding risk."
   ],
   "organ": [
    "Уникайте при CrCl <30 мл/хв. При цирозі зростає частка вільного препарату.",
    "Avoid at CrCl <30 mL/min. Cirrhosis increases unbound drug."
   ],
   "watch": [
    "Перед відмірюванням гомогенізуйте суспензію. Уникайте комбінацій НПЗП. Контролюйте АТ, функцію нирок і ознаки кровотечі. Із 20 тижнів вагітности обмежте застосування, із 30 тижнів уникайте.",
    "Resuspend before measuring. Avoid NSAID combinations. Monitor BP, renal function and bleeding. Restrict use from 20 weeks of gestation and avoid from 30 weeks."
   ],
   "forms": [
    "Суспензія напроксену 125 мг/5 мл. Звірте сіль препарату.",
    "Naproxen suspension 125 mg/5 mL. Check the salt form."
   ],
   "refs": [
    [
     "DailyMed · Naproxen · Dosage and administration, precautions",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=570974d4-0d5b-4df2-b307-37380511835d"
    ]
   ],
   "doses": [
    {
     "for": [
      "Гострий біль",
      "Acute pain"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "500 мг спочатку, далі 250 мг кожні 6–8 год за потреби, до 1250 мг/добу. Короткий курс.",
      "500 mg initially, then 250 mg every 6–8 h as needed. Limit 1250 mg/day for a short course."
     ],
     "ref": 0
    },
    {
     "for": [
      "Поліартикулярний ювенільний ідіопатичний артрит з 2 років",
      "Polyarticular juvenile idiopathic arthritis from age 2"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "5 мг/кг двічі на добу, разом близько 10 мг/кг/добу. Лише для артриту.",
      "5 mg/kg twice daily for approximately 10 mg/kg/day. Arthritis indication only."
     ],
     "ref": 0,
     "calc": {
      "per": 5,
      "cap": null,
      "minKg": 10,
      "maxKg": 50,
      "minMonths": 24,
      "maxMonths": 216,
      "unit": "mg"
     }
    },
    {
     "for": [
      "Напад подагри · суспензія 125 мг/5 мл",
      "Gout flare · suspension 125 mg/5 mL"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "750 мг (30 мл) одноразово, далі 250 мг (10 мл) кожні 8 год до вщухання нападу. При погіршенні негайно перегляньте діягноз.",
      "Give 750 mg (30 mL) once, then 250 mg (10 mL) every 8 h until the flare subsides. Reassess the diagnosis immediately if symptoms worsen."
     ],
     "ref": 0,
     "protocols": [
      "gout-flare"
     ]
    },
    {
     "for": [
      "Гонартроз · якщо місцевий засіб не допоміг або неприйнятний",
      "Knee osteoarthritis · if topical treatment failed or is unsuitable"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Почніть із 250 мг (10 мл суспензії 125 мг/5 мл) двічі на добу. Застосовуйте якнайкоротше з гастропротекцією. Припиніть за відсутности функціональної користи або при токсичності.",
      "Start 250 mg (10 mL of 125 mg/5 mL suspension) twice daily. Use the shortest course with gastroprotection. Stop for toxicity or no functional benefit."
     ],
     "ref": 0,
     "protocols": [
      "knee-oa"
     ]
    }
   ]
  },
  {
   "id": "diclofenac",
   "name": [
    "Диклофенак",
    "Diclofenac"
   ],
   "group": "pain",
   "use": [
    "Гострий біль — короткий пероральний курс. Симптомний гонартроз — місцева терапія. Оцініть сумарну експозицію НПЗП.",
    "Short oral course for acute pain. Topical therapy for symptomatic knee osteoarthritis. Review total NSAID exposure."
   ],
   "avoid": [
    "Уникайте при реакції на НПЗП, виразковій кровотечі, після коронарного шунтування. Антикоагулянти посилюють кровоточивість.",
    "Avoid after NSAID reactions, with ulcer bleeding or around coronary bypass. Anticoagulants increase bleeding."
   ],
   "organ": [
    "Уникайте при тяжкій нирковій недостатності. Контролюйте АЛТ і АСТ, припиніть при стійкому зростанні.",
    "Avoid in advanced kidney disease. Monitor ALT and AST and stop for persistent rises."
   ],
   "watch": [
    "Оцініть серцево-судинний ризик. Уникайте з 30 тижнів вагітності. При жовтяниці негайно припиніть.",
    "Assess cardiovascular risk. Avoid from 30 weeks of pregnancy. Stop immediately for jaundice."
   ],
   "forms": [
    "Диклофенак калію 50 мг негайного вивільнення або гель диклофенаку натрію 1%. Уникайте одночасного застосування обох форм через сумарний ризик небажаних ефектів.",
    "Immediate-release diclofenac potassium 50 mg or diclofenac sodium 1% gel. Avoid combining formulations because of additive adverse effects."
   ],
   "refs": [
    [
     "DailyMed · Diclofenac · Dosage and administration, precautions",
     "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1aa3d8d6-dd1c-46c7-96f9-2b5c9d72764a"
    ],
    [
     "DailyMed · Voltaren Arthritis Pain 1% · Drug Facts",
     "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=30a94282-0892-442a-aa10-6525cbd4fe88"
    ]
   ],
   "doses": [
    {
     "for": [
      "Гострий біль",
      "Acute pain"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "50 мг тричі на добу, разом 150 мг/добу. Припиніть після досягнення стійкого контролю болю.",
      "50 mg three times daily, total 150 mg/day. Discontinue once pain control is sustained."
     ],
     "ref": 0
    },
    {
     "for": [
      "Гонартроз · гель 1%",
      "Knee osteoarthritis · 1% gel"
     ],
     "age": "adult",
     "route": "Topical",
     "dose": [
      "На одне коліно по 4 г гелю 4 рази на добу, максимум 2 ділянки одночасно. Якщо за 7 днів немає ефекту, припиніть. Без повторного огляду не довше 21 дня.",
      "Apply 4 g of gel per knee 4 times daily, maximum 2 areas at a time. Stop if ineffective after 7 days. Limit to 21 days without reassessment."
     ],
     "ref": 1,
     "protocols": [
      "knee-oa"
     ]
    }
   ],
   "context": {
    "knee-oa": {
     "use": [
      "Місцеве знеболення при остеоартрозі коліна.",
      "Topical analgesia for knee osteoarthritis."
     ],
     "forms": [
      "Гель диклофенаку натрію 1% зі шкалою для відмірювання дози. Для інших концентрацій дози відрізняються.",
      "Diclofenac sodium 1% gel with dosing card. Other strengths have different regimens."
     ],
     "watch": [
      "Аплікація на чисту суху неушкоджену шкіру без пов’язки, нагрівання чи супутньої місцевої терапії. Уникайте інших НПЗП. Від 20 тижнів вагітности обмежте застосування, від 30 тижнів уникайте.",
      "Apply to clean dry intact skin without dressings, heat or concurrent topical products. Avoid other NSAIDs. Restrict use from 20 weeks of gestation and avoid from 30 weeks."
     ]
    }
   }
  },
  {
   "id": "ketorolac",
   "name": [
    "Кеторолак",
    "Ketorolac"
   ],
   "group": "pain",
   "use": [
    "Короткочасна в/в аналгезія при гострому післяопераційному болю, що потребує аналгезії опіоїдної потужности. Перед першою дозою оцініть гемостаз і функцію нирок.",
    "Short-term IV treatment of acute postoperative pain requiring opioid-level analgesia. Assess haemostasis and renal function before the first dose."
   ],
   "avoid": [
    "Протипоказання включають виразку або ШКТ-кровотечу в анамнезі, неповний гемостаз, одночасне застосування аспірину чи НПЗП. Не для профілактики перед великою операцією.",
    "Contraindications include previous ulcer or GI bleed, incomplete haemostasis, aspirin or NSAID use. No prophylactic use before major surgery."
   ],
   "organ": [
    "Протипоказаний при вираженій нирковій недостатності або ризику гострого ушкодження нирок при гіповолемії. При хворобі печінки контролюйте ферменти.",
    "Contraindicated in advanced kidney impairment or risk of renal failure from volume depletion. Monitor enzymes in hepatic disease."
   ],
   "watch": [
    "Вводьте в/в ≥15 секунд. Сумарно в усіх формах ≤5 днів. Не збільшуйте дозу при проривному болю.",
    "Give IV over ≥15 seconds. Combined duration across formulations ≤5 days. Do not escalate for breakthrough pain."
   ],
   "forms": [
    "Для в/в введення 15 або 30 мг/мл. Ампула 60 мг/2 мл у цій інструкції лише для в/м введення.",
    "IV strengths 15 or 30 mg/mL. The 60 mg/2 mL product in this label is IM only."
   ],
   "refs": [
    [
     "DailyMed · Ketorolac · Dosage and administration, precautions",
     "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7a7c8579-d423-4699-9435-69c4d127c654"
    ]
   ],
   "doses": [
    {
     "for": [
      "18–64 роки, ≥50 кг, нормальна функція нирок",
      "Age 18–64, ≥50 kg, normal kidney function"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "30 мг кожні 6 год, до 120 мг/добу, ≤5 днів.",
      "30 mg every 6 h, up to 120 mg/day for ≤5 days."
     ],
     "ref": 0,
     "limits": {
      "beforeMonths": 780,
      "minKg": 50
     }
    },
    {
     "for": [
      "Вік ≥65 років, маса <50 кг або нетяжка ниркова недостатність",
      "Age ≥65 years, weight <50 kg or non-advanced renal impairment"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "15 мг кожні 6 год, до 60 мг/добу, ≤5 днів.",
      "15 mg every 6 h, up to 60 mg/day for ≤5 days."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "meloxicam",
   "name": [
    "Мелоксикам",
    "Meloxicam"
   ],
   "group": "pain",
   "use": [
    "Симптоматична терапія остеоартрозу або ревматоїдного артриту. У дітей — олігоартикулярний або поліартикулярний ювенільний ідіопатичний артрит.",
    "Symptomatic treatment of osteoarthritis or rheumatoid arthritis. Paediatric indication limited here to oligoarticular or polyarticular juvenile idiopathic arthritis."
   ],
   "avoid": [
    "Аспіринова астма, період коронарного шунтування. Уникайте інших НПЗП. З варфарином зростає ризик кровотечі.",
    "Avoid with aspirin-sensitive asthma or around coronary bypass. Avoid other NSAIDs. Warfarin increases bleeding risk."
   ],
   "organ": [
    "Уникайте при тяжкій нирковій недостатності. На гемодіалізі у дорослих не більше 7,5 мг/добу. Тяжка печінкова недостатність недостатньо вивчена.",
    "Avoid severe kidney impairment. Adults on haemodialysis must not exceed 7.5 mg/day. Severe hepatic impairment is poorly studied."
   ],
   "watch": [
    "Суспензію збовтайте. Контролюйте набряки, тиск і креатинін. Уникайте з 30 тижнів вагітності.",
    "Shake suspension. Check oedema, blood pressure and creatinine. Avoid from 30 weeks of pregnancy."
   ],
   "forms": [
    "Суспензія 7,5 мг/5 мл.",
    "Oral suspension 7.5 mg/5 mL."
   ],
   "refs": [
    [
     "DailyMed · Meloxicam · Dosage and administration, precautions",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=55af77dd-2abc-49a6-990c-399d5a5e7a91"
    ]
   ],
   "doses": [
    {
     "for": [
      "Остеоартроз або ревматоїдний артрит",
      "Osteoarthritis or rheumatoid arthritis"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "7,5 мг раз на добу. Якщо ефект недостатній, до 15 мг раз на добу. Найкоротший ефективний курс.",
      "7.5 mg once daily. If response is insufficient, up to 15 mg once daily. Use the shortest effective course."
     ],
     "ref": 0
    },
    {
     "for": [
      "Оліго- чи поліартикулярний ювенільний артрит з 2 років",
      "Oligoarticular or polyarticular juvenile arthritis from age 2"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "0,125 мг/кг раз на добу, максимум 7,5 мг/добу.",
      "0.125 mg/kg once daily, maximum 7.5 mg/day."
     ],
     "ref": 0,
     "calc": {
      "per": 0.125,
      "cap": 7.5,
      "minKg": 10,
      "maxKg": 120,
      "minMonths": 24,
      "maxMonths": 216,
      "unit": "mg"
     }
    }
   ]
  },
  {
   "id": "celecoxib",
   "name": [
    "Целекоксиб",
    "Celecoxib"
   ],
   "group": "pain",
   "use": [
    "Гострий біль у дорослих. Ювенільний ідіопатичний артрит у дітей за віковими та ваговими критеріями. Оцініть серцево-судинний і шлунково-кишковий ризик.",
    "Acute pain in adults. Juvenile idiopathic arthritis in children meeting age and weight criteria. Assess cardiovascular and gastrointestinal risk."
   ],
   "avoid": [
    "Алергія на сульфонаміди чи целекоксиб, реакція на аспірин, період коронарного шунтування. Уникайте інших НПЗП.",
    "Contraindicated with sulfonamide or celecoxib allergy, aspirin reactions or around coronary bypass. Avoid other NSAIDs."
   ],
   "organ": [
    "При Child–Pugh B зменшіть дозу на 50%. Уникайте при тяжкій нирковій або печінковій недостатності.",
    "Reduce dose by 50% for Child–Pugh B. Avoid in severe renal or hepatic impairment."
   ],
   "watch": [
    "Перевірте ризик тромбозу, артеріальний тиск і кровотечі. Уникайте з 30 тижнів вагітності. При повільному метаболізмі CYP2C9 перегляньте схему.",
    "Review thrombotic risk, blood pressure and bleeding. Avoid from 30 weeks of pregnancy. Reassess dosing in CYP2C9 poor metabolisers."
   ],
   "forms": [
    "Капсули для перорального застосування.",
    "Oral capsules."
   ],
   "refs": [
    [
     "DailyMed · Celecoxib · Dosage and administration, precautions",
     "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a99a67f3-ccaa-4d54-8922-d6dd30fba274"
    ]
   ],
   "doses": [
    {
     "for": [
      "Гострий біль",
      "Acute pain"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Першого дня 400 мг, за потреби додатково 200 мг одноразово. Далі 200 мг двічі на добу за потреби, найкоротшим курсом.",
      "On the first day give 400 mg, then one extra 200 mg dose if needed. Subsequently 200 mg twice daily as needed, for the shortest course."
     ],
     "ref": 0
    },
    {
     "for": [
      "Ювенільний артрит з 2 років і ≥10 кг",
      "Juvenile arthritis from age 2 and ≥10 kg"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "Маса 10–25 кг включно — 50 мг двічі на добу. Понад 25 кг — 100 мг двічі на добу.",
      "Weight 10–25 kg inclusive, give 50 mg twice daily. Above 25 kg give 100 mg twice daily."
     ],
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 24,
      "maxMonths": 216,
      "minKg": 10,
      "maxKg": 120,
      "bands": [
       [
        10,
        25,
        50
       ],
       [
        25.001,
        120,
        100
       ]
      ],
      "interval": 12
     }
    }
   ]
  },
  {
   "id": "etoricoxib",
   "name": [
    "Еторикоксиб",
    "Etoricoxib"
   ],
   "group": "pain",
   "use": [
    "Симптомний остеоартроз або гострий подагричний артрит. Високодозова схема для нападу подагри непридатна для тривалого лікування остеоартрозу.",
    "Symptomatic osteoarthritis or acute gouty arthritis. Reserve the higher flare dose for acute gout and exclude it from maintenance osteoarthritis therapy."
   ],
   "avoid": [
    "Протипоказаний при неконтрольованій гіпертензії, ІХС, ураженні периферичних артерій, цереброваскулярній хворобі, серцевій недостатності NYHA II–IV, активній виразці, запальній хворобі кишківника, вагітності й лактації.",
    "Contraindications include uncontrolled hypertension, coronary, peripheral arterial or cerebrovascular disease, NYHA II–IV heart failure, active ulcer, inflammatory bowel disease, pregnancy and breastfeeding."
   ],
   "organ": [
    "Протипоказаний при CrCl <30 мл/хв і тяжкій хворобі печінки. Child–Pugh 5–6 — до 60 мг/добу, 7–9 — до 30 мг/добу.",
    "Contraindicated with CrCl <30 mL/min or severe liver disease. Child–Pugh 5–6 limit 60 mg/day, 7–9 limit 30 mg/day."
   ],
   "watch": [
    "Перевірте тиск до лікування та впродовж перших 2 тижнів. Не поєднуйте з іншими НПЗП. При варфарині перевірте МНВ.",
    "Check blood pressure before treatment and within 2 weeks. Avoid other NSAIDs. Check INR with warfarin."
   ],
   "forms": [
    "Таблетки 30, 60, 90 або 120 мг.",
    "Tablets 30, 60, 90 or 120 mg."
   ],
   "refs": [
    [
     "Arcoxia · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/3302/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Остеоартроз",
      "Osteoarthritis"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "30 мг раз на добу. При недостатньому ефекті до 60 мг/добу. Регулярно переглядайте потребу.",
      "30 mg once daily. Increase to 60 mg/day if inadequate. Review need regularly."
     ],
     "ref": 0
    },
    {
     "for": [
      "Гострий напад подагри, нормальна функція печінки",
      "Acute gout flare, normal liver function"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "120 мг раз на добу, лише в гострий період, не довше 8 днів.",
      "120 mg once daily during acute symptoms only, for no more than 8 days."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "metamizole",
   "name": [
    "Метамізол",
    "Metamizole"
   ],
   "group": "pain",
   "use": [
    "Короткочасна післяопераційна аналгезія в межах зареєстрованих показань. До першої дози перевірте анамнез агранулоцитозу на тлі піразолонів.",
    "Short-course postoperative analgesia where licensed. Screen for prior pyrazolone-associated agranulocytosis before initiation."
   ],
   "avoid": [
    "Не застосовуйте після агранулоцитозу, спричиненого піразолонами, при порушенні кровотворення або в III триместрі. Уникайте метотрексату.",
    "Avoid after pyrazolone-induced agranulocytosis, with haematopoietic disorders or in the third trimester. Avoid methotrexate."
   ],
   "organ": [
    "При зниженні ниркової чи печінкової функції уникайте повторних високих доз. У літніх зменшуйте дозу.",
    "Avoid repeated high doses in renal or hepatic impairment. Reduce dose in older adults."
   ],
   "watch": [
    "При гарячці, болю в горлі чи виразках слизових негайно припиніть і зробіть аналіз крові з лейкоформулою. При підтвердженні агранулоцитозу не поновлюйте. Після одноразової дози зціджуйте й утилізуйте молоко 48 год.",
    "Stop immediately for fever, sore throat or mucosal ulcers. Obtain urgent blood count with differential. Never restart after confirmed agranulocytosis. Express and discard breast milk for 48 h after a single dose."
   ],
   "forms": [
    "Лише пероральна форма 500 мг. Інші концентрації мають окремі таблиці.",
    "Oral 500 mg formulation only. Other strengths have separate schedules."
   ],
   "refs": [
    [
     "EMA · Metamizole, Annex III §4.2, 500 mg tablets",
     "https://www.ema.europa.eu/en/documents/referral/metamizole-article-31-referral-annex-iii_en.pdf#page=2"
    ],
    [
     "EMA PRAC · Agranulocytosis, measures for healthcare professionals",
     "https://www.ema.europa.eu/en/documents/referral/metamizole-containing-medicinal-products-article-107i-referral-ema-recommends-measures-minimise-serious-outcomes-known-side-effect-painkiller-metamizole_en.pdf#page=3"
    ],
    [
     "AEMPS · Metamizol §4.5, methotrexate interaction only",
     "https://cima.aemps.es/cima/pdfs/es/ft/86828/FT_86828.html.pdf"
    ]
   ],
   "doses": [
    {
     "for": [
      "Дорослі та підлітки від 15 років, >53 кг",
      "Adults and adolescents from 15 years, >53 kg"
     ],
     "age": "all",
     "route": "PO",
     "dose": [
      "500–1000 мг кожні 6–8 год за потреби. До 4 доз та не більше 4000 мг/добу.",
      "500–1000 mg every 6–8 h as needed. Up to 4 doses and no more than 4000 mg/day."
     ],
     "ref": 0,
     "limits": {
      "minMonths": 180,
      "overKg": 53
     }
    }
   ],
   "keywords": "dipyrone анальгін"
  },
  {
   "id": "morphine",
   "name": [
    "Морфін",
    "Morphine"
   ],
   "group": "pain",
   "use": [
    "Інтенсивний травматичний або післяопераційний біль. В/в титрування за ефектом із повторною оцінкою свідомости й вентиляції перед кожним болюсом.",
    "Severe traumatic or postoperative pain. Titrate IV to effect and reassess consciousness and ventilation before each bolus."
   ],
   "avoid": [
    "Тяжка дихальна недостатність, декомпенсація печінки, кишкова непрохідність. Седативні препарати посилюють пригнічення дихання.",
    "Avoid in severe respiratory impairment, decompensated liver disease or bowel obstruction. Sedatives amplify respiratory depression."
   ],
   "organ": [
    "При нирковій недостатності накопичуються метаболіти. У літніх, при порушенні функції нирок чи печінки не застосовуйте стандартний розрахунок, зменшіть дозу та подовжте інтервал.",
    "Metabolites accumulate in kidney failure. In older patients and renal or hepatic impairment avoid standard calculations, reduce dose and extend interval."
   ],
   "watch": [
    "Повільно в/в, з контролем свідомості, дихання, сатурації й тиску. Забезпечте вентиляцію і доступ до налоксону. При седації чи гіповентиляції зупиніть введення. Перейдіть на пероральний шлях за першої нагоди.",
    "Slow IV administration with alertness, ventilation, oxygen saturation and blood pressure checks. Have ventilation equipment and naloxone ready. Stop for sedation or hypoventilation. Switch to oral therapy when possible."
   ],
   "forms": [
    "Перевірте концентрацію ампули. Немовлятам потрібне стандартне лікарняне розведення з незалежною перевіркою.",
    "Check ampoule strength. Infants require an independently checked standard hospital dilution."
   ],
   "refs": [
    [
     "MSF · Morphine injectable, IV route and precautions",
     "https://medicalguidelines.msf.org/en/viewport/EssDr/english/morphine-injectable-16682970.html"
    ],
    [
     "Royal Children’s Hospital · Acute pain management · Analgesic dosing",
     "https://www.rch.org.au/clinicalguide/guideline_index/Acute_pain_management/"
    ],
    [
     "DailyMed · Morphine sulfate injection §§4, 5, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9362eca1-2bc9-4f72-8895-0b9179bfeb2b"
    ]
   ],
   "doses": [
    {
     "for": [
      "Доношені новонароджені до 1 місяця · неонатальний моніторинг дихання",
      "Term neonates under 1 month · neonatal respiratory monitoring"
     ],
     "age": "neonate",
     "route": "IV",
     "dose": [
      "Початкова доза 0,025 мг/кг. Повтор лише після оцінки. Сумарно ≤0,1 мг/кг за 4–6 год та ≤0,6 мг/кг/добу.",
      "Initial dose 0.025 mg/kg. Repeat only after review. Cumulative limit 0.1 mg/kg in 4–6 h and 0.6 mg/kg/day."
     ],
     "ref": 1,
     "calc": {
      "per": 0.025,
      "cap": null,
      "minKg": 2,
      "maxKg": 5,
      "minMonths": 0,
      "maxMonths": 1,
      "unit": "mg",
      "term": true,
      "neonatal": true
     },
     "protocols": [
      "paediatric-analgesia"
     ]
    },
    {
     "for": [
      "Немовлята 1–6 місяців, лише в стаціонарі",
      "Infants 1–6 months, inpatient monitoring only"
     ],
     "age": "infant",
     "route": "IV",
     "dose": [
      "Початкова доза 0,05 мг/кг. Повтор лише після оцінки. Сумарно ≤0,1 мг/кг за 2–4 год та ≤1,2 мг/кг/добу.",
      "Initial dose 0.05 mg/kg. Repeat only after review. Cumulative limit 0.1 mg/kg in 2–4 h and 1.2 mg/kg/day."
     ],
     "ref": 1,
     "calc": {
      "per": 0.05,
      "cap": null,
      "minKg": 3,
      "maxKg": 12,
      "minMonths": 1,
      "maxMonths": 7,
      "unit": "mg"
     },
     "protocols": [
      "paediatric-analgesia"
     ]
    },
    {
     "for": [
      "Старші 6 місяців та дорослі. Розрахунок однієї частини дози",
      "Over 6 months and adults. Calculation for one increment"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "Повільно 0,05 мг/кг. Через 10 хв за потреби ще 0,05 мг/кг. Разом до 0,1 мг/кг за цикл, наступний цикл за потреби через 4 год. Не вводьте всю дозу одразу.",
      "Give 0.05 mg/kg slowly. After 10 min give another 0.05 mg/kg if needed. Total up to 0.1 mg/kg per cycle, repeat cycle after 4 h if required. Never give the full dose at once."
     ],
     "ref": 0,
     "calc": {
      "per": 0.05,
      "cap": null,
      "minKg": 5,
      "maxKg": 100,
      "minMonths": 7,
      "maxMonths": 780,
      "unit": "mg",
      "component": [
       "одна частина, оцініть через 10 хв",
       "one increment, reassess in 10 min"
      ]
     },
     "protocols": [
      "multimodal-analgesia",
      "paediatric-analgesia"
     ]
    }
   ]
  },
  {
   "id": "fentanyl",
   "name": [
    "Фентаніл",
    "Fentanyl"
   ],
   "group": "pain",
   "use": [
    "Інтенсивний біль при переломі, вивиху чи ампутації. За відсутности в/в доступу в дітей оцініть придатність інтраназального шляху, прохідність носових ходів і концентрацію розчину.",
    "Severe pain from fracture, dislocation or amputation. If paediatric IV access is unavailable, assess intranasal eligibility, nasal patency and formulation strength."
   ],
   "avoid": [
    "Не застосовуйте інтраназально при порушенні свідомості, кровотечі з носа чи двобічній непрохідності носових ходів. Поєднання з іншими опіоїдами й седативними підвищує ризик апное.",
    "Avoid intranasal use with altered consciousness, epistaxis or bilateral nasal obstruction. Other opioids and sedatives increase apnoea risk."
   ],
   "organ": [
    "При порушенні роботи нирок або печінки обережно титруйте під тривалим наглядом. При надмірній масі дитини потрібна ідеальна маса, стандартний розрахунок за фактичною не підходить.",
    "Titrate cautiously with prolonged monitoring in renal or hepatic impairment. Overweight children require ideal weight, not the actual-weight calculator."
   ],
   "watch": [
    "Мікрограми. Перед повтором оцініть біль, седацію та вентиляцію. Контролюйте SpO₂, приготуйте налоксон і засоби вентиляції. Через розпилювач розділіть дозу між ніздрями.",
    "Micrograms. Review pain, sedation and ventilation before redosing. Monitor SpO₂ and prepare naloxone and ventilation equipment. Split the atomised dose between nostrils."
   ],
   "forms": [
    "В/в 50 мкг/мл. Дитяча інтраназальна схема нижче лише для лікарняного розчину 300 мкг/мл.",
    "IV 50 mcg/mL. The paediatric nasal regimen below is only for the 300 mcg/mL hospital solution."
   ],
   "refs": [
    [
     "NSW ACI · Adult ECAT, Traumatic injury · Analgesia",
     "https://aci.health.nsw.gov.au/ecat/adult/traumatic-injury"
    ],
    [
     "RCH · Intranasal fentanyl, dosage and monitoring",
     "https://www.rch.org.au/clinicalguide/guideline_index/Intranasal_fentanyl/"
    ],
    [
     "Fentanyl 50 mcg/mL · UK SmPC §§4.2–4.5",
     "https://www.medicines.org.uk/emc/product/6617/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Травма, біль 7–10/10, вік 18–64 роки, початкова допомога ECAT",
      "Trauma pain 7–10/10, age 18–64, initial ECAT treatment"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "50 мкг. За потреби через 5 хв можна повторити один раз. Сумарно до 100 мкг.",
      "50 mcg. May repeat once after 5 min if needed. Cumulative maximum 100 mcg."
     ],
     "ref": 0,
     "limits": {
      "beforeMonths": 780
     }
    },
    {
     "for": [
      "Травма, біль 7–10/10, вік ≥65 років, початкова допомога ECAT",
      "Trauma pain 7–10/10, age ≥65, initial ECAT treatment"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "25 мкг. За потреби через 5 хв можна повторити один раз. Сумарно до 50 мкг.",
      "25 mcg. May repeat once after 5 min if needed. Cumulative maximum 50 mcg."
     ],
     "ref": 0,
     "limits": {
      "minMonths": 780
     }
    },
    {
     "for": [
      "Від 12 місяців, перша інтраназальна доза 300 мкг/мл, без надлишкової маси",
      "From 12 months, first nasal dose at 300 mcg/mL, no excess weight"
     ],
     "age": "child",
     "route": "IN",
     "dose": [
      "1,5 мкг/кг одноразово, до 100 мкг. Повторна оцінка через 5–10 хв. Рішення про другу дозу окремо за протоколом RCH. При концентрації 100 мкг/2 мл звичайна верхня межа 75 мкг через обмеження об’єму. Розрахунок об’єму нижче стосується лише 300 мкг/мл.",
      "1.5 mcg/kg once, up to 100 mcg. Reassess after 5–10 min. Decide on a second dose separately using the RCH protocol. With 100 mcg/2 mL the usual limit is 75 mcg due to volume. The volume calculation below applies only to 300 mcg/mL."
     ],
     "ref": 1,
     "calc": {
      "per": 1.5,
      "cap": 100,
      "minKg": 6,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 216,
      "unit": "mcg",
      "component": [
       "об’єм на обидві ніздрі",
       "total for both nostrils"
      ],
      "strength": 300,
      "initial": true
     },
     "protocols": [
      "paediatric-analgesia"
     ]
    }
   ]
  },
  {
   "id": "tramadol",
   "name": [
    "Трамадол",
    "Tramadol"
   ],
   "group": "pain",
   "use": [
    "Короткочасна пероральна аналгезія при сильному болю, резистентному до неопіоїдної терапії. Оцініть судомний ризик та серотонінергічні взаємодії.",
    "Short-term oral analgesia for severe pain inadequately controlled by non-opioids. Assess seizure risk and serotonergic interactions."
   ],
   "avoid": [
    "Не застосовуйте до 12 років, після тонзилектомії чи аденотомії до 18 років або протягом 14 днів після інгібіторів МАО. Уникайте при епілепсії й грудному вигодовуванні.",
    "Contraindicated under 12, after tonsillectomy or adenoidectomy under 18, or within 14 days of MAO inhibitors. Avoid with epilepsy and breastfeeding."
   ],
   "organ": [
    "При CrCl <30 мл/хв інтервал 12 год і максимум 200 мг/добу. Тяжка печінкова недостатність — 50 мг кожні 12 год.",
    "For CrCl <30 mL/min dose every 12 h, maximum 200 mg/day. Severe liver impairment requires 50 mg every 12 h."
   ],
   "watch": [
    "Пильнуйте судоми, седацію й пригнічення дихання. Дулоксетин, СІЗЗС і трициклічні антидепресанти підвищують ризик серотонінового синдрому.",
    "Monitor for seizures, sedation and respiratory depression. Duloxetine, SSRIs and tricyclics increase serotonin syndrome risk."
   ],
   "forms": [
    "Таблетки 50 мг негайного вивільнення.",
    "Immediate-release 50 mg tablets."
   ],
   "refs": [
    [
     "DailyMed · Tramadol · Dosage and administration, precautions",
     "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b5852b90-e415-47ef-8f73-87266b58e033"
    ]
   ],
   "doses": [
    {
     "for": [
      "Дорослі після титрування або за обґрунтованої потреби у швидкій дії",
      "Adults after titration or when rapid onset is justified"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "50–100 мг кожні 4–6 год за потреби, до 400 мг/добу. У віці понад 75 років до 300 мг/добу. Почніть з нижньої дози.",
      "50–100 mg every 4–6 h as needed, maximum 400 mg/day. Over age 75 limit to 300 mg/day. Start at the low end."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "oxycodone",
   "name": [
    "Оксикодон",
    "Oxycodone"
   ],
   "group": "pain",
   "use": [
    "Початкова пероральна аналгезія при травмі за недостатнього ефекту неопіоїдних засобів. Форма негайного вивільнення з моніторингом рівня седації та вентиляції.",
    "Initial oral analgesia for trauma pain inadequately controlled by non-opioids. Use immediate-release formulations with sedation and ventilation monitoring."
   ],
   "avoid": [
    "Уникайте при пригніченні дихання, кишковій непрохідності та гострій астмі без моніторингу. Макроліди та інші інгібітори CYP3A4 можуть спричинити передозування.",
    "Avoid in respiratory depression, bowel obstruction or unmonitored acute asthma. Macrolides and other CYP3A4 inhibitors can cause overdose."
   ],
   "organ": [
    "При нирковій або печінковій недостатності починайте з меншої дози і титруйте повільно.",
    "Use a lower initial dose with careful titration in renal or hepatic impairment."
   ],
   "watch": [
    "Повтор лише після перевірки свідомості та дихання, за наявності налоксону й засобів вентиляції. Не поєднуйте з алкоголем або бензодіазепінами.",
    "Repeat only after assessing alertness and breathing, with naloxone and ventilation equipment available. Avoid alcohol and benzodiazepines."
   ],
   "forms": [
    "Негайне вивільнення. Для малої дози потрібна форма, що дозволяє точне відмірювання.",
    "Immediate release. Ensure the formulation can deliver the exact low dose."
   ],
   "refs": [
    [
     "NSW ACI · Adult ECAT, Traumatic injury · Analgesia",
     "https://aci.health.nsw.gov.au/ecat/adult/traumatic-injury"
    ],
    [
     "DailyMed · Oxycodone IR tablets §§4, 5, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a5162476-1217-41c0-bc7e-0a0f123f069f"
    ],
    [
     "Royal Children’s Hospital · Acute pain management · Analgesic dosing",
     "https://www.rch.org.au/clinicalguide/guideline_index/Acute_pain_management/"
    ]
   ],
   "doses": [
    {
     "for": [
      "ECAT, біль 4–6/10, 18–64 роки",
      "ECAT pain 4–6/10, age 18–64"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "5 мг, за потреби повторити один раз через 30 хв, сумарно до 10 мг. Це не інтервал подальших доз.",
      "5 mg, may repeat once after 30 min if needed, maximum total 10 mg. This interval is for one repeat only."
     ],
     "ref": 0,
     "protocols": [
      "multimodal-analgesia"
     ],
     "limits": {
      "beforeMonths": 780
     }
    },
    {
     "for": [
      "ECAT, біль 4–6/10, ≥65 років",
      "ECAT pain 4–6/10, ≥65 years"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "2,5 мг, за потреби повторити один раз через 30 хв, сумарно до 5 мг. Це не інтервал подальших доз.",
      "2.5 mg, may repeat once after 30 min if needed, maximum total 5 mg. This interval is for one repeat only."
     ],
     "ref": 0,
     "protocols": [
      "multimodal-analgesia"
     ],
     "limits": {
      "minMonths": 780
     }
    },
    {
     "for": [
      "Немовлята 1–12 місяців у стаціонарі, протокол RCH",
      "Hospitalised infants 1–12 months, RCH protocol"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "0,05–0,1 мг/кг кожні 4 год за потреби, максимум 0,6 мг/кг/добу. Короткий стаціонарний курс з оцінкою седації та дихання перед повторною дозою.",
      "0.05–0.1 mg/kg every 4 h as needed, maximum 0.6 mg/kg/day. Short inpatient course with reassessment of sedation and ventilation before redosing."
     ],
     "ref": 2,
     "manual": "single",
     "limits": {
      "minMonths": 1,
      "beforeMonths": 13
     }
    },
    {
     "for": [
      "Діти старші 12 місяців у стаціонарі, протокол RCH",
      "Hospitalised children over 12 months, RCH protocol"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "0,1–0,2 мг/кг кожні 4 год за потреби, до 1,2 мг/кг/добу. Не перевищуйте відповідну дорослу дозу. Контроль педіатра. Орієнтир разової дози дорослого за RCH становить 5–10 мг.",
      "0.1–0.2 mg/kg every 4 h as needed, up to 1.2 mg/kg/day. Do not exceed the appropriate adult dose. Paediatric supervision. The RCH adult dose reference is 5–10 mg per administration."
     ],
     "ref": 2,
     "manual": "single",
     "limits": {
      "minMonths": 13
     }
    }
   ]
  },
  {
   "id": "hydromorphone",
   "name": [
    "Гідроморфон",
    "Hydromorphone"
   ],
   "group": "pain",
   "use": [
    "Сильний біль за неефективности альтернативної аналгезії. Початкова в/в терапія в стаціонарі з титруванням за клінічною відповіддю.",
    "Severe pain refractory to alternative analgesia. Initiate IV treatment in hospital and titrate to clinical response."
   ],
   "avoid": [
    "Виражене пригнічення дихання, непрохідність кишківника, гостра тяжка астма без моніторингу. Уникайте бензодіазепінів та алкоголю.",
    "Avoid significant respiratory depression, bowel obstruction, or unmonitored acute severe asthma. Avoid benzodiazepines and alcohol."
   ],
   "organ": [
    "При нирковій або печінковій недостатності почніть із ¼–½ звичайної початкової дози залежно від тяжкості.",
    "In renal or hepatic impairment initiate at ¼–½ the usual starting dose according to severity."
   ],
   "watch": [
    "Контролюйте дихання, тиск і седацію. Підготуйте налоксон та вентиляцію. Літнім і виснаженим пацієнтам зменшіть стартову дозу.",
    "Monitor breathing, blood pressure and sedation. Prepare naloxone and ventilatory support. Reduce the initial dose in older or debilitated patients."
   ],
   "forms": [
    "В/в шприци різних концентрацій. Перевірте назву й кількість мг, щоб не сплутати з морфіном.",
    "IV syringes of different strengths. Verify drug and mg to prevent confusion with morphine."
   ],
   "refs": [
    [
     "DailyMed · Hydromorphone · Dosage and administration, precautions",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9eebd88a-5632-460f-b7b6-26c8a180540d"
    ]
   ],
   "doses": [
    {
     "for": [
      "Початкове в/в лікування у стаціонарі",
      "Initial inpatient IV therapy"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "0,2–1 мг повільно впродовж щонайменше 2–3 хв кожні 2–3 год за потреби. Титруйте від нижньої межі, регулярно переглядайте потребу.",
      "0.2–1 mg slowly over at least 2–3 min every 2–3 h as needed. Titrate from the lower end and reassess regularly."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "buprenorphine",
   "name": [
    "Бупренорфін",
    "Buprenorphine"
   ],
   "group": "pain",
   "use": [
    "Інтенсивний післяопераційний біль із потребою у в/в аналгезії. До введення з’ясуйте попередню експозицію повних агоністів μ-рецепторів і ризик синдрому відміни.",
    "Severe postoperative pain requiring IV analgesia. Establish prior full μ-agonist exposure and risk of precipitated withdrawal."
   ],
   "avoid": [
    "Уникайте при пригніченні дихання або кишковій непрохідності. Може спричинити абстиненцію при залежності від повних агоністів. Не поєднуйте з алкоголем чи бензодіазепінами.",
    "Avoid in respiratory depression or bowel obstruction. May precipitate withdrawal in dependence on full agonists. Avoid alcohol or benzodiazepines."
   ],
   "organ": [
    "При нирковій чи печінковій дисфункції потрібні обережне титрування та тривале спостереження.",
    "Use cautious titration and extended observation in renal or hepatic dysfunction."
   ],
   "watch": [
    "Підготуйте засоби вентиляції та налоксон. При передозуванні першочергово підтримайте вентиляцію, відповідь на налоксон може бути неповною.",
    "Prepare ventilation equipment and naloxone. Prioritise ventilation in overdose because reversal with naloxone can be incomplete."
   ],
   "forms": [
    "Розчин 0,3 мг/мл. Схема не стосується пластирів або сублінгвальних форм.",
    "Solution 0.3 mg/mL. Does not apply to patches or sublingual products."
   ],
   "refs": [
    [
     "DailyMed · Buprenorphine · Dosage and administration, precautions",
     "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=professional&setid=69ec3405-78ee-4cb4-9180-9bea937a8dcd"
    ]
   ],
   "doses": [
    {
     "for": [
      "Початкове лікування дорослого",
      "Initial adult treatment"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "0,3 мг в/в протягом ≥2 хв, далі за потреби кожні 6 год. При високому ризику зменшіть початкову дозу.",
      "0.3 mg IV over ≥2 min, then every 6 h if needed. Reduce the initial dose in high-risk patients."
     ],
     "ref": 0
    },
    {
     "for": [
      "Діти 2–12 років під наглядом анестезіолога",
      "Age 2–12 years under anaesthetic supervision"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "2–6 мкг/кг кожні 4–6 год за потреби. Не повторюйте через 30–60 хв. Перевірте одиниці й дихання перед кожною дозою.",
      "2–6 mcg/kg every 4–6 h if needed. Do not repeat after 30–60 min. Check units and ventilation before each dose."
     ],
     "ref": 0,
     "manual": "single/mcg",
     "limits": {
      "minMonths": 24,
      "beforeMonths": 156
     }
    }
   ]
  },
  {
   "id": "gabapentin",
   "name": [
    "Габапентин",
    "Gabapentin"
   ],
   "group": "pain",
   "use": [
    "Постгерпетична невралгія. Для посттравматичного нейропатичного болю верифікуйте ураження нерва й показання окремо. Наведена схема стосується постгерпетичної невралгії.",
    "Postherpetic neuralgia. In suspected post-traumatic neuropathic pain establish the nerve lesion and assess the indication separately. This regimen covers postherpetic neuralgia."
   ],
   "avoid": [
    "Не застосовуйте при гіперчутливості. З опіоїдами або іншими седативними зростає ризик пригнічення дихання.",
    "Avoid in hypersensitivity. Opioids and other sedatives increase respiratory depression risk."
   ],
   "organ": [
    "Виводиться нирками без істотного метаболізму в печінці. При CrCl <60 мл/хв змініть дозу й інтервал за таблицею інструкції. На гемодіалізі потрібна окрема схема.",
    "Renally excreted with little hepatic metabolism. For CrCl <60 mL/min change dose and interval per label table. Haemodialysis requires a separate schedule."
   ],
   "watch": [
    "Перевірте сонливість, атаксію й ризик падінь. Припиняйте поступово протягом щонайменше 1 тижня.",
    "Check sedation, ataxia and fall risk. Taper over at least 1 week."
   ],
   "forms": [
    "Капсули, таблетки або розчин негайного вивільнення.",
    "Immediate-release capsules, tablets or solution."
   ],
   "refs": [
    [
     "DailyMed · Neurontin §§2.1, 2.3, 5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=97935fd9-1d4a-43b6-a5d9-de994591187b"
    ]
   ],
   "doses": [
    {
     "for": [
      "Постгерпетична невралгія, CrCl ≥60 мл/хв",
      "Postherpetic neuralgia, CrCl ≥60 mL/min"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "День 1 — 300 мг одноразово, день 2 — 300 мг двічі, день 3 — 300 мг тричі. Далі за потреби й переносністю до 1800 мг/добу в 3 прийоми.",
      "Day 1 take 300 mg once, day 2 take 300 mg twice, day 3 take 300 mg three times. Then titrate as needed and tolerated to 1800 mg/day in 3 doses."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "pregabalin",
   "name": [
    "Прегабалін",
    "Pregabalin"
   ],
   "group": "pain",
   "use": [
    "Болісна діабетична полінейропатія або нейропатичний біль після травми спинного мозку. Межу титрування визначають показання й кліренс креатиніну.",
    "Painful diabetic polyneuropathy or neuropathic pain after spinal cord injury. Select the titration ceiling by indication and creatinine clearance."
   ],
   "avoid": [
    "Гіперчутливість, попередній ангіонабряк на препарат. З опіоїдами або седативними підвищений ризик дихальних розладів.",
    "Avoid in hypersensitivity or prior pregabalin angioedema. Opioids and sedatives increase the risk of respiratory compromise."
   ],
   "organ": [
    "Основне виведення нирками, мінімальний печінковий метаболізм. При CrCl <60 мл/хв скоригуйте добову дозу за таблицею 2. Після гемодіалізу передбачена додаткова доза.",
    "Renal elimination, minimal hepatic metabolism. For CrCl <60 mL/min adjust total daily dose per Table 2. A supplementary dose is required after haemodialysis."
   ],
   "watch": [
    "Контролюйте запаморочення, падіння, набряки та збільшення маси. Скасовуйте поступово за ≥1 тиждень.",
    "Monitor dizziness, falls, oedema and weight gain. Taper over ≥1 week."
   ],
   "forms": [
    "Капсули або розчин негайного вивільнення.",
    "Immediate-release capsules or oral solution."
   ],
   "refs": [
    [
     "DailyMed · Lyrica §§2.3, 2.7–2.8 (Table 2), 5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d4734e7d-5079-455e-8ff5-8f4539c998a9"
    ]
   ],
   "doses": [
    {
     "for": [
      "Ушкодження спинного мозку, CrCl ≥60 мл/хв",
      "Spinal cord injury, CrCl ≥60 mL/min"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Почніть із 75 мг двічі на добу. За потреби протягом 1 тижня підвищте до 150 мг двічі. Лише після 2–3 тижнів на цій дозі за недостатнього ефекту й доброї переносності — до 300 мг двічі на добу, максимум 600 мг/добу.",
      "Start at 75 mg twice daily. If needed, within 1 week increase to 150 mg twice daily. Only after 2–3 weeks at that dose, if inadequate and well tolerated, increase to at most 300 mg twice daily, maximum 600 mg/day."
     ],
     "ref": 0
    },
    {
     "for": [
      "Діабетична полінейропатія · CrCl ≥60 мл/хв",
      "Diabetic polyneuropathy · CrCl ≥60 mL/min"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Почніть із 50 мг тричі на добу. Залежно від ефекту й переносности впродовж 1 тижня можна підвищити до 100 мг тричі на добу. Максимум 300 мг/добу для цього показання.",
      "Start 50 mg three times daily. Based on response and tolerance, may increase within 1 week to 100 mg three times daily. Maximum 300 mg/day for this indication."
     ],
     "ref": 0,
     "protocols": [
      "dmpain"
     ]
    },
    {
     "for": [
      "Діабетична полінейропатія · стабільний CrCl від 30 до <60 мл/хв",
      "Diabetic polyneuropathy · stable CrCl 30 to <60 mL/min"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Почніть із 25 мг тричі на добу. За потреби й доброї переносности підвищте до 50 мг тричі на добу. Максимум 150 мг/добу. При CrCl <30 мл/хв або діалізі цієї схеми не застосовуйте.",
      "Start 25 mg three times daily. If needed and tolerated, titrate to 50 mg three times daily. Maximum 150 mg/day. Do not use this regimen for CrCl <30 mL/min or dialysis."
     ],
     "ref": 0,
     "protocols": [
      "dmpain"
     ]
    }
   ]
  },
  {
   "id": "duloxetine",
   "name": [
    "Дулоксетин",
    "Duloxetine"
   ],
   "group": "pain",
   "use": [
    "Болісна діабетична полінейропатія або хронічний м’язово-скелетний біль, зокрема при гонартрозі. Перед початком виключіть супутнє застосування інгібіторів МАО.",
    "Painful diabetic polyneuropathy or chronic musculoskeletal pain including knee osteoarthritis. Exclude concurrent MAO inhibitors before initiation."
   ],
   "avoid": [
    "Не починайте з інгібіторами МАО чи лінезолідом. З трамадолом можливий серотоніновий синдром, з НПЗП вищий ризик кровотечі.",
    "Do not initiate with MAO inhibitors or linezolid. Tramadol can precipitate serotonin syndrome, NSAIDs increase bleeding risk."
   ],
   "organ": [
    "Уникайте при ШКФ <30 мл/хв, хронічній хворобі печінки, цирозі чи значному вживанні алкоголю.",
    "Avoid if GFR <30 mL/min, with chronic liver disease, cirrhosis or substantial alcohol use."
   ],
   "watch": [
    "Контролюйте тиск, ортостаз, зміни настрою й падіння. У разі жовтяниці припиніть. Планове скасування поступове.",
    "Monitor blood pressure, orthostasis, mood and falls. Stop for jaundice. Taper for planned withdrawal."
   ],
   "forms": [
    "Кишковорозчинні капсули. Призначайте цілими без подрібнення.",
    "Delayed-release capsules. Administer intact without crushing."
   ],
   "refs": [
    [
     "DailyMed · Cymbalta §§2.3, 2.5–2.7, 4–5",
     "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00acd9e9-b26a-4626-949e-112ecd2f27e6"
    ]
   ],
   "doses": [
    {
     "for": [
      "Хронічний м’язово-скелетний біль",
      "Chronic musculoskeletal pain"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "30 мг раз на добу впродовж 1 тижня, далі 60 мг раз на добу. Для цього показання не перевищуйте 60 мг/добу.",
      "30 mg once daily for 1 week, then 60 mg once daily. Do not exceed 60 mg/day for this indication."
     ],
     "ref": 0
    },
    {
     "for": [
      "Діабетична полінейропатія · ШКФ ≥30 мл/хв",
      "Diabetic polyneuropathy · GFR ≥30 mL/min"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "60 мг раз на добу. При зниженій функції нирок чи ризику непереносности почніть із меншої дози й поступово підвищте до 60 мг/добу. Вищі дози не дають додаткової користи. Контролюйте глікемію.",
      "60 mg once daily. In renal impairment or if tolerability is a concern, start lower and titrate gradually to 60 mg/day. Higher doses offer no added benefit. Monitor glycaemia."
     ],
     "ref": 0,
     "protocols": [
      "dmpain"
     ]
    }
   ]
  },
  {
   "id": "amitriptyline",
   "name": [
    "Амітриптилін",
    "Amitriptyline"
   ],
   "group": "pain",
   "use": [
    "Хронічний нейропатичний біль у дорослих, зокрема при діабетичній полінейропатії. Перед титруванням оцініть серцеву провідність і ризик ортостатичної гіпотензії.",
    "Chronic neuropathic pain in adults including diabetic polyneuropathy. Assess cardiac conduction and orthostatic risk before titration."
   ],
   "avoid": [
    "Протипоказаний після недавнього інфаркту, при блокаді серця, аритміях, коронарній недостатності та разом з інгібіторами МАО. Трамадол підвищує ризик судом.",
    "Contraindicated after recent myocardial infarction, with heart block, arrhythmias, coronary insufficiency or MAO inhibitors. Tramadol increases seizure risk."
   ],
   "organ": [
    "При нирковій недостатності зазвичай зберігають дозу. При ураженні печінки титруйте обережно, при тяжкому не застосовуйте.",
    "Usual dosing is possible in renal impairment. Titrate cautiously in liver disease, avoid if severe."
   ],
   "watch": [
    "Перевірте ризик подовження QT, затримку сечі, ортостаз і падіння. Ефект оцінюйте через 2–4 тижні. Передозування загрожує аритміями.",
    "Assess QT risk, urinary retention, orthostasis and falls. Review effect after 2–4 weeks. Overdose can cause serious arrhythmias."
   ],
   "forms": [
    "Таблетки для приймання ввечері.",
    "Oral tablets taken in the evening."
   ],
   "refs": [
    [
     "Amitriptyline hydrochloride · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/100841/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Нейропатичний біль",
      "Neuropathic pain"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Спочатку 10–25 мг увечері. За переносністю збільшуйте на 10–25 мг кожні 3–7 днів. Звичайна доза 25–75 мг/добу, не більше 75 мг за один прийом.",
      "Start 10–25 mg in the evening. If tolerated, increase by 10–25 mg every 3–7 days. Usual dose 25–75 mg/day, maximum 75 mg per dose."
     ],
     "ref": 0,
     "protocols": [
      "dmpain"
     ]
    }
   ]
  },
  {
   "id": "baclofen",
   "name": [
    "Баклофен",
    "Baclofen"
   ],
   "group": "pain",
   "use": [
    "Болісна спастичність спінального походження. Перед титруванням з’ясуйте, чи використовує пацієнт підвищений тонус для опори й переміщення. Схема не стосується локального спазму при артралгії.",
    "Painful spasticity of spinal origin. Establish whether tone assists standing and transfers before titration. This regimen excludes local spasm associated with arthralgia."
   ],
   "avoid": [
    "Гіперчутливість. Алкоголь, опіоїди та седативні посилюють пригнічення ЦНС. Оцініть, чи допомагає тонус підтримувати рівновагу.",
    "Avoid in hypersensitivity. Alcohol, opioids and sedatives increase CNS depression. Check whether tone supports balance."
   ],
   "organ": [
    "Виводиться переважно нирками. При їх дисфункції перегляньте дозу до першого прийому. Стандартна схема нижче для збереженої функції нирок.",
    "Excreted mainly by the kidney. Review dose before the first administration in renal dysfunction. Standard regimen below assumes preserved kidney function."
   ],
   "watch": [
    "Оцініть силу, пересаджування та ходу. При сонливості чи слабкості не збільшуйте дозу. Різке скасування може спричинити галюцинації та судоми.",
    "Assess strength, transfers and gait. Do not escalate with weakness or drowsiness. Abrupt withdrawal can cause hallucinations and seizures."
   ],
   "forms": [
    "Таблетки. Ця схема лише для перорального введення.",
    "Tablets. Oral regimen only."
   ],
   "refs": [
    [
     "DailyMed · Baclofen · Dosage and administration, precautions",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c17527be-661d-42f5-b6f6-56a681ba7870"
    ]
   ],
   "doses": [
    {
     "for": [
      "Спастичність спінального походження",
      "Spasticity of spinal origin"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Почніть із 5 мг тричі на добу. Якщо потрібно й добре переноситься, кожні 3 дні підвищуйте разову дозу до 10, потім 15, далі 20 мг тричі на добу. Залиште найменшу ефективну дозу. Максимум 80 мг/добу у 4 прийоми.",
      "Start 5 mg three times daily. If needed and tolerated increase each dose every 3 days to 10, then 15, then 20 mg three times daily. Keep the lowest effective dose. Maximum 80 mg/day in 4 doses."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "cefazolin",
   "name": [
    "Цефазолін",
    "Cefazolin"
   ],
   "group": "antibiotics",
   "use": [
    "Антибіотикопрофілактика при відкритих переломах і остеосинтезі з покриттям MSSA та стрептококів. Розрізняйте першу дозу після травми й передопераційну дозу. Для лікування інфекції, спричиненої MSSA, застосовуйте окрему схему.",
    "Prophylaxis in open fractures and operative fixation targeting MSSA and streptococci. Distinguish the initial trauma dose from pre-incision dosing. Use a separate treatment regimen for MSSA infection."
   ],
   "avoid": [
    "Алергія на цефазолін. Перевірте тяжкі сповільнені реакції на β-лактами. Уникайте пробенециду.",
    "Cefazolin allergy. Check for severe delayed β-lactam reactions. Avoid probenecid."
   ],
   "organ": [
    "При нирковій недостатності перегляньте повторні дози. Кумуляція може спричинити судоми.",
    "Review repeat doses in renal impairment. Accumulation may precipitate seizures."
   ],
   "watch": [
    "При відкритому переломі введіть негайно. Перед операцією звірте час останньої дози, щоб уникнути дублювання.",
    "Give promptly in an open fracture. Verify the last dose before surgery to avoid duplication."
   ],
   "forms": [
    "Внутрішньовенно. Для малої дози доберіть форму, що дозволяє точне відмірювання.",
    "IV. Use a presentation allowing accurate measurement of small doses."
   ],
   "refs": [
    [
     "ASHP/IDSA/SIS/SHEA · Antimicrobial prophylaxis in surgery, tables 1–2",
     "https://www.ashp.org/-/media/assets/policy-guidelines/docs/therapeutic-guidelines/therapeutic-guidelines-antimicrobial-prophylaxis-surgery.ashx#page=3"
    ],
    [
     "UTHealth Houston · Orthopedic trauma, open fracture types I–II",
     "https://med.uth.edu/ortho/orthopedic-trauma-guideline-repository/orthopedic-trauma-open-fracture-antibiotic-guidelines/"
    ],
    [
     "Children’s Minnesota · Open fracture prophylaxis, p. 1",
     "https://www.childrensmn.org/references/CDS/recommendations-for-open-fracture-antibiotic-prophylaxis.pdf"
    ],
    [
     "Children’s Minnesota · Surgical prophylaxis, tables 2–3",
     "https://www.childrensmn.org/references/CDS/comprehensive-surgical-prophylaxis-guideline-external.pdf#page=12"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric acute osteomyelitis",
     "https://idmp.ucsf.edu/content/osteomyelitis"
    ],
    [
     "PIDS/IDSA · Pediatric osteomyelitis, table 5 and recommendations IX–X",
     "https://www.idsociety.org/practice-guideline/bone-and-joint-infections---osteomyelitis/"
    ],
    [
     "DailyMed · Cefazolin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d91a8d13-99a0-4d87-88dc-71cbd37922b4"
    ],
    [
     "UCSF · Non-vertebral osteomyelitis, targeted MSSA therapy and bone sampling",
     "https://idmp.ucsf.edu/content/non-vertebral-osteomyelitis"
    ],
    [
     "IWGDF/IDSA · Table 5, duration by site and surgical findings",
     "https://academic.oup.com/view-large/461312701"
    ],
    [
     "UCSF · Cefazolin, complicated Gram-positive infection by creatinine clearance",
     "https://idmp.ucsf.edu/content/cefazolin"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ],
    [
     "IDSA · SSTI, tables 2 and 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ],
    [
     "IDSA · Prosthetic joint infection, table 2",
     "https://academic.oup.com/cid/article/56/1/1/419472"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Відкритий перелом I–II · маса <120 кг",
      "Type I–II open fracture · weight <120 kg"
     ],
     "dose": [
      "2 г негайно, далі кожні 8 год, усього 3 дози. За більшої маси дотримуйтеся локального протоколу травми.",
      "2 g immediately, then every 8 h for 3 doses in total. For higher weights use the local trauma protocol."
     ],
     "ref": 1,
     "protocols": [
      "open-fracture"
     ],
     "limits": {
      "underKg": 120
     }
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Відкритий перелом I–II без зовнішнього забруднення · від 3 міс.",
      "Type I–II open fracture without external contamination · from 3 months"
     ],
     "dose": [
      "30 мг/кг кожні 8 год, до 2000 мг за раз. Протягом 24 год. Почніть негайно.",
      "30 mg/kg every 8 h, up to 2000 mg per dose. For 24 h. Start immediately."
     ],
     "ref": 2,
     "calc": {
      "per": 30,
      "unit": "mg",
      "cap": 2000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     },
     "protocols": [
      "open-fracture"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Остеосинтез · профілактика",
      "Fracture fixation · prophylaxis"
     ],
     "dose": [
      "2 г або 3 г при масі ≥120 кг. Почніть протягом 60 хв до розрізу. Якщо операція триває й функція нирок нормальна, повторіть через 4 год від початку дози.",
      "2 g, or 3 g at ≥120 kg. Start within 60 min before incision. Repeat after 4 h from dose initiation if surgery continues and renal function is normal."
     ],
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 216,
      "maxMonths": 1560,
      "minKg": 40,
      "maxKg": 250,
      "bands": [
       [
        40,
        119.999,
        2000
       ],
       [
        120,
        250,
        3000
       ]
      ],
      "interval": 0
     },
     "protocols": [
      "surgical-prophylaxis"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Остеосинтез · від 1 міс., постменструальний вік ≥44 тиж., маса <120 кг",
      "Fixation · ≥1 month, postmenstrual age ≥44 weeks, weight <120 kg"
     ],
     "dose": [
      "30 мг/кг, до 2000 мг, протягом 60 хв до розрізу. При тривалій операції повторіть через 4 год за нормальної функції нирок.",
      "30 mg/kg up to 2000 mg within 60 min before incision. Redose after 4 h during prolonged surgery with normal renal function."
     ],
     "ref": 3,
     "calc": {
      "per": 30,
      "unit": "mg",
      "cap": 2000,
      "minKg": 2,
      "maxKg": 119.9,
      "minMonths": 1,
      "maxMonths": 216
     }
    },
    {
     "age": "neonate",
     "route": "IV",
     "for": [
      "Перед операцією · новонароджені з постменструальним віком <44 тиж.",
      "Preoperative dose · neonates <44 weeks postmenstrual age"
     ],
     "dose": [
      "30 мг/кг протягом 60 хв до розрізу. За потреби повторіть через 4 год з неонатологом. Лише після підтвердження зрілості й функції нирок.",
      "30 mg/kg within 60 min before incision. If needed, redose at 4 h with neonatology. Confirm maturity and renal function first."
     ],
     "ref": 3,
     "manual": "single"
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Ускладнена інфекція MSSA · CrCl >30 мл/хв",
      "Complicated MSSA infection · CrCl >30 mL/min"
     ],
     "dose": [
      "2 г кожні 8 год. Для глибокої інфекції з нестабільною гемодинамікою узгодьте початкову дозу з інфекціоністом.",
      "2 g every 8 h. Discuss initial dosing for deep infection with haemodynamic instability with infectious diseases."
     ],
     "ref": 5,
     "protocols": [
      "osteomyelitis",
      "pji",
      "septic-joint"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Гострий гематогенний остеомієліт · стабільна дитина від 4 міс. без імплантата й ризику MRSA",
      "Acute haematogenous osteomyelitis · stable child from 4 months without hardware or MRSA risk"
     ],
     "dose": [
      "50 мг/кг кожні 8 год, до 2000 мг за раз. Після посівів уточніть лікування. При неускладненій інфекції S. aureus із доброю відповіддю сумарний курс зазвичай 3–4 тижні.",
      "50 mg/kg every 8 h, up to 2000 mg per dose. Refine after cultures. Total treatment usually lasts 3–4 weeks for uncomplicated S. aureus infection responding well."
     ],
     "ref": 6,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": 2000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 4,
      "maxMonths": 216
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Остеомієліт діабетичної стопи · із кістки виділено лише MSSA",
      "Diabetic foot osteomyelitis · MSSA alone isolated from bone"
     ],
     "dose": [
      "При CrCl >30 мл/хв — 2 г в/в кожні 8 год. За лікування без резекції кістки загалом 6 тижнів, включно з пероральним етапом за показаннями. Після резекції звірте краї за протоколом остеомієліту діабетичної стопи.",
      "If CrCl >30 mL/min, give 2 g IV every 8 h. Without bone resection, treat for 6 weeks in total including oral step-down when appropriate. After resection follow margin findings in the diabetic foot osteomyelitis protocol."
     ],
     "ref": 9,
     "protocols": [
      "dfo"
     ],
     "support": [
      11,
      10
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Спондилодисцит, MSSA, збережений кліренс",
      "Vertebral osteomyelitis, MSSA, preserved renal function"
     ],
     "dose": [
      "2 г кожні 8 год в/в. Загальна тривалість активної терапії 6 тижнів за неускладненого перебігу.",
      "2 g every 8 h IV. Total active therapy 6 weeks in uncomplicated disease."
     ],
     "ref": 12,
     "protocols": [
      "native-spine"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Піоміозит MSSA як ускладнена інфекція, CrCl >30 мл/хв поза діалізом",
      "MSSA pyomyositis as complicated infection, CrCl >30 mL/min off dialysis"
     ],
     "dose": [
      "2 г в/в кожні 8 год. Після дренування й за неускладненого перебігу загальний курс 2–3 тижні включно з пероральним етапом за критеріями IDSA.",
      "2 g IV every 8 h. With drainage and uncomplicated disease treat for 2–3 weeks total including oral step-down when IDSA criteria are met."
     ],
     "ref": 11,
     "protocols": [
      "pyomyositis"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "MSSA · початковий етап, нормальна функція нирок",
      "MSSA · induction, normal renal function"
     ],
     "dose": [
      "2 г в/в кожні 8 год до переходу на активну пероральну комбінацію. Оцініть готовність до переходу на 7-му добу.",
      "2 g IV every 8 h until switch to an active oral combination. Assess readiness on day 7."
     ],
     "ref": 14,
     "protocols": [
      "dair-acute"
     ]
    }
   ],
   "keywords": "діабетична стопа цукровий діабет остеомієліт стопи diabetes diabetic foot osteomyelitis DFO MSSA",
   "context": {
    "dfo": {
     "use": [
      "Цільова терапія за виділення MSSA з кістки.",
      "Targeted treatment after isolation of MSSA from bone."
     ],
     "watch": [
      "Звірте посів кістки, стан краю резекції, кліренс креатиніну й час попередньої дози.",
      "Review bone cultures, resection margins, creatinine clearance and last dose timing."
     ]
    },
    "native-spine": {
     "use": [
      "Цільова монотерапія MSSA як альтернатива оксациліну.",
      "Directed MSSA monotherapy as an alternative to oxacillin."
     ],
     "watch": [
      "Серійно перевіряйте формулу крові, функцію нирок і динаміку бактеріємії.",
      "Follow blood counts, renal function and clearance of bacteraemia."
     ]
    },
    "pyomyositis": {
     "use": [
      "Один із варіантів цільової терапії піоміозиту MSSA після дренування.",
      "One option for targeted MSSA pyomyositis therapy following drainage."
     ],
     "watch": [
      "Контролюйте формулу крові, функцію нирок, печінкові проби та елімінацію бактеріємії.",
      "Monitor blood counts, renal function, liver tests and clearance of bacteraemia."
     ],
     "organ": [
      "Для ускладненої інфекції поза діалізом за UCSF при CrCl 10–29 мл/хв застосовують 2 г в/в кожні 12 год, при CrCl <10 мл/хв — 1 г в/в кожні 24 год. За нестабільного кліренсу переглядайте режим щодня.",
      "For complicated infection off dialysis at CrCl 10–29 mL/min UCSF uses 2 g IV every 12 h. At CrCl <10 mL/min use 1 g IV every 24 h. Review daily with unstable clearance."
     ]
    },
    "dair-acute": {
     "use": [
      "Початкове цільове лікування MSSA після DAIR.",
      "Initial targeted MSSA therapy after DAIR."
     ]
    }
   }
  },
  {
   "id": "cefuroxime",
   "name": [
    "Цефуроксим",
    "Cefuroxime"
   ],
   "group": "antibiotics",
   "use": [
    "Кістково-суглобова інфекція з підтвердженою чутливістю, періопераційна профілактика за локальним протоколом. При укусі кисті — у комбінації з метронідазолом.",
    "Susceptible bone or joint infection and protocol-based perioperative prophylaxis. Combine with metronidazole for the hand-bite regimen."
   ],
   "avoid": [
    "Алергія на цефалоспорини. Пробенецид зменшує виведення.",
    "Cephalosporin allergy. Probenecid reduces clearance."
   ],
   "organ": [
    "Лікування дорослих при CrCl 10–20 мл/хв — 750 мг кожні 12 год, <10 мл/хв — 750 мг кожні 24 год. Діаліз потребує окремої схеми. Наведені парентеральні корекції не застосовують до аксетилу. Пероральну схему подано для кліренсу ≥30 мл/хв/1,73 м².",
    "Adult treatment at CrCl 10–20 mL/min uses 750 mg every 12 h, below 10 mL/min 750 mg every 24 h. Use a separate dialysis regimen. These parenteral adjustments do not apply to axetil. The oral schedule requires clearance ≥30 mL/min/1.73 m²."
   ],
   "watch": [
    "Абсцес потребує дренування. При комбінуванні з аміноглікозидом стежте за функцією нирок.",
    "Drain abscesses. Monitor renal function when paired with an aminoglycoside."
   ],
   "forms": [
    "Цефуроксим натрію внутрішньовенно. Аксетил для приймання всередину має інші дози. Окрема пероральна схема стосується лише таблеток аксетилу після їди.",
    "IV cefuroxime sodium. Oral axetil requires separate dosing. The separate oral regimen is for axetil tablets after food only."
   ],
   "refs": [
    [
     "ASHP/IDSA/SIS/SHEA · Antimicrobial prophylaxis in surgery, tables 1–2",
     "https://www.ashp.org/-/media/assets/policy-guidelines/docs/therapeutic-guidelines/therapeutic-guidelines-antimicrobial-prophylaxis-surgery.ashx#page=3"
    ],
    [
     "DailyMed · Cefuroxime · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=07170ee3-1a24-424f-a2a2-00bc92e98f85&type=display"
    ],
    [
     "NICE NG184 · Bites, §§1.1–1.2 and adult Table 1",
     "https://www.nice.org.uk/guidance/ng184/resources/human-and-animal-bites-antimicrobial-prescribing-pdf-66142021681861#page=10"
    ],
    [
     "Cefuroxime · UK SmPC §§4.2–4.5",
     "https://www.medicines.org.uk/emc/product/149/smpc"
    ],
    [
     "CDC · Lyme arthritis, tables 1 and 2",
     "https://www.cdc.gov/lyme/hcp/clinical-care/lyme-arthritis.html"
    ],
    [
     "SmPC · Cefuroxime axetil, administration and renal function",
     "https://www.medicines.org.uk/emc/medicine/22534/spc"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Кістка або суглоб · CrCl >20 мл/хв",
      "Bone or joint · CrCl >20 mL/min"
     ],
     "dose": [
      "1,5 г кожні 8 год. Тривалість і перехід на пероральне лікування визначайте за вогнищем і посівами.",
      "1.5 g every 8 h. Base duration and oral switch on infection site and cultures."
     ],
     "ref": 1
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Профілактика за місцевим протоколом · перед операцією",
      "Prophylaxis when specified locally · preoperative dose"
     ],
     "dose": [
      "1500 мг одноразово протягом 60 хв до розрізу. Якщо операція триває, повторіть через 4 год від початку дози за нормальної функції нирок.",
      "1500 mg once within 60 min before incision. Redose after 4 h from dose initiation if surgery continues and renal function is normal."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Профілактика за місцевим протоколом · від 3 міс.",
      "Prophylaxis when specified locally · from 3 months"
     ],
     "dose": [
      "50 мг/кг, до 1500 мг, одноразово протягом 60 хв до розрізу. За тривалої операції й нормальної функції нирок повторіть через 4 год.",
      "50 mg/kg, up to 1500 mg, once within 60 min before incision. Repeat in 4 h if surgery continues and renal function is normal."
     ],
     "ref": 0,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": 1500,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Укус кисті · з метронідазолом, маса ≥40 кг, CrCl >20 мл/хв",
      "Hand bite · with metronidazole, weight ≥40 kg, CrCl >20 mL/min"
     ],
     "dose": [
      "Цефуроксим 750 мг в/в кожні 8 год плюс метронідазол 500 мг в/в кожні 8 год. До 48 год перегляньте шлях введення. Загалом 3 дні для профілактики або 5 днів для неускладненої інфекції. Тяжка чи глибока інфекція потребує окремої схеми.",
      "Cefuroxime 750 mg IV every 8 h plus metronidazole 500 mg IV every 8 h. Review route by 48 h. Total 3 days for prophylaxis or 5 days for uncomplicated infection. Severe or deep infection requires a separate regimen."
     ],
     "ref": 2,
     "protocols": [
      "bite-hand"
     ],
     "limits": {
      "minKg": 40
     }
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Лайм-артрит · аксетил у таблетках, перший курс",
      "Lyme arthritis · axetil tablets, first course"
     ],
     "dose": [
      "500 мг перорально кожні 12 год протягом 28 діб.",
      "500 mg orally every 12 h for 28 days."
     ],
     "ref": 4,
     "protocols": [
      "lyme-joint"
     ],
     "support": [
      5
     ]
    }
   ],
   "keywords": "укушена рана укус кисті людини кота собаки зуб кулак human cat dog animal bite hand fight bite clenched fist Eikenella Pasteurella",
   "context": {
    "bite-hand": {
     "use": [
      "Укус кисті. В/в альтернатива з метронідазолом, коли амоксицилін із клавуланатом не підходить і цефалоспорин безпечний.",
      "Hand bite. IV alternative with metronidazole when co-amoxiclav is unsuitable and a cephalosporin is safe."
     ],
     "avoid": [
      "Алергія на цефалоспорини або тяжка гіперчутливість до іншого β-лактаму. Уточніть фенотип реакції на пеніциліни. При непридатності цефалоспоринів доберіть альтернативне покриття аеробної й анаеробної флори з інфекціоністом.",
      "Contraindicated in cephalosporin allergy or severe hypersensitivity to another β-lactam. Characterise penicillin reactions. If cephalosporins are unsuitable, select alternative aerobic and anaerobic coverage with infectious diseases input."
     ]
    },
    "lyme-joint": {
     "use": [
      "Лайм-артрит без неврологічних чи кардіальних ускладнень. Один із пероральних варіантів початкового курсу.",
      "Lyme arthritis without neurologic or cardiac involvement. One oral option for the initial course."
     ],
     "forms": [
      "Цефуроксиму аксетил у таблетках після їди. Не замінювати суспензією мг за мг.",
      "Cefuroxime axetil tablets after food. Do not substitute suspension on a mg-for-mg basis."
     ],
     "organ": [
      "Схема для кліренсу креатиніну ≥30 мл/хв/1,73 м². Нижче цього рівня змінюють інтервал за інструкцією аксетилу.",
      "For creatinine clearance ≥30 mL/min/1.73 m². Below this threshold adjust the interval according to the axetil label."
     ],
     "watch": [
      "Оцініть діарею, висип та відповідь суглоба. Врахуйте зниження біодоступности при пригніченні кислотности.",
      "Assess diarrhoea, rash and joint response. Acid suppression may reduce bioavailability."
     ]
    }
   }
  },
  {
   "id": "ceftriaxone",
   "name": [
    "Цефтріаксон",
    "Ceftriaxone"
   ],
   "group": "antibiotics",
   "use": [
    "Чутливі грамнегативні інфекції. Перелом III типу — лише за протоколом розширеної профілактики. При діабетичній інфекції стопи наведено комбінацію з метронідазолом.",
    "Susceptible Gram-negative infection. Type III open fracture only under an extended-spectrum prophylaxis protocol. The diabetic foot regimen includes metronidazole."
   ],
   "avoid": [
    "Уникайте при алергії на цефалоспорини. Протипоказаний недоношеним до постменструального віку 41 тиж., новонародженим із гіпербілірубінемією або потребою у внутрішньовенному кальції.",
    "Avoid in cephalosporin allergy. Contraindicated in premature neonates up to 41 weeks postmenstrual age, and neonates with hyperbilirubinaemia or need for IV calcium."
   ],
   "organ": [
    "Ізольована ниркова недостатність зазвичай не вимагає корекції до 2 г/добу. За поєднаної тяжкої дисфункції печінки й нирок не перевищуйте 2 г/добу.",
    "Isolated renal dysfunction usually needs no adjustment up to 2 g/day. Do not exceed 2 g/day in significant combined hepatic and renal impairment."
   ],
   "watch": [
    "Не змішуйте з розчинами кальцію, зокрема Рінґера. Немає надійного покриття MRSA та Pseudomonas.",
    "Never mix with calcium solutions including Ringer’s. No reliable MRSA or Pseudomonas activity."
   ],
   "forms": [
    "Внутрішньовенно. Розчин із лідокаїном призначений лише для внутрішньом’язового введення.",
    "IV. Lidocaine-containing solutions are for IM use only."
   ],
   "refs": [
    [
     "Brown University Health · Open fractures, tables 3–4",
     "https://www.brownhealth.org/sites/default/files/2026-03/Open-Fracture-Antibiotic-.pdf#page=5"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Ceftriaxone · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c801096-ca61-4b29-a1e1-5f7e7813b191"
    ],
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ],
    [
     "CDC · Disseminated gonococcal infection",
     "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm"
    ],
    [
     "CDC · Lyme arthritis, tables 1 and 2",
     "https://www.cdc.gov/lyme/hcp/clinical-care/lyme-arthritis.html"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Перша доза при відкритому переломі III типу без особливого забруднення",
      "First dose for type III open fracture without special contamination"
     ],
     "dose": [
      "2 г негайно за локальним протоколом. До повторення через 24 год перевірте, чи подальша профілактика показана.",
      "2 g immediately if indicated locally. Check whether further prophylaxis is warranted before any repeat at 24 h."
     ],
     "ref": 0,
     "protocols": [
      "open-fracture"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Чутлива інфекція поза ЦНС · від 3 міс.",
      "Susceptible non-CNS infection · from 3 months"
     ],
     "dose": [
      "50 мг/кг кожні 24 год, до 2000 мг за раз. Курс залежить від вогнища.",
      "50 mg/kg every 24 h, up to 2000 mg per dose. Duration depends on the site."
     ],
     "ref": 2,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": 2000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Помірна або тяжка інфекція діабетичної стопи · разом із метронідазолом",
      "Moderate or severe diabetic foot infection · with metronidazole"
     ],
     "dose": [
      "2 г в/в кожні 24 год плюс метронідазол 500 мг в/в кожні 8 год. За інфекції м’яких тканин курс зазвичай 7–14 днів з урахуванням переходу на пероральну терапію. Схема не охоплює MRSA та Pseudomonas.",
      "2 g IV every 24 h plus metronidazole 500 mg IV every 8 h. Soft tissue treatment usually totals 7–14 days including oral step-down. This pair lacks MRSA and Pseudomonas coverage."
     ],
     "ref": 4,
     "protocols": [
      "dfi"
     ],
     "support": [
      5
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Спондилодисцит, чутливі β-гемолітичні стрептококи",
      "Vertebral osteomyelitis, susceptible beta-haemolytic streptococci"
     ],
     "dose": [
      "2 г кожні 24 год в/в. Загальна тривалість активної терапії 6 тижнів за неускладненого перебігу.",
      "2 g every 24 h IV. Total active therapy 6 weeks in uncomplicated disease."
     ],
     "ref": 6,
     "protocols": [
      "native-spine"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Дисемінована гонококова інфекція з артритом",
      "Disseminated gonococcal infection with arthritis"
     ],
     "dose": [
      "1 г в/в кожні 24 год. Загалом щонайменше 7 діб активної терапії. Для синдрому артриту-дерматиту умови переходу на пероральний препарат наведено в протоколі.",
      "1 g IV every 24 h. At least 7 days of active therapy in total. See protocol for oral switch criteria in arthritis–dermatitis syndrome."
     ],
     "ref": 7,
     "protocols": [
      "gonococcal-joint"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Лайм-артрит · мінімальна відповідь після перорального курсу",
      "Lyme arthritis · minimal response after oral therapy"
     ],
     "dose": [
      "2 г в/в кожні 24 год протягом 14–28 діб. До призначення повторно виключіть піогенну інфекцію.",
      "2 g IV every 24 h for 14–28 days. Reassess for pyogenic infection before starting."
     ],
     "ref": 8,
     "protocols": [
      "lyme-joint"
     ]
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI",
   "context": {
    "dfi": {
     "use": [
      "Складова комбінованої схеми з метронідазолом.",
      "Part of a combination regimen with metronidazole."
     ]
    },
    "native-spine": {
     "use": [
      "Цільова альтернатива пеніциліну G при стрептококовій інфекції.",
      "Directed alternative to penicillin G for streptococcal infection."
     ]
    },
    "gonococcal-joint": {
     "use": [
      "Артрит без ознак гонококового ендокардиту або менінгіту.",
      "Arthritis without evidence of gonococcal endocarditis or meningitis."
     ]
    },
    "lyme-joint": {
     "use": [
      "Виражений персистуючий випіт після повного перорального курсу при Лайм-артриті.",
      "Persistent substantial effusion after a full oral course for Lyme arthritis."
     ]
    }
   }
  },
  {
   "id": "cefotaxime",
   "name": [
    "Цефотаксим",
    "Cefotaxime"
   ],
   "group": "antibiotics",
   "use": [
    "Кістково-суглобова інфекція або інфекція м’яких тканин, спричинена чутливим збудником. За ризику MRSA потрібне окреме покриття.",
    "Bone, joint or soft-tissue infection due to susceptible organisms. Provide separate MRSA coverage when indicated."
   ],
   "avoid": [
    "Алергія на цефалоспорини. Пробенецид підвищує експозицію.",
    "Cephalosporin allergy. Probenecid increases exposure."
   ],
   "organ": [
    "При CrCl <20 мл/хв/1,73 м² інструкція радить удвічі зменшити дозу. Перевірте стабільність функції нирок.",
    "At CrCl <20 mL/min/1.73 m² the label suggests halving the dose. Verify stable renal function."
   ],
   "watch": [
    "Уникайте швидкого введення в центральний катетер через ризик аритмії. Стежте за свідомістю.",
    "Avoid rapid central-line injection because of arrhythmia risk. Monitor mental status."
   ],
   "forms": [
    "Внутрішньовенна інфузія. Концентрат із аптечної упаковки потребує додаткового розведення.",
    "IV infusion. Pharmacy bulk concentrate requires further dilution."
   ],
   "refs": [
    [
     "DailyMed · Cefotaxime · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef1a6dc6-bc3d-4f09-8f92-7ff328f56561"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Помірна або тяжка інфекція",
      "Moderate to severe infection"
     ],
     "dose": [
      "1–2 г кожні 8 год залежно від тяжкості та чутливості. Загальна межа для дорослого 12 г/добу.",
      "1–2 g every 8 h by severity and susceptibility. Overall adult ceiling 12 g/day."
     ],
     "ref": 0
    },
    {
     "age": "neonate",
     "route": "IV",
     "for": [
      "Новонароджені · за погодженням з неонатологом",
      "Neonatal treatment · confirm with neonatology"
     ],
     "dose": [
      "50 мг/кг за раз. У перший тиждень кожні 12 год, на 2–4-му тижнях кожні 8 год. Перевірте постнатальний вік у днях.",
      "50 mg/kg per dose. Every 12 h in the first week and in weeks 2–4 every 8 h. Verify postnatal age in days."
     ],
     "ref": 0,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": null,
      "minKg": 1.5,
      "maxKg": 6,
      "minMonths": 0,
      "maxMonths": 1,
      "minDays": 0,
      "maxDays": 27,
      "neonatal": true
     }
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Від 1 міс. до 12 років, маса <50 кг",
      "Age 1 month to 12 years, weight <50 kg"
     ],
     "dose": [
      "50–180 мг/кг ЗА ДОБУ в 4–6 рівних дозах. Діапазон залежить від тяжкості. Від 50 кг застосовуйте дорослу схему.",
      "50–180 mg/kg PER DAY in 4–6 equal doses according to severity. At ≥50 kg use the adult regimen."
     ],
     "ref": 0,
     "manual": "daily",
     "limits": {
      "minMonths": 1,
      "beforeMonths": 156,
      "underKg": 50
     }
    }
   ]
  },
  {
   "id": "cefepime",
   "name": [
    "Цефепім",
    "Cefepime"
   ],
   "group": "antibiotics",
   "use": [
    "Тяжка грамнегативна інфекція, зокрема спричинена чутливою P. aeruginosa. За полімікробної етіології визначте потребу в додатковому покритті анаеробів.",
    "Severe Gram-negative infection including susceptible P. aeruginosa. Assess the need for additional anaerobic therapy in polymicrobial infection."
   ],
   "avoid": [
    "Негайна тяжка реакція на β-лактами. Аміноглікозиди підвищують ризик нефро- й ототоксичності.",
    "Severe immediate β-lactam hypersensitivity. Aminoglycosides increase nephrotoxicity and ototoxicity."
   ],
   "organ": [
    "Для наведеної тяжкої інфекції у дорослих без діалізу при CrCl 30–60 мл/хв — 2 г кожні 12 год, 10–29 — 2 г кожні 24 год, <10 — 1 г кожні 24 год.",
    "For this severe infection in adults off dialysis, CrCl 30–60 mL/min requires 2 g every 12 h, 10–29 requires 2 g every 24 h, <10 requires 1 g every 24 h."
   ],
   "watch": [
    "Сплутаність свідомості, міоклонус або судоми можуть означати нейротоксичність. Припиніть введення й терміново перевірте кліренс.",
    "Confusion, myoclonus or seizures may indicate neurotoxicity. Stop and urgently reassess clearance."
   ],
   "forms": [
    "Внутрішньовенна інфузія приблизно за 30 хв.",
    "IV infusion over approximately 30 min."
   ],
   "refs": [
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "UCSF · Neonatal antimicrobial dosing, PMA <45 weeks",
     "https://idmp.ucsf.edu/neonatal-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Cefepime · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=57517a0e-ec1b-4605-a7cc-7e3801158ec9"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Тяжка інфекція P. aeruginosa · CrCl >60 мл/хв",
      "Severe P. aeruginosa infection · CrCl >60 mL/min"
     ],
     "dose": [
      "2 г кожні 8 год короткою інфузією. Уточніть спектр і тривалість за посівами та вогнищем.",
      "2 g every 8 h by short infusion. Refine therapy and duration to culture results and source."
     ],
     "ref": 0,
     "protocols": [
      "osteomyelitis",
      "fri"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Тяжка грамнегативна інфекція · від 3 міс., нормальна функція нирок",
      "Severe Gram-negative infection · from 3 months with normal renal function"
     ],
     "dose": [
      "50 мг/кг кожні 8 год, до 2000 мг за раз.",
      "50 mg/kg every 8 h, up to 2000 mg per dose."
     ],
     "ref": 1,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": 2000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "neonate",
     "route": "IV",
     "for": [
      "До 28 днів включно й постменструальний вік <45 тиж.",
      "Through day 28 and postmenstrual age <45 weeks"
     ],
     "dose": [
      "50 мг/кг кожні 12 год при нормальній для віку функції нирок. Підтвердьте з неонатологом.",
      "50 mg/kg every 12 h with normal renal function for age. Confirm with neonatology."
     ],
     "ref": 2,
     "manual": "single"
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Спондилодисцит, чутлива P. aeruginosa, CrCl >60 мл/хв",
      "Vertebral osteomyelitis, susceptible P. aeruginosa, CrCl >60 mL/min"
     ],
     "dose": [
      "2 г кожні 8 год в/в. Загальна тривалість активної терапії 6 тижнів за неускладненого перебігу.",
      "2 g every 8 h IV. Total active therapy 6 weeks in uncomplicated disease."
     ],
     "ref": 4,
     "protocols": [
      "native-spine"
     ]
    }
   ],
   "context": {
    "native-spine": {
     "use": [
      "Цільова терапія чутливої P. aeruginosa. Перевірте кліренс перед першою дозою.",
      "Directed therapy for susceptible P. aeruginosa. Check clearance before the first dose."
     ]
    }
   }
  },
  {
   "id": "cephalexin",
   "name": [
    "Цефалексин",
    "Cephalexin"
   ],
   "group": "antibiotics",
   "use": [
    "Неускладнений негнійний целюліт без абсцесу. Пероральний етап терапії остеомієліту, спричиненого чутливим MSSA, за відповідною педіатричною схемою.",
    "Uncomplicated nonpurulent cellulitis without abscess. Oral step-down for susceptible MSSA osteomyelitis under the paediatric regimen."
   ],
   "avoid": [
    "Алергія на цефалоспорини. Метформін може накопичуватися, стежте за глікемією.",
    "Cephalosporin allergy. Metformin exposure may increase, monitor glucose."
   ],
   "organ": [
    "Від 15 років при CrCl 30–59 мл/хв межа 1 г/добу за інструкцією. При нижчому кліренсі перегляньте інтервал.",
    "From age 15 with CrCl 30–59 mL/min the label limits treatment to 1 g/day. Reassess interval at lower clearance."
   ],
   "watch": [
    "Обведіть межу еритеми. При прогресуванні шукайте абсцес, глибоку інфекцію або резистентність.",
    "Mark the erythema border. If it spreads, assess for abscess, deeper infection or resistance."
   ],
   "forms": [
    "Всередину, капсули 500 мг. Для дітей перевірте концентрацію суспензії.",
    "Oral, 500 mg capsules. Verify suspension strength for children."
   ],
   "refs": [
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric skin and soft-tissue infections",
     "https://idmp.ucsf.edu/guidelines-empiric-therapy-categories/skin-and-soft-tissue-infections"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "IDSA · Skin and soft tissue infections, cellulitis and bite wounds",
     "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    ],
    [
     "PIDS/IDSA · Pediatric osteomyelitis, table 5 and recommendations IX–X",
     "https://www.idsociety.org/practice-guideline/bone-and-joint-infections---osteomyelitis/"
    ],
    [
     "DailyMed · Cephalexin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2506895d-f3e0-4be9-95cb-7a6fd44de46d"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Неускладнений негнійний целюліт · CrCl ≥60 мл/хв",
      "Uncomplicated nonpurulent cellulitis · CrCl ≥60 mL/min"
     ],
     "dose": [
      "500 мг кожні 6 год. За настановою IDSA — 5 днів при поліпшенні, за відсутності відповіді повторний огляд.",
      "500 mg every 6 h. IDSA recommends 5 days if improving, with reassessment for nonresponse."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Неускладнений целюліт без абсцесу · від 1 року",
      "Uncomplicated cellulitis without abscess · from age 1 year"
     ],
     "dose": [
      "25 мг/кг кожні 8 год, до 500 мг за раз. 5 днів за клінічного поліпшення.",
      "25 mg/kg every 8 h, up to 500 mg per dose. For 5 days if improving."
     ],
     "ref": 1,
     "calc": {
      "per": 25,
      "unit": "mg",
      "cap": 500,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 216
     }
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Остеомієліт MSSA · перехід на пероральне лікування від 1 року",
      "MSSA osteomyelitis · oral step-down from age 1 year"
     ],
     "dose": [
      "50 мг/кг кожні 8 год, до 1000 мг за раз. Схема UCSF. Для неускладненої гострої гематогенної інфекції з доброю відповіддю загальний курс зазвичай 3–4 тижні разом із внутрішньовенною фазою.",
      "50 mg/kg every 8 h, up to 1000 mg per dose. UCSF regimen. For uncomplicated acute haematogenous infection responding well, total therapy is usually 3–4 weeks including IV treatment."
     ],
     "ref": 2,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": 1000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 216
     }
    }
   ]
  },
  {
   "id": "amoxicillin",
   "name": [
    "Амоксицилін",
    "Amoxicillin"
   ],
   "group": "antibiotics",
   "use": [
    "Стрептококова інфекція шкіри за підтвердженої чутливости. Монотерапія не забезпечує належного емпіричного покриття при укушених ранах.",
    "Susceptible streptococcal skin infection. Monotherapy provides inadequate empirical coverage for bite wounds."
   ],
   "avoid": [
    "Тяжка реакція на β-лактами. Алопуринол збільшує ризик висипу. Уникайте при інфекційному мононуклеозі.",
    "Severe β-lactam reaction. Allopurinol increases rash risk. Avoid in infectious mononucleosis."
   ],
   "organ": [
    "За ШКФ <30 мл/хв виключіть дозу 875 мг. У немовлят із порушенням функції нирок визначте індивідуальну дозу й інтервал за віком, масою та нирковим кліренсом.",
    "At GFR <30 mL/min exclude the 875 mg dose. For infants with renal impairment individualise dose and interval by age, weight and renal clearance."
   ],
   "watch": [
    "Для підтвердженої інфекції S. pyogenes в інструкції передбачено щонайменше 10 днів.",
    "For confirmed S. pyogenes infection the prescribing information specifies at least 10 days."
   ],
   "forms": [
    "Пероральні суспензії 125, 200, 250 або 400 мг/5 мл. Відміряйте оральним шприцом. Для пероральної схеми при Лайм-артриті також капсули 500 мг.",
    "Oral suspensions 125, 200, 250 or 400 mg/5 mL. Use an oral syringe. Also 500 mg capsules for the oral Lyme arthritis regimen."
   ],
   "refs": [
    [
     "DailyMed · Amoxicillin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b07b5ac4-253e-4c83-91c3-3fdc46e91a0f"
    ],
    [
     "CDC · Lyme arthritis, tables 1 and 2",
     "https://www.cdc.gov/lyme/hcp/clinical-care/lyme-arthritis.html"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Чутлива легка або помірна інфекція шкіри · >40 кг",
      "Mild or moderate susceptible skin infection · >40 kg"
     ],
     "dose": [
      "500 мг кожні 12 год.",
      "500 mg every 12 h."
     ],
     "ref": 0,
     "limits": {
      "overKg": 40
     }
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Чутлива легка або помірна інфекція шкіри · від 3 міс., <40 кг",
      "Mild or moderate susceptible skin infection · from 3 months, <40 kg"
     ],
     "dose": [
      "12,5 мг/кг за раз кожні 12 год, разом 25 мг/кг/добу.",
      "12.5 mg/kg per dose every 12 h, totalling 25 mg/kg/day."
     ],
     "ref": 0,
     "calc": {
      "per": 12.5,
      "unit": "mg",
      "cap": 500,
      "minKg": 3,
      "maxKg": 39.99,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "infant",
     "route": "PO",
     "for": [
      "Вік до 12 тижнів · межа дози",
      "Under 12 weeks · upper limit"
     ],
     "dose": [
      "Максимум 30 мг/кг/добу у 2 рівних дозах кожні 12 год. За підозри на інвазивну інфекцію потрібна невідкладна оцінка в стаціонарі. У віці 2 повних місяців звірте точний вік у тижнях. Від 12 тижнів ця схема непридатна.",
      "Maximum 30 mg/kg/day in 2 equal doses every 12 h. Suspected invasive infection needs urgent hospital assessment. At 2 completed months verify exact age in weeks. This schedule excludes ages from 12 weeks."
     ],
     "ref": 0,
     "manual": "daily",
     "limits": {
      "beforeMonths": 3
     }
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Лайм-артрит · початковий курс, збережена ниркова функція",
      "Lyme arthritis · initial course with preserved renal function"
     ],
     "dose": [
      "500 мг перорально кожні 8 год протягом 28 діб.",
      "500 mg orally every 8 h for 28 days."
     ],
     "ref": 1,
     "protocols": [
      "lyme-joint"
     ]
    }
   ],
   "context": {
    "lyme-joint": {
     "use": [
      "Лайм-артрит без неврологічних чи кардіальних ускладнень. Один із пероральних варіантів початкового курсу.",
      "Lyme arthritis without neurologic or cardiac involvement. One oral option for the initial course."
     ],
     "forms": [
      "Капсули для дорослих. Перевірте дозу однієї капсули.",
      "Adult capsules. Check the strength per capsule."
     ]
    }
   }
  },
  {
   "id": "amoxicillin-clavulanate",
   "name": [
    "Амоксицилін / клавуланат",
    "Amoxicillin / clavulanate"
   ],
   "group": "antibiotics",
   "use": [
    "Профілактика та лікування укушених ран за показаннями, окремі полімікробні інфекції діабетичної стопи. Спектр не охоплює MRSA та P. aeruginosa.",
    "Indicated prophylaxis or treatment of bite wounds and selected polymicrobial diabetic foot infections. No MRSA or P. aeruginosa coverage."
   ],
   "avoid": [
    "Алергія на пеніциліни чи компоненти препарату, тяжка негайна реакція на інші β-лактами або ураження печінки після цієї комбінації. Алопуринол підвищує ризик висипу.",
    "Penicillin or component allergy, severe immediate reaction to another β-lactam or prior hepatic injury with this combination. Allopurinol increases rash risk."
   ],
   "organ": [
    "При CrCl ≤30 мл/хв скоригуйте дозу для конкретної форми. При ШКФ <30 мл/хв уникайте таблеток 875/125 мг. Контролюйте функцію печінки за її порушення.",
    "Adjust each formulation if CrCl ≤30 mL/min. If GFR <30 mL/min, avoid 875/125 mg tablets. Monitor liver tests in hepatic disease."
   ],
   "watch": [
    "Пероральну дозу призначайте на початку їди. При укусі оцініть сухожилкову піхву, суглоб і показання до профілактики правця та сказу.",
    "Schedule oral doses at the start of meals. For bites assess tendon sheath, joint and indications for tetanus and rabies prophylaxis."
   ],
   "forms": [
    "Рахуйте у мг амоксициліну. Перевірте співвідношення компонентів конкретної форми.",
    "Calculate in mg of amoxicillin. Verify the component ratio in the selected formulation."
   ],
   "refs": [
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric bite wounds",
     "https://idmp.ucsf.edu/content/bite-wound"
    ],
    [
     "IDSA · Skin and soft tissue infections, cellulitis and bite wounds",
     "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Amoxicillin / clavulanate · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=80bef3fd-4f6f-4190-8865-9ac46c8947a3"
    ],
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "Co-amoxiclav 500/125 mg tablets · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/6544/smpc"
    ],
    [
     "Co-amoxiclav 1000/200 mg IV · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/8753/smpc"
    ],
    [
     "NICE NG184 · Bites, §§1.1–1.2 and adult Table 1",
     "https://www.nice.org.uk/guidance/ng184/resources/human-and-animal-bites-antimicrobial-prescribing-pdf-66142021681861#page=10"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Профілактика після укусу собаки чи кота високого ризику · CrCl >30 мл/хв",
      "Prevention after a high-risk dog or cat bite · CrCl >30 mL/min"
     ],
     "dose": [
      "875/125 мг кожні 12 год протягом 3–5 днів за IDSA. За наявної інфекції переоцініть глибину та курс.",
      "875/125 mg every 12 h for 3–5 days per IDSA. Established infection requires reassessment of depth and duration."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Укус високого ризику · від 3 міс., розрахунок за амоксициліном",
      "High-risk bite · from 3 months, amoxicillin component"
     ],
     "dose": [
      "22,5 мг амоксициліну/кг кожні 12 год, до 875 мг амоксициліну за раз. Профілактика 3–5 днів. Поверхнева інфекція 7–10 днів за відповіддю. Перевірте межу дози конкретної суспензії.",
      "22.5 mg amoxicillin/kg every 12 h, up to 875 mg amoxicillin per dose. Prophylaxis 3–5 days. Superficial infection 7–10 days according to response. Check product-specific suspension limits."
     ],
     "ref": 1,
     "calc": {
      "per": 22.5,
      "unit": "mg",
      "cap": 875,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216,
      "component": [
       "амоксициліну",
       "amoxicillin"
      ]
     }
    },
    {
     "age": "infant",
     "route": "PO",
     "for": [
      "Лише легка чутлива інфекція, вік від 1 міс. до <12 тижнів · після огляду педіатра",
      "Mild susceptible infection only, age ≥1 month to <12 weeks · after paediatric review"
     ],
     "dose": [
      "15 мг амоксициліну/кг кожні 12 год. Перевірте співвідношення компонентів. При гарячці або системних симптомах негайно скеруйте до стаціонару.",
      "15 mg amoxicillin/kg every 12 h. Check the component ratio. Fever or systemic signs require immediate hospital evaluation."
     ],
     "ref": 3,
     "calc": {
      "per": 15,
      "unit": "mg",
      "cap": null,
      "minKg": 2,
      "maxKg": 8,
      "minMonths": 1,
      "maxMonths": 2,
      "component": [
       "амоксициліну",
       "amoxicillin"
      ]
     }
    },
    {
     "age": "adult",
     "route": "IV/PO",
     "for": [
      "Помірна інфекція діабетичної стопи без остеомієліту · маса ≥40 кг, CrCl >30 мл/хв",
      "Moderate diabetic foot infection without osteomyelitis · weight ≥40 kg, CrCl >30 mL/min"
     ],
     "dose": [
      "500/125 мг перорально кожні 8 год. Якщо потрібна в/в терапія — 1000/200 мг в/в кожні 8 год інфузією за 30–40 хв. До 48 год оцініть перехід на таблетки. Загалом 7–14 днів за клінічною відповіддю, без дублювання форм.",
      "500/125 mg orally every 8 h. If IV therapy is needed, give 1000/200 mg IV every 8 h as a 30–40 min infusion. Review for oral switch by 48 h. Total 7–14 days according to response, without overlapping routes."
     ],
     "ref": 5,
     "protocols": [
      "dfi"
     ],
     "limits": {
      "minKg": 40
     },
     "support": [
      6,
      7,
      8
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Укус кисті · NICE, маса ≥40 кг, CrCl >30 мл/хв",
      "Hand bite · NICE, weight ≥40 kg, CrCl >30 mL/min"
     ],
     "dose": [
      "500/125 мг кожні 8 год. Профілактика за показаннями — 3 дні. Лікування неускладненої інфекції — 5 днів. Не поєднуйте зі схемою IDSA.",
      "500/125 mg every 8 h. Use 3 days for indicated prophylaxis or 5 days to treat uncomplicated infection. Do not combine with the IDSA regimen."
     ],
     "ref": 9,
     "protocols": [
      "bite-hand"
     ],
     "limits": {
      "minKg": 40
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Укус кисті · тяжкий стан або неможливо приймати таблетки, маса ≥40 кг, CrCl >30 мл/хв",
      "Hand bite · severely unwell or unable to take oral therapy, weight ≥40 kg, CrCl >30 mL/min"
     ],
     "dose": [
      "1000/200 мг в/в кожні 8 год. До 48 год оцініть перехід на пероральну форму. Загалом 3 дні для профілактики або 5 днів для неускладненої інфекції. Сепсис чи глибока інфекція потребують невідкладної оцінки контролю джерела й окремої схеми антимікробної терапії.",
      "1000/200 mg IV every 8 h. Assess oral switch by 48 h. Total course 3 days for prophylaxis or 5 days for uncomplicated infection. Sepsis or deep infection requires urgent source control assessment and a separate antimicrobial regimen."
     ],
     "ref": 9,
     "protocols": [
      "bite-hand"
     ],
     "limits": {
      "minKg": 40
     }
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI укушена рана укус кисті людини кота собаки зуб кулак human cat dog animal bite hand fight bite clenched fist Eikenella Pasteurella",
   "context": {
    "dfi": {
     "use": [
      "Варіант для змішаної інфекції. Не діє на MRSA й Pseudomonas.",
      "An option for mixed infection. No MRSA or Pseudomonas coverage."
     ],
     "watch": [
      "Пероральну дозу призначайте на початку їди. Перед переходом на таблетки звірте час останньої в/в дози.",
      "Schedule oral doses at the start of meals. Reconcile the last IV dose before oral step-down."
     ]
    },
    "bite-hand": {
     "use": [
      "Укус кисті. Перший вибір за NICE NG184, якщо антибіотик показаний. Виберіть один шлях введення.",
      "Hand bite. NICE NG184 first choice when an antibiotic is indicated. Use one route at a time."
     ],
     "forms": [
      "Вказано обидва компоненти. Не замінюйте таблетку 500/125 мг двома по 250/125 мг.",
      "Both components are listed. Do not replace a 500/125 mg tablet with two 250/125 mg tablets."
     ],
     "watch": [
      "Таблетки призначайте на початку їди. При ураженні суглоба, кістки чи сухожилкової піхви оцініть показання до оперативної санації та індивідуалізуйте тривалість терапії.",
      "Schedule tablets at the start of a meal. For joint, bone or sheath involvement assess indications for operative source control and individualise treatment duration."
     ]
    }
   }
  },
  {
   "id": "ampicillin-sulbactam",
   "name": [
    "Ампіцилін / сульбактам",
    "Ampicillin / sulbactam"
   ],
   "group": "antibiotics",
   "use": [
    "Інфікована укушена рана з показаннями до в/в антибіотикотерапії. При підозрі на проникнення в суглоб терміново оцініть показання до хірургічної санації.",
    "Infected bite requiring IV therapy. Suspected joint penetration warrants immediate evaluation for operative washout."
   ],
   "avoid": [
    "Тяжка реакція на β-лактами або попередній холестаз від цього препарату.",
    "Severe β-lactam reaction or previous cholestasis from this drug."
   ],
   "organ": [
    "Дорослим без діалізу при CrCl 15–30 мл/хв — 3 г кожні 12 год, <15 — 3 г кожні 24 год. При дисфункції печінки контролюйте її показники.",
    "Adults off dialysis at CrCl 15–30 mL/min use 3 g every 12 h, <15 use 3 g every 24 h. Monitor liver tests in hepatic impairment."
   ],
   "watch": [
    "Аміноглікозиди розводьте й уводьте окремо. Після посіву звузьте спектр.",
    "Prepare and administer aminoglycosides separately. Narrow therapy after cultures."
   ],
   "forms": [
    "Флакон 3 г містить 2 г ампіциліну й 1 г сульбактаму.",
    "Each 3 g vial contains 2 g ampicillin and 1 g sulbactam."
   ],
   "refs": [
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric bite wounds",
     "https://idmp.ucsf.edu/content/bite-wound"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Ampicillin / sulbactam · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d3026cc0-95d8-44cf-be47-b5ebb8fd4568"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Інфікований укус · CrCl >30 мл/хв",
      "Infected bite · CrCl >30 mL/min"
     ],
     "dose": [
      "3 г сумарно кожні 6 год. Оцініть можливість переходу на пероральну терапію після контролю інфекції.",
      "3 g combined every 6 h. Consider oral step-down once infection is controlled."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Інфікований укус · від 1 року, розрахунок за ампіциліном",
      "Infected bite · from age 1 year, ampicillin component"
     ],
     "dose": [
      "50 мг ампіциліну/кг кожні 6 год, до 2000 мг ампіциліну за раз. Типовий загальний курс 7–10 днів за відсутності ураження кістки чи суглоба.",
      "50 mg ampicillin/kg every 6 h, up to 2000 mg ampicillin per dose. Typical total course 7–10 days without bone or joint involvement."
     ],
     "ref": 1,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": 2000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 216,
      "component": [
       "ампіциліну",
       "ampicillin"
      ]
     }
    }
   ]
  },
  {
   "id": "piperacillin-tazobactam",
   "name": [
    "Піперацилін / тазобактам",
    "Piperacillin / tazobactam"
   ],
   "group": "antibiotics",
   "use": [
    "Тяжка полімікробна інфекція м’яких тканин. За підозри на некротизувальну інфекцію — невідкладна хірургічна ревізія й додаткове покриття MRSA.",
    "Severe polymicrobial soft-tissue infection. Suspected necrotising infection requires emergency surgical exploration and additional MRSA coverage."
   ],
   "avoid": [
    "Тяжка алергія на β-лактами. Ванкоміцин у комбінації збільшує ризик гострого ураження нирок.",
    "Severe β-lactam allergy. Concomitant vancomycin increases acute kidney injury risk."
   ],
   "organ": [
    "Перегляньте дозу при зниженні CrCl. Врахуйте натрій у препараті, контролюйте калій.",
    "Review dosing with reduced CrCl. Account for sodium load and monitor potassium."
   ],
   "watch": [
    "Перед зміною тривалості інфузії перевірте інтервал. Окремого метронідазолу для анаеробного покриття зазвичай не потрібно.",
    "Check the interval before changing infusion duration. Additional metronidazole for anaerobic coverage is generally unnecessary."
   ],
   "forms": [
    "4,5 г препарату містять 4 г піперациліну й 0,5 г тазобактаму.",
    "4.5 g combined contains 4 g piperacillin and 0.5 g tazobactam."
   ],
   "refs": [
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric skin and soft-tissue infections",
     "https://idmp.ucsf.edu/guidelines-empiric-therapy-categories/skin-and-soft-tissue-infections"
    ],
    [
     "Children’s Minnesota · Open fracture prophylaxis, p. 1",
     "https://www.childrensmn.org/references/CDS/recommendations-for-open-fracture-antibiotic-prophylaxis.pdf"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Piperacillin / tazobactam · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d56a4cee-865c-4604-a3be-9cae7e06288c"
    ],
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "Piperacillin/tazobactam IV · diabetic foot infection · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/4726/smpc"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Підозра на Pseudomonas · коротка інфузія за ZSFG, CrCl >40 мл/хв",
      "Suspected Pseudomonas · ZSFG short infusion, CrCl >40 mL/min"
     ],
     "dose": [
      "4,5 г сумарно за 30 хв кожні 6 год. Звузьте спектр за посівом.",
      "4.5 g combined over 30 min every 6 h. Narrow based on cultures."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Забруднений відкритий перелом I–II · від 1 року, схема Children’s Minnesota",
      "Contaminated type I–II open fracture · age ≥1 year, Children’s Minnesota protocol"
     ],
     "dose": [
      "80 мг піперациліну/кг кожні 8 год, до 4000 мг піперациліну за раз. Профілактика протягом 24 год лише за цим протоколом.",
      "80 mg piperacillin/kg every 8 h, up to 4000 mg piperacillin per dose. Prophylaxis for 24 h under this protocol only."
     ],
     "ref": 2,
     "calc": {
      "per": 80,
      "unit": "mg",
      "cap": 4000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 216,
      "component": [
       "піперациліну",
       "piperacillin"
      ]
     },
     "protocols": [
      "open-fracture"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Некротизувальна інфекція · від 1 року, схема UCSF",
      "Necrotising infection · age ≥1 year, UCSF regimen"
     ],
     "dose": [
      "100 мг піперациліну/кг кожні 6 год, до 4000 мг піперациліну за раз. Поєднайте з ванкоміцином і кліндаміцином на старті за протоколом UCSF. Перегляньте після операції та посівів.",
      "100 mg piperacillin/kg every 6 h, up to 4000 mg piperacillin per dose. Initially combine with vancomycin and clindamycin per UCSF. Review after surgery and cultures."
     ],
     "ref": 1,
     "calc": {
      "per": 100,
      "unit": "mg",
      "cap": 4000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 216,
      "component": [
       "піперациліну",
       "piperacillin"
      ]
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Помірна або тяжка інфекція діабетичної стопи · імовірна чи доведена Pseudomonas",
      "Moderate or severe diabetic foot infection · suspected or confirmed Pseudomonas"
     ],
     "dose": [
      "При CrCl >40 мл/хв один із варіантів — 4,5 г в/в за 30 хв кожні 8 год. За особливо тяжкого перебігу розгляньте інтервал 6 год. Без остеомієліту зазвичай 7–14 днів сумарно. Звузьте спектр за посівом. Не охоплює MRSA.",
      "If CrCl >40 mL/min, one option is 4.5 g IV over 30 min every 8 h. Consider a 6 h interval in particularly severe disease. Usually 7–14 days in total without osteomyelitis. Narrow when cultures return. No MRSA coverage."
     ],
     "ref": 5,
     "protocols": [
      "dfi"
     ],
     "support": [
      6,
      7
     ]
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI"
  },
  {
   "id": "clindamycin",
   "name": [
    "Кліндаміцин",
    "Clindamycin"
   ],
   "group": "antibiotics",
   "use": [
    "Альтернатива для профілактики при тяжкій алергії на цефалоспорини. При некротизувальній інфекції — компонент комбінованої терапії. Для цільового лікування підтвердьте чутливість.",
    "Alternative prophylaxis for severe cephalosporin allergy. Use as adjunctive therapy in necrotising infection. Confirm susceptibility for definitive treatment."
   ],
   "avoid": [
    "Алергія на лінкозаміди. Підсилює нервово-м’язову блокаду, поінформуйте анестезіолога.",
    "Lincosamide allergy. May potentiate neuromuscular blockade, alert anaesthesia."
   ],
   "organ": [
    "Рутинна ниркова корекція не потрібна. При тяжкій хворобі печінки перевіряйте трансамінази.",
    "No routine renal adjustment. Check transaminases in severe liver disease."
   ],
   "watch": [
    "Високий ризик коліту C. difficile. Перевірте індуковану стійкість D-тестом, якщо стафілокок стійкий до еритроміцину.",
    "High risk of C. difficile colitis. Check inducible resistance by D-test when staphylococci resist erythromycin."
   ],
   "forms": [
    "Внутрішньовенно, 900 мг щонайменше за 30 хв. Не вводьте болюсно.",
    "IV, 900 mg over at least 30 min. Never give as a bolus."
   ],
   "refs": [
    [
     "ASHP/IDSA/SIS/SHEA · Antimicrobial prophylaxis in surgery, tables 1–2",
     "https://www.ashp.org/-/media/assets/policy-guidelines/docs/therapeutic-guidelines/therapeutic-guidelines-antimicrobial-prophylaxis-surgery.ashx#page=3"
    ],
    [
     "Nebraska Medicine · Antibiotic prophylaxis in open fractures, types I–III",
     "https://www.unmc.edu/intmed/_documents/id/asp/surgical-antibiotic-prophylaxis-in-open-fractures-guideline.pdf"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "UCSF · Pediatric skin and soft-tissue infections",
     "https://idmp.ucsf.edu/guidelines-empiric-therapy-categories/skin-and-soft-tissue-infections"
    ],
    [
     "Children’s Minnesota · Surgical prophylaxis, tables 2–3",
     "https://www.childrensmn.org/references/CDS/comprehensive-surgical-prophylaxis-guideline-external.pdf#page=12"
    ],
    [
     "UCSF · Pediatric acute osteomyelitis",
     "https://idmp.ucsf.edu/content/osteomyelitis"
    ],
    [
     "DailyMed · Clindamycin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=44fa506b-90ac-42de-831b-5f3f1a500fc0"
    ],
    [
     "IDSA · SSTI, tables 2 and 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ],
    [
     "IDSA · SSTI, table 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Відкритий перелом I–II · тяжка алергія на цефалоспорини",
      "Type I–II open fracture · severe cephalosporin allergy"
     ],
     "dose": [
      "900 мг негайно, далі кожні 8 год у межах 24 год профілактики.",
      "900 mg promptly and then every 8 h during 24 h of prophylaxis."
     ],
     "ref": 1,
     "protocols": [
      "open-fracture"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Альтернатива при остеосинтезі · перед операцією",
      "Alternative for fracture fixation · preoperative dose"
     ],
     "dose": [
      "900 мг одноразово протягом 60 хв до розрізу. Якщо операція триває, повторіть через 6 год від початку дози за нормальної функції нирок.",
      "900 mg once within 60 min before incision. Redose after 6 h from dose initiation if surgery continues and renal function is normal."
     ],
     "ref": 0,
     "protocols": [
      "surgical-prophylaxis"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Альтернатива при остеосинтезі · від 3 міс.",
      "Alternative for fracture fixation · from 3 months"
     ],
     "dose": [
      "10 мг/кг, до 900 мг, одноразово протягом 60 хв до розрізу. За тривалої операції й нормальної функції нирок повторіть через 6 год.",
      "10 mg/kg, up to 900 mg, once within 60 min before incision. Repeat in 6 h if surgery continues and renal function is normal."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mg",
      "cap": 900,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Некротизувальна інфекція · додаткове лікування",
      "Necrotising infection · adjunct"
     ],
     "dose": [
      "900 мг кожні 8 год у комбінації з іншими антибіотиками. Негайно залучіть хірурга.",
      "900 mg every 8 h with companion antibiotics. Involve surgery immediately."
     ],
     "ref": 2,
     "protocols": [
      "nsti"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Гострий гематогенний остеомієліт · стабільна дитина від 4 міс., тяжка алергія на β-лактами",
      "Acute haematogenous osteomyelitis · stable child from 4 months with high-risk β-lactam allergy"
     ],
     "dose": [
      "13 мг/кг кожні 8 год, до 900 мг за раз. За схемою UCSF для остеомієліту. Підтвердьте чутливість і перегляньте потребу у внутрішньовенній терапії.",
      "13 mg/kg every 8 h, up to 900 mg per dose. UCSF osteomyelitis pathway. Confirm susceptibility and review need for IV therapy."
     ],
     "ref": 6,
     "calc": {
      "per": 13,
      "unit": "mg",
      "cap": 900,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 4,
      "maxMonths": 216
     }
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Некротизувальна інфекція · від 3 міс., додатково",
      "Necrotising infection · from 3 months, adjunct"
     ],
     "dose": [
      "10 мг/кг кожні 8 год, до 900 мг за раз. За схемою UCSF разом із ванкоміцином і піперациліном/тазобактамом. Після поліпшення перегляньте потребу в кліндаміцині.",
      "10 mg/kg every 8 h, up to 900 mg per dose. UCSF combines this with vancomycin and piperacillin/tazobactam. Reassess clindamycin after improvement."
     ],
     "ref": 4,
     "calc": {
      "per": 10,
      "unit": "mg",
      "cap": 900,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Підтверджений GAS-фасціїт, пригнічення синтезу токсинів",
      "Confirmed GAS fasciitis, toxin suppression"
     ],
     "dose": [
      "900 мг в/в за ≥30 хв кожні 8 год разом із бензилпеніциліном. Щодня після ревізії перевіряйте потребу в подальшій комбінації. Критерії завершення всього курсу наведено в протоколі.",
      "900 mg IV over ≥30 min every 8 h with penicillin G. Reassess need for combination daily after exploration. See protocol for overall stopping criteria."
     ],
     "ref": 8,
     "protocols": [
      "gas-fasciitis"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Клостридійний міонекроз · цільова комбінація",
      "Clostridial myonecrosis · directed combination"
     ],
     "dose": [
      "900 мг в/в за ≥30 хв кожні 8 год із пеніциліном G. Щодня оцінюйте потребу після санації за критеріями протоколу.",
      "900 mg IV over ≥30 min every 8 h with penicillin G. Review daily after source control using pathway criteria."
     ],
     "ref": 9,
     "protocols": [
      "clostridial-muscle"
     ]
    }
   ],
   "context": {
    "gas-fasciitis": {
     "use": [
      "Додатковий антитоксиновий засіб при підтвердженій інфекції стрептококом групи A.",
      "Adjunct for toxin suppression in confirmed group A streptococcal infection."
     ]
    },
    "clostridial-muscle": {
     "use": [
      "Підтверджений клостридійний міонекроз. Комбіноване лікування після невідкладної ревізії.",
      "Confirmed clostridial myonecrosis. Combination treatment following emergency exploration."
     ]
    }
   }
  },
  {
   "id": "metronidazole",
   "name": [
    "Метронідазол",
    "Metronidazole"
   ],
   "group": "antibiotics",
   "use": [
    "Додаткове покриття анаеробів при забрудненні ґрунтом або фекаліями, укусах та інфекціях діабетичної стопи. Перевірте спектр супутнього антибіотика, щоб уникнути дублювання.",
    "Adjunctive anaerobic coverage for soil or faecal contamination, bite wounds and diabetic foot infection. Check companion drug spectrum to avoid duplicate coverage."
   ],
   "avoid": [
    "Уникайте протягом 2 тижнів після дисульфіраму. З варфарином перевіряйте МНВ. За інструкцією уникайте алкоголю під час курсу й 3 дні після нього.",
    "Avoid for 2 weeks after disulfiram. Monitor INR with warfarin. The label advises no alcohol during therapy or for 3 days afterwards."
   ],
   "organ": [
    "При Child–Pugh C зменште дозу на 50%. За тяжкої ниркової недостатності перегляньте інтервал.",
    "Reduce dose by 50% in Child–Pugh C. Review interval in severe renal impairment."
   ],
   "watch": [
    "Нова атаксія або парестезії потребують термінового перегляду лікування.",
    "New ataxia or paraesthesia requires urgent reassessment."
   ],
   "forms": [
    "Внутрішньовенно або всередину. Аеробні збудники потребують іншого препарату.",
    "IV or oral. Add separate aerobic coverage."
   ],
   "refs": [
    [
     "Brown University Health · Open fractures, tables 3–4",
     "https://www.brownhealth.org/sites/default/files/2026-03/Open-Fracture-Antibiotic-.pdf#page=5"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Metronidazole · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9ed89bfc-ccf3-4e6c-924f-2a14bf82163f"
    ],
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "NICE NG184 · Bites, §§1.1–1.2 and adult Table 1",
     "https://www.nice.org.uk/guidance/ng184/resources/human-and-animal-bites-antimicrobial-prescribing-pdf-66142021681861#page=10"
    ],
    [
     "Metronidazole · UK SmPC §§4.2–4.5",
     "https://www.medicines.org.uk/emc/product/12817/smpc"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Ґрунт або кал у рані відкритого перелому · додатково, протокол Rhode Island",
      "Open fracture with soil or faecal contamination · adjunct, Rhode Island protocol"
     ],
     "dose": [
      "500 мг кожні 8 год протягом 24 год за відсутності іншого анаеробного покриття.",
      "500 mg every 8 h for 24 h if other anaerobic coverage is absent."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Забруднення ґрунтом або калом · від 3 міс., додатково",
      "Soil or faecal contamination · from 3 months, adjunct"
     ],
     "dose": [
      "10 мг/кг кожні 8 год, до 500 мг за раз. 24 год, якщо схема не покриває анаеробів.",
      "10 mg/kg every 8 h, up to 500 mg per dose. For 24 h if the regimen lacks anaerobic coverage."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mg",
      "cap": 500,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Помірна або тяжка інфекція діабетичної стопи · разом із цефтріаксоном",
      "Moderate or severe diabetic foot infection · with ceftriaxone"
     ],
     "dose": [
      "500 мг в/в кожні 8 год плюс цефтріаксон 2 г в/в кожні 24 год. За інфекції м’яких тканин загалом 7–14 днів з урахуванням переходу на пероральну терапію. Через 48 год перегляньте потребу в анаеробному покритті.",
      "500 mg IV every 8 h plus ceftriaxone 2 g IV every 24 h. Soft tissue treatment usually totals 7–14 days including oral step-down. Review the need for anaerobic coverage at 48 h."
     ],
     "ref": 4,
     "protocols": [
      "dfi"
     ],
     "support": [
      5,
      7
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Укус кисті · лише з доксицикліном у цій пероральній схемі",
      "Hand bite · only with doxycycline in this oral regimen"
     ],
     "dose": [
      "Метронідазол 400 мг кожні 8 год плюс доксициклін 200 мг у перший день, далі 100 мг раз на добу. Обидва препарати на 3 дні для профілактики або 5 днів для неускладненої інфекції. Виключіть вагітність і грудне вигодовування.",
      "Metronidazole 400 mg every 8 h plus doxycycline 200 mg on the first day, then 100 mg once daily. Both drugs for 3 days for prophylaxis or 5 days for uncomplicated infection. Exclude pregnancy and breastfeeding."
     ],
     "ref": 6,
     "protocols": [
      "bite-hand"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Укус кисті · з цефуроксимом, маса ≥40 кг, CrCl >20 мл/хв. Виключіть алергію на цефалоспорини й тяжкі реакції на β-лактами",
      "Hand bite · with cefuroxime, weight ≥40 kg, CrCl >20 mL/min. Exclude cephalosporin allergy and severe β-lactam reactions"
     ],
     "dose": [
      "Цефуроксим 750 мг в/в кожні 8 год плюс метронідазол 500 мг в/в кожні 8 год. До 48 год перегляньте шлях введення. Загалом 3 дні для профілактики або 5 днів для неускладненої інфекції. Тяжка чи глибока інфекція потребує окремої схеми.",
      "Cefuroxime 750 mg IV every 8 h plus metronidazole 500 mg IV every 8 h. Review route by 48 h. Total 3 days for prophylaxis or 5 days for uncomplicated infection. Severe or deep infection requires a separate regimen."
     ],
     "ref": 6,
     "protocols": [
      "bite-hand"
     ],
     "limits": {
      "minKg": 40
     }
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI укушена рана укус кисті людини кота собаки зуб кулак human cat dog animal bite hand fight bite clenched fist Eikenella Pasteurella",
   "context": {
    "dfi": {
     "use": [
      "Анаеробний компонент схеми з цефтріаксоном. Піперацилін із тазобактамом уже діє на анаероби.",
      "Anaerobic component of the ceftriaxone combination. Piperacillin with tazobactam already covers anaerobes."
     ]
    },
    "bite-hand": {
     "use": [
      "Укус кисті. При непридатності амоксициліну з клавуланатом оберіть одну пару препаратів. Метронідазол окремо не забезпечує потрібного спектра.",
      "Hand bite. Choose one pair if co-amoxiclav is unsuitable. Metronidazole alone lacks the required coverage."
     ],
     "avoid": [
      "Алергія на нітроімідазоли, дисульфірам протягом останніх 2 тижнів. З варфарином перевіряйте МНВ. За інструкцією США уникайте алкоголю під час курсу й 3 дні після нього.",
      "Nitroimidazole hypersensitivity or disulfiram within the last 2 weeks. Monitor INR with warfarin. The US label advises avoiding alcohol during treatment and for 3 days afterwards."
     ],
     "watch": [
      "Звірте протипоказання обох препаратів. При вагітності або лактації оцініть безпечність другого компонента разом з інфекціоністом і доберіть альтернативу. Нова атаксія або парестезії потребують негайної оцінки нейротоксичности.",
      "Check exclusions for both drugs. In pregnancy or lactation review companion drug safety and select an alternative with infectious diseases input. New ataxia or paraesthesia warrants immediate assessment for neurotoxicity."
     ]
    }
   }
  },
  {
   "id": "gentamicin",
   "name": [
    "Гентаміцин",
    "Gentamicin"
   ],
   "group": "antibiotics",
   "use": [
    "Чутлива грамнегативна інфекція з моніторингом концентрації та функції нирок. Окрема одноразова схема додаткової періопераційної профілактики за показаннями.",
    "Susceptible Gram-negative infection with therapeutic drug and renal monitoring. Use the separate single-dose regimen for indicated adjunctive perioperative prophylaxis."
   ],
   "avoid": [
    "Уникайте з фуросемідом. Ризик блокади при міастенії. За вагітності оцініть ризик для слуху плода.",
    "Avoid furosemide. Risk of blockade in myasthenia. Consider fetal auditory risk during pregnancy."
   ],
   "organ": [
    "При нестабільній функції нирок не призначайте фіксований інтервал. Перед повторенням перевірте креатинін і рівні препарату.",
    "Avoid a fixed interval in unstable renal function. Review creatinine and drug levels before redosing."
   ],
   "watch": [
    "При шумі у вухах, запамороченні або олігурії негайно переоцініть лікування. При ожирінні потрібна скоригована маса.",
    "Urgently reassess tinnitus, vertigo or oliguria. Obesity requires adjusted weight."
   ],
   "forms": [
    "Внутрішньовенна інфузія. Не змішуйте з β-лактамами.",
    "IV infusion. Do not mix with β-lactams."
   ],
   "refs": [
    [
     "ASHP/IDSA/SIS/SHEA · Antimicrobial prophylaxis in surgery, tables 1–2",
     "https://www.ashp.org/-/media/assets/policy-guidelines/docs/therapeutic-guidelines/therapeutic-guidelines-antimicrobial-prophylaxis-surgery.ashx#page=3"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "UCSF · Neonatal antimicrobial dosing, PMA <45 weeks",
     "https://idmp.ucsf.edu/neonatal-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Gentamicin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=449c9a41-d61e-49fd-b5e3-d76f74b92acf"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Додаткове грамнегативне покриття при операції · лише за показаннями",
      "Additional Gram-negative surgical prophylaxis · only if indicated"
     ],
     "dose": [
      "5 мг/кг одноразово перед операцією. Якщо фактична маса перевищує 120% ідеальної, потрібна скоригована маса. Не повторюйте рутинно.",
      "5 mg/kg once preoperatively. If actual weight exceeds 120% of ideal, use adjusted weight. No routine redosing."
     ],
     "ref": 0,
     "manual": "single"
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Лікування від 3 міс. і постменструального віку ≥52 тиж., без ожиріння",
      "Treatment from 3 months and postmenstrual age ≥52 weeks, without obesity"
     ],
     "dose": [
      "7 мг/кг кожні 24 год, максимум 1000 мг за раз, за нормальної функції нирок. Контролюйте концентрації з фармацевтом.",
      "7 mg/kg every 24 h, maximum 1000 mg per dose, for normal renal function. Monitor levels with pharmacy."
     ],
     "ref": 2,
     "manual": "single",
     "limits": {
      "minMonths": 3
     }
    },
    {
     "age": "neonate",
     "route": "IV",
     "for": [
      "Новонароджені з постменструальним віком від 35 до <45 тиж.",
      "Neonates with postmenstrual age 35 to <45 weeks"
     ],
     "dose": [
      "4 мг/кг кожні 24 год за нормальної функції нирок. При асфіксії чи гіпоксично-ішемічній енцефалопатії потрібен довший інтервал. Контролюйте концентрації.",
      "4 mg/kg every 24 h with normal renal function. Asphyxia or hypoxic-ischaemic encephalopathy requires a longer interval. Monitor levels."
     ],
     "ref": 3,
     "manual": "single"
    }
   ]
  },
  {
   "id": "vancomycin",
   "name": [
    "Ванкоміцин",
    "Vancomycin"
   ],
   "group": "antibiotics",
   "use": [
    "Інвазивна MRSA-інфекція. При носійстві MRSA додайте ванкоміцин до стандартної періопераційної профілактики за локальним протоколом. Розмежовуйте профілактичну дозу та лікувальне титрування за AUC.",
    "Invasive MRSA infection. In MRSA carriers add vancomycin to standard surgical prophylaxis according to protocol. Distinguish prophylactic dosing from AUC-guided treatment."
   ],
   "avoid": [
    "Алергія на ванкоміцин. Поєднання з іншими нефротоксичними засобами збільшує ризик ураження нирок.",
    "Vancomycin allergy. Concomitant nephrotoxins increase kidney injury risk."
   ],
   "organ": [
    "За гострого ураження нирок, діалізу, серцевої дисфункції чи ожиріння потрібен окремий режим. Коригуйте за концентраціями.",
    "Individualise in acute kidney injury, dialysis, cardiac dysfunction or obesity. Adjust by drug levels."
   ],
   "watch": [
    "При інвазивній MRSA-інфекції з MIC 1 мг/л орієнтир AUC₍₂₄₎ 400–600 мг·год/л у перші 24–48 год. Пероральна форма не лікує інфекцію кістки.",
    "For invasive MRSA with MIC 1 mg/L target AUC₍₂₄₎ 400–600 mg·h/L in the first 24–48 h. Oral therapy does not treat bone infection."
   ],
   "forms": [
    "Внутрішньовенно щонайменше за 60 хв, бажано не швидше 10 мг/хв. При почервонінні або гіпотензії зупиніть інфузію й оцініть анафілаксію.",
    "IV over at least 60 min, preferably no faster than 10 mg/min. Stop for flushing or hypotension and assess for anaphylaxis."
   ],
   "refs": [
    [
     "ASHP/IDSA/SIS/SHEA · Antimicrobial prophylaxis in surgery, tables 1–2",
     "https://www.ashp.org/-/media/assets/policy-guidelines/docs/therapeutic-guidelines/therapeutic-guidelines-antimicrobial-prophylaxis-surgery.ashx#page=3"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "ASHP/PIDS/SIDP/IDSA · Vancomycin monitoring for serious MRSA, executive summary",
     "https://www.idsociety.org/practice-guideline/vancomycin/"
    ],
    [
     "Brown University Health · Open fractures, tables 3–4",
     "https://www.brownhealth.org/sites/default/files/2026-03/Open-Fracture-Antibiotic-.pdf#page=5"
    ],
    [
     "ASHP/IDSA · Vancomycin, recommendations 9, 12, 13 and 18",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7358040/"
    ],
    [
     "UCSF · Neonatal antimicrobial dosing, PMA <45 weeks",
     "https://idmp.ucsf.edu/neonatal-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "DailyMed · Vancomycin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=60bee69b-be70-412c-9e83-a24a0a8a5e7b"
    ],
    [
     "ASHP / IDSA 2020 · Vancomycin, paediatric monitoring and dose limits",
     "https://academic.oup.com/ajhp/article/77/11/835/5810200"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Операційна профілактика за носійства MRSA · без ожиріння",
      "Surgical prophylaxis in MRSA carriage · without obesity"
     ],
     "dose": [
      "15 мг/кг одноразово. Почніть у межах 120 хв до розрізу. Завершіть до роздування турнікета, завчасно узгодьте час для великих доз.",
      "15 mg/kg once. Start within 120 min before incision. Finish before tourniquet inflation and plan ahead for larger doses."
     ],
     "ref": 0,
     "calc": {
      "per": 15,
      "unit": "mg",
      "cap": null,
      "minKg": 30,
      "maxKg": 80,
      "minMonths": 216,
      "maxMonths": 1560
     },
     "protocols": [
      "surgical-prophylaxis"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Перша доза при відкритому переломі та MRSA в анамнезі за останні 12 міс.",
      "Initial open fracture dose with documented MRSA within 12 months"
     ],
     "dose": [
      "Додайте 15 мг/кг одноразово за протоколом Rhode Island. Подальше дозування узгодьте з клінічним фармацевтом. Не дублюйте передопераційну дозу.",
      "Add 15 mg/kg once under the Rhode Island protocol. Have clinical pharmacy guide further doses. Avoid duplicating the preoperative dose."
     ],
     "ref": 3,
     "calc": {
      "per": 15,
      "unit": "mg",
      "cap": null,
      "minKg": 30,
      "maxKg": 100,
      "minMonths": 216,
      "maxMonths": 1560
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Тяжка інвазивна інфекція MRSA · нормальна функція нирок, без ожиріння",
      "Serious invasive MRSA · normal renal function without obesity"
     ],
     "dose": [
      "15–20 мг/кг за фактичною масою кожні 8–12 год із раннім контролем AUC. У критичному стані розгляньте початкове навантаження 20–35 мг/кг, до 3000 мг, під інтенсивним моніторингом. Не вводьте дві початкові дози разом.",
      "15–20 mg/kg by actual weight every 8–12 h with early AUC monitoring. In critical illness consider an initial loading dose of 20–35 mg/kg, up to 3000 mg, with close monitoring. Do not stack two initial doses."
     ],
     "ref": 4,
     "protocols": [
      "osteomyelitis",
      "fri",
      "pji",
      "septic-joint",
      "nsti"
     ],
     "manual": "single",
     "support": [
      2
     ]
    },
    {
     "age": "neonate",
     "route": "IV",
     "for": [
      "Початок лікування під наглядом неонатолога · постменструальний вік <45 тиж.",
      "Initial treatment with neonatology oversight · postmenstrual age <45 weeks"
     ],
     "dose": [
      "До 29 тиж. включно — 10 мг/кг, 30–36 тиж. — 12,5 мг/кг, від 37 до <45 тиж. — 15 мг/кг кожні 12 год. Інтервал і наступні дози лише за функцією нирок і концентраціями. У кожному діапазоні це разова доза з початковим інтервалом 12 год за схемою UCSF.",
      "At ≤29 weeks use 10 mg/kg, at 30–36 weeks 12.5 mg/kg and at 37 to <45 weeks 15 mg/kg every 12 h. Verify interval and further doses against renal function and drug levels. In each band the amount is per dose with an initial 12 h interval under the UCSF schedule."
     ],
     "ref": 5,
     "manual": "single"
    },
    {
     "age": "infant",
     "route": "IV",
     "for": [
      "Початкове лікування у віці від 1 до <3 міс. · постменструальний вік 45–52 тиж.",
      "Initial treatment at 1 to <3 months · postmenstrual age 45–52 weeks"
     ],
     "dose": [
      "15 мг/кг кожні 8 год. Тільки при нормальній функції нирок і серця. Підтвердьте наступні дози за моніторингом концентрацій.",
      "15 mg/kg every 8 h. Only with normal renal and cardiac function. Confirm subsequent doses with therapeutic monitoring."
     ],
     "ref": 1,
     "manual": "single",
     "limits": {
      "minMonths": 1,
      "beforeMonths": 3
     }
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Початкове лікування від 3 міс. до <12 років · нормальна функція серця й нирок",
      "Initial treatment from 3 months to <12 years · normal cardiac and renal function"
     ],
     "dose": [
      "17,5 мг/кг кожні 6 год, до 1000 мг за раз. Перевірте з фармацевтом до введення. Звичайна емпірична межа 3600 мг/добу, часто достатньо до 3000 мг/добу. Подальші дози за AUC і функцією нирок.",
      "17.5 mg/kg every 6 h, up to 1000 mg per dose. Verify with pharmacy before administration. Usual empirical ceiling 3600 mg/day, often ≤3000 mg/day suffices. Guide subsequent doses by AUC and renal function."
     ],
     "ref": 1,
     "calc": {
      "per": 17.5,
      "unit": "mg",
      "cap": 1000,
      "minKg": 3,
      "maxKg": 51,
      "minMonths": 3,
      "maxMonths": 144,
      "dayDoses": 4,
      "usualDayMax": 3600
     },
     "support": [
      7
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Початкове лікування від 12 років до <15 років · нормальна функція серця й нирок",
      "Initial treatment from 12 years to <15 years · normal cardiac and renal function"
     ],
     "dose": [
      "15 мг/кг кожні 6 год, до 1000 мг за раз. Перевірте з фармацевтом до введення. Звичайна емпірична межа 3600 мг/добу, часто достатньо до 3000 мг/добу. Подальші дози за AUC і функцією нирок.",
      "15 mg/kg every 6 h, up to 1000 mg per dose. Verify with pharmacy before administration. Usual empirical ceiling 3600 mg/day, often ≤3000 mg/day suffices. Guide subsequent doses by AUC and renal function."
     ],
     "ref": 1,
     "calc": {
      "per": 15,
      "unit": "mg",
      "cap": 1000,
      "minKg": 20,
      "maxKg": 60,
      "minMonths": 144,
      "maxMonths": 180,
      "dayDoses": 4,
      "usualDayMax": 3600
     },
     "support": [
      7
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Початкове лікування від 15 років до <18 років · нормальна функція серця й нирок",
      "Initial treatment from 15 years to <18 years · normal cardiac and renal function"
     ],
     "dose": [
      "15 мг/кг кожні 8 год, до 1000 мг за раз. Перевірте з фармацевтом до введення. Звичайна емпірична межа 3600 мг/добу, часто достатньо до 3000 мг/добу. Подальші дози за AUC і функцією нирок.",
      "15 mg/kg every 8 h, up to 1000 mg per dose. Verify with pharmacy before administration. Usual empirical ceiling 3600 mg/day, often ≤3000 mg/day suffices. Guide subsequent doses by AUC and renal function."
     ],
     "ref": 1,
     "calc": {
      "per": 15,
      "unit": "mg",
      "cap": 1000,
      "minKg": 20,
      "maxKg": 100,
      "minMonths": 180,
      "maxMonths": 216,
      "dayDoses": 3,
      "usualDayMax": 3600
     },
     "support": [
      7
     ]
    }
   ]
  },
  {
   "id": "meropenem",
   "name": [
    "Меропенем",
    "Meropenem"
   ],
   "group": "antibiotics",
   "use": [
    "Ускладнена інфекція шкіри та м’яких тканин за обґрунтованої потреби в карбапенемі. Вибір схеми залежить від імовірности P. aeruginosa і результатів антибіотикограми.",
    "Complicated skin and soft-tissue infection requiring carbapenem therapy. Select regimen by likelihood of P. aeruginosa and susceptibility results."
   ],
   "avoid": [
    "Анафілаксія на β-лактами. Уникайте поєднання з вальпроатом через падіння його концентрації та ризик судом.",
    "β-lactam anaphylaxis. Avoid valproate because of reduced levels and breakthrough seizures."
   ],
   "organ": [
    "Дорослим без діалізу при CrCl 26–50 мл/хв — повна доза кожні 12 год, 10–25 — половина кожні 12 год, <10 — половина кожні 24 год.",
    "Adults off dialysis with CrCl 26–50 mL/min use the full dose every 12 h, 10–25 half every 12 h, <10 half every 24 h."
   ],
   "watch": [
    "При судомах або міоклонусі переоцініть дозу та функцію нирок. Не покриває MRSA.",
    "Reassess dose and renal function for seizures or myoclonus. No MRSA activity."
   ],
   "forms": [
    "Внутрішньовенна інфузія за 15–30 хв для наведених схем.",
    "IV infusion over 15–30 min for these regimens."
   ],
   "refs": [
    [
     "DailyMed · Meropenem · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b0075b72-c3cc-f844-e053-2a95a90a417f"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин · CrCl >50 мл/хв",
      "Complicated soft-tissue infection · CrCl >50 mL/min"
     ],
     "dose": [
      "500 мг кожні 8 год. При P. aeruginosa — 1 г кожні 8 год. Перегляньте за результатом посівів.",
      "500 mg every 8 h. For P. aeruginosa use 1 g every 8 h. Review with cultures."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин без P. aeruginosa · від 3 міс.",
      "Complicated soft-tissue infection without P. aeruginosa · from 3 months"
     ],
     "dose": [
      "10 мг/кг кожні 8 год, до 500 мг за раз. Лише при нормальній функції нирок.",
      "10 mg/kg every 8 h, up to 500 mg per dose. Only with normal renal function."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mg",
      "cap": 500,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин, P. aeruginosa · від 3 міс.",
      "Complicated soft-tissue infection with P. aeruginosa · from 3 months"
     ],
     "dose": [
      "20 мг/кг кожні 8 год, до 1000 мг за раз. Лише при нормальній функції нирок.",
      "20 mg/kg every 8 h, up to 1000 mg per dose. Only with normal renal function."
     ],
     "ref": 0,
     "calc": {
      "per": 20,
      "unit": "mg",
      "cap": 1000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 216
     }
    }
   ]
  },
  {
   "id": "linezolid",
   "name": [
    "Лінезолід",
    "Linezolid"
   ],
   "group": "antibiotics",
   "use": [
    "Ускладнена інфекція м’яких тканин без остеомієліту, спричинена чутливими грампозитивними збудниками, зокрема MRSA. За підозри на грамнегативну коінфекцію додайте активний препарат.",
    "Complicated soft-tissue infection without osteomyelitis caused by susceptible Gram-positive pathogens including MRSA. Add active Gram-negative therapy for suspected coinfection."
   ],
   "avoid": [
    "Протипоказаний під час лікування інгібіторами МАО й 2 тижні після них. Перевірте антидепресанти та серотонінергічні опіоїди через ризик серотонінового синдрому.",
    "Contraindicated during MAOI therapy and for 2 weeks thereafter. Check antidepressants and serotonergic opioids for serotonin syndrome risk."
   ],
   "organ": [
    "Початкова ниркова корекція зазвичай не потрібна. При тяжкій нирковій недостатності вищий ризик тромбоцитопенії.",
    "Routine initial renal adjustment is unnecessary. Severe renal impairment increases thrombocytopenia risk."
   ],
   "watch": [
    "Контролюйте загальний аналіз крові щотижня. Порушення зору або парестезії потребують негайної оцінки.",
    "Check blood counts weekly. Visual changes or paraesthesia require prompt assessment."
   ],
   "forms": [
    "Інфузія за 30–120 хв. При переході на пероральну форму разову дозу зберігають.",
    "Infuse over 30–120 min. Retain the same dose when switching to oral treatment."
   ],
   "refs": [
    [
     "DailyMed · Linezolid · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=217f3ee2-2534-4c32-8e9d-09b6d65df4af"
    ],
    [
     "Perth Children’s Hospital · Linezolid, paediatric dosing",
     "https://www.health.wa.gov.au/~/media/Files/Hospitals/PCH/General-documents/Health-professionals/ChAMP-Monographs/Linezolid.pdf#page=3"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "DailyMed · Linezolid §§1, 2, 5.10, complicated soft tissue infection and hypoglycaemia",
     "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=374af2a7-d994-40bd-a86a-cd9038d0b72c"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин без остеомієліту",
      "Complicated soft-tissue infection without osteomyelitis"
     ],
     "dose": [
      "600 мг кожні 12 год протягом 10–14 днів.",
      "600 mg every 12 h for 10–14 days."
     ],
     "ref": 0,
     "protocols": [
      "nsti"
     ]
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин без остеомієліту · 12–17 років",
      "Complicated soft-tissue infection without osteomyelitis · ages 12–17 years"
     ],
     "dose": [
      "600 мг кожні 12 год протягом 10–14 днів.",
      "600 mg every 12 h for 10–14 days."
     ],
     "ref": 0,
     "limits": {
      "minMonths": 144
     }
    },
    {
     "age": "child",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин без остеомієліту · від 1 міс. до <12 років",
      "Complicated soft-tissue infection without osteomyelitis · ≥1 month to <12 years"
     ],
     "dose": [
      "10 мг/кг кожні 8 год, до 600 мг за раз. За інструкцією 10–14 днів.",
      "10 mg/kg every 8 h, up to 600 mg per dose. Label duration 10–14 days."
     ],
     "ref": 1,
     "calc": {
      "per": 10,
      "unit": "mg",
      "cap": 600,
      "minKg": 2,
      "maxKg": 60,
      "minMonths": 1,
      "maxMonths": 144
     }
    },
    {
     "age": "neonate",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин · недоношені новонароджені, неонатальна схема",
      "Complicated soft-tissue infection · preterm neonatal regimen"
     ],
     "dose": [
      "10 мг/кг кожні 8 год. При народженні до 34 тижнів гестації й віці <7 днів починайте з інтервалу 12 год. Від 7 днів інтервал 8 год. Курс 10–14 днів.",
      "10 mg/kg every 8 h. If born before 34 weeks and aged <7 days, start every 12 h. From day 7 use the 8 h interval. Treat for 10–14 days."
     ],
     "ref": 0,
     "manual": "single"
    },
    {
     "age": "neonate",
     "route": "IV",
     "for": [
      "Ускладнена інфекція м’яких тканин · лише доношені новонароджені, нагляд неонатолога",
      "Complicated soft-tissue infection · term neonates only, neonatologist oversight"
     ],
     "dose": [
      "10 мг/кг кожні 8 год протягом 10–14 днів. Перевірте гестаційний вік до розрахунку.",
      "10 mg/kg every 8 h for 10–14 days. Verify gestational age before calculating."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mg",
      "cap": null,
      "minKg": 1.5,
      "maxKg": 6,
      "minMonths": 0,
      "maxMonths": 1,
      "minDays": 0,
      "maxDays": 27,
      "neonatal": true
     }
    },
    {
     "age": "adult",
     "route": "IV/PO",
     "for": [
      "Інфекція діабетичної стопи без остеомієліту · додаткове покриття MRSA за планом інфекціоніста",
      "Diabetic foot infection without osteomyelitis · adjunctive MRSA coverage in an infectious diseases treatment plan"
     ],
     "dose": [
      "Якщо ванкоміцин і тейкопланін непридатні, 600 мг кожні 12 год в/в або перорально, зазвичай 10–14 днів при підтвердженні MRSA. За тяжкої інфекції почніть в/в. Окремо забезпечте потрібне покриття інших збудників. Контролюйте глікемію.",
      "When neither vancomycin nor teicoplanin is suitable, give 600 mg every 12 h IV or orally, usually 10–14 days for confirmed MRSA. Start IV for severe infection. Cover other likely organisms separately. Monitor glucose."
     ],
     "ref": 3,
     "protocols": [
      "dfi",
      "dfi-mrsa"
     ],
     "support": [
      4,
      5
     ]
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI"
  },
  {
   "id": "ciprofloxacin",
   "name": [
    "Ципрофлоксацин",
    "Ciprofloxacin"
   ],
   "group": "antibiotics",
   "use": [
    "Пероральний етап лікування грамнегативної кістково-суглобової інфекції після санації та підтвердження чутливости збудника. До призначення оцініть ризик тендинопатії.",
    "Oral step-down for Gram-negative bone or joint infection after source control and confirmation of susceptibility. Assess tendon risk before treatment."
   ],
   "avoid": [
    "Протипоказаний із тизанідином. Уникайте при міастенії. Системні стероїди підвищують ризик розриву сухожилка.",
    "Contraindicated with tizanidine. Avoid in myasthenia gravis. Systemic corticosteroids increase tendon rupture risk."
   ],
   "organ": [
    "При CrCl ≤50 мл/хв перегляньте дозу та інтервал. У дітей з порушенням функції нирок потрібен індивідуальний розрахунок.",
    "Review dose and interval at CrCl ≤50 mL/min. Individualise in children with renal impairment."
   ],
   "watch": [
    "При болю в сухожилку припиніть лікування, розвантажте кінцівку й оцініть ушкодження. У дітей застосовуйте лише після оцінки альтернатив.",
    "For tendon pain stop treatment, offload and assess for injury. In children review alternatives first."
   ],
   "forms": [
    "Всередину щонайменше за 2 год до або через 6 год після антацидів, препаратів заліза чи кальцію.",
    "Give orally at least 2 h before or 6 h after antacids, iron or calcium preparations."
   ],
   "refs": [
    [
     "DailyMed · Ciprofloxacin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f818ed31-c746-4171-afdf-57a75434e5f1"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "FRI Consensus Group · Systemic antimicrobial therapy, staphylococci and biofilm",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6903362/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Кістково-суглобова інфекція · CrCl >50 мл/хв",
      "Bone or joint infection · CrCl >50 mL/min"
     ],
     "dose": [
      "500–750 мг кожні 12 год протягом 4–8 тижнів за інструкцією. Для чутливої P. aeruginosa в UCSF застосовують 750 мг. За наявності імплантата курс визначають окремо.",
      "Label regimen 500–750 mg every 12 h for 4–8 weeks. UCSF uses 750 mg for susceptible P. aeruginosa. Implant infections require a separate duration plan."
     ],
     "ref": 0,
     "protocols": [
      "fri"
     ]
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Чутлива грамнегативна інфекція · від 1 року, під наглядом інфекціоніста",
      "Susceptible Gram-negative infection · from age 1 year under infectious diseases supervision"
     ],
     "dose": [
      "15 мг/кг кожні 12 год, до 750 мг за раз. Курс залежить від вогнища та санації.",
      "15 mg/kg every 12 h, up to 750 mg per dose. Duration depends on source and debridement."
     ],
     "ref": 2,
     "calc": {
      "per": 15,
      "unit": "mg",
      "cap": 750,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 216
     }
    }
   ]
  },
  {
   "id": "doxycycline",
   "name": [
    "Доксициклін",
    "Doxycycline"
   ],
   "group": "antibiotics",
   "use": [
    "Додаткове покриття при контакті відкритого перелому з морською чи солонуватою водою за протоколом травми. Окремі схеми при алергії на пеніцилін для укушених ран і легкої інфекції діабетичної стопи.",
    "Protocol-based adjunct after seawater or brackish-water contamination of open fractures. Separate penicillin-allergy regimens cover bite wounds and mild diabetic foot infection."
   ],
   "avoid": [
    "Алергія на тетрацикліни. При вагітності й до 8 років оцініть ризик для зубів і кісток. Залізо й антациди знижують всмоктування.",
    "Tetracycline allergy. Assess dental and skeletal risks in pregnancy and under 8 years. Iron and antacids reduce absorption."
   ],
   "organ": [
    "Ниркова корекція зазвичай не потрібна. За тяжкої хвороби печінки перегляньте супутні препарати.",
    "No routine renal adjustment. Review concomitant drugs in severe liver disease."
   ],
   "watch": [
    "Для зменшення ризику езофагіту передбачте приймання у вертикальному положенні з достатнім об’ємом води. Врахуйте ризик фототоксичности при інтенсивній інсоляції.",
    "Use upright administration with adequate water to reduce oesophagitis risk. Assess phototoxicity risk with intense sun exposure."
   ],
   "forms": [
    "Всередину або внутрішньовенно за наявності відповідної форми.",
    "Oral or IV with the appropriate formulation."
   ],
   "refs": [
    [
     "Brown University Health · Open fractures, tables 3–4",
     "https://www.brownhealth.org/sites/default/files/2026-03/Open-Fracture-Antibiotic-.pdf#page=5"
    ],
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "FRI Consensus Group · Systemic antimicrobial therapy, staphylococci and biofilm",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6903362/"
    ],
    [
     "DailyMed · Doxycycline · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2cffb084-2b25-4e1b-846b-8681de7ea666"
    ],
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "NICE NG184 · Bites, §§1.1–1.2 and adult Table 1",
     "https://www.nice.org.uk/guidance/ng184/resources/human-and-animal-bites-antimicrobial-prescribing-pdf-66142021681861#page=10"
    ],
    [
     "Doxycycline · UK SmPC §§4.2–4.5",
     "https://www.medicines.org.uk/emc/product/13082/smpc"
    ],
    [
     "CDC · Disseminated gonococcal infection",
     "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm"
    ],
    [
     "CDC · HAN 00497",
     "https://www.cdc.gov/han/2023/han00497.html"
    ],
    [
     "CDC · Lyme arthritis, tables 1 and 2",
     "https://www.cdc.gov/lyme/hcp/clinical-care/lyme-arthritis.html"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Відкритий перелом III типу після контакту з морською або солонуватою водою · додатково",
      "Type III open fracture exposed to seawater or brackish water · adjunct"
     ],
     "dose": [
      "100 мг кожні 12 год разом із піперациліном/тазобактамом за протоколом Rhode Island. Негайно узгодьте покриття й тривалість із місцевою службою інфекційного контролю.",
      "100 mg every 12 h with piperacillin/tazobactam under the Rhode Island protocol. Confirm coverage and duration promptly with local infectious diseases specialists."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Відкритий перелом III типу після контакту з морською водою · від 9 років, додатково",
      "Type III open fracture exposed to seawater · from age 9 years, adjunct"
     ],
     "dose": [
      "2,2 мг/кг кожні 12 год, до 100 мг за раз. За протоколом Rhode Island лише разом із піперациліном/тазобактамом, курс узгодьте з інфекціоністом.",
      "2.2 mg/kg every 12 h, up to 100 mg per dose. Rhode Island protocol with piperacillin/tazobactam only. Confirm duration with infectious diseases."
     ],
     "ref": 0,
     "calc": {
      "per": 2.2,
      "unit": "mg",
      "cap": 100,
      "minKg": 12,
      "maxKg": 100,
      "minMonths": 108,
      "maxMonths": 216
     }
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Легка інфекція діабетичної стопи · альтернатива при алергії на пеніциліни поза вагітністю",
      "Mild diabetic foot infection · penicillin allergy, non-pregnant adults"
     ],
     "dose": [
      "200 мг у перший день, далі 100 мг раз на добу з 2-го до 7-го дня включно. Врахуйте чутливість стрептококів.",
      "200 mg on the first day, then 100 mg once daily on days 2–7 inclusive. Check streptococcal susceptibility."
     ],
     "ref": 4,
     "protocols": [
      "dfi"
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Укус кисті · разом із метронідазолом перорально",
      "Hand bite · with oral metronidazole"
     ],
     "dose": [
      "Доксициклін 200 мг у перший день, далі 100 мг раз на добу. Додайте метронідазол 400 мг кожні 8 год від початку. Обидва препарати загалом на 3 дні для профілактики або 5 днів для неускладненої інфекції.",
      "Doxycycline 200 mg on the first day, then 100 mg once daily. Add metronidazole 400 mg every 8 h from the start. Both drugs for 3 days in total for prophylaxis or 5 days for uncomplicated infection."
     ],
     "ref": 6,
     "protocols": [
      "bite-hand"
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Не виключено супутній хламідіоз, вагітність виключено",
      "Chlamydia not excluded, pregnancy excluded"
     ],
     "dose": [
      "100 мг перорально кожні 12 год протягом 7 діб додатково до цефтріаксону.",
      "100 mg orally every 12 h for 7 days in addition to ceftriaxone."
     ],
     "ref": 8,
     "protocols": [
      "gonococcal-joint"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Тяжка інфекція рани Vibrio, початкова терапія",
      "Severe Vibrio wound infection, initial treatment"
     ],
     "dose": [
      "100 мг в/в інфузійно кожні 12 год із цефтазидимом. Загалом 7–14 діб з урахуванням перорального етапу.",
      "100 mg by IV infusion every 12 h with ceftazidime. Total 7–14 days including the oral phase."
     ],
     "ref": 9,
     "protocols": [
      "vibrio-wound"
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Vibrio, стабільний стан і надійне всмоктування",
      "Vibrio, stable with reliable absorption"
     ],
     "dose": [
      "100 мг перорально кожні 12 год замість в/в доксицикліну. Загальна тривалість 7–14 діб, включно з в/в етапом.",
      "100 mg orally every 12 h replacing IV doxycycline. Total 7–14 days including IV therapy."
     ],
     "ref": 9,
     "protocols": [
      "vibrio-wound"
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Лайм-артрит · початковий курс, збережена ниркова функція",
      "Lyme arthritis · initial course with preserved renal function"
     ],
     "dose": [
      "100 мг перорально кожні 12 год протягом 28 діб.",
      "100 mg orally every 12 h for 28 days."
     ],
     "ref": 10,
     "protocols": [
      "lyme-joint"
     ]
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI укушена рана укус кисті людини кота собаки зуб кулак human cat dog animal bite hand fight bite clenched fist Eikenella Pasteurella",
   "context": {
    "dfi": {
     "use": [
      "Пероральна альтернатива при легкій інфекції за чутливости збудника.",
      "Oral alternative for mild infection if the pathogen is susceptible."
     ]
    },
    "bite-hand": {
     "use": [
      "Укус кисті. Пероральна альтернатива за алергії на пеніциліни або непридатности амоксициліну з клавуланатом. Застосовуйте з метронідазолом.",
      "Hand bite. Oral alternative for penicillin allergy or when co-amoxiclav is unsuitable. Use with metronidazole."
     ],
     "avoid": [
      "За наведеною британською інструкцією протипоказаний при вагітності, грудному вигодовуванні й алергії на тетрацикліни. Залізо й антациди знижують всмоктування.",
      "The cited UK product is contraindicated in pregnancy, breastfeeding and tetracycline allergy. Iron and antacids reduce absorption."
     ],
     "forms": [
      "Капсули 100 мг. Призначайте з водою у вертикальному положенні для профілактики езофагіту.",
      "100 mg capsules. Administer upright with water to reduce oesophagitis risk."
     ]
    },
    "gonococcal-joint": {
     "use": [
      "Лікування можливої супутньої C. trachomatis. Для гонококового артриту потрібен цефтріаксон.",
      "Treatment of possible concomitant C. trachomatis. Gonococcal arthritis requires ceftriaxone."
     ]
    },
    "vibrio-wound": {
     "use": [
      "Лікування активної інфекції Vibrio. Застосовуйте один шлях введення за раз.",
      "Treatment of active Vibrio infection. Use one administration route at a time."
     ]
    },
    "lyme-joint": {
     "use": [
      "Лайм-артрит без неврологічних чи кардіальних ускладнень. Один із пероральних варіантів початкового курсу.",
      "Lyme arthritis without neurologic or cardiac involvement. One oral option for the initial course."
     ]
    }
   }
  },
  {
   "id": "rifampicin",
   "name": [
    "Рифампіцин",
    "Rifampicin"
   ],
   "group": "antibiotics",
   "use": [
    "Стафілококова інфекція зі збереженим імплантатом. Приєднуйте до активного антибіотика після санації, видалення дренажів і припинення ексудації з рани за підтвердженої чутливости.",
    "Staphylococcal infection with a retained implant. Add to an active companion after debridement, drain removal and wound sealing once susceptibility is confirmed."
   ],
   "avoid": [
    "При інфекції імплантата обов’язковий активний препарат-партнер. Індукція ферментів послаблює дію варфарину та гормональної контрацепції. Перевірте всі взаємодії.",
    "An active companion is mandatory in implant infection. Enzyme induction reduces warfarin and hormonal contraceptive effects. Check all interactions."
   ],
   "organ": [
    "За наведеної схеми в дорослих ниркова корекція зазвичай не потрібна. При хворобі печінки оцініть користь і ризик та визначте план контролю АЛТ, АСТ і білірубіну.",
    "Adults usually require no renal adjustment with this regimen. In liver disease weigh benefit against hepatotoxicity and define a monitoring plan for ALT, AST and bilirubin."
   ],
   "watch": [
    "Перевірте печінкові проби до початку й при появі симптомів гепатиту. Попередьте про оранжевий колір сечі та сліз.",
    "Check liver tests before treatment and with hepatitis symptoms. Explain orange discolouration of urine and tears."
   ],
   "forms": [
    "Пероральні капсули. Підтвердьте добову суму й дозу другого антибіотика.",
    "Oral capsules. Confirm the daily total and companion antibiotic dose."
   ],
   "refs": [
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "FRI Consensus Group · Systemic antimicrobial therapy, staphylococci and biofilm",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6903362/"
    ],
    [
     "Perth Children’s Hospital · Rifampicin, paediatric dosing",
     "https://www.health.wa.gov.au/~/media/Files/Hospitals/PCH/General%20documents/Health%20professionals/ChAMP%20Monographs/Rifampicin.pdf"
    ],
    [
     "DailyMed · Rifampicin · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b389b1a3-672f-47e3-916c-4a9c044b211b"
    ],
    [
     "Nelson et al. · Periprosthetic joint infection, table 2 (CID)",
     "https://doi.org/10.1093/cid/ciad360"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Чутлива стафілококова інфекція протеза · у комбінації",
      "Susceptible staphylococcal prosthetic infection · combination only"
     ],
     "dose": [
      "300 мг кожні 12 год. Курс залежить від санації, стану імплантата й препарату-партнера.",
      "300 mg every 12 h. Duration depends on debridement, implant management and companion agent."
     ],
     "ref": 0,
     "protocols": [
      "fri",
      "pji"
     ]
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Складна стафілококова інфекція від 4 тижнів · лише в комбінації з іншим активним засобом",
      "Complicated staphylococcal infection from 4 weeks · only with an active companion"
     ],
     "dose": [
      "10–20 мг/кг ЗА ДОБУ в 1–2 приймання, максимум 600 мг/добу. Схему підтверджує дитячий інфекціоніст.",
      "10–20 mg/kg PER DAY in 1–2 doses, maximum 600 mg/day. Confirm with paediatric infectious diseases."
     ],
     "ref": 2,
     "manual": "daily",
     "limits": {
      "minMonths": 1
     }
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Чутливі стафілококи · лише в комбінації",
      "Susceptible staphylococci · combination only"
     ],
     "dose": [
      "300 мг перорально кожні 12 год після контролю вогнища. З активним партнером до завершення загального 12-тижневого курсу за EBJIS. Не починайте як монотерапію.",
      "300 mg orally every 12 h after source control. Continue with an active companion to complete the EBJIS 12-week total course. Never start alone."
     ],
     "ref": 4,
     "protocols": [
      "dair-acute"
     ]
    }
   ]
  },
  {
   "id": "trimethoprim-sulfamethoxazole",
   "name": [
    "Ко-тримоксазол (триметоприм / сульфаметоксазол)",
    "Co-trimoxazole (trimethoprim / sulfamethoxazole)"
   ],
   "group": "antibiotics",
   "use": [
    "Інфекція шкіри та м’яких тканин, спричинена чутливим MRSA. При абсцесі — після дренування за наявности показань до системної терапії. Дозу визначають за триметопримом.",
    "Susceptible MRSA skin and soft-tissue infection. For abscesses use after drainage when systemic therapy is indicated. Base dosing on trimethoprim content."
   ],
   "avoid": [
    "Протипоказаний до 2 міс., при алергії на компоненти та з дофетилідом. Уникайте метотрексату. З варфарином перевіряйте МНВ.",
    "Contraindicated under 2 months, with component allergy or dofetilide. Avoid methotrexate. Monitor INR with warfarin."
   ],
   "organ": [
    "При CrCl ≤30 мл/хв перегляньте дозу. Протипоказаний при тяжкому ураженні печінки або тяжкій нирковій недостатності без можливості моніторингу.",
    "Review dose at CrCl ≤30 mL/min. Contraindicated with marked liver damage or severe renal failure without access to monitoring."
   ],
   "watch": [
    "Контролюйте калій і креатинін, особливо з інгібіторами АПФ. При висипі припиніть приймання й терміново оцініть пацієнта.",
    "Monitor potassium and creatinine, particularly with ACE inhibitors. Stop and urgently assess any rash."
   ],
   "forms": [
    "Розрахунок за триметопримом (TMP). Таблетка DS містить 160 мг TMP і 800 мг сульфаметоксазолу.",
    "Dose by trimethoprim (TMP). One DS tablet contains 160 mg TMP and 800 mg sulfamethoxazole."
   ],
   "refs": [
    [
     "UCSF · Adult antimicrobial dosing, non-dialysis",
     "https://idmp.ucsf.edu/adult-antimicrobial-dosing-non-dialysis"
    ],
    [
     "UCSF · Pediatric skin and soft-tissue infections",
     "https://idmp.ucsf.edu/guidelines-empiric-therapy-categories/skin-and-soft-tissue-infections"
    ],
    [
     "UCSF · Pediatric antimicrobial dosing, >1 month",
     "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
    ],
    [
     "IDSA · Skin and soft tissue infections, cellulitis and bite wounds",
     "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    ],
    [
     "DailyMed · Co-trimoxazole (trimethoprim / sulfamethoxazole) · prescribing information",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5d65f53d-85cb-af86-e063-6294a90a2002"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Шкіра й м’які тканини · CrCl >30 мл/хв",
      "Skin and soft tissue · CrCl >30 mL/min"
     ],
     "dose": [
      "По 1 таблетці DS (160/800 мг) кожні 12 год. Курс за типом інфекції та результатом дренування.",
      "1 DS tablet (160/800 mg) every 12 h. Base duration on infection type and drainage response."
     ],
     "ref": 0
    },
    {
     "age": "child",
     "route": "PO",
     "for": [
      "Нетяжкий абсцес, чутливий MRSA · від 2 міс., за TMP",
      "Non-severe abscess, susceptible MRSA · ≥2 months, TMP component"
     ],
     "dose": [
      "5 мг TMP/кг кожні 12 год, до 160 мг TMP за раз. 5 днів після дренування. Перевірте результат посіву.",
      "5 mg TMP/kg every 12 h, up to 160 mg TMP per dose. For 5 days after drainage. Review culture results."
     ],
     "ref": 1,
     "calc": {
      "per": 5,
      "unit": "mg",
      "cap": 160,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 2,
      "maxMonths": 216,
      "component": [
       "триметоприму",
       "trimethoprim"
      ]
     }
    }
   ]
  },
  {
   "id": "lidocaine",
   "name": [
    "Лідокаїн",
    "Lidocaine"
   ],
   "group": "emergency",
   "use": [
    "Інфільтраційна анестезія перед хірургічною обробкою рани. Оберіть межу дози за наявністю адреналіну в розчині. Використовуйте мінімальну ефективну дозу.",
    "Infiltration for wound debridement. Select the dose ceiling by presence or absence of adrenaline. Use the minimum effective dose."
   ],
   "avoid": [
    "Алергія на амідні анестетики. Токсичність різних місцевих анестетиків підсумовується.",
    "Amide anaesthetic allergy. Toxicity is additive across local anaesthetics."
   ],
   "organ": [
    "При тяжкій хворобі печінки зменште дозу. За ниркової недостатності можуть накопичуватися метаболіти.",
    "Reduce in severe hepatic disease. Metabolites may accumulate in renal failure."
   ],
   "watch": [
    "Вводьте порціями з аспіраційною пробою. Шум у вухах, парестезії губ, судоми або аритмія потребують негайної зупинки та лікування системної токсичності.",
    "Inject incrementally with aspiration. Tinnitus, perioral tingling, seizures or arrhythmia require immediate cessation and treatment for systemic toxicity."
   ],
   "forms": [
    "Інфільтрація. 0,5% = 5 мг/мл, 1% = 10 мг/мл. Звірте наявність адреналіну.",
    "Infiltration. 0.5% = 5 mg/mL, 1% = 10 mg/mL. Check whether adrenaline is present."
   ],
   "refs": [
    [
     "DailyMed · Xylocaine MPF · Maximum recommended dosages, Table 1",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4dd52202-8eef-4136-92dd-ada573b7cf74"
    ],
    [
     "UK SmPC · Lidocaine hydrochloride BP 1% · §4.2",
     "https://www.medicines.org.uk/emc/product/6277/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Без адреналіну, здорові дорослі, Xylocaine США",
      "Plain Xylocaine, healthy adults, US label"
     ],
     "age": "adult",
     "route": "Local",
     "dose": [
      "Разова верхня межа 4,5 мг/кг, щонайбільше 300 мг. Врахуйте всі ділянки введення.",
      "Single ceiling 4.5 mg/kg, up to 300 mg. Count all injection sites."
     ],
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 216,
      "maxMonths": 1560,
      "minKg": 30,
      "maxKg": 200,
      "per": 4.5,
      "cap": 300,
      "ceiling": true
     }
    },
    {
     "for": [
      "З адреналіном, здорові дорослі, Xylocaine США",
      "Xylocaine with adrenaline, healthy adults, US label"
     ],
     "age": "adult",
     "route": "Local",
     "dose": [
      "Разова верхня межа 7 мг/кг, щонайбільше 500 мг. Уникайте при порушенні місцевої перфузії.",
      "Single ceiling 7 mg/kg, up to 500 mg. Avoid in compromised local perfusion."
     ],
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 216,
      "maxMonths": 1560,
      "minKg": 30,
      "maxKg": 200,
      "per": 7,
      "cap": 500,
      "ceiling": true
     }
    },
    {
     "for": [
      "Інфільтрація без адреналіну, BP 1%, Велика Британія",
      "Plain infiltration, BP 1%, UK label"
     ],
     "age": "child",
     "route": "Local",
     "dose": [
      "До 12 років межа 3 мг/кг, інтервал щонайменше 4 год. У 12–17 років межа 4,5 мг/кг, до 200 мг за раз. Немовлятам потрібна окрема оцінка дитячого анестезіолога.",
      "Under 12 years, limit 3 mg/kg at intervals of at least 4 h. Ages 12–17, limit 4.5 mg/kg up to 200 mg per dose. Infants require individual paediatric anaesthesia review."
     ],
     "ref": 1,
     "manual": "single"
    }
   ],
   "keywords": "lignocaine xylocaine"
  },
  {
   "id": "bupivacaine",
   "name": [
    "Бупівакаїн",
    "Bupivacaine"
   ],
   "group": "emergency",
   "use": [
    "Тривала інфільтраційна анестезія. Індивідуалізуйте дозу за васкуляризацією ділянки, супутньою патологією та сумарною експозицією місцевих анестетиків.",
    "Prolonged local infiltration. Individualise dosing by site vascularity, comorbidity and cumulative local anaesthetic exposure."
   ],
   "avoid": [
    "Не застосовуйте для внутрішньовенної реґіонарної анестезії, при алергії на аміди чи для тривалої внутрішньосуглобової інфузії.",
    "Avoid IV regional anaesthesia, amide allergy and continuous intra-articular infusion."
   ],
   "organ": [
    "Зменште дозу при значній дисфункції печінки. При нирковій недостатності контролюйте накопичення.",
    "Reduce in significant hepatic dysfunction. Monitor for accumulation in renal impairment."
   ],
   "watch": [
    "Кардіотоксичність може бути тяжкою. Вводьте дробно з аспірацією, контролюйте ЕКГ. Підготуйте ліпідну емульсію.",
    "Cardiotoxicity can be severe. Inject incrementally with aspiration and ECG monitoring. Have lipid emulsion ready."
   ],
   "forms": [
    "Без адреналіну, 0,25% = 2,5 мг/мл.",
    "Plain, 0.25% = 2.5 mg/mL."
   ],
   "refs": [
    [
     "DailyMed · Marcaine · §2, Table 3",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=67578b56-7540-487e-1fba-481255620e78"
    ],
    [
     "UK SmPC · Bupivacaine 2.5 mg/mL · §4.2",
     "https://www.medicines.org.uk/emc/product/11611/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Місцева інфільтрація, Marcaine США",
      "Local infiltration, US Marcaine"
     ],
     "age": "adult",
     "route": "Local",
     "dose": [
      "До 175 мг за раз без адреналіну. Інтервал щонайменше 3 год, сумарно до 400 мг за 24 год. Для малої маси тіла межу знижуйте.",
      "Up to 175 mg per dose without adrenaline. At least 3 h apart, at most 400 mg in 24 h. Reduce the ceiling at low body weight."
     ],
     "ref": 0
    },
    {
     "for": [
      "Інфільтрація чи мала блокада, 1–12 років, британська інструкція",
      "Infiltration or minor block, ages 1–12, UK label"
     ],
     "age": "child",
     "route": "Local",
     "dose": [
      "0,5–2 мг/кг одноразово. При надмірній масі орієнтуйтеся на ідеальну масу. Схема не охоплює великі нервові блокади.",
      "0.5–2 mg/kg once. Base dosing on ideal weight if overweight. This schedule excludes major nerve blocks."
     ],
     "ref": 1,
     "manual": "single",
     "limits": {
      "minMonths": 12,
      "beforeMonths": 156
     }
    }
   ]
  },
  {
   "id": "ropivacaine",
   "name": [
    "Ропівакаїн",
    "Ropivacaine"
   ],
   "group": "emergency",
   "use": [
    "Післяопераційна аналгезія шляхом інфільтрації або периферичної блокади. Для блокади фасціального простору клубового м’яза в дітей застосовуйте периневральну схему.",
    "Postoperative analgesia by infiltration or peripheral block. Select the perineural regimen for paediatric fascia iliaca block."
   ],
   "avoid": [
    "Алергія на амідні анестетики. Токсичність різних місцевих анестетиків підсумовується.",
    "Amide anaesthetic allergy. Toxicity is additive across local anaesthetics."
   ],
   "organ": [
    "При тяжкій печінковій недостатності зменште повторні дози. Для разової дози при нирковій дисфункції корекція зазвичай не потрібна.",
    "Reduce repeat doses in severe hepatic impairment. A single dose usually needs no renal adjustment."
   ],
   "watch": [
    "Вводьте порціями з аспіраційною пробою. Шум у вухах, парестезії губ, судоми або аритмія потребують негайної зупинки та лікування системної токсичності.",
    "Inject incrementally with aspiration. Tinnitus, perioral tingling, seizures or arrhythmia require immediate cessation and treatment for systemic toxicity."
   ],
   "forms": [
    "0,2% = 2 мг/мл. Не вводьте тривало в суглоб.",
    "0.2% = 2 mg/mL. Avoid continuous intra-articular delivery."
   ],
   "refs": [
    [
     "DailyMed · Naropin · §2, dosage table",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dff4a1e4-4b2a-4a64-b6d8-ea470dee88f7"
    ],
    [
     "UK SmPC · Ropivacaine hydrochloride 2 mg/mL · §4.2",
     "https://www.medicines.org.uk/emc/product/15803/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Інфільтрація",
      "Infiltration"
     ],
     "age": "adult",
     "route": "Local",
     "dose": [
      "Розчин 0,2%, 1–100 мл (2–200 мг) одноразово за розміром поля та станом пацієнта. Обирайте найменшу достатню дозу.",
      "0.2% solution, 1–100 mL (2–200 mg) once according to field size and patient factors. Use the lowest effective dose."
     ],
     "ref": 0
    },
    {
     "for": [
      "Разова периферична блокада, зокрема під клубовою фасцією, 1–12 років, британська інструкція",
      "Single peripheral block including fascia iliaca, ages 1–12, UK label"
     ],
     "age": "child",
     "route": "Perineural",
     "dose": [
      "1–1,5 мг/кг (0,5–0,75 мл/кг розчину 2 мг/мл). При надмірній масі розгляньте ідеальну масу. У тяжкохворих знизьте дозу.",
      "1–1.5 mg/kg (0.5–0.75 mL/kg of 2 mg/mL). Consider ideal weight if overweight. Reduce in severe illness."
     ],
     "ref": 1,
     "manual": "single",
     "limits": {
      "minMonths": 12,
      "beforeMonths": 156
     }
    }
   ]
  },
  {
   "id": "mepivacaine",
   "name": [
    "Мепівакаїн",
    "Mepivacaine"
   ],
   "group": "emergency",
   "use": [
    "Інфільтрація операційного поля або периферична блокада. Наведені дозові межі стосуються інфільтрації. Враховуйте адитивну токсичність інших місцевих анестетиків.",
    "Field infiltration or peripheral nerve block. The dose ceilings shown apply to infiltration. Account for additive toxicity from other local anaesthetics."
   ],
   "avoid": [
    "Алергія на амідні анестетики. Токсичність різних місцевих анестетиків підсумовується.",
    "Amide anaesthetic allergy. Toxicity is additive across local anaesthetics."
   ],
   "organ": [
    "За порушення функції печінки чи нирок обирайте нижчу дозу та стежте за ознаками накопичення.",
    "Use lower doses and monitor for accumulation in hepatic or renal impairment."
   ],
   "watch": [
    "Вводьте порціями з аспіраційною пробою. Шум у вухах, парестезії губ, судоми або аритмія потребують негайної зупинки та лікування системної токсичності.",
    "Inject incrementally with aspiration. Tinnitus, perioral tingling, seizures or arrhythmia require immediate cessation and treatment for systemic toxicity."
   ],
   "forms": [
    "Polocaine-MPF 1% = 10 мг/мл.",
    "Polocaine-MPF 1% = 10 mg/mL."
   ],
   "refs": [
    [
     "DailyMed · Polocaine-MPF · §2.2, Table 2",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a27d0815-ae6b-4a21-a8f5-564c01e83814"
    ]
   ],
   "doses": [
    {
     "for": [
      "Інфільтрація, здоровий дорослий середньої статури без седації",
      "Infiltration in healthy unsedated adults of average size"
     ],
     "age": "adult",
     "route": "Local",
     "dose": [
      "1% до 40 мл (400 мг) за процедуру. За 24 год сумарно до 1000 мг. Зменште при малій масі тіла та старечій крихкості.",
      "1% up to 40 mL (400 mg) per procedure. In 24 h give at most 1000 mg in total. Reduce in low body weight or frailty."
     ],
     "ref": 0
    },
    {
     "for": [
      "Дитяча інфільтрація, межа дози",
      "Paediatric infiltration ceiling"
     ],
     "age": "child",
     "route": "Local",
     "dose": [
      "Інструкція наводить верхню межу 5–6 мг/кг залежно від клінічної оцінки. У віці до 3 років або масі до 13,6 кг застосовуйте концентрацію нижче 2%.",
      "Label ceiling 5–6 mg/kg depending on clinical assessment. In children under 3 years or below 13.6 kg use concentrations below 2%."
     ],
     "ref": 0,
     "manual": "single"
    }
   ]
  },
  {
   "id": "ketamine",
   "name": [
    "Кетамін",
    "Ketamine"
   ],
   "group": "emergency",
   "use": [
    "Дисоціативна седація дітей при репозиції перелому. Вибір між в/в та в/м введенням залежить від наявности венозного доступу. Доросла схема стосується індукції загальної анестезії.",
    "Paediatric dissociative sedation for fracture reduction. Select IV or IM administration by vascular access. The adult regimen is for induction of general anaesthesia."
   ],
   "avoid": [
    "Протипоказаний, якщо підвищення АТ створює серйозну загрозу. У дітей оцініть ризик обструкції, респіраторну інфекцію та попередні проблеми з дихальними шляхами.",
    "Contraindicated if a BP increase poses serious danger. In children assess airway obstruction risk, respiratory infection and prior airway difficulty."
   ],
   "organ": [
    "Врахуйте можливе подовження ефекту при печінковій дисфункції. Повторне застосування пов’язане з гепатобіліарними ускладненнями. Фіксованої ниркової поправки немає.",
    "Allow for prolonged effects in hepatic disease. Recurrent exposure can cause hepatobiliary complications. No fixed renal correction."
   ],
   "watch": [
    "Відстежуйте обструкцію, ларингоспазм та апное під час репозиції й пробудження. Забезпечте моніторинг вентиляції, SpO₂, ЕКГ та АТ. Команда має бути готова негайно розпочати вентиляцію мішком із маскою.",
    "Assess for obstruction, laryngospasm and apnoea during reduction and recovery. Monitor ventilation, SpO₂, ECG and BP. Ensure staff can provide immediate bag-mask ventilation."
   ],
   "forms": [
    "Звіряйте концентрацію флакона перед набором. Будьте готові лікувати ларингоспазм. Опіоїди поглиблюють пригнічення дихання.",
    "Check vial strength before drawing up. Prepare to manage laryngospasm. Opioids increase respiratory depression."
   ],
   "refs": [
    [
     "RCH Melbourne · Ketamine use for procedural sedation · Administration",
     "https://www.rch.org.au/clinicalguide/guideline_index/Ketamine_use_for_procedural_sedation/"
    ],
    [
     "DailyMed · Ketamine hydrochloride · §2.2",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=64a483f2-eb08-4993-84ce-9d8ddc757f2c"
    ]
   ],
   "doses": [
    {
     "for": [
      "Седація, від 1 року. При ожирінні потрібна оцінка ідеальної маси",
      "Sedation from 1 year. Assess ideal weight in obesity"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "1–1,5 мг/кг за 1–2 хв. За потреби додавайте 0,25–0,5 мг/кг кожні 10 хв. За потреби понад 2,5 мг/кг розгляньте припинення процедури. Сумарний максимум 4,5 мг/кг.",
      "1–1.5 mg/kg over 1–2 min. If needed give 0.25–0.5 mg/kg increments every 10 min. Consider stopping the procedure if more than 2.5 mg/kg is needed. Total maximum 4.5 mg/kg."
     ],
     "ref": 0,
     "calc": {
      "unit": "mg",
      "per": 1,
      "perMax": 1.5,
      "cap": null,
      "minMonths": 12,
      "maxMonths": 216,
      "minKg": 7,
      "maxKg": 50,
      "initial": true
     },
     "protocols": [
      "sedation"
     ]
    },
    {
     "for": [
      "Седація без венозного доступу, від 1 року, без ожиріння",
      "Sedation without IV access, from 1 year, no obesity"
     ],
     "age": "child",
     "route": "IM",
     "dose": [
      "Спочатку 4 мг/кг. За недостатньої седації через 10 хв один раз додайте 2 мг/кг. Сумарний максимум 6 мг/кг. Не вводьте цю дозу в/в.",
      "Initially 4 mg/kg. If inadequate after 10 min, give one additional 2 mg/kg dose. Total maximum 6 mg/kg. Never use this dose intravenously."
     ],
     "ref": 0,
     "calc": {
      "per": 4,
      "unit": "mg",
      "cap": null,
      "minKg": 7,
      "maxKg": 50,
      "minMonths": 12,
      "maxMonths": 216,
      "component": [
       "Початкова доза",
       "Initial dose"
      ],
      "initial": true
     }
    },
    {
     "for": [
      "Індукція загальної анестезії",
      "General anaesthesia induction"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "За інструкцією 1–4,5 мг/кг за 60 с, звичайно 2 мг/кг. Дозу індивідуалізуйте за гемодинамікою. Для процедурної седації потрібна окрема схема.",
      "Label range 1–4.5 mg/kg over 60 s, usually 2 mg/kg. Individualise to haemodynamics. Procedural sedation requires a different regimen."
     ],
     "ref": 1,
     "manual": "single"
    }
   ]
  },
  {
   "id": "propofol",
   "name": [
    "Пропофол",
    "Propofol"
   ],
   "group": "emergency",
   "use": [
    "В/в індукція загальної анестезії. При виборі дози врахуйте вік, клас ASA та волемічний статус. Передбачте окремий компонент аналгезії.",
    "IV induction of general anaesthesia. Select dose according to age, ASA class and intravascular volume. Provide separate analgesia."
   ],
   "avoid": [
    "За інструкцією Diprivan протипоказаний при алергії на компоненти чи анафілаксії на яйце або сою в анамнезі. Опіоїди підсилюють апное.",
    "US Diprivan label excludes ingredient allergy or a history of egg or soy anaphylaxis. Opioids potentiate apnoea."
   ],
   "organ": [
    "За гострої печінкової чи ниркової недостатності немає надійної фіксованої поправки. При гіповолемії можливий колапс.",
    "No reliable fixed correction for acute hepatic or renal failure. Hypovolaemia increases the risk of collapse."
   ],
   "watch": [
    "Перед індукцією оцініть гіповолемію. Після болюсу очікуйте можливих апное та гіпотензії. Забезпечте моніторинг вентиляції, SpO₂, ЕКГ та АТ. Команда має бути готова негайно розпочати вентиляцію мішком із маскою.",
    "Assess for hypovolaemia before induction. Anticipate post-bolus apnoea and hypotension. Monitor ventilation, SpO₂, ECG and BP. Ensure staff can provide immediate bag-mask ventilation."
   ],
   "forms": [
    "Емульсія 10 мг/мл, сувора асептика. Вводить окремий фахівець з анестезії. Уникайте швидкого болюса в нестабільних пацієнтів.",
    "10 mg/mL emulsion. Use strict asepsis. A dedicated anaesthesia professional administers the drug. Avoid a rapid bolus in unstable patients."
   ],
   "refs": [
    [
     "DailyMed · Diprivan · §2, Induction of general anesthesia and dosage guidelines",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee0c3437-614d-4631-a061-257f5f60c70b"
    ]
   ],
   "doses": [
    {
     "for": [
      "Індукція, до 65 років, ASA I–II",
      "Induction, under 65, ASA I–II"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "2–2,5 мг/кг, титруйте до втрати свідомості з контролем дихальних шляхів.",
      "2–2.5 mg/kg titrated to induction with airway control."
     ],
     "ref": 0,
     "manual": "single",
     "limits": {
      "beforeMonths": 780
     }
    },
    {
     "for": [
      "Індукція, літні, ослаблені або ASA III–IV",
      "Induction in older, debilitated or ASA III–IV adults"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "1–1,5 мг/кг, повільно титруйте за ефектом. Контролюйте гіпотензію.",
      "1–1.5 mg/kg titrated slowly to effect. Monitor for hypotension."
     ],
     "ref": 0,
     "manual": "single"
    },
    {
     "for": [
      "Індукція, 3–16 років, ASA I–II",
      "Induction, 3–16 years, ASA I–II"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "2,5–3,5 мг/кг, титруйте до індукції. Не застосовуйте цю схему для седації дітей у відділенні інтенсивної терапії.",
      "2.5–3.5 mg/kg titrated to induction. Do not use this schedule for paediatric ICU sedation."
     ],
     "ref": 0,
     "manual": "single",
     "limits": {
      "minMonths": 36,
      "beforeMonths": 204
     }
    }
   ]
  },
  {
   "id": "midazolam",
   "name": [
    "Мідазолам",
    "Midazolam"
   ],
   "group": "emergency",
   "use": [
    "Процедурна седація й антероградна амнезія. Болюча репозиція потребує додаткової аналгезії. За поєднання з опіоїдом зростає ризик гіповентиляції.",
    "Procedural sedation and anterograde amnesia. Painful reduction requires additional analgesia. Opioid coadministration increases hypoventilation risk."
   ],
   "avoid": [
    "Гостра закритокутова глаукома. Опіоїди та інгібітори CYP3A можуть посилити або подовжити седацію.",
    "Acute narrow-angle glaucoma. Opioids and CYP3A inhibitors can intensify or prolong sedation."
   ],
   "organ": [
    "Зменште початкову дозу та подовжте спостереження при цирозі чи нирковій недостатності. Можливе накопичення активного метаболіту.",
    "Reduce initial dose and extend observation in cirrhosis or renal failure. An active metabolite may accumulate."
   ],
   "watch": [
    "Оцініть ефект кожної дози до повторного введення. Опіоїди посилюють пригнічення вентиляції. Забезпечте моніторинг вентиляції, SpO₂, ЕКГ та АТ. Команда має бути готова негайно розпочати вентиляцію мішком із маскою.",
    "Assess each dose before redosing. Opioids amplify ventilatory depression. Monitor ventilation, SpO₂, ECG and BP. Ensure staff can provide immediate bag-mask ventilation."
   ],
   "forms": [
    "Для повільного титрування зручний розчин 1 мг/мл. Зменште дози при поєднанні з опіоїдами. У дітей з ожирінням орієнтуйтеся на ідеальну масу.",
    "1 mg/mL facilitates slow titration. Reduce doses with opioids. Use ideal weight for children with obesity."
   ],
   "refs": [
    [
     "DailyMed · Midazolam injection · Dosage and administration, IV sedation in adults and paediatric patients",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=94e1342b-f597-44c0-b8fc-b753fde04cbe"
    ]
   ],
   "doses": [
    {
     "for": [
      "Седація без премедикації, здорові дорослі до 60 років",
      "Unpremedicated sedation in healthy adults under 60"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Почніть з 1 мг, первинно не більше 2,5 мг за щонайменше 2 хв. Оцініть через щонайменше 2 хв перед кожним додаванням малої дози. Зазвичай достатньо сумарно до 5 мг.",
      "Start at 1 mg, initially no more than 2.5 mg over at least 2 min. Wait at least 2 min before each small increment. Usually no more than 5 mg total is needed."
     ],
     "ref": 0,
     "limits": {
      "beforeMonths": 720
     }
    },
    {
     "for": [
      "Седація, від 60 років або ослаблені",
      "Sedation at 60 years or older or in frailty"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Первинно до 1,5 мг за щонайменше 2 хв. Перед повторним титруванням зачекайте ще щонайменше 2 хв. Зазвичай достатньо сумарно до 3,5 мг.",
      "Initially up to 1.5 mg over at least 2 min. Reassess after at least another 2 min before titrating. Usually no more than 3.5 mg total is needed."
     ],
     "ref": 0
    },
    {
     "for": [
      "Седація, від 6 місяців до 6 років",
      "Sedation, 6 months to under 6 years"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "Спочатку 0,05–0,1 мг/кг за 2–3 хв. Ще через 2–3 хв за потреби титруйте малими порціями. Сумарно до 0,6 мг/кг, звичайно до 6 мг.",
      "Initially 0.05–0.1 mg/kg over 2–3 min. After another 2–3 min titrate in small increments if needed. Total up to 0.6 mg/kg, usually no more than 6 mg."
     ],
     "ref": 0,
     "manual": "single",
     "limits": {
      "minMonths": 6,
      "beforeMonths": 72
     }
    },
    {
     "for": [
      "Седація, від 6 до 12 років",
      "Sedation, 6 to under 12 years"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "Спочатку 0,025–0,05 мг/кг за 2–3 хв. Ще через 2–3 хв за потреби титруйте малими порціями. Сумарно до 0,4 мг/кг, звичайно до 10 мг.",
      "Initially 0.025–0.05 mg/kg over 2–3 min. After another 2–3 min titrate in small increments if needed. Total up to 0.4 mg/kg, usually no more than 10 mg."
     ],
     "ref": 0,
     "manual": "single",
     "limits": {
      "minMonths": 72,
      "beforeMonths": 144
     }
    }
   ]
  },
  {
   "id": "dexmedetomidine",
   "name": [
    "Дексмедетомідин",
    "Dexmedetomidine"
   ],
   "group": "emergency",
   "use": [
    "Процедурна седація. Педіатрична схема стосується неінвазивних досліджень, зокрема МРТ, і не передбачає аналгезії при репозиції.",
    "Procedural sedation. The paediatric regimen covers non-invasive investigations such as MRI and does not provide a fracture reduction analgesia protocol."
   ],
   "avoid": [
    "Ризик брадикардії та гіпотензії при гіповолемії, блокаді провідності чи одночасній дії інших засобів, що сповільнюють пульс.",
    "Bradycardia and hypotension are more likely with hypovolaemia, conduction block or other negative chronotropes."
   ],
   "organ": [
    "Зменште дозу при печінковій недостатності. Тяжка ниркова дисфункція істотно не змінює фармакокінетику.",
    "Reduce in hepatic impairment. Severe renal impairment has little effect on pharmacokinetics."
   ],
   "watch": [
    "Відстежуйте брадикардію та гіпотензію, особливо за гіповолемії. Забезпечте моніторинг вентиляції, SpO₂, ЕКГ та АТ. Команда має бути готова негайно розпочати вентиляцію мішком із маскою.",
    "Monitor for bradycardia and hypotension, especially in hypovolaemia. Monitor ventilation, SpO₂, ECG and BP. Ensure staff can provide immediate bag-mask ventilation."
   ],
   "forms": [
    "Інфузомат, розчин 4 мкг/мл. Концентрат спочатку розведіть. Навантажувальну дозу вводьте інфузійно, уникайте швидкого струминного введення.",
    "Infusion pump with 4 mcg/mL solution. Dilute concentrate first. Infuse the loading dose and avoid a rapid push."
   ],
   "refs": [
    [
     "DailyMed · Precedex · §2.2, procedural sedation and non-invasive procedures",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=548a88c0-afda-427e-75ac-5af0cfa2224c"
    ]
   ],
   "doses": [
    {
     "for": [
      "Процедурна седація",
      "Procedural sedation"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Навантажувальна доза 1 мкг/кг за 10 хв, у віці понад 65 років 0,5 мкг/кг за 10 хв. Далі звичайно 0,6 мкг/кг/год, титруйте в межах 0,2–1 мкг/кг/год під час процедури.",
      "Load 1 mcg/kg over 10 min, or if over 65 years, 0.5 mcg/kg over 10 min. Then usually 0.6 mcg/kg/h, titrated within 0.2–1 mcg/kg/h during the procedure."
     ],
     "ref": 0,
     "manual": "single/mcg"
    },
    {
     "for": [
      "Неінвазивне дослідження, 1 місяць – 17 років",
      "Non-invasive procedure, 1 month through 17 years"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "Від 1 місяця до 2 років навантаження 1,5 мкг/кг, від 2 років 2 мкг/кг. Вводьте за 10 хв. Далі 1,5 мкг/кг/год, титруйте в межах 0,5–1,5 мкг/кг/год на час дослідження.",
      "From 1 month to under 2 years load 1.5 mcg/kg, from age 2 load 2 mcg/kg. Infuse over 10 min. Then 1.5 mcg/kg/h titrated within 0.5–1.5 mcg/kg/h during the procedure."
     ],
     "ref": 0,
     "manual": "single/mcg",
     "limits": {
      "minMonths": 1
     }
    }
   ]
  },
  {
   "id": "etomidate",
   "name": [
    "Етомідат",
    "Etomidate"
   ],
   "group": "emergency",
   "use": [
    "В/в індукція загальної анестезії. Препарат не забезпечує аналгезії. Заздалегідь визначте спосіб підтримання анестезії та знеболення.",
    "IV induction of general anaesthesia without analgesia. Plan maintenance anaesthesia and analgesia before induction."
   ],
   "avoid": [
    "Алергія на етомідат. Уникайте тривалої інфузії через пригнічення синтезу кортизолу. При сепсисі оцініть цей ризик.",
    "Etomidate allergy. Avoid prolonged infusion because of adrenal suppression. Weigh this risk in sepsis."
   ],
   "organ": [
    "При цирозі можливе подовження дії. За ниркової дисфункції та в літніх індивідуалізуйте початкову дозу.",
    "Cirrhosis may prolong action. Individualise the initial dose in renal impairment or older adults."
   ],
   "watch": [
    "Підготуйтеся до апное й міоклоній під час індукції. Забезпечте моніторинг вентиляції, SpO₂, ЕКГ та АТ. Команда має бути готова негайно розпочати вентиляцію мішком із маскою.",
    "Anticipate apnoea and myoclonus during induction. Monitor ventilation, SpO₂, ECG and BP. Ensure staff can provide immediate bag-mask ventilation."
   ],
   "forms": [
    "2 мг/мл. Можливі міоклонії, біль під час ін’єкції та апное.",
    "2 mg/mL. Myoclonus, injection pain and apnoea may occur."
   ],
   "refs": [
    [
     "DailyMed · Amidate · Dosage and administration",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=53522fae-90a1-4e72-b73e-3186aa23e95c"
    ]
   ],
   "doses": [
    {
     "for": [
      "Індукція у дорослих і дітей старше 10 років",
      "Induction in adults and children older than 10 years"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "Звичайно 0,3 мг/кг одноразово за 30–60 с. Дозу обирає анестезіолог у межах 0,2–0,6 мг/кг. Літнім часто потрібна менша доза.",
      "Usually 0.3 mg/kg once over 30–60 s. The anaesthetist selects a dose within 0.2–0.6 mg/kg. Older adults often need less."
     ],
     "ref": 0,
     "manual": "single",
     "limits": {
      "minMonths": 132
     }
    }
   ]
  },
  {
   "id": "rocuronium",
   "name": [
    "Рокуроній",
    "Rocuronium"
   ],
   "group": "emergency",
   "use": [
    "Недеполяризувальна нервово-м’язова блокада для інтубації після індукції анестезії. Розрізняйте планову інтубацію та швидку послідовну індукцію.",
    "Non-depolarising neuromuscular blockade for intubation after induction of anaesthesia. Distinguish routine intubation from rapid sequence induction."
   ],
   "avoid": [
    "Алергія на нервово-м’язові блокатори. Аміноглікозиди, магній та інгаляційні анестетики можуть поглибити блокаду.",
    "Neuromuscular blocker allergy. Aminoglycosides, magnesium and volatile anaesthetics can deepen blockade."
   ],
   "organ": [
    "При хворобі печінки дія подовжується, при нирковій недостатності тривалість менш передбачувана. Наступні дози визначайте за моніторингом.",
    "Hepatic disease prolongs blockade. Renal failure makes duration less predictable. Base redosing on monitoring."
   ],
   "watch": [
    "Перед блокадою забезпечте анестезію, аналгезію й готовність до інтубації та ШВЛ. Підтримуйте анестезію впродовж блокади. Перед екстубацією кількісно підтвердьте відновлення нервово-м’язової передачі.",
    "Establish anaesthesia and analgesia with intubation and ventilation equipment ready before paralysis. Maintain anaesthesia throughout blockade. Confirm neuromuscular recovery quantitatively before extubation."
   ],
   "forms": [
    "10 мг/мл. Параліч не усуває біль або свідомість.",
    "10 mg/mL. Paralysis provides neither pain relief nor unconsciousness."
   ],
   "refs": [
    [
     "DailyMed · Rocuronium bromide · §§2.2–2.3, 2.6, 8.4",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04c9812d-5aa3-4949-ad02-c618028f1bb0"
    ]
   ],
   "doses": [
    {
     "for": [
      "Планова інтубація",
      "Routine intubation"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Початкова доза 0,6 мг/кг фактичної маси, одноразово. Уникайте повторного введення до початку відновлення провідності.",
      "Initial dose 0.6 mg/kg actual weight once. Avoid redosing until evidence of recovery."
     ],
     "ref": 0,
     "calc": {
      "per": 0.6,
      "unit": "mg",
      "cap": null,
      "minKg": 30,
      "maxKg": 200,
      "minMonths": 216,
      "maxMonths": 1560,
      "component": [
       "Початкова доза",
       "Initial dose"
      ]
     }
    },
    {
     "for": [
      "Швидка послідовна індукція",
      "Rapid sequence induction"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "0,6–1,2 мг/кг одноразово залежно від потрібної швидкості початку й тривалості блокади.",
      "0.6–1.2 mg/kg once according to the required onset and duration of blockade."
     ],
     "ref": 0,
     "manual": "single"
    },
    {
     "for": [
      "Планова інтубація в дітей, включно з доношеними новонародженими",
      "Routine paediatric intubation including term neonates"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "Стандартна початкова доза 0,6 мг/кг одноразово. За віком і методом анестезії може бути достатньо 0,45 мг/кг. Ця інструкція не рекомендує швидку послідовну індукцію в дітей.",
      "Standard initial dose 0.6 mg/kg once. Depending on age and anaesthetic technique, 0.45 mg/kg may suffice. This label advises against paediatric rapid sequence induction."
     ],
     "ref": 0,
     "calc": {
      "per": 0.6,
      "unit": "mg",
      "cap": null,
      "minKg": 2.5,
      "maxKg": 100,
      "minMonths": 0,
      "maxMonths": 216,
      "component": [
       "Початкова доза",
       "Initial dose"
      ],
      "neonatal": true
     }
    }
   ]
  },
  {
   "id": "succinylcholine",
   "name": [
    "Суксаметоній (сукцинілхолін)",
    "Suxamethonium (succinylcholine)"
   ],
   "group": "emergency",
   "use": [
    "Коротка деполяризувальна блокада для інтубації. У дітей застосування обмежено екстреним забезпеченням дихальних шляхів.",
    "Brief depolarising block for intubation. Reserve paediatric use for emergency airway control."
   ],
   "avoid": [
    "Протипоказаний після гострої фази тяжких опіків, політравми, поширеної денервації або ураження верхнього мотонейрона, при міопатії чи схильності до злоякісної гіпертермії. Уникайте при гіперкаліємії та рабдоміолізі.",
    "Contraindicated after the acute phase of major burns, multiple trauma, extensive denervation or upper motor neuron injury, and in myopathy or susceptibility to malignant hyperthermia. Avoid with hyperkalaemia or rhabdomyolysis."
   ],
   "organ": [
    "Оцініть калій при нирковій недостатності. Зниження активності холінестерази плазми, зокрема при тяжкій хворобі печінки, подовжує апное.",
    "Assess potassium in renal failure. Reduced plasma cholinesterase activity, including in severe liver disease, prolongs apnoea."
   ],
   "watch": [
    "Забезпечте анестезію та аналгезію до введення. Підготуйте засоби інтубації, ШВЛ і моніторингу нервово-м’язової передачі. При тривалому апное продовжуйте вентиляцію та анестезію до відновлення функції.",
    "Establish anaesthesia and analgesia before dosing. Prepare for intubation, ventilation and neuromuscular monitoring. For prolonged apnoea maintain ventilation and anaesthesia until recovery."
   ],
   "forms": [
    "20 мг/мл. При раптовій зупинці серця в дитини після введення негайно розгляньте гіперкаліємічний рабдоміоліз.",
    "20 mg/mL. Immediately consider hyperkalaemic rhabdomyolysis in a child with sudden arrest after injection."
   ],
   "refs": [
    [
     "DailyMed · Succinylcholine chloride · Boxed warning, §§2.2–2.3, 4–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=efe5a242-5ba0-4b14-844c-206a79850d81"
    ]
   ],
   "doses": [
    {
     "for": [
      "Коротка блокада при інтубації",
      "Brief intubating block"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Звичайно 0,6 мг/кг одноразово, індивідуальний діапазон 0,3–1,1 мг/кг. Повторення підвищує ризик брадикардії.",
      "Usually 0.6 mg/kg once, individual range 0.3–1.1 mg/kg. Repeat doses increase bradycardia risk."
     ],
     "ref": 0,
     "manual": "single"
    },
    {
     "for": [
      "Екстрена інтубація дітей",
      "Emergency paediatric intubation"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "Немовлятам і малим дітям 2 мг/кг, старшим дітям та підліткам 1 мг/кг одноразово. Межі груп у цій інструкції не уточнено, вибір потребує дитячого анестезіолога.",
      "Infants and small children 2 mg/kg, older children and adolescents 1 mg/kg once. The label does not define a cutoff. A paediatric anaesthetist must select the group."
     ],
     "ref": 0,
     "manual": "single"
    }
   ]
  },
  {
   "id": "adrenaline",
   "name": [
    "Адреналін (епінефрин)",
    "Adrenaline (epinephrine)"
   ],
   "group": "emergency",
   "use": [
    "Анафілаксія з порушенням прохідности дихальних шляхів, вентиляції або гемодинаміки. Негайне в/м введення є першою лінією, зокрема при вагітності.",
    "Anaphylaxis with airway, breathing or circulatory compromise. Immediate IM adrenaline is first-line treatment, including in pregnancy."
   ],
   "avoid": [
    "При анафілаксії не відкладайте введення через супутні хвороби. Внутрішньовенний болюс при збереженому пульсі небезпечний.",
    "In anaphylaxis do not delay for comorbidities. An IV bolus in a patient with a pulse is dangerous."
   ],
   "organ": [
    "При анафілаксії введіть внутрішньом’язово без очікування ниркових чи печінкових проб.",
    "Give IM for anaphylaxis without waiting for renal or hepatic tests."
   ],
   "watch": [
    "Активуйте реанімаційну команду, припиніть експозицію тригера. Уникайте вертикалізації. Моніторинг SpO₂, ЕКГ та АТ. Персистенція дихальних або гемодинамічних порушень після двох адекватних в/м доз — рефрактерна анафілаксія. Негайно перейдіть до алгоритму інтенсивної терапії.",
    "Activate the resuscitation team and remove the trigger. Prevent standing. Monitor SpO₂, ECG and BP. Persistent respiratory or circulatory compromise after two appropriate IM doses defines refractory anaphylaxis. Escalate immediately to the critical care pathway."
   ],
   "forms": [
    "Для цієї схеми лише 1 мг/мл (1000 мкг/мл) внутрішньом’язово в передньобічну поверхню стегна. Не плутайте з 0,1 мг/мл.",
    "For this schedule use only 1 mg/mL (1000 mcg/mL) IM into the anterolateral thigh. Distinguish from 0.1 mg/mL."
   ],
   "refs": [
    [
     "ASCIA 2026 · Acute management of anaphylaxis · Initial management, p. 4",
     "https://allergy.org.au/wp-content/uploads/ASCIA_HP_Guidelines_Acute_Management_Anaphylaxis_2026.pdf"
    ],
    [
     "RCUK 2025 · Special circumstances · Anaphylaxis",
     "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines"
    ]
   ],
   "doses": [
    {
     "for": [
      "Анафілаксія в дорослого, RCUK",
      "Adult anaphylaxis, RCUK"
     ],
     "age": "adult",
     "route": "IM",
     "dose": [
      "Негайно введіть 500 мкг (0,5 мл розчину 1 мг/мл). Якщо немає поліпшення, повторіть через 5 хв.",
      "Immediately inject 500 mcg (0.5 mL of 1 mg/mL). Repeat after 5 min if there is no improvement."
     ],
     "ref": 1,
     "protocols": [
      "anaphylaxis"
     ]
    },
    {
     "for": [
      "Анафілаксія у дітей, ASCIA",
      "Paediatric anaphylaxis, ASCIA"
     ],
     "age": "child",
     "route": "IM",
     "dose": [
      "10 мкг/кг (0,01 мл/кг розчину 1 мг/мл), до 500 мкг (0,5 мл) за раз. За недостатньої відповіді повторіть через 5 хв. Схема для набору зі звичайної ампули.",
      "10 mcg/kg (0.01 mL/kg of 1 mg/mL), at most 500 mcg (0.5 mL) per dose. Repeat after 5 min if inadequate. This schedule is for medication drawn from an ampoule."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mcg",
      "cap": 500,
      "minKg": 2.5,
      "maxKg": 150,
      "minMonths": 0,
      "maxMonths": 216,
      "component": [
       "Разова доза",
       "Single dose"
      ],
      "neonatal": true,
      "strength": 1000
     },
     "protocols": [
      "anaphylaxis"
     ]
    }
   ],
   "keywords": "epinephrine епінефрин"
  },
  {
   "id": "noradrenaline",
   "name": [
    "Норадреналін (норепінефрин)",
    "Noradrenaline (norepinephrine)"
   ],
   "group": "emergency",
   "use": [
    "Вазопресорна підтримка дорослих із тяжкою гострою гіпотензією. Титруйте інфузію за АТ і тканинною перфузією паралельно з корекцією гіповолемії та контролем кровотечі.",
    "Vasopressor support in adults with severe acute hypotension. Titrate to BP and tissue perfusion alongside volume replacement and haemorrhage control."
   ],
   "avoid": [
    "Периферична або мезентеріальна ішемія може посилитися. Інгібітори МАО й трициклічні антидепресанти підсилюють пресорну відповідь.",
    "Peripheral or mesenteric ischaemia may worsen. MAO inhibitors and tricyclics enhance the pressor response."
   ],
   "organ": [
    "Титруйте за тиском і перфузією, контролюйте діурез. Фіксованої ниркової чи печінкової поправки немає.",
    "Titrate to pressure and perfusion and monitor urine output. No fixed renal or hepatic adjustment."
   ],
   "watch": [
    "Велика вена, інфузомат, часта перевірка місця доступу. При екстравазації негайно припиніть введення через цей доступ і розпочніть місцеве лікування. Відміняйте поступово.",
    "Use a large vein and pump. Inspect the site frequently. Stop delivery through the affected line immediately and treat extravasation. Wean gradually."
   ],
   "forms": [
    "Levophed у перерахунку на основу. 4 мг у 1000 мл 5% глюкози дає 4 мкг/мл. При обмеженні рідини потрібна концентрованіша суміш за локальним протоколом.",
    "Levophed expressed as base. 4 mg in 1000 mL of 5% dextrose gives 4 mcg/mL. Use a more concentrated local protocol for fluid restriction."
   ],
   "refs": [
    [
     "DailyMed · Levophed · §§2.1–2.4, 5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c4de72a8-2a75-4984-ce90-e4870226dc12"
    ]
   ],
   "doses": [
    {
     "for": [
      "Безперервна інфузія, доза за хвилину",
      "Continuous infusion, dose per minute"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Почніть з 8–12 мкг/хв, титруйте до гемодинамічної відповіді. Звичайна підтримка за інструкцією 2–4 мкг/хв. Вимірюйте АТ кожні 2 хв до цілі, далі кожні 5 хв або безперервно.",
      "Start 8–12 mcg/min and titrate to haemodynamic response. Usual labelled maintenance 2–4 mcg/min. Check BP every 2 min until target, then every 5 min or continuously."
     ],
     "ref": 0
    }
   ],
   "keywords": "norepinephrine норепінефрин"
  },
  {
   "id": "atropine",
   "name": [
    "Атропін",
    "Atropine"
   ],
   "group": "emergency",
   "use": [
    "Симптомна брадикардія зі збереженим пульсом та ознаками гіпоперфузії. У дітей — вагусний механізм або первинна AV-блокада. Оцініть оксигенацію й вентиляцію.",
    "Symptomatic bradycardia with a pulse and impaired perfusion. Paediatric use is limited to excess vagal tone or primary AV block. Assess oxygenation and ventilation."
   ],
   "avoid": [
    "Тахікардія може погіршити ішемію. При ішемічній хворобі серця інструкція обмежує сумарну дозу до 0,03–0,04 мг/кг.",
    "Tachycardia can aggravate ischaemia. In ischaemic heart disease the product label limits total dose to 0.03–0.04 mg/kg."
   ],
   "organ": [
    "При невідкладному введенні схеми AHA не вимагають перерахунку за функцією нирок або печінки.",
    "AHA emergency algorithms do not specify renal or hepatic rescaling."
   ],
   "watch": [
    "Підтримуйте оксигенацію і вентиляцію, коригуйте причину. За неефективності в дорослого переходьте до електрокардіостімуляції або вазоактивної підтримки.",
    "Support oxygenation and ventilation and address the cause. If ineffective in adults, escalate to pacing or vasoactive support."
   ],
   "forms": [
    "Концентрації флаконів різні. Звірте мг/мл перед набором.",
    "Vial strengths vary. Verify mg/mL before drawing up."
   ],
   "refs": [
    [
     "AHA ACLS 2025 · Adult bradycardia with a pulse",
     "https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Bradycardia-250514.pdf?sc_lang=en"
    ],
    [
     "AHA PALS 2025 · Pediatric bradycardia with a pulse",
     "https://cpr.heart.org/en/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-PALS-Bradycardia-250121.pdf"
    ],
    [
     "DailyMed · Atropine sulfate · §§2.4, 5.2",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6acb3f07-9e32-4ad0-8336-e2f33d55b127"
    ]
   ],
   "doses": [
    {
     "for": [
      "Симптомна брадикардія за AHA",
      "Symptomatic bradycardia, AHA"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "1 мг болюсно. Повторюйте кожні 3–5 хв за потреби, сумарно до 3 мг. При ішемічній хворобі застосуйте нижчу межу за масою.",
      "1 mg bolus. Repeat every 3–5 min if needed, up to 3 mg total. Respect the lower weight-based ceiling in ischaemic disease."
     ],
     "ref": 0
    },
    {
     "for": [
      "Вагусна брадикардія чи первинна AV-блокада за PALS",
      "Vagal bradycardia or primary AV block, PALS"
     ],
     "age": "child",
     "route": "IV/IO",
     "dose": [
      "20 мкг/кг. Мінімум 100 мкг, максимум 500 мкг за дозу. Можна повторити один раз. При ЧСС нижче 60/хв і стійкому порушенні перфузії попри вентиляцію розпочніть СЛР.",
      "20 mcg/kg. Minimum 100 mcg, maximum 500 mcg per dose. May repeat once. If HR remains below 60/min with poor perfusion despite ventilation, start CPR."
     ],
     "ref": 1,
     "calc": {
      "per": 20,
      "unit": "mcg",
      "cap": 500,
      "minKg": 5,
      "maxKg": 130,
      "minMonths": 1,
      "maxMonths": 216,
      "component": [
       "Разова доза",
       "Single dose"
      ]
     }
    }
   ]
  },
  {
   "id": "naloxone",
   "name": [
    "Налоксон",
    "Naloxone"
   ],
   "group": "emergency",
   "use": [
    "Опіоїдне пригнічення дихання. Забезпечте прохідність дихальних шляхів і вентиляцію. Вибір схеми залежить від механізму — ятрогенне пригнічення після операції або підозра на передозування.",
    "Opioid-induced respiratory depression. Secure the airway and support ventilation. Select the regimen for iatrogenic postoperative depression or suspected overdose."
   ],
   "avoid": [
    "У залежних від опіоїдів можливий гострий синдром відміни. У новонароджених на тлі материнської залежності можливі судоми.",
    "Acute withdrawal may occur in opioid dependence. Neonates exposed to maternal opioid dependence are at risk of seizures."
   ],
   "organ": [
    "При порушеннях функції нирок чи печінки титруйте обережно та подовжте нагляд. Стандартної поправки немає.",
    "Titrate cautiously and extend monitoring in renal or hepatic impairment. There is no standard correction."
   ],
   "watch": [
    "Стежте за повторним пригніченням дихання, особливо після тривалої дії опіоїду. Після операції надмірна доза усуває анальгезію й підвищує АТ.",
    "Watch for recurrent respiratory depression, especially after long-acting opioids. Excess reversal after surgery removes analgesia and can raise BP."
   ],
   "forms": [
    "0,4 мг/мл = 400 мкг/мл. Для малих дитячих доз потрібне точне розведення. Назальний спрей 4 мг — окрема готова форма.",
    "0.4 mg/mL = 400 mcg/mL. Small paediatric doses require accurate dilution. The 4 mg nasal spray is a separate ready-to-use product."
   ],
   "refs": [
    [
     "DailyMed · Naloxone hydrochloride 0.4 mg/mL · Dosage and administration, adults, children and neonates",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21d20dff-6efe-481e-a5a0-9c80ded73ca9"
    ],
    [
     "NARCAN 4 mg · Drug Facts",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a0ebc83d-2892-40de-bc0a-775ce90b30db"
    ],
    [
     "RCH Melbourne · Intranasal fentanyl · Treatment of opioid toxicity",
     "https://www.rch.org.au/clinicalguide/guideline_index/intranasal_fentanyl/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Післяопераційне пригнічення дихання",
      "Postoperative respiratory depression"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Вводьте по 0,1–0,2 мг кожні 2–3 хв до достатньої вентиляції. Через 1–2 год можуть знадобитися додаткові дози. При погіршенні негайно відновіть вентиляційну підтримку.",
      "Give 0.1–0.2 mg increments every 2–3 min until ventilation is adequate. Further doses may be needed in 1–2 h. Resume assisted ventilation immediately if the patient deteriorates."
     ],
     "ref": 0,
     "protocols": [
      "multimodal-analgesia"
     ]
    },
    {
     "for": [
      "Підозра на передозування опіоїду",
      "Suspected opioid overdose"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Спочатку 0,4–2 мг. За недостатньої відповіді повторюйте кожні 2–3 хв. Після сумарних 10 мг без відповіді перегляньте причину.",
      "Start with 0.4–2 mg. Repeat every 2–3 min if inadequate. Reassess the cause if no response after a cumulative 10 mg."
     ],
     "ref": 0
    },
    {
     "for": [
      "Післяопераційне пригнічення дихання, дитина після періоду новонародженості",
      "Postoperative respiratory depression beyond the neonatal period"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "За цією інструкцією вводьте по 5–10 мкг за раз кожні 2–3 хв до відновлення вентиляції. Це фіксована порція без множення на масу.",
      "This label specifies fixed increments of 5–10 mcg every 2–3 min to restore ventilation. Do not multiply these increments by weight."
     ],
     "ref": 0,
     "limits": {
      "minMonths": 1
     }
    },
    {
     "for": [
      "Підозра на передозування у дитини, від 1 місяця",
      "Suspected overdose in children, from 1 month"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "Початкова доза 10 мкг/кг. Якщо відповіді недостатньо, інструкція передбачає наступну дозу 100 мкг/кг. Не переносіть цю схему на післяопераційне титрування.",
      "Initially 10 mcg/kg. If inadequate, the label allows a subsequent dose of 100 mcg/kg. Do not use this schedule for postoperative titration."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mcg",
      "cap": null,
      "minKg": 2.5,
      "maxKg": 100,
      "minMonths": 1,
      "maxMonths": 216,
      "component": [
       "Початкова доза",
       "Initial dose"
      ]
     }
    },
    {
     "for": [
      "Ятрогенне опіоїдне пригнічення дихання у новонародженого, під наглядом неонатолога",
      "Iatrogenic opioid respiratory depression in a neonate, under neonatal supervision"
     ],
     "age": "neonate",
     "route": "IV",
     "dose": [
      "Початкова доза 10 мкг/кг. Рішення про повторне введення за диханням приймає неонатолог. У пологовій залі пріоритет має ефективна вентиляція. За підозри на материнську залежність не використовуйте цю схему.",
      "Initially 10 mcg/kg. Neonatal team to reassess ventilation before redosing. Effective ventilation takes priority at birth. Do not use this schedule if maternal opioid dependence is suspected."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mcg",
      "cap": null,
      "minKg": 2.5,
      "maxKg": 5,
      "minMonths": 0,
      "maxMonths": 1,
      "component": [
       "Початкова доза",
       "Initial dose"
      ],
      "neonatal": true
     }
    },
    {
     "age": "all",
     "route": "IN",
     "ref": 1,
     "for": [
      "Підозра на передозування опіоїдами, готовий спрей 4 мг",
      "Suspected opioid overdose, ready-to-use 4 mg spray"
     ],
     "dose": [
      "Активуйте реанімаційну команду. Введіть 4 мг у один носовий хід. При збереженні чи рецидиві пригнічення дихання повторюйте кожні 2–3 хв новим пристроєм, чергуючи носові ходи. Продовжуйте вентиляцію або СЛР за показаннями.",
      "Activate emergency response. Give 4 mg into one nostril. For persistent or recurrent respiratory depression repeat every 2–3 min using a new device and alternating nostrils. Continue ventilation or CPR as indicated."
     ],
     "protocols": [
      "opioid-overdose"
     ]
    },
    {
     "route": "IV/IM",
     "age": "child",
     "protocols": [
      "paediatric-analgesia"
     ],
     "ref": 2,
     "for": [
      "Надмірна седація після інтраназального фентанілу, UMSS 3, від 12 місяців",
      "Excess sedation after intranasal fentanyl, UMSS 3, from 12 months"
     ],
     "dose": [
      "Негайно підтримуйте вентиляцію. За протоколом RCH введіть 1–5 мкг/кг, максимум 100 мкг. За потреби повторюйте кожні 2–3 хв. При UMSS 4 дійте за окремим невідкладним алгоритмом.",
      "Assist ventilation immediately. Under the RCH pathway give 1–5 mcg/kg, maximum 100 mcg. Repeat every 2–3 min if required. UMSS 4 requires a separate emergency regimen."
     ],
     "calc": {
      "unit": "mcg",
      "minMonths": 12,
      "maxMonths": 216,
      "minKg": 6,
      "maxKg": 100,
      "per": 1,
      "perMax": 5,
      "cap": 100,
      "initial": true
     }
    }
   ]
  },
  {
   "id": "flumazenil",
   "name": [
    "Флумазеніл",
    "Flumazenil"
   ],
   "group": "emergency",
   "use": [
    "Селективна реверсія бензодіазепінової седації після процедури. До введення з’ясуйте анамнез залежности й ризик судом. Не усуває опіоїдного пригнічення дихання.",
    "Selective reversal after procedural benzodiazepine sedation. Assess dependence and seizure risk before administration. No reversal of opioid respiratory depression."
   ],
   "avoid": [
    "Не застосовуйте, якщо бензодіазепін стримує загрозливі судоми чи внутрішньочерепну гіпертензію, або за тяжкого отруєння циклічними антидепресантами. При залежності від бензодіазепінів можливі судоми.",
    "Do not reverse benzodiazepines used to control life-threatening seizures or raised intracranial pressure. Contraindicated in serious cyclic antidepressant overdose. Dependence increases seizure risk."
   ],
   "organ": [
    "За печінкової дисфункції зменшуйте повторні дози або подовжуйте інтервал. Ниркова недостатність істотно не змінює кліренс.",
    "Reduce repeat doses or extend intervals in hepatic impairment. Renal failure has little effect on clearance."
   ],
   "watch": [
    "Спершу підтримайте дихання. Спостерігайте за повторною седацією, гіповентиляцією та судомами. Повторний курс у дітей недостатньо вивчено.",
    "Support ventilation first. Watch for resedation, hypoventilation and seizures. Repeat courses in children are poorly studied."
   ],
   "forms": [
    "0,1 мг/мл = 100 мкг/мл, внутрішньовенно дрібними порціями.",
    "0.1 mg/mL = 100 mcg/mL, titrated in small IV increments."
   ],
   "refs": [
    [
     "DailyMed · Flumazenil injection · Reversal of conscious sedation",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=53d9144a-b7ee-b52a-e063-6294a90a09c5"
    ]
   ],
   "doses": [
    {
     "for": [
      "Усунення процедурної седації",
      "Reversal of procedural sedation"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "0,2 мг за 15 с, оцініть ще через 45 с. За потреби додавайте по 0,2 мг з інтервалом 60 с. Сумарно до 1 мг за курс.",
      "0.2 mg over 15 s. Wait a further 45 s. If needed repeat 0.2 mg at 60 s intervals. Maximum 1 mg per course."
     ],
     "ref": 0
    },
    {
     "for": [
      "Усунення процедурної седації, старше 1 року",
      "Reversal of procedural sedation, older than 1 year"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "10 мкг/кг, до 200 мкг за 15 с. Через 45 с за потреби повторюйте таку дозу кожні 60 с, до 4 додаткових доз. Сумарно до 50 мкг/кг або 1000 мкг, оберіть менше.",
      "10 mcg/kg up to 200 mcg over 15 s. After another 45 s, repeat the dose at 60 s intervals if needed, up to 4 further doses. Total limit 50 mcg/kg or 1000 mcg, whichever is lower."
     ],
     "ref": 0,
     "calc": {
      "per": 10,
      "unit": "mcg",
      "cap": 200,
      "minKg": 5,
      "maxKg": 100,
      "minMonths": 13,
      "maxMonths": 216,
      "component": [
       "Початкова доза",
       "Initial dose"
      ]
     }
    }
   ]
  },
  {
   "id": "lipid-emulsion",
   "name": [
    "Ліпідна емульсія 20%",
    "Lipid emulsion 20%"
   ],
   "group": "emergency",
   "use": [
    "Системна токсичність місцевих анестетиків (LAST). Припиніть введення анестетика, активуйте реанімаційну команду, забезпечте вентиляцію й підготуйте набір LAST. Рано розгляньте ліпідну терапію.",
    "Local anaesthetic systemic toxicity (LAST). Stop injection, activate the resuscitation team, support ventilation and obtain the LAST kit. Consider lipid therapy early."
   ],
   "avoid": [
    "Уникайте додаткового місцевого анестетика, вазопресину, β-блокаторів і блокаторів кальцієвих каналів. Пропофол не замінює емульсію.",
    "Avoid additional local anaesthetics, vasopressin, beta blockers and calcium channel blockers. Propofol cannot replace lipid emulsion."
   ],
   "organ": [
    "У схемі невідкладної допомоги ASRA ниркова або печінкова поправка не передбачена. Контролюйте сумарний об’єм.",
    "ASRA rescue guidance specifies no renal or hepatic correction. Track the cumulative volume."
   ],
   "watch": [
    "За нестабільної гемодинаміки повторіть болюс і подвойте швидкість інфузії. Продовжуйте щонайменше 15 хв після стабілізації в межах сумарного максимуму 12 мл/кг, включно з болюсами.",
    "If instability persists, repeat the bolus and double the infusion rate. Continue for at least 15 min after stabilisation, respecting the total limit of 12 mL/kg including boluses."
   ],
   "forms": [
    "Лише 20% внутрішньовенна ліпідна емульсія. При масі до 40 кг використайте інфузомат, якщо доступний.",
    "Use 20% IV lipid emulsion. Consider a pump for patients under 40 kg."
   ],
   "refs": [
    [
     "ASRA · Local Anesthetic Systemic Toxicity Checklist · 2020 v1.1",
     "https://asra.com/docs/default-source/guidelines-articles/local-anesthetic-systemic-toxicity-rgb.pdf"
    ],
    [
     "RCUK 2025 · Special circumstances · Local anaesthetic systemic toxicity, weight-based dose",
     "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines"
    ],
    [
     "RCUK 2025 · Local anaesthetic systemic toxicity",
     "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines"
    ]
   ],
   "doses": [
    {
     "for": [
      "LAST, маса до 70 кг включно",
      "LAST, weight up to 70 kg inclusive"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "Початковий болюс близько 1,5 мл/кг за 2–3 хв, інфузія близько 0,25 мл/кг/хв. Сумарно до 12 мл/кг. Для маси рівно 70 кг використано вагову схему RCUK.",
      "Initial bolus about 1.5 mL/kg over 2–3 min and infusion about 0.25 mL/kg/min. Total maximum 12 mL/kg. At exactly 70 kg the RCUK weight-based schedule applies."
     ],
     "ref": 0,
     "calc": {
      "per": 1.5,
      "unit": "mL",
      "cap": null,
      "minKg": 2.5,
      "maxKg": 70,
      "minMonths": 1,
      "maxMonths": 1560,
      "initial": true,
      "infusionPerMinute": 0.25,
      "totalPer": 12
     },
     "protocols": [
      "last"
     ],
     "support": [
      2
     ]
    },
    {
     "for": [
      "LAST, маса понад 70 кг",
      "LAST, weight over 70 kg"
     ],
     "age": "all",
     "route": "IV",
     "dose": [
      "Болюс близько 100 мл за 2–3 хв та інфузія близько 250 мл за 15–20 хв. Сумарно до 12 мл/кг.",
      "Bolus about 100 mL over 2–3 min and infuse about 250 mL over 15–20 min. Total maximum 12 mL/kg."
     ],
     "ref": 0,
     "protocols": [
      "last"
     ],
     "calc": {
      "unit": "mL",
      "minMonths": 1,
      "maxMonths": 1560,
      "minKg": 70.001,
      "maxKg": 200,
      "per": 12,
      "cap": null,
      "ceiling": true,
      "component": [
       "Сумарно з усіма болюсами й інфузією",
       "Cumulative total including all boluses and infusion"
      ]
     }
    }
   ]
  },
  {
   "id": "magnesium-sulfate",
   "name": [
    "Магнію сульфат",
    "Magnesium sulfate"
   ],
   "group": "emergency",
   "use": [
    "Поліморфна шлуночкова тахікардія з подовженням QT (torsades de pointes) зі збереженим пульсом. При гемодинамічній нестабільності негайна електроімпульсна терапія має пріоритет.",
    "Polymorphic ventricular tachycardia with prolonged QT (torsades de pointes) and a pulse. Prioritise immediate electrical therapy in haemodynamic instability."
   ],
   "avoid": [
    "Для зазначеного 50% концентрату протипоказання включають блокаду серця, ураження міокарда та міастенію. Магній посилює нервово-м’язову блокаду.",
    "Contraindications to this 50% concentrate include heart block, myocardial damage and myasthenia gravis. Magnesium potentiates neuromuscular blockade."
   ],
   "organ": [
    "При зниженні ниркового кліренсу індивідуалізуйте дозу за функцією нирок і магніємією. Цей концентрат протипоказаний при тяжкому порушенні функції нирок або анурії. Уникайте при печінковій комі з ризиком ниркової недостатности.",
    "In renal impairment individualise dosing by renal function and serum magnesium. This concentrate is contraindicated in severe renal dysfunction or anuria. Avoid in hepatic coma with risk of renal failure."
   ],
   "watch": [
    "Безперервний контроль ЕКГ, АТ і вентиляції. Усуньте провокувальні препарати, перевірте K⁺ і Mg²⁺. При пригніченні дихання зупиніть інфузію.",
    "Monitor ECG, BP and ventilation continuously. Remove culprit drugs and check K⁺ and Mg²⁺. Stop infusion for respiratory depression."
   ],
   "forms": [
    "50% концентрат гептагідрату, 500 мг/мл ≈ 2 ммоль Mg²⁺/мл. Перед внутрішньовенним уведенням обов’язково розведіть.",
    "50% heptahydrate concentrate, 500 mg/mL ≈ 2 mmol Mg²⁺/mL. Dilute before IV use."
   ],
   "refs": [
    [
     "Resuscitation Council UK · Adult tachyarrhythmia · March 2026",
     "https://www.resus.org.uk/sites/default/files/2026-03/Adult%20tachyarrhythmia%20algorithm%20V3%20March%202026.pdf"
    ],
    [
     "Resuscitation Council UK · Paediatric cardiac arrhythmias · 2025",
     "https://www.resus.org.uk/sites/default/files/2025-10/Paediatric%20arrhythmia%20algorithm%202025.pdf"
    ],
    [
     "UK SmPC · Magnesium sulfate 50% w/v · §§2, 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/13170/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Torsades de pointes з пульсом",
      "Torsades de pointes with pulse"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "8 ммоль Mg²⁺ (близько 2 г магнію сульфату гептагідрату) за 10 хв. Переоцініть ритм. Уникайте аміодарону при подовженому QT.",
      "8 mmol Mg²⁺ (about 2 g magnesium sulfate heptahydrate) over 10 min. Reassess rhythm. Avoid amiodarone with prolonged QT."
     ],
     "ref": 0
    },
    {
     "for": [
      "Torsades de pointes з пульсом у дітей",
      "Paediatric torsades de pointes with pulse"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "25–50 мг/кг магнію сульфату, до 2 г за 10–15 хв. За потреби можна повторити один раз.",
      "25–50 mg/kg magnesium sulfate up to 2 g over 10–15 min. May repeat once if needed."
     ],
     "ref": 1,
     "manual": "single"
    }
   ]
  },
  {
   "id": "calcium-gluconate",
   "name": [
    "Кальцію глюконат",
    "Calcium gluconate"
   ],
   "group": "emergency",
   "use": [
    "Гостра симптомна гіпокальціємія, зокрема після масивної трансфузії. Розрахунок у мг кальцію глюконату як солі. Розрізняйте масу солі й елементарного кальцію.",
    "Acute symptomatic hypocalcaemia including after massive transfusion. Doses refer to mg of calcium gluconate salt. Distinguish salt mass from elemental calcium."
   ],
   "avoid": [
    "Гіперкальціємія та лікування цефтріаксоном у віці до 28 днів включно. Не змішуйте з цефтріаксоном, фосфатами чи бікарбонатом. Серцеві глікозиди підвищують ризик аритмії.",
    "Contraindicated in hypercalcaemia and with ceftriaxone at age 28 days or younger. Avoid mixing with ceftriaxone, phosphate or bicarbonate. Cardiac glycosides increase arrhythmia risk."
   ],
   "organ": [
    "При нирковій недостатності почніть з нижньої межі й перевіряйте кальцій кожні 4 год. Окремої печінкової поправки немає.",
    "In renal impairment start at the low end and check calcium every 4 h. No separate hepatic correction."
   ],
   "watch": [
    "Використайте надійний венозний доступ. Стежте за ЕКГ, екстравазацією та кальцієм. При переривчастих інфузіях перевіряйте кальцій кожні 4–6 год. Для віку 1 повний місяць фільтр не вибирає схему. Перевірте точну дату народження й вікову межу інструкції.",
    "Use secure venous access. Monitor ECG, extravasation and calcium. Check calcium every 4–6 h during intermittent infusions. At 1 completed month the filter makes no selection. Verify exact age against the product boundary."
   ],
   "forms": [
    "100 мг/мл містить 9,3 мг/мл елементарного кальцію. Для повільної разової дози розведіть до 10–50 мг/мл у 5% глюкозі або 0,9% NaCl.",
    "100 mg/mL contains 9.3 mg/mL elemental calcium. Dilute to 10–50 mg/mL with 5% dextrose or 0.9% saline for a slow intermittent dose."
   ],
   "refs": [
    [
     "DailyMed · Calcium gluconate injection · §§2.1–2.5, Table 1",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f28e9871-d546-4b48-ac3d-aead0d4c0449"
    ]
   ],
   "doses": [
    {
     "for": [
      "Симптомна гіпокальціємія",
      "Symptomatic hypocalcaemia"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "1000–2000 мг повільно, швидкість не більше 200 мг/хв. За симптомами й рівнем кальцію можна повторити через 6 год.",
      "1000–2000 mg slowly, at most 200 mg/min. May repeat after 6 h according to symptoms and calcium level."
     ],
     "ref": 0,
     "protocols": [
      "haemorrhage"
     ]
    },
    {
     "for": [
      "Симптомна гіпокальціємія, старше 1 місяця до 17 років",
      "Symptomatic hypocalcaemia, over 1 month to under 17 years"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "29–60 мг/кг повільно, до 100 мг/хв. За симптомами й рівнем кальцію можна повторити через 6 год.",
      "29–60 mg/kg slowly, at most 100 mg/min. May repeat after 6 h according to symptoms and calcium level."
     ],
     "ref": 0,
     "manual": "single",
     "limits": {
      "minMonths": 2,
      "beforeMonths": 204
     }
    },
    {
     "for": [
      "Симптомна гіпокальціємія, вік до 1 місяця включно",
      "Symptomatic hypocalcaemia, up to 1 month inclusive"
     ],
     "age": "neonate",
     "route": "IV",
     "dose": [
      "100–200 мг/кг повільно, до 100 мг/хв. За симптомами й рівнем кальцію можна повторити через 6 год. Перевірте відсутність цефтріаксону.",
      "100–200 mg/kg slowly, at most 100 mg/min. May repeat after 6 h according to symptoms and calcium level. Confirm no ceftriaxone exposure."
     ],
     "ref": 0,
     "manual": "single"
    }
   ]
  },
  {
   "id": "ondansetron",
   "name": [
    "Ондансетрон",
    "Ondansetron"
   ],
   "group": "emergency",
   "use": [
    "Профілактика післяопераційної нудоти й блювання. Окрема лікувальна схема стосується симптомів без попередньої профілактики. Звірте час і клас уже введеного антиеметика.",
    "Prevention of postoperative nausea and vomiting. The treatment regimen applies to established symptoms without prior prophylaxis. Verify timing and class of previous antiemetics."
   ],
   "avoid": [
    "Протипоказане поєднання з апоморфіном. Уникайте при вродженому подовженні QT. Серотонінергічні засоби підвищують ризик серотонінового синдрому.",
    "Do not combine with apomorphine. Avoid in congenital long QT. Serotonergic agents increase serotonin syndrome risk."
   ],
   "organ": [
    "При тяжкому порушенні функції печінки сумарно до 8 мг на добу. Ниркова корекція зазвичай не потрібна.",
    "In severe hepatic impairment limit total to 8 mg daily. Renal adjustment is usually unnecessary."
   ],
   "watch": [
    "Скоригуйте гіпокаліємію та гіпомагніємію. Контролюйте ЕКГ при брадикардії або поєднанні з іншими засобами, що подовжують QT.",
    "Correct hypokalaemia and hypomagnesaemia. Monitor ECG for bradycardia or concomitant QT-prolonging drugs."
   ],
   "forms": [
    "2 мг/мл. Повільне внутрішньовенне введення.",
    "2 mg/mL. Slow IV administration."
   ],
   "refs": [
    [
     "DailyMed · Ondansetron injection · §2.2, Table 1, §§8.6–8.7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d62cd60b-f87e-4825-bead-1d18bbc4e480"
    ]
   ],
   "doses": [
    {
     "for": [
      "Профілактика, дорослі",
      "Prophylaxis, adults"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "4 мг одноразово безпосередньо перед індукцією за щонайменше 30 с, бажано 2–5 хв. Повторні 4 мг після профілактики не дають додаткової користі.",
      "4 mg once immediately before induction over at least 30 s, preferably 2–5 min. A second 4 mg dose after prophylaxis adds no benefit."
     ],
     "ref": 0,
     "protocols": [
      "ponv"
     ]
    },
    {
     "for": [
      "Профілактика, від 1 місяця до 12 років включно",
      "Prophylaxis, 1 month to 12 years inclusive"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "До 40 кг включно 0,1 мг/кг, понад 40 кг 4 мг. Вводьте одноразово перед індукцією за щонайменше 30 с, бажано 2–5 хв.",
      "Up to 40 kg give 0.1 mg/kg, above 40 kg give 4 mg. Single dose before induction over at least 30 s, preferably 2–5 min."
     ],
     "ref": 0,
     "calc": {
      "per": 0.1,
      "unit": "mg",
      "cap": 4,
      "minKg": 2.5,
      "maxKg": 100,
      "minMonths": 1,
      "maxMonths": 156,
      "component": [
       "Разова доза",
       "Single dose"
      ]
     }
    },
    {
     "for": [
      "Профілактика, старше 12 років",
      "Prophylaxis, over 12 years"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "4 мг одноразово безпосередньо перед індукцією за щонайменше 30 с, бажано 2–5 хв.",
      "4 mg once immediately before induction over at least 30 s, preferably 2–5 min."
     ],
     "ref": 0,
     "limits": {
      "minMonths": 156
     }
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Лікування без попередньої профілактики",
      "Treatment without prior prophylaxis"
     ],
     "dose": [
      "Якщо симптоми виникли впродовж 2 год після операції без попередньої протиблювотної профілактики, введіть 4 мг в/в одноразово за щонайменше 30 с, бажано за 2–5 хв.",
      "For symptoms within 2 h after surgery without prior antiemetic prophylaxis, give 4 mg IV once over at least 30 s, preferably over 2–5 min."
     ],
     "ref": 0,
     "protocols": [
      "ponv"
     ]
    }
   ]
  },
  {
   "id": "enoxaparin",
   "name": [
    "Еноксапарин",
    "Enoxaparin"
   ],
   "group": "hemostasis",
   "use": [
    "Тромбопрофілактика після ендопротезування кульшового або колінного суглоба. Окремі лікувальні схеми при гострому ТГВ у дорослих та ВТЕ в дітей.",
    "Thromboprophylaxis after hip or knee arthroplasty. Separate therapeutic regimens cover acute adult DVT and paediatric VTE."
   ],
   "avoid": [
    "Значна кровотеча, імунна гепаринова тромбоцитопенія (ГІТ) за останні 100 днів або наявні антитіла. НПЗП посилюють кровоточивість.",
    "Major bleeding, immune HIT within 100 days or detectable antibodies. NSAIDs increase bleeding."
   ],
   "organ": [
    "Кліренс креатиніну (CrCl) <30 мл/хв потребує корекції в дорослих. При печінковій недостатності дані обмежені.",
    "Adults require adjustment at CrCl <30 mL/min. Hepatic data are limited."
   ],
   "watch": [
    "Контролюйте тромбоцити, гемоглобін і час нейроаксіальних втручань. Немовлятам лише форма без консерванта. У дітей звірте ниркову функцію, концентрацію, можливість відміряти дозу й план корекції за анти-Ха.",
    "Check platelets, haemoglobin and timing of neuraxial procedures. Use preservative-free product in infants. In children verify renal function, concentration, ability to measure the dose and the anti-Xa adjustment plan."
   ],
   "forms": [
    "Підшкірно. Перевірте концентрацію шприца, 100 або 150 мг/мл.",
    "Subcutaneous. Check syringe strength, 100 or 150 mg/mL."
   ],
   "refs": [
    [
     "LOVENOX · DailyMed §§ 2.2–2.3, 4–5, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59"
    ],
    [
     "ASH/ISTH · updated paediatric VTE guidelines, tables 7–8 (2025)",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC12235321/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Кульшовий або колінний суглоб, профілактика за інструкцією США",
      "Hip or knee replacement, US prophylaxis regimen"
     ],
     "dose": [
      "Після гемостазу через 12–24 год почніть 30 мг кожні 12 год, зазвичай 7–10 днів. При CrCl <30 мл/хв давайте 30 мг кожні 24 год.",
      "At 12–24 h after surgery once haemostasis is established start 30 mg every 12 h, usually for 7–10 days. At CrCl <30 mL/min use 30 mg every 24 h."
     ],
     "age": "adult",
     "route": "SC",
     "ref": 0,
     "protocols": [
      "vte"
     ]
    },
    {
     "for": [
      "Гострий ТГВ, перехід на варфарин, CrCl ≥30 мл/хв",
      "Acute DVT, bridging to warfarin, CrCl ≥30 mL/min"
     ],
     "dose": [
      "1 мг/кг кожні 12 год. Поєднуйте з варфарином щонайменше 5 днів і до МНВ 2–3. При CrCl <30 мл/хв інтервал становить 24 год.",
      "1 mg/kg every 12 h. Overlap with warfarin for at least 5 days and until INR 2–3. If CrCl <30 mL/min use a 24 h interval."
     ],
     "age": "adult",
     "route": "SC",
     "ref": 0,
     "calc": {
      "per": 1,
      "unit": "mg",
      "cap": null,
      "minKg": 35,
      "maxKg": 150,
      "minMonths": 216,
      "maxMonths": 1560
     }
    },
    {
     "for": [
      "Лікування ВТЕ · До 3 місяців · лише доношені",
      "VTE treatment · Under 3 months · term infants only"
     ],
     "dose": [
      "Початкова доза 1,5–1,7 мг/кг підшкірно кожні 12 год. Перший пік анти-Ха зазвичай через 4 год після 2-ї або 3-ї дози, ціль 0,5–1 МО/мл. Далі титруйте за таблицею 8. Розрахунок без округлення. Звірте округлення до цілого мг за ASH/ISTH із протоколом дитячої гематології.",
      "Initially 1.5–1.7 mg/kg SC every 12 h. Check first peak anti-Xa usually 4 h after dose 2 or 3, target 0.5–1 IU/mL. Then titrate per table 8. The calculation is unrounded. Reconcile ASH/ISTH rounding up to a whole mg with the paediatric haematology protocol."
     ],
     "age": "infant",
     "route": "SC",
     "ref": 1,
     "calc": {
      "per": 1.5,
      "unit": "mg",
      "cap": null,
      "minKg": 2.5,
      "maxKg": 7,
      "minMonths": 0,
      "maxMonths": 3,
      "initial": true,
      "component": [
       "Доза до округлення",
       "Before rounding"
      ],
      "neonatal": true,
      "perMax": 1.7
     }
    },
    {
     "for": [
      "Лікування ВТЕ · Від 3 до <12 місяців",
      "VTE treatment · 3 to <12 months"
     ],
     "dose": [
      "Початкова доза 1–1,5 мг/кг підшкірно кожні 12 год. Перший пік анти-Ха зазвичай через 4 год після 2-ї або 3-ї дози, ціль 0,5–1 МО/мл. Далі титруйте за таблицею 8. Розрахунок без округлення. Звірте округлення до цілого мг за ASH/ISTH із протоколом дитячої гематології.",
      "Initially 1–1.5 mg/kg SC every 12 h. Check first peak anti-Xa usually 4 h after dose 2 or 3, target 0.5–1 IU/mL. Then titrate per table 8. The calculation is unrounded. Reconcile ASH/ISTH rounding up to a whole mg with the paediatric haematology protocol."
     ],
     "age": "infant",
     "route": "SC",
     "ref": 1,
     "calc": {
      "per": 1,
      "unit": "mg",
      "cap": null,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 3,
      "maxMonths": 12,
      "initial": true,
      "component": [
       "Доза до округлення",
       "Before rounding"
      ],
      "perMax": 1.5
     }
    },
    {
     "for": [
      "Лікування ВТЕ · Від 1 до <5 років",
      "VTE treatment · 1 to <5 years"
     ],
     "dose": [
      "Початкова доза 1–1,2 мг/кг підшкірно кожні 12 год. Перший пік анти-Ха зазвичай через 4 год після 2-ї або 3-ї дози, ціль 0,5–1 МО/мл. Далі титруйте за таблицею 8. Розрахунок без округлення. Звірте округлення до цілого мг за ASH/ISTH із протоколом дитячої гематології.",
      "Initially 1–1.2 mg/kg SC every 12 h. Check first peak anti-Xa usually 4 h after dose 2 or 3, target 0.5–1 IU/mL. Then titrate per table 8. The calculation is unrounded. Reconcile ASH/ISTH rounding up to a whole mg with the paediatric haematology protocol."
     ],
     "age": "child",
     "route": "SC",
     "ref": 1,
     "calc": {
      "per": 1,
      "unit": "mg",
      "cap": null,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 12,
      "maxMonths": 60,
      "initial": true,
      "component": [
       "Доза до округлення",
       "Before rounding"
      ],
      "perMax": 1.2
     }
    },
    {
     "for": [
      "Лікування ВТЕ · Від 5 до <18 років",
      "VTE treatment · 5 to <18 years"
     ],
     "dose": [
      "Початкова доза 1 мг/кг підшкірно кожні 12 год. На межі 5 років показано спільну дозу суміжних груп таблиці 7. Перший пік анти-Ха зазвичай через 4 год після 2-ї або 3-ї дози, ціль 0,5–1 МО/мл. Далі титруйте за таблицею 8. Розрахунок без округлення. Звірте округлення до цілого мг за ASH/ISTH із протоколом дитячої гематології.",
      "Initially 1 mg/kg SC every 12 h. At the 5-year boundary the displayed dose is common to the adjacent groups of table 7. Check first peak anti-Xa usually 4 h after dose 2 or 3, target 0.5–1 IU/mL. Then titrate per table 8. The calculation is unrounded. Reconcile ASH/ISTH rounding up to a whole mg with the paediatric haematology protocol."
     ],
     "age": "child",
     "route": "SC",
     "ref": 1,
     "calc": {
      "per": 1,
      "unit": "mg",
      "cap": null,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 60,
      "maxMonths": 216,
      "initial": true,
      "component": [
       "Доза до округлення",
       "Before rounding"
      ]
     }
    }
   ],
   "keywords": "lovenox clexane клексан"
  },
  {
   "id": "dalteparin",
   "name": [
    "Далтепарин",
    "Dalteparin"
   ],
   "group": "hemostasis",
   "use": [
    "Післяопераційна профілактика ВТЕ після ендопротезування кульшового суглоба. При симптомній ВТЕ в дітей — лікувальна схема за віком і масою з титруванням за анти-Ха.",
    "Postoperative VTE prophylaxis after hip replacement. Treat symptomatic paediatric VTE using age- and weight-based dosing with anti-Xa titration."
   ],
   "avoid": [
    "Активна значна кровотеча або ГІТ в анамнезі. Лікувальні дози несумісні з нейроаксіальною анестезією. НПЗП збільшують ризик кровотечі.",
    "Active major bleeding or prior HIT. Avoid neuraxial anaesthesia with therapeutic dosing. NSAIDs increase bleeding risk."
   ],
   "organ": [
    "При тяжкій нирковій недостатності перевіряйте анти-Ха. При печінковій недостатності оцініть гемостаз.",
    "Check anti-Xa in severe renal impairment. Assess haemostasis in liver failure."
   ],
   "watch": [
    "Дітям перевірте анти-Ха через 4 год після введення, ще до четвертої дози. Ціль 0,5–1 МО/мл. Корекція на 25 МО/кг за протоколом. Контролюйте тромбоцити.",
    "In children sample anti-Xa 4 h after administration before dose four. Target 0.5–1 IU/mL. Adjust in 25 IU/kg steps by protocol. Monitor platelets."
   ],
   "forms": [
    "Підшкірно, одиниці анти-Ха. Немовлятам потрібен розчин без бензилового спирту.",
    "Subcutaneous, anti-Xa units. Use benzyl alcohol-free preparations in infants."
   ],
   "refs": [
    [
     "FRAGMIN · DailyMed §§ 2.2, 2.4–2.5, Tables 2, 5, 4–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=23527b8b-9b28-4e6d-9751-33b143975ac7"
    ]
   ],
   "doses": [
    {
     "for": [
      "Початок після ендопротезування кульшового суглоба",
      "Postoperative start after hip replacement"
     ],
     "dose": [
      "2500 МО одноразово через 4–8 год після операції або пізніше після гемостазу. З наступного дня 5000 МО раз на добу, перерва до другої дози ≥6 год. Зазвичай 5–10 днів.",
      "2500 IU once 4–8 h after surgery or later when haemostasis is secure. From the next day give 5000 IU daily with ≥6 h between the first two doses. Usually 5–10 days."
     ],
     "age": "adult",
     "route": "SC",
     "ref": 0,
     "protocols": [
      "vte"
     ]
    },
    {
     "for": [
      "Симптомна ВТЕ, від народження до 2 років при гестації ≥35 тижнів",
      "Symptomatic VTE, birth to <2 years, gestation ≥35 weeks"
     ],
     "dose": [
      "Почніть із 150 МО/кг двічі на добу. Подальші дози й тривалість визначає дитячий гематолог за анти-Ха та перебігом ВТЕ.",
      "Start at 150 IU/kg twice daily. Paediatric haematology guides subsequent doses and duration by anti-Xa and VTE course."
     ],
     "age": "infant",
     "route": "SC",
     "ref": 0,
     "calc": {
      "per": 150,
      "unit": "units",
      "cap": null,
      "minKg": 2,
      "maxKg": 20,
      "minMonths": 0,
      "maxMonths": 24,
      "neonatal": true
     }
    },
    {
     "for": [
      "Симптомна ВТЕ, від 2 до <8 років",
      "Symptomatic VTE, 2 to <8 years"
     ],
     "dose": [
      "Почніть із 125 МО/кг двічі на добу. Подальші дози й тривалість визначає дитячий гематолог за анти-Ха та перебігом ВТЕ.",
      "Start at 125 IU/kg twice daily. Paediatric haematology guides subsequent doses and duration by anti-Xa and VTE course."
     ],
     "age": "child",
     "route": "SC",
     "ref": 0,
     "calc": {
      "per": 125,
      "unit": "units",
      "cap": null,
      "minKg": 8,
      "maxKg": 45,
      "minMonths": 24,
      "maxMonths": 96
     }
    },
    {
     "for": [
      "Симптомна ВТЕ, від 8 до <17 років",
      "Symptomatic VTE, 8 to <17 years"
     ],
     "dose": [
      "Почніть із 100 МО/кг двічі на добу. Подальші дози й тривалість визначає дитячий гематолог за анти-Ха та перебігом ВТЕ.",
      "Start at 100 IU/kg twice daily. Paediatric haematology guides subsequent doses and duration by anti-Xa and VTE course."
     ],
     "age": "child",
     "route": "SC",
     "ref": 0,
     "calc": {
      "per": 100,
      "unit": "units",
      "cap": null,
      "minKg": 15,
      "maxKg": 100,
      "minMonths": 96,
      "maxMonths": 204
     }
    }
   ]
  },
  {
   "id": "heparin",
   "name": [
    "Гепарин нефракціонований",
    "Unfractionated heparin"
   ],
   "group": "hemostasis",
   "use": [
    "Підшкірна профілактика ВТЕ при плановій операції в дорослих із високим тромботичним ризиком. При тромбозі в дітей — окрема в/в схема з лабораторним контролем.",
    "SC VTE prophylaxis for adults at high thrombotic risk undergoing elective surgery. The paediatric thrombosis regimen uses IV therapy with laboratory monitoring."
   ],
   "avoid": [
    "ГІТ в анамнезі, неконтрольована кровотеча. Для лікувальних доз потрібен лабораторний контроль. Уникайте одночасного приймання НПЗП.",
    "Prior HIT, uncontrolled bleeding. Therapeutic dosing requires laboratory support. Avoid concomitant NSAIDs."
   ],
   "organ": [
    "При нирковій або печінковій дисфункції частіше перевіряйте гемостаз. Лікувальну інфузію титруйте за лабораторним протоколом.",
    "Monitor haemostasis more closely in renal or hepatic dysfunction. Titrate therapeutic infusion by laboratory protocol."
   ],
   "watch": [
    "Звіряйте ОД/мл. Стежте за тромбоцитами й гематокритом. Узгодьте час нейроаксіальної анестезії. У немовлят лише без консервантів.",
    "Verify units/mL. Monitor platelets and haematocrit. Coordinate neuraxial timing. Preservative-free only in infants."
   ],
   "forms": [
    "Підшкірно або внутрішньовенно. Не використовуйте розчин для промивання катетера.",
    "Subcutaneous or intravenous. Do not use catheter flush solutions."
   ],
   "refs": [
    [
     "HEPARIN · DailyMed §§ 2.3–2.5, 2.7, 4–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7014808d-cec9-4b2c-8eb5-940493e356ab"
    ]
   ],
   "doses": [
    {
     "for": [
      "Високий ризик ВТЕ, планова операція за прийнятного ризику кровотечі",
      "High VTE risk, elective surgery with acceptable bleeding risk"
     ],
     "dose": [
      "5000 ОД за 2 год до втручання, далі 5000 ОД кожні 8–12 год протягом 7 днів або до повної мобілізації, якщо вона настає пізніше.",
      "5000 units 2 h before surgery, then 5000 units every 8–12 h for 7 days or until fully ambulant, whichever is later."
     ],
     "age": "adult",
     "route": "SC",
     "ref": 0
    },
    {
     "for": [
      "Лікування тромбозу в дітей, лише за протоколом гематолога",
      "Paediatric thrombosis treatment under haematology protocol"
     ],
     "dose": [
      "Початково 75–100 ОД/кг за 10 хв. Потім безперервно немовлятам 25–30 ОД/кг/год, дітям >1 року 18–20 ОД/кг/год. Титруйте за місцевим АЧТЧ, що відповідає анти-Ха 0,35–0,70 МО/мл.",
      "Initial 75–100 units/kg over 10 min. Then infuse continuously at 25–30 units/kg/h in infants or in children >1 year at 18–20 units/kg/h. Titrate using local aPTT equivalent to anti-Xa 0.35–0.70 IU/mL."
     ],
     "age": "child",
     "route": "IV",
     "ref": 0,
     "manual": "single/units"
    }
   ]
  },
  {
   "id": "fondaparinux",
   "name": [
    "Фондапаринукс",
    "Fondaparinux"
   ],
   "group": "hemostasis",
   "use": [
    "Тромбопрофілактика після ендопротезування кульшового чи колінного суглоба або операції при переломі проксимального відділу стегна. При ВТЕ в дітей — титрування за анти-Ха з калібратором фондапаринуксу.",
    "Prophylaxis after hip or knee arthroplasty or hip fracture surgery. For paediatric VTE titrate against fondaparinux-calibrated anti-Xa activity."
   ],
   "avoid": [
    "Активна значна кровотеча, бактеріальний ендокардит. Профілактика протипоказана дорослим <50 кг. Інші антитромботичні засоби підвищують ризик кровотечі.",
    "Active major bleeding, bacterial endocarditis. No adult prophylaxis below 50 kg. Other antithrombotics increase bleeding."
   ],
   "organ": [
    "Протипоказаний при CrCl <30 мл/хв. При 30–50 мл/хв можливе накопичення. При тяжкому ураженні печінки даних бракує.",
    "Contraindicated at CrCl <30 mL/min. Accumulation possible at 30–50 mL/min. Limited severe hepatic data."
   ],
   "watch": [
    "У дітей через 2–4 год після другої чи третьої дози визначте анти-Ха з калібратором фондапаринуксу. Ціль 0,5–1 мг/л. Повторюйте щотижня протягом місяця, далі кожні 1–3 місяці.",
    "In children use a fondaparinux-calibrated anti-Xa assay 2–4 h after dose two or three. Aim for 0.5–1 mg/L. Repeat weekly for one month, then every 1–3 months."
   ],
   "forms": [
    "Підшкірно. Шприц 2,5 мг/0,5 мл для профілактики.",
    "Subcutaneous. Prophylaxis syringe 2.5 mg/0.5 mL."
   ],
   "refs": [
    [
     "ARIXTRA · DailyMed §§ 2.2, 2.4–2.5, Tables 1–3, 4–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d3b30c68-cf45-4b46-8ba6-72090f7ba01a"
    ]
   ],
   "doses": [
    {
     "for": [
      "Ендопротезування кульшового чи колінного суглоба або операція при переломі проксимального стегна, ≥50 кг",
      "Hip or knee replacement or hip fracture surgery, ≥50 kg"
     ],
     "dose": [
      "2,5 мг раз на добу після гемостазу. Початок не раніше ніж через 6–8 год після операції. Курс 5–9 днів. Після перелому проксимального стегна рекомендовано продовжити ще до 24 днів.",
      "2.5 mg once daily after haemostasis. Start no earlier than 6–8 h postoperatively. Treat for 5–9 days. After hip fracture surgery extend by up to 24 additional days."
     ],
     "age": "adult",
     "route": "SC",
     "ref": 0,
     "protocols": [
      "vte"
     ],
     "limits": {
      "minKg": 50
     }
    },
    {
     "for": [
      "ВТЕ у дітей від 1 року, 10–20 кг",
      "Paediatric VTE, age ≥1 year and 10–20 kg"
     ],
     "dose": [
      "Почніть із 0,1 мг/кг раз на добу. Аптека округлює до найближчих 0,1 мг і готує індивідуальний шприц. Далі титруйте за анти-Ха.",
      "Start at 0.1 mg/kg daily. Pharmacy rounds to the nearest 0.1 mg and prepares an individual syringe. Then titrate by anti-Xa."
     ],
     "age": "child",
     "route": "SC",
     "ref": 0,
     "calc": {
      "per": 0.1,
      "unit": "mg",
      "cap": 7.5,
      "minKg": 10,
      "maxKg": 20,
      "minMonths": 12,
      "maxMonths": 216,
      "roundToTenth": true
     }
    },
    {
     "for": [
      "ВТЕ у дітей від 1 року, >20 кг, початковий вибір шприца",
      "Paediatric VTE, age ≥1 year, >20 kg, initial syringe selection"
     ],
     "dose": [
      "Раз на добу при >20–40 кг давайте 2,5 мг, при >40–60 кг 5 мг, при >60 кг 7,5 мг. Корекція за анти-Ха, максимум 7,5 мг/добу.",
      "Once daily for >20–40 kg give 2.5 mg, for >40–60 kg give 5 mg or for >60 kg give 7.5 mg. Adjust by anti-Xa, maximum 7.5 mg/day."
     ],
     "age": "child",
     "route": "SC",
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 12,
      "maxMonths": 216,
      "minKg": 20.001,
      "maxKg": 150,
      "bands": [
       [
        20.001,
        40,
        2.5
       ],
       [
        40.001,
        60,
        5
       ],
       [
        60.001,
        150,
        7.5
       ]
      ],
      "interval": 24
     }
    }
   ]
  },
  {
   "id": "rivaroxaban",
   "name": [
    "Ривароксабан",
    "Rivaroxaban"
   ],
   "group": "hemostasis",
   "use": [
    "Профілактика ВТЕ після ендопротезування. Лікування підтвердженого проксимального ТГВ або гемодинамічно стабільної ТЕЛА. Педіатрична схема потребує попередньої парентеральної антикоагуляції.",
    "Post-arthroplasty VTE prophylaxis. Treatment of confirmed proximal DVT or haemodynamically stable PE. Paediatric treatment requires initial parenteral anticoagulation."
   ],
   "avoid": [
    "Активна кровотеча. Уникайте сильних подвійних інгібіторів чи індукторів CYP3A та P-gp. Інші антикоагулянти посилюють кровотечу. При CrCl від 15 до <80 мл/хв уникайте одночасного блокування P-gp і помірного пригнічення CYP3A (наприклад, еритроміцином), якщо очікувана користь не переважає ризик.",
    "Active bleeding. Avoid potent combined CYP3A and P-gp inhibitors or inducers. Other anticoagulants compound bleeding. At CrCl 15 to <80 mL/min avoid combined P-gp and moderate CYP3A inhibitors such as erythromycin unless benefit outweighs risk."
   ],
   "organ": [
    "Дорослим уникайте при CrCl <15 мл/хв, при 15–29 мл/хв посильте нагляд. У дітей від 1 року уникайте при рШКФ <50 мл/хв/1,73 м², до 1 року звірте креатинін з віковим порогом. Не застосовуйте при Child–Pugh B/C або коагулопатії печінкового походження.",
    "In adults avoid at CrCl <15 mL/min and monitor closely at 15–29 mL/min. In children ≥1 year avoid if eGFR <50 mL/min/1.73 m², below 1 year check age-specific creatinine limits. Avoid Child–Pugh B/C or liver disease with coagulopathy."
   ],
   "watch": [
    "Звірте час останньої дози перед втручанням і нейроаксіальною анестезією. У дітей перераховуйте дозу при зміні маси.",
    "Confirm last dose before surgery and neuraxial anaesthesia. Recheck paediatric dose as weight changes."
   ],
   "forms": [
    "Перорально. Для лікування ВТЕ у дітей <30 кг лише суспензія 1 мг/мл.",
    "Oral. For paediatric VTE below 30 kg use 1 mg/mL suspension only."
   ],
   "refs": [
    [
     "XARELTO · DailyMed §§ 2.1–2.2, Tables 1–2, 4–5, 7–8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610"
    ],
    [
     "NICE NG158 · Diagnosis §§1.1–1.2, anticoagulation §§1.3–1.4, reperfusion and filters §§1.6–1.7",
     "https://www.nice.org.uk/guidance/ng158/chapter/Recommendations"
    ],
    [
     "ASRA · 5th edition, therapeutic apixaban and rivaroxaban around neuraxial procedures",
     "https://rapm.bmj.com/content/early/2025/10/16/rapm-2024-105766"
    ],
    [
     "NHS SPS · DOAC monitoring and creatinine clearance",
     "https://sps.nhs.uk/monitorings/doacs-direct-oral-anticoagulants-monitoring/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Профілактика після ендопротезування, лише після гемостазу",
      "Arthroplasty prophylaxis, only after haemostasis"
     ],
     "dose": [
      "Почніть через 6–10 год після операції. 10 мг раз на добу протягом 35 днів для кульшового суглоба або 12 днів для колінного.",
      "Start 6–10 h after surgery. Give 10 mg daily for 35 days after hip or 12 days after knee replacement."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "vte"
     ]
    },
    {
     "for": [
      "ВТЕ, після ≥5 днів парентеральної антикоагуляції, маса <12 кг",
      "VTE after ≥5 days of parenteral anticoagulation, weight <12 kg"
     ],
     "dose": [
      "До 6 місяців потрібні гестація ≥37 тижнів та ≥10 днів перорального годування. З їжею кожні 8 год. Маса в кг → разова доза в мг. 2,6–2,9 → 0,8. 3–3,9 → 0,9. 4–4,9 → 1,4. 5–6,9 → 1,6. 7–7,9 → 1,8. 8–8,9 → 2,4. 9–9,9 → 2,8. 10–11,9 → 3. Курс ≥3 місяців, при катетерному тромбозі до 2 років ≥1 місяця.",
      "Below 6 months require gestation ≥37 weeks and ≥10 days of oral feeding. Give with food every 8 h. Weight in kg → mg per dose. 2.6–2.9 → 0.8. 3–3.9 → 0.9. 4–4.9 → 1.4. 5–6.9 → 1.6. 7–7.9 → 1.8. 8–8.9 → 2.4. 9–9.9 → 2.8. 10–11.9 → 3. Treat ≥3 months, or for catheter thrombosis under age 2 years treat ≥1 month."
     ],
     "age": "child",
     "route": "PO",
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 6,
      "maxMonths": 216,
      "minKg": 2.6,
      "maxKg": 11.9,
      "bands": [
       [
        2.6,
        2.9,
        0.8
       ],
       [
        3,
        3.9,
        0.9
       ],
       [
        4,
        4.9,
        1.4
       ],
       [
        5,
        6.9,
        1.6
       ],
       [
        7,
        7.9,
        1.8
       ],
       [
        8,
        8.9,
        2.4
       ],
       [
        9,
        9.9,
        2.8
       ],
       [
        10,
        11.9,
        3
       ]
      ],
      "interval": 8
     }
    },
    {
     "for": [
      "ВТЕ у дітей ≥12 кг після ≥5 днів парентеральної антикоагуляції",
      "Paediatric VTE ≥12 kg after ≥5 days of parenteral anticoagulation"
     ],
     "dose": [
      "З їжею. При 12–29,9 кг давайте 5 мг кожні 12 год. При 30–49,9 кг давайте 15 мг раз на добу, при ≥50 кг 20 мг раз на добу. Курс ≥3 місяців, при катетерному тромбозі до 2 років ≥1 місяця.",
      "With food. For 12–29.9 kg give 5 mg every 12 h. For 30–49.9 kg give 15 mg daily or for ≥50 kg give 20 mg daily. Treat ≥3 months, or for catheter thrombosis under age 2 years treat ≥1 month."
     ],
     "age": "child",
     "route": "PO",
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 6,
      "maxMonths": 216,
      "minKg": 12,
      "maxKg": 150,
      "bands": [
       [
        12,
        29.9,
        5
       ],
       [
        30,
        49.9,
        15
       ],
       [
        50,
        150,
        20
       ]
      ],
      "interval": 0,
      "intervals": [
       12,
       24,
       24
      ]
     }
    },
    {
     "for": [
      "Підтверджений проксимальний ТГВ або стабільна ТЕЛА · початок лікування, від 18 років",
      "Confirmed proximal DVT or stable PE · initial treatment from age 18"
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "vte-treatment"
     ],
     "dose": [
      "Дні 1–21 — по 15 мг перорально двічі на добу з їжею. З дня 22 — по 20 мг раз на добу з їжею. Загальний курс щонайменше 3 місяці. Якщо хворий не може їсти, узгодьте інший варіант.",
      "Days 1–21, give 15 mg orally twice daily with food. From day 22, give 20 mg once daily with food. Treat for at least 3 months in total. Arrange an alternative if oral feeding is impossible."
     ]
    }
   ],
   "keywords": "xarelto ксарелто ВТЕ ТГВ ТЕЛА венозний тромбоз тромбоемболія антикоагуляція VTE DVT PE venous thrombosis pulmonary embolism anticoagulation",
   "context": {
    "vte-treatment": {
     "use": [
      "Для гемодинамічно стабільних дорослих із надійним гемостазом. Оберіть один препарат. Доза для профілактики після ендопротезування недостатня для лікування гострої ВТЕ.",
      "For haemodynamically stable adults with secure haemostasis. Choose one drug. The arthroplasty prophylaxis dose is inadequate for acute VTE treatment."
     ],
     "forms": [
      "Таблетки. Звірте дозування таблетки та запишіть календарну дату переходу на наступну схему.",
      "Tablets. Verify strength and record the exact date of the dose change."
     ],
     "watch": [
      "Не починайте за наявности нейроаксіального катетера. Час після пункції або видалення катетера узгодьте з анестезіологом. Перевірте попередню антикоагуляцію, рану й гемоглобін. Новий біль у спині або слабкість ніг потребують негайного виключення спінальної гематоми.",
      "Do not start with a neuraxial catheter in place. Agree timing after puncture or catheter removal with anaesthesia. Check prior anticoagulation, the wound and haemoglobin. New back pain or leg weakness requires urgent exclusion of spinal haematoma."
     ],
     "avoid": [
      "Активна кровотеча, тяжка алергія на ривароксабан. Уникайте сильних подвійних інгібіторів або індукторів P-gp і CYP3A. Інші антикоагулянти, антиагреганти й НПЗП підвищують ризик кровотечі. При CrCl від 15 до <80 мл/хв уникайте одночасного блокування P-gp і помірного пригнічення CYP3A (наприклад, еритроміцином), якщо очікувана користь не переважає ризик.",
      "Active bleeding or severe rivaroxaban hypersensitivity. Avoid strong dual P-gp and CYP3A inhibitors or inducers. Other anticoagulants, antiplatelets and NSAIDs increase bleeding risk. At CrCl 15 to <80 mL/min avoid combined P-gp and moderate CYP3A inhibitors such as erythromycin unless benefit outweighs risk."
     ],
     "organ": [
      "Схема для стабільного CrCl ≥30 мл/хв. За інструкцією США при CrCl 15–29 мл/хв дані обмежені, потрібні індивідуальний вибір і пильний нагляд. Уникайте при CrCl <15 мл/хв, Child–Pugh B/C та печінковій коагулопатії.",
      "This pathway assumes stable CrCl ≥30 mL/min. US label data are limited at CrCl 15–29 mL/min. Individualise treatment and monitor closely. Avoid at CrCl <15 mL/min, in Child–Pugh B/C or hepatic coagulopathy."
     ]
    }
   }
  },
  {
   "id": "apixaban",
   "name": [
    "Апіксабан",
    "Apixaban"
   ],
   "group": "hemostasis",
   "use": [
    "Післяопераційна профілактика ВТЕ після ендопротезування або лікування підтвердженої ВТЕ. Для гострого тромбозу оберіть лікувальну схему й зафіксуйте дату зміни дози.",
    "VTE prophylaxis after arthroplasty or treatment of confirmed VTE. For acute thrombosis select the treatment regimen and record the dose transition date."
   ],
   "avoid": [
    "Активна кровотеча. При дозі 2,5 мг двічі на добу уникайте одночасного приймання сильних подвійних інгібіторів P-gp і CYP3A4. Уникайте сильних індукторів обох шляхів.",
    "Active bleeding. At 2.5 mg twice daily avoid combined strong P-gp and CYP3A4 inhibitors. Avoid strong dual inducers."
   ],
   "organ": [
    "Для профілактики ВТЕ у дорослих США не вимагають корекції, при CrCl <15 мл/хв або діалізі бракує клінічних даних. У дітей ≥2 років уникайте при рШКФ <30 мл/хв/1,73 м², до 2 років перевірте віковий поріг. При Child–Pugh C не рекомендовано.",
    "US adult VTE prophylaxis needs no renal adjustment, but clinical data are lacking with CrCl <15 mL/min or dialysis. In children ≥2 years avoid at eGFR <30 mL/min/1.73 m² and check age limits below 2. Not recommended in Child–Pugh C."
   ],
   "watch": [
    "При новому болю в спині чи слабкості ніг після нейроаксіальної пункції терміново виключіть гематому.",
    "New back pain or leg weakness after neuraxial puncture warrants urgent evaluation for haematoma."
   ],
   "forms": [
    "Перорально. Дітям <4 кг потрібна форма 0,15 мг, від 4 до <35 кг таблетки для суспензії по 0,5 мг.",
    "Oral. Children <4 kg require the 0.15 mg sprinkle formulation, and 4 to <35 kg require 0.5 mg tablets for suspension."
   ],
   "refs": [
    [
     "ELIQUIS · DailyMed §§ 2.1–2.2, Table 1, 4–5, 7–8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418a-acb6-c5450daae9b0"
    ],
    [
     "NICE NG158 · Diagnosis §§1.1–1.2, anticoagulation §§1.3–1.4, reperfusion and filters §§1.6–1.7",
     "https://www.nice.org.uk/guidance/ng158/chapter/Recommendations"
    ],
    [
     "ASRA · 5th edition, therapeutic apixaban and rivaroxaban around neuraxial procedures",
     "https://rapm.bmj.com/content/early/2025/10/16/rapm-2024-105766"
    ],
    [
     "NHS SPS · DOAC monitoring and creatinine clearance",
     "https://sps.nhs.uk/monitorings/doacs-direct-oral-anticoagulants-monitoring/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Профілактика після ендопротезування, лише після гемостазу",
      "Arthroplasty prophylaxis, only after haemostasis"
     ],
     "dose": [
      "2,5 мг двічі на добу з 12–24 год після втручання. Курс 35 днів після операції на кульшовому суглобі, 12 днів на колінному.",
      "2.5 mg twice daily starting 12–24 h postoperatively. Continue for 35 days after hip or 12 days after knee replacement."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "vte"
     ]
    },
    {
     "for": [
      "Підтверджений проксимальний ТГВ або стабільна ТЕЛА · початок лікування, від 18 років",
      "Confirmed proximal DVT or stable PE · initial treatment from age 18"
     ],
     "dose": [
      "Дні 1–7 — по 10 мг перорально двічі на добу. З дня 8 — по 5 мг двічі на добу, незалежно від їди. Загальний курс щонайменше 3 місяці. Не застосовуйте критерії зниження дози для фібриляції передсердь.",
      "Days 1–7, give 10 mg orally twice daily. From day 8, give 5 mg twice daily, with or without food. Treat for at least 3 months in total. The atrial fibrillation dose reduction criteria do not apply."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "vte-treatment"
     ]
    },
    {
     "for": [
      "ВТЕ в дітей, від народження, ≥2,6 кг, після ≥5 днів антикоагуляції",
      "Paediatric VTE from birth, ≥2.6 kg, after ≥5 days of anticoagulation"
     ],
     "dose": [
      "Двічі на добу. Після маси у кг вказано разову дозу в мг за дні 1–7 → з дня 8. Тривалість індивідуальна.\n2,6–<4 кг · 0,3 → 0,15\n4–<6 кг · 1 → 0,5\n6–<9 кг · 2 → 1\n9–<12 кг · 3 → 1,5\n12–<18 кг · 4 → 2\n18–<25 кг · 6 → 3\n25–<35 кг · 8 → 4\n≥35 кг · 10 → 5",
      "Twice daily. Each weight band gives mg per dose on days 1–7 → from day 8. Individualise duration.\n2.6–<4 kg · 0.3 → 0.15\n4–<6 kg · 1 → 0.5\n6–<9 kg · 2 → 1\n9–<12 kg · 3 → 1.5\n12–<18 kg · 4 → 2\n18–<25 kg · 6 → 3\n25–<35 kg · 8 → 4\n≥35 kg · 10 → 5"
     ],
     "age": "child",
     "route": "PO",
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 0,
      "maxMonths": 216,
      "minKg": 2.6,
      "maxKg": 150,
      "bands": [
       [
        2.6,
        3.999,
        0.3,
        0.15
       ],
       [
        4,
        5.999,
        1,
        0.5
       ],
       [
        6,
        8.999,
        2,
        1
       ],
       [
        9,
        11.999,
        3,
        1.5
       ],
       [
        12,
        17.999,
        4,
        2
       ],
       [
        18,
        24.999,
        6,
        3
       ],
       [
        25,
        34.999,
        8,
        4
       ],
       [
        35,
        150,
        10,
        5
       ]
      ],
      "interval": 12,
      "neonatal": true
     }
    }
   ],
   "keywords": "eliquis еліквіс ВТЕ ТГВ ТЕЛА венозний тромбоз тромбоемболія антикоагуляція VTE DVT PE venous thrombosis pulmonary embolism anticoagulation",
   "context": {
    "vte-treatment": {
     "use": [
      "Для гемодинамічно стабільних дорослих із надійним гемостазом. Оберіть один препарат. Доза для профілактики після ендопротезування недостатня для лікування гострої ВТЕ.",
      "For haemodynamically stable adults with secure haemostasis. Choose one drug. The arthroplasty prophylaxis dose is inadequate for acute VTE treatment."
     ],
     "forms": [
      "Таблетки. Звірте дозування таблетки та запишіть календарну дату переходу на наступну схему.",
      "Tablets. Verify strength and record the exact date of the dose change."
     ],
     "watch": [
      "Не починайте за наявности нейроаксіального катетера. Час після пункції або видалення катетера узгодьте з анестезіологом. Перевірте попередню антикоагуляцію, рану й гемоглобін. Новий біль у спині або слабкість ніг потребують негайного виключення спінальної гематоми.",
      "Do not start with a neuraxial catheter in place. Agree timing after puncture or catheter removal with anaesthesia. Check prior anticoagulation, the wound and haemoglobin. New back pain or leg weakness requires urgent exclusion of spinal haematoma."
     ],
     "avoid": [
      "Активна кровотеча, тяжка алергія на апіксабан. Уникайте сильних подвійних індукторів P-gp і CYP3A4. За сильних подвійних інгібіторів стандартна схема нижче не підходить. Інші антикоагулянти, антиагреганти й НПЗП підвищують ризик кровотечі.",
      "Active bleeding or severe apixaban hypersensitivity. Avoid strong dual P-gp and CYP3A4 inducers. The standard regimen below does not apply with strong dual inhibitors. Other anticoagulants, antiplatelets and NSAIDs increase bleeding risk."
     ],
     "organ": [
      "Схема для стабільного CrCl ≥30 мл/хв. За нижчих значень або гострого ураження нирок індивідуалізуйте вибір антикоагулянта. Інструкція США не передбачає ниркової корекції при ВТЕ, але при CrCl <15 мл/хв чи діалізі бракує клінічних даних. Для Child–Pugh B дозування не визначено, при C не рекомендовано.",
      "This pathway assumes stable CrCl ≥30 mL/min. Individualise anticoagulant selection below this level or with acute kidney injury. The US label specifies no renal adjustment for VTE, but clinical data are lacking at CrCl <15 mL/min or on dialysis. No established dose in Child–Pugh B, not recommended in C."
     ]
    }
   }
  },
  {
   "id": "dabigatran",
   "name": [
    "Дабігатрану етексилат",
    "Dabigatran etexilate"
   ],
   "group": "hemostasis",
   "use": [
    "Тромбопрофілактика після ендопротезування кульшового суглоба. Для лікування гострої ВТЕ потрібен попередній парентеральний антикоагулянт. Перевірте нирковий кліренс.",
    "Thromboprophylaxis after hip replacement. Acute VTE treatment requires initial parenteral anticoagulation. Verify renal clearance."
   ],
   "avoid": [
    "Активна кровотеча або механічний клапан серця. Уникайте рифампіцину. При CrCl <50 мл/хв уникайте інгібіторів P-gp для наведених схем ВТЕ.",
    "Active bleeding or mechanical heart valve. Avoid rifampicin. For these VTE indications avoid P-gp inhibitors when CrCl <50 mL/min."
   ],
   "organ": [
    "Дорослим потрібен CrCl >30 мл/хв, дітям рШКФ ≥50 мл/хв/1,73 м². При гострому погіршенні функції нирок припиніть і переоцініть лікування.",
    "Requires adult CrCl >30 mL/min or paediatric eGFR ≥50 mL/min/1.73 m². Stop and reassess in acute renal failure."
   ],
   "watch": [
    "Перевірте функцію нирок перед блокадою чи операцією. Специфічний антидот при невідкладних показаннях — ідаруцизумаб.",
    "Check renal function before a block or surgery. Idarucizumab is the specific antidote in emergencies."
   ],
   "forms": [
    "Капсули 75, 110, 150 мг ковтають цілими. Не відкривайте й не замінюйте гранулами в тій самій дозі.",
    "Swallow 75, 110 or 150 mg capsules whole. Do not open or substitute pellets mg for mg."
   ],
   "refs": [
    [
     "PRADAXA · DailyMed §§ 2.2–2.5, 4–5, 7–8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ba74e3cd-b06f-4145-b284-5fd6b84ff3c9"
    ]
   ],
   "doses": [
    {
     "for": [
      "Заміна кульшового суглоба, схема США",
      "Hip replacement, US regimen"
     ],
     "dose": [
      "Після гемостазу через 1–4 год після операції 110 мг одноразово, потім 220 мг раз на добу 28–35 днів. Якщо починаєте пізніше дня операції, перша доза після гемостазу 220 мг.",
      "Once haemostasis is secure at 1–4 h postoperatively give 110 mg once, then 220 mg daily for 28–35 days. If starting after the day of surgery, give 220 mg as the first dose after haemostasis."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0
    },
    {
     "for": [
      "Гострий ТГВ або ТЕЛА після 5–10 днів парентеральної антикоагуляції",
      "Acute DVT or PE after 5–10 days of parenteral anticoagulation"
     ],
     "dose": [
      "150 мг двічі на добу. Тривалість залежить від причини тромбозу та ризику кровотечі.",
      "150 mg twice daily. Determine duration by cause and bleeding risk."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0
    },
    {
     "for": [
      "ВТЕ, 8–<18 років, після ≥5 днів парентеральної антикоагуляції, лише якщо дитина ковтає цілі капсули",
      "VTE, 8 to <18 years, after ≥5 days of parenteral anticoagulation, only if able to swallow whole capsules"
     ],
     "dose": [
      "Разова доза двічі на добу за фактичною масою.\n11–<16 кг · 75 мг\n16–<26 кг · 110 мг\n26–<41 кг · 150 мг\n41–<61 кг · 185 мг\n61–<81 кг · 220 мг\n≥81 кг · 260 мг. При зміні маси перегляньте дозу.",
      "Dose per administration, twice daily by actual weight.\n11–<16 kg · 75 mg\n16–<26 kg · 110 mg\n26–<41 kg · 150 mg\n41–<61 kg · 185 mg\n61–<81 kg · 220 mg\n≥81 kg · 260 mg. Reassess as weight changes."
     ],
     "age": "child",
     "route": "PO",
     "ref": 0,
     "calc": {
      "unit": "mg",
      "minMonths": 96,
      "maxMonths": 216,
      "minKg": 11,
      "maxKg": 150,
      "bands": [
       [
        11,
        15.999,
        75
       ],
       [
        16,
        25.999,
        110
       ],
       [
        26,
        40.999,
        150
       ],
       [
        41,
        60.999,
        185
       ],
       [
        61,
        80.999,
        220
       ],
       [
        81,
        150,
        260
       ]
      ],
      "interval": 12
     }
    }
   ]
  },
  {
   "id": "edoxaban",
   "name": [
    "Едоксабан",
    "Edoxaban"
   ],
   "group": "hemostasis",
   "use": [
    "Перехід на пероральне лікування ТГВ чи ТЕЛА після початкової парентеральної антикоагуляції. До переходу звірте масу тіла, CrCl та лікарські взаємодії.",
    "Oral DVT or PE treatment following initial parenteral anticoagulation. Verify body weight, CrCl and drug interactions before switching."
   ],
   "avoid": [
    "Активна патологічна кровотеча. Уникайте рифампіцину. Перевірте взаємодії з інгібіторами P-gp, зокрема верапаміл і хінідин.",
    "Active pathological bleeding. Avoid rifampicin. Review P-gp inhibitors including verapamil and quinidine."
   ],
   "organ": [
    "Розрахуйте CrCl за Cockcroft–Gault. При CrCl <15 мл/хв або Child–Pugh B/C препарат не рекомендовано.",
    "Calculate Cockcroft–Gault CrCl. Not recommended at CrCl <15 mL/min or Child–Pugh B/C."
   ],
   "watch": [
    "Перед операцією перевірте час останньої дози. Контролюйте гемоглобін. Поріг CrCl >95 мл/хв в інструкції США стосується фібриляції передсердь.",
    "Check last dose before surgery. Monitor haemoglobin. The US CrCl >95 mL/min restriction applies to atrial fibrillation."
   ],
   "forms": [
    "Таблетки 15, 30, 60 мг.",
    "15, 30 and 60 mg tablets."
   ],
   "refs": [
    [
     "SAVAYSA · DailyMed §§ 2.2, 4–5, 7–8, 14.2",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e77d3400-56ad-11e3-949a-0800200c9a66"
    ]
   ],
   "doses": [
    {
     "for": [
      "Лікування після 5–10 днів парентеральної антикоагуляції",
      "Treatment after 5–10 days of parenteral anticoagulation"
     ],
     "dose": [
      "60 мг раз на добу. Зменште до 30 мг раз на добу при CrCl 15–50 мл/хв, масі ≤60 кг або прийманні визначених інструкцією інгібіторів P-gp. Достатньо одного критерію. Тривалість за ризиком рецидиву.",
      "60 mg daily. Reduce to 30 mg daily for CrCl 15–50 mL/min, weight ≤60 kg or a label-specified P-gp inhibitor. One criterion suffices. Duration depends on recurrence risk."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0
    }
   ]
  },
  {
   "id": "warfarin",
   "name": [
    "Варфарин",
    "Warfarin"
   ],
   "group": "hemostasis",
   "use": [
    "Лікування ВТЕ з титруванням за міжнародним нормалізованим відношенням (МНВ). Наведена схема стосується першого епізоду ТГВ або ТЕЛА, спровокованого минущим чинником.",
    "INR-guided VTE treatment. This regimen covers a first DVT or PE provoked by a transient risk factor."
   ],
   "avoid": [
    "Активна кровотеча, вагітність при лікуванні ВТЕ, спінальна пункція під антикоагуляцією. Антибіотики та протигрибкові засоби можуть змінити МНВ.",
    "Active bleeding, pregnancy for VTE treatment and spinal puncture during anticoagulation. Antibiotics and antifungals can alter INR."
   ],
   "organ": [
    "При ураженні печінки чутливість підвищується. При нирковій недостатності частіше контролюйте МНВ та ознаки кровотечі.",
    "Hepatic impairment increases sensitivity. Monitor INR and bleeding more frequently in renal dysfunction."
   ],
   "watch": [
    "До стабілізації перевіряйте МНВ щодня. Підтримуйте сталий вміст вітаміну K в раціоні. При великій кровотечі потрібна термінова реверсія.",
    "Check INR daily until stable. Keep dietary vitamin K intake consistent. Major bleeding requires urgent reversal."
   ],
   "forms": [
    "Перорально. Уточнюйте силу таблетки в мг, колір залежить від виробника.",
    "Oral. Confirm tablet strength in mg rather than relying on colour."
   ],
   "refs": [
    [
     "JANTOVEN · DailyMed §§ 2.2–2.4, 2.8, 4–5, 7–8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=19a69a72-ac5d-45d5-a94d-a5aaecbe4730"
    ],
    [
     "LOVENOX · DailyMed §§ 2.2",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59"
    ]
   ],
   "doses": [
    {
     "for": [
      "Перший ТГВ або ТЕЛА після минущого чинника, генотип невідомий",
      "First DVT or PE provoked by a transient factor, genotype unknown"
     ],
     "dose": [
      "Початково зазвичай 2–5 мг раз на добу, менше у літніх пацієнтів зі старечою астенією. Поєднуйте з лікувальним гепарином щонайменше 5 днів і до стійкого МНВ 2–3. Коригуйте за МНВ. Загальний курс 3 місяці.",
      "Usually start 2–5 mg daily, lower in frail older patients. Overlap therapeutic heparin for at least 5 days and until INR is stable at 2–3. Titrate by INR. Total course 3 months."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0
    }
   ]
  },
  {
   "id": "aspirin",
   "name": [
    "Ацетилсаліцилова кислота (аспірин)",
    "Acetylsalicylic acid (aspirin)"
   ],
   "group": "hemostasis",
   "use": [
    "Варіант тромбопрофілактики за британським протоколом при плановому ендопротезуванні. Початок і послідовність препаратів залежать від оперованого суглоба.",
    "UK thromboprophylaxis option after elective arthroplasty. Select timing and drug sequence by operated joint."
   ],
   "avoid": [
    "Гіперчутливість до саліцилатів, активні або рецидивні виразки, кровотеча, геморагічний діатез, подагра, метотрексат >15 мг/тиждень. Не використовуйте цю схему в дітей або в III триместрі.",
    "Salicylate hypersensitivity, active or recurrent ulcers, bleeding, bleeding diathesis, gout or methotrexate >15 mg/week. Do not use this regimen in children or the third trimester."
   ],
   "organ": [
    "Протипоказана тяжка ниркова чи печінкова недостатність.",
    "Contraindicated in severe renal or hepatic impairment."
   ],
   "watch": [
    "Зіставте ризик ВТЕ і кровотечі. При попередній ВТЕ, раку чи шлунково-кишковій кровотечі узгодьте інший варіант. Це не схема лікування тромбозу.",
    "Balance VTE and bleeding risks. Review alternatives after prior VTE, cancer or gastrointestinal bleeding. This regimen does not treat established thrombosis."
   ],
   "forms": [
    "Перорально. Кишковорозчинну таблетку ковтають цілою.",
    "Oral. Swallow gastro-resistant tablets whole."
   ],
   "refs": [
    [
     "Royal Devon NHS · VTE prophylaxis, pp. 37–38",
     "https://www.royaldevon.nhs.uk/media/dsyind0e/foi-rdf2473-24-management-of-oral-anticoagulants-in-elective-surgery.pdf#page=37"
    ],
    [
     "NICE NG89 · 1.11.5, 1.11.8",
     "https://www.nice.org.uk/guidance/ng89/chapter/Recommendations"
    ],
    [
     "Aspirin 75 mg · SmPC §§ 4.2–4.6",
     "https://www.medicines.org.uk/emc/product/2614/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Планова заміна кульшового суглоба",
      "Elective hip replacement"
     ],
     "dose": [
      "Завершіть 10 днів низькомолекулярного гепарину, потім 150 мг аспірину раз на добу ще 28 днів.",
      "Complete 10 days of low molecular weight heparin, then give aspirin 150 mg daily for a further 28 days."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0
    },
    {
     "for": [
      "Планова заміна колінного суглоба",
      "Elective knee replacement"
     ],
     "dose": [
      "Після операції 150 мг раз на добу протягом 14 днів.",
      "Postoperatively give 150 mg once daily for 14 days."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0
    }
   ],
   "keywords": "acetylsalicylic acid ацетилсаліцилова кислота"
  },
  {
   "id": "clopidogrel",
   "name": [
    "Клопідогрель",
    "Clopidogrel"
   ],
   "group": "hemostasis",
   "use": [
    "Вторинна профілактика артеріальних подій. Уточніть показання до переривання терапії перед операцією.",
    "Secondary prevention of arterial events. Review the indication before perioperative interruption."
   ],
   "avoid": [
    "Активна кровотеча або гіперчутливість. Омепразол і езомепразол знижують ефект. НПЗП посилюють кровотечу.",
    "Active bleeding or hypersensitivity. Omeprazole and esomeprazole reduce activity. NSAIDs increase bleeding."
   ],
   "organ": [
    "Досвід при помірній і тяжкій нирковій недостатності обмежений. При ураженні печінки оцініть ризик кровотечі.",
    "Limited experience in moderate and severe renal impairment. Assess bleeding risk in liver disease."
   ],
   "watch": [
    "Після коронарного стентування встановіть дату втручання та разом із кардіологом оцініть ризик тромбозу стента. Якщо для планової операції з високим ризиком кровотечі потрібна перерва, припиніть за 5 днів і відновіть після гемостазу. Для нейроаксіальної блокади визначте окремий інтервал.",
    "After coronary stenting document the intervention date and assess stent thrombosis risk with cardiology. If interruption is required for elective high-bleeding-risk surgery, stop 5 days before and resume after haemostasis. Determine a separate interval for neuraxial blockade."
   ],
   "forms": [
    "Таблетки 75 і 300 мг.",
    "75 and 300 mg tablets."
   ],
   "refs": [
    [
     "PLAVIX · DailyMed §§ 2.2, 4, 5.3, 7–8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=de8b0b67-eb25-4684-83b5-7ad785314227"
    ]
   ],
   "doses": [
    {
     "for": [
      "Перенесений інфаркт, ішемічний інсульт або встановлена хвороба периферичних артерій",
      "Recent myocardial infarction, ischaemic stroke or established peripheral arterial disease"
     ],
     "dose": [
      "75 мг раз на добу без навантажувальної дози. Тривалість залежить від судинного показання. Не замінює профілактики ВТЕ.",
      "75 mg once daily without a loading dose. Duration follows the vascular indication. It does not replace VTE prophylaxis."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0
    }
   ]
  },
  {
   "id": "tranexamic-acid",
   "name": [
    "Транексамова кислота (TXA)",
    "Tranexamic acid (TXA)"
   ],
   "group": "hemostasis",
   "use": [
    "Велика травма з активною кровотечею або значним ризиком крововтрати. Документуйте час травми й розпочніть в/в введення якомога раніше, у межах 3 год від травми.",
    "Major trauma with active bleeding or substantial haemorrhage risk. Document injury time and initiate IV therapy as early as possible within 3 h of injury."
   ],
   "avoid": [
    "Внутрішньосудинне тромбоутворення, субарахноїдальний крововилив за інструкцією США, гіперчутливість. Перевірте супутні протромботичні засоби.",
    "Active intravascular clotting, subarachnoid haemorrhage per US label and hypersensitivity. Review prothrombotic agents."
   ],
   "organ": [
    "Виводиться нирками. При недостатності перевірте підтримувальну дозу за травматологічним протоколом.",
    "Renally cleared. In renal impairment review maintenance dosing against the trauma protocol."
   ],
   "watch": [
    "Виключно внутрішньовенно. Нейроаксіальне введення може бути смертельним. Швидке введення спричиняє гіпотензію. Контролюйте тиск та судоми.",
    "IV only. Neuraxial injection can be fatal. Rapid administration causes hypotension. Monitor blood pressure and seizures."
   ],
   "forms": [
    "100 мг/мл. Маркуйте шприц та відокремлюйте від місцевих анестетиків.",
    "100 mg/mL. Label the syringe and store separately from local anaesthetics."
   ],
   "refs": [
    [
     "European trauma guideline, 6th ed. · recommendations 23, 33",
     "https://pubmed.ncbi.nlm.nih.gov/36859355/"
    ],
    [
     "North West Children’s Major Trauma ODN · pp. 22, 46",
     "https://nwchildrenstrauma.nhs.uk/_file/VlLdjsbyeY_318097.pdf#page=22"
    ],
    [
     "CYKLOKAPRON · DailyMed §§ 2.2–2.3, 4–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6e89a7d9-4da4-42aa-b7f8-c602c24eefe5"
    ],
    [
     "European trauma bleeding guideline 6e · recommendations 23 and 33",
     "https://link.springer.com/article/10.1186/s13054-023-04327-7"
    ]
   ],
   "doses": [
    {
     "for": [
      "Кровотеча при травмі, початок у межах 3 год",
      "Traumatic haemorrhage, start within 3 h"
     ],
     "dose": [
      "1 г за 10 хв одноразово, потім 1 г безперервно за 8 год. Не відкладайте до отримання результатів тромбоеластометрії.",
      "Give 1 g over 10 min once, then 1 g infused over 8 h. Do not wait for thromboelastometry."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 3,
     "protocols": [
      "haemorrhage"
     ]
    },
    {
     "for": [
      "Діти до 16 років, велика кровотеча в межах 3 год, розрахунок першої дози",
      "Children under 16 years with major bleeding within 3 h, first dose calculation"
     ],
     "dose": [
      "15 мг/кг, не більше 1000 мг, одноразово за 10 хв. Потім 2 мг/кг/год, максимум 125 мг/год протягом 8 год або до зупинки кровотечі. Немовлятам схему погодьте з дитячою реанімацією.",
      "15 mg/kg, maximum 1000 mg, once over 10 min. Then 2 mg/kg/h, maximum 125 mg/h, for 8 h or until bleeding stops. Consult paediatric intensive care for infants."
     ],
     "age": "child",
     "route": "IV",
     "ref": 1,
     "calc": {
      "per": 15,
      "unit": "mg",
      "cap": 1000,
      "minKg": 3,
      "maxKg": 100,
      "minMonths": 1,
      "maxMonths": 192,
      "initial": true,
      "maintenancePerHour": 2,
      "maintenanceLimit": 125
     }
    }
   ],
   "keywords": "txa транексам"
  },
  {
   "id": "fibrinogen",
   "name": [
    "Фібриноген людини",
    "Human fibrinogen concentrate"
   ],
   "group": "hemostasis",
   "use": [
    "Масивна кровотеча з набутим дефіцитом фібриногену. При травмі показник за Клаусом ≤1,5 г/л або в’язкоеластичні ознаки функціонального дефіциту обґрунтовують замісну терапію.",
    "Major bleeding with acquired fibrinogen deficiency. In trauma, Clauss fibrinogen ≤1.5 g/L or viscoelastic evidence of functional deficiency supports replacement."
   ],
   "avoid": [
    "Тяжка реакція на фібриноген чи компоненти препарату. Контролюйте ризик тромбозу. Не змішуйте з іншими ліками.",
    "Severe reaction to fibrinogen or excipients. Monitor for thrombosis. Do not mix with other medicines."
   ],
   "organ": [
    "При ураженні печінки чи нирок керуйтеся виміряним дефіцитом і клінічною кровотечею. Оцініть інші причини коагулопатії.",
    "In liver or kidney disease use measured deficit and clinical bleeding to guide replacement. Assess other causes of coagulopathy."
   ],
   "watch": [
    "Перевірте фібриноген або FIBTEM після введення. Додаткову дозу FIBRYGA розглядайте лише при тривалій кровотечі та фібриногені ≤2 г/л або FIBTEM A10 ≤10 мм. При набутому дефіциті не перевищуйте 20 мл/хв.",
    "Recheck fibrinogen or FIBTEM after infusion. Consider additional FIBRYGA only with ongoing bleeding and fibrinogen ≤2 g/L or FIBTEM A10 ≤10 mm. For acquired deficiency do not exceed 20 mL/min."
   ],
   "forms": [
    "FIBRYGA 1 г у 50 мл або 2 г у 100 мл після відновлення. За відсутності концентрату розгляньте кріопреципітат за місцевим протоколом.",
    "FIBRYGA 1 g in 50 mL or 2 g in 100 mL after reconstitution. If unavailable consider cryoprecipitate under the local protocol."
   ],
   "refs": [
    [
     "FIBRYGA · DailyMed §§ 2.1–2.3, 4–5, 8.4",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e3422d2a-2cb6-6f49-0be7-cb960b3d5bd5"
    ],
    [
     "European trauma guideline, 6th ed. · recommendation 29",
     "https://pubmed.ncbi.nlm.nih.gov/36859355/"
    ]
   ],
   "doses": [
    {
     "for": [
      "FIBRYGA при набутому дефіциті й кровотечі",
      "FIBRYGA for bleeding with acquired deficiency"
     ],
     "dose": [
      "Початково 4 г одноразово. Наступна доза залежить від гемостазу й повторних вимірювань.",
      "Initial 4 g once. Guide further treatment by haemostasis and repeat testing."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0,
     "protocols": [
      "haemorrhage"
     ]
    },
    {
     "for": [
      "FIBRYGA при набутому дефіциті й кровотечі, <12 років",
      "FIBRYGA for bleeding with acquired deficiency, <12 years"
     ],
     "dose": [
      "70 мг/кг одноразово. Подальші дози тільки після повторної оцінки. Немовлятам потрібен дитячий трансфузіолог.",
      "70 mg/kg once. Reassess before any repeat dose. Infants require paediatric transfusion expertise."
     ],
     "age": "child",
     "route": "IV",
     "ref": 0,
     "calc": {
      "per": 70,
      "unit": "mg",
      "cap": null,
      "minKg": 3,
      "maxKg": 60,
      "minMonths": 1,
      "maxMonths": 144
     }
    },
    {
     "for": [
      "FIBRYGA при набутому дефіциті й кровотечі, 12–17 років",
      "FIBRYGA for bleeding with acquired deficiency, 12–17 years"
     ],
     "dose": [
      "50 мг/кг одноразово. Подальші дози визначайте за результатами контролю.",
      "50 mg/kg once. Repeat dosing guided by reassessment."
     ],
     "age": "child",
     "route": "IV",
     "ref": 0,
     "calc": {
      "per": 50,
      "unit": "mg",
      "cap": null,
      "minKg": 20,
      "maxKg": 100,
      "minMonths": 144,
      "maxMonths": 216
     }
    }
   ]
  },
  {
   "id": "pcc",
   "name": [
    "Чотирифакторний концентрат протромбінового комплексу (4F-PCC)",
    "Four-factor prothrombin complex concentrate (4F-PCC)"
   ],
   "group": "hemostasis",
   "use": [
    "Невідкладна реверсія варфарину при великій кровотечі або потребі в екстреному втручанні. Для KCENTRA визначте актуальне МНВ до введення та масу тіла.",
    "Emergency warfarin reversal for major bleeding or urgent intervention. Obtain the current pretreatment INR and body weight for KCENTRA dosing."
   ],
   "avoid": [
    "ДВЗ-синдром, ГІТ або тяжка реакція на компоненти. KCENTRA містить гепарин. Схема не призначена для прямих пероральних антикоагулянтів.",
    "DIC, HIT or severe component hypersensitivity. KCENTRA contains heparin. This regimen does not apply to direct oral anticoagulants."
   ],
   "organ": [
    "Використовуйте актуальне МНВ і масу до 100 кг. Ізольоване підвищення МНВ при цирозі без варфарину не є цим показанням.",
    "Use a current INR and weight capped at 100 kg. Isolated INR elevation in cirrhosis without warfarin is outside this indication."
   ],
   "watch": [
    "Одночасно введіть вітамін K. Швидкість 0,12 мл/кг/хв, максимум 8,4 мл/хв. Контролюйте МНВ, кровотечу й тромбоз. Повторне введення не рекомендоване.",
    "Give vitamin K concurrently. Infuse at 0.12 mL/kg/min, maximum 8.4 mL/min. Monitor INR, bleeding and thrombosis. Repeat dosing is not recommended."
   ],
   "forms": [
    "Для розрахунку об’єму використовуйте фактичну кількість МО фактора IX на флаконі.",
    "Use the actual factor IX potency in IU on the vial to calculate volume."
   ],
   "refs": [
    [
     "KCENTRA · DailyMed §§ 2.1, Table 1, 2.3, 4–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eee1afb8-324c-42e4-8bf0-f0c9da5e6d42"
    ],
    [
     "European trauma guideline, 6th ed. · recommendations 23, 33",
     "https://pubmed.ncbi.nlm.nih.gov/36859355/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Варфарин, МНВ 2–<4",
      "Warfarin, INR 2–<4"
     ],
     "dose": [
      "25 МО фактора IX/кг одноразово, максимум 2500 МО. Звірте вихідне МНВ перед введенням.",
      "25 factor IX IU/kg once, maximum 2500 IU. Confirm pre-treatment INR before administration."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0,
     "calc": {
      "per": 25,
      "unit": "units",
      "cap": 2500,
      "minKg": 30,
      "maxKg": 250,
      "minMonths": 216,
      "maxMonths": 1560,
      "inrBand": 0
     },
     "protocols": [
      "reversal"
     ]
    },
    {
     "for": [
      "Варфарин, МНВ 4–6",
      "Warfarin, INR 4–6"
     ],
     "dose": [
      "35 МО фактора IX/кг одноразово, максимум 3500 МО. Звірте вихідне МНВ перед введенням.",
      "35 factor IX IU/kg once, maximum 3500 IU. Confirm pre-treatment INR before administration."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0,
     "calc": {
      "per": 35,
      "unit": "units",
      "cap": 3500,
      "minKg": 30,
      "maxKg": 250,
      "minMonths": 216,
      "maxMonths": 1560,
      "inrBand": 1
     },
     "protocols": [
      "reversal"
     ]
    },
    {
     "for": [
      "Варфарин, МНВ >6",
      "Warfarin, INR >6"
     ],
     "dose": [
      "50 МО фактора IX/кг одноразово, максимум 5000 МО. Звірте вихідне МНВ перед введенням.",
      "50 factor IX IU/kg once, maximum 5000 IU. Confirm pre-treatment INR before administration."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0,
     "calc": {
      "per": 50,
      "unit": "units",
      "cap": 5000,
      "minKg": 30,
      "maxKg": 250,
      "minMonths": 216,
      "maxMonths": 1560,
      "inrBand": 2
     },
     "protocols": [
      "reversal"
     ]
    }
   ],
   "keywords": "4f pcc кпк"
  },
  {
   "id": "protamine",
   "name": [
    "Протаміну сульфат",
    "Protamine sulfate"
   ],
   "group": "hemostasis",
   "use": [
    "Реверсія нефракціонованого гепарину або часткова нейтралізація еноксапарину. Встановіть препарат, фактичну дозу та час останнього введення.",
    "Reversal of unfractionated heparin or partial neutralisation of enoxaparin. Establish agent, actual dose and elapsed time since administration."
   ],
   "avoid": [
    "Непереносимість протаміну. Після попередньої експозиції або застосування NPH-інсуліну зростає ризик реакції. Надлишок протаміну посилює кровотечу.",
    "Protamine intolerance. Prior exposure or NPH insulin increases reaction risk. Excess protamine aggravates bleeding."
   ],
   "organ": [
    "Врахуйте подовжену дію еноксапарину при нирковій недостатності. При коагулопатії печінки шукайте додаткові причини кровотечі.",
    "Allow for prolonged enoxaparin action in renal failure. Look for additional bleeding mechanisms in liver disease."
   ],
   "watch": [
    "Припиніть гепарин. Безперервно контролюйте тиск і дихання. Майте засоби лікування анафілаксії. Не перевищуйте 50 мг за 10 хв. Перевірте гемостаз повторно.",
    "Stop heparin. Monitor pressure and breathing continuously. Prepare for anaphylaxis. Never exceed 50 mg in 10 min. Reassess haemostasis."
   ],
   "forms": [
    "Повільно внутрішньовенно, 10 мг/мл.",
    "Slow intravenous administration, 10 mg/mL."
   ],
   "refs": [
    [
     "Protamine sulfate · Dosage and Administration, Warnings",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c76876da-b9a8-45d0-9278-7df3288d3a06"
    ],
    [
     "LOVENOX · DailyMed §§ 10",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59"
    ]
   ],
   "doses": [
    {
     "for": [
      "Кровотеча після внутрішньовенного НФГ",
      "Bleeding after intravenous UFH"
     ],
     "dose": [
      "1 мг на 100 ОД залишкового НФГ за 10 хв, максимум 50 мг за цей час. Через 30 хв після болюса може вистачити половини розрахованої за болюсом дози. Керуйтеся коагулограмою.",
      "1 mg per 100 units of residual UFH over 10 min, maximum 50 mg in that interval. At 30 min after a bolus half the bolus-based dose may suffice. Guide by coagulation testing."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0
    },
    {
     "for": [
      "Значна кровотеча після еноксапарину",
      "Major bleeding after enoxaparin"
     ],
     "dose": [
      "У межах 8 год дайте 1 мг на 1 мг еноксапарину, пізніше 0,5 мг на 1 мг. Через ≥12 год антидот може не знадобитися. До 50 мг за 10 хв. За 2–4 год оцініть потребу в повторному введенні. Нейтралізація анти-Ха до 60%.",
      "Within 8 h give 1 mg per 1 mg enoxaparin, later 0.5 mg per 1 mg. After ≥12 h reversal may be unnecessary. Limit to 50 mg in 10 min. Reassess at 2–4 h for additional treatment. Anti-Xa reversal reaches only about 60%."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 1
    }
   ]
  },
  {
   "id": "vitamin-k",
   "name": [
    "Фітоменадіон (вітамін K₁)",
    "Phytomenadione (phytonadione, vitamin K₁)"
   ],
   "group": "hemostasis",
   "use": [
    "Велика травматична кровотеча на тлі антагоніста вітаміну K. Вводьте разом із замісною терапією факторами згортання для підтримання реверсії після швидкої корекції МНВ.",
    "Major traumatic bleeding on a vitamin K antagonist. Give with factor replacement to sustain reversal after initial rapid INR correction."
   ],
   "avoid": [
    "Гіперчутливість. Не нейтралізує гепарин або прямі пероральні антикоагулянти. Внутрішньовенне введення може спричинити тяжку анафілаксію.",
    "Hypersensitivity. Does not reverse heparin or direct oral anticoagulants. IV delivery can cause severe anaphylaxis."
   ],
   "organ": [
    "Якщо МНВ не поліпшується при печінковій недостатності, перевірте синтетичну функцію печінки, уникайте сліпого повторення дози.",
    "If INR fails to improve with liver disease assess hepatic synthesis and avoid automatic repeat dosing."
   ],
   "watch": [
    "Ефект відстрочений. Забезпечте готовність до реанімації. Контролюйте МНВ після концентрату факторів і повторно через 6–8 год, надалі серійно.",
    "Onset is delayed. Have resuscitation support ready. Check INR after factor replacement, again at 6–8 h and serially thereafter."
   ],
   "forms": [
    "Звірте концентрацію ін’єкційної емульсії та дозволений шлях введення. Захищайте від світла.",
    "Check injectable emulsion strength and authorised route. Protect from light."
   ],
   "refs": [
    [
     "European trauma guideline, 6th ed. · recommendations 23, 33",
     "https://pubmed.ncbi.nlm.nih.gov/36859355/"
    ],
    [
     "PHYTONADIONE · DailyMed §§ 2.1–2.2, 4–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d571642-3d3a-41ae-855e-304ae4fff459"
    ],
    [
     "European trauma bleeding guideline 6e · recommendations 23 and 33",
     "https://link.springer.com/article/10.1186/s13054-023-04327-7"
    ]
   ],
   "doses": [
    {
     "for": [
      "Велика кровотеча на тлі антагоніста вітаміну K",
      "Major haemorrhage on a vitamin K antagonist"
     ],
     "dose": [
      "5–10 мг одноразово разом із 4F-PCC. Вводьте окремо, не швидше 1 мг/хв для зазначеної емульсії. Не очікуйте ефекту вітаміну K перед введенням концентрату.",
      "5–10 mg once together with 4F-PCC. Administer separately at no more than 1 mg/min for the referenced emulsion. Do not delay factor replacement while awaiting vitamin K effect."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 2,
     "protocols": [
      "reversal"
     ],
     "support": [
      1
     ]
    }
   ],
   "keywords": "phytonadione фітоменадіон"
  },
  {
   "id": "idarucizumab",
   "name": [
    "Ідаруцизумаб",
    "Idarucizumab"
   ],
   "group": "hemostasis",
   "use": [
    "Специфічна реверсія дабігатрану при загрозливій для життя або неконтрольованій кровотечі чи потребі в екстреному втручанні. Верифікуйте антикоагулянт і час останньої дози.",
    "Specific dabigatran reversal for life-threatening or uncontrolled bleeding or emergency intervention. Verify anticoagulant identity and last dose time."
   ],
   "avoid": [
    "Не діє на інгібітори Ха. Оцініть гіперчутливість і спадкову непереносимість фруктози через вміст сорбітолу.",
    "Does not reverse Xa inhibitors. Review hypersensitivity and hereditary fructose intolerance due to sorbitol."
   ],
   "organ": [
    "Корекція за функцією нирок не потрібна. При нирковій недостатності особливо стежте за повторною появою ефекту дабігатрану.",
    "No renal adjustment. Watch especially for recurrent dabigatran activity in renal failure."
   ],
   "watch": [
    "Контролюйте кровотечу та розведений тромбіновий час або АЧТЧ. Через 12–24 год можливий повторний антикоагулянтний ефект. Після гемостазу оцініть відновлення антикоагуляції.",
    "Monitor bleeding and diluted thrombin time or aPTT. Anticoagulant activity may recur at 12–24 h. Review restarting anticoagulation after haemostasis."
   ],
   "forms": [
    "Два флакони по 2,5 г/50 мл. Промийте лінію 0,9% NaCl. Не змішуйте з іншими препаратами.",
    "Two 2.5 g/50 mL vials. Flush the line with 0.9% saline. Do not mix with other drugs."
   ],
   "refs": [
    [
     "PRAXBIND · DailyMed §§ 2.1–2.4, 5, 12.3",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c7400f8a-dcf4-a6df-6d07-983081b1bf34"
    ]
   ],
   "doses": [
    {
     "for": [
      "Негайна нейтралізація дабігатрану",
      "Emergency dabigatran reversal"
     ],
     "dose": [
      "5 г одноразово. Введіть обидва флакони послідовно як дві інфузії або болюсні ін’єкції. Додаткові 5 г розглядають лише при повторній клінічно значущій кровотечі або новій невідкладній операції за подовжених показників згортання. Дані обмежені.",
      "5 g once. Give both vials consecutively as two infusions or bolus injections. Consider another 5 g only with elevated clotting parameters plus recurrent clinically relevant bleeding or another urgent procedure. Evidence is limited."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0,
     "protocols": [
      "reversal"
     ]
    }
   ]
  },
  {
   "id": "desmopressin",
   "name": [
    "Десмопресин (DDAVP)",
    "Desmopressin (DDAVP)"
   ],
   "group": "hemostasis",
   "use": [
    "Підготовка до малого втручання при гемофілії A без інгібіторів або легкій чи помірній хворобі фон Віллебранда 1 типу. Підтвердьте відповідь на десмопресин та активність фактора VIII >5%.",
    "Minor surgery in haemophilia A without inhibitors or mild to moderate type 1 von Willebrand disease. Confirm desmopressin response and factor VIII activity >5%."
   ],
   "avoid": [
    "Гіпонатріємія зараз чи раніше, SIADH, полідипсія, серцева недостатність, неконтрольована гіпертензія, петльові діуретики, системні чи інгаляційні глюкокортикоїди. Уникайте при типі 2B, судомах та активній серцево-судинній хворобі.",
    "Current or prior hyponatraemia, SIADH, polydipsia, heart failure, uncontrolled hypertension, loop diuretics, systemic or inhaled glucocorticoids. Avoid in type 2B, seizure disorders and active cardiovascular disease."
   ],
   "organ": [
    "Протипоказаний при CrCl <50 мл/хв. При розладах водно-електролітного балансу не вводьте.",
    "Contraindicated at CrCl <50 mL/min. Withhold in conditions causing fluid or electrolyte imbalance."
   ],
   "watch": [
    "До введення перевірте натрій. Обмежте рідину за 1 год до і до 8 год після дози. Контролюйте натрій, тиск і фактор VIII. Для великої операції при хворобі фон Віллебранда монотерапії недостатньо.",
    "Check sodium first. Restrict fluids from 1 h before until 8 h after dosing. Monitor sodium, blood pressure and factor VIII. Not sole therapy for major surgery in von Willebrand disease."
   ],
   "forms": [
    "4 мкг/мл. Для маси ≤10 кг розведіть дозу в 10 мл 0,9% NaCl, для >10 кг у 50 мл. Не плутайте мкг із мг.",
    "4 mcg/mL. At ≤10 kg dilute in 10 mL of 0.9% saline, at >10 kg in 50 mL. Distinguish mcg from mg."
   ],
   "refs": [
    [
     "DESMOPRESSIN · DailyMed §§ 1, 2.1–2.3, 4–5, 8.4",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1052a869-b64d-655d-e063-6294a90ad0e2"
    ],
    [
     "ASH/ISTH/NHF/WFH · VWD management 2021, recommendations 2a–b",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7805326/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Разове передопераційне введення за планом гематолога, від 2 років",
      "Single preoperative dose under a haematology plan, age ≥2 years"
     ],
     "dose": [
      "0,3 мкг/кг фактичної маси, максимум 20 мкг. За 30 хв до втручання вводьте інфузійно протягом 15–30 хв. Не повторюйте автоматично.",
      "0.3 mcg/kg actual body weight, maximum 20 mcg. Give 30 min before intervention by infusion over 15–30 min. Do not repeat automatically."
     ],
     "age": "all",
     "route": "IV",
     "ref": 0,
     "calc": {
      "per": 0.3,
      "unit": "mcg",
      "cap": 20,
      "minKg": 8,
      "maxKg": 180,
      "minMonths": 24,
      "maxMonths": 1560
     }
    }
   ]
  },
  {
   "id": "alteplase",
   "name": [
    "Альтеплаза",
    "Alteplase"
   ],
   "group": "hemostasis",
   "use": [
    "Системний тромболізис при гострій ТЕЛА з гемодинамічною нестабільністю. Невідкладно оцініть показання до реперфузії та ризик кровотечі разом із командою інтенсивної терапії.",
    "Systemic thrombolysis for acute PE with haemodynamic instability. Undertake immediate critical care assessment of reperfusion indications and bleeding risk."
   ],
   "avoid": [
    "Активна внутрішня кровотеча, недавній інсульт, внутрішньочерепне або спінальне втручання чи тяжка травма голови за 3 місяці, внутрішньочерепна патологія з ризиком кровотечі, геморагічний діатез, тяжка неконтрольована гіпертензія.",
    "Active internal bleeding, recent stroke, intracranial or intraspinal surgery or serious head trauma within 3 months, high-risk intracranial pathology, bleeding diathesis or severe uncontrolled hypertension."
   ],
   "organ": [
    "Коагулопатія при тяжкій печінковій чи нирковій недостатності підвищує небезпеку фатальної кровотечі.",
    "Coagulation defects from severe liver or kidney disease increase fatal bleeding risk."
   ],
   "watch": [
    "Недавня велика операція, травма й антикоагулянти різко підвищують ризик. До введення перевірте протипоказання за локальним протоколом ТЕЛА. Уникайте нових пункцій. При тяжкій кровотечі зупиніть інфузію.",
    "Recent major surgery, trauma and anticoagulants substantially increase risk. Check local PE contraindications before dosing. Avoid new punctures. Stop infusion for serious bleeding."
   ],
   "forms": [
    "ACTIVASE, флакони 50 або 100 мг для внутрішньовенної інфузії.",
    "ACTIVASE, 50 or 100 mg vials for IV infusion."
   ],
   "refs": [
    [
     "ACTIVASE · DailyMed §§ 2.3, 3, 4.2, 5.1",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c669f77c-fa48-478b-a14b-80b20a0139c2"
    ]
   ],
   "doses": [
    {
     "for": [
      "Гостра масивна ТЕЛА, схема США для ACTIVASE",
      "Acute massive PE, US ACTIVASE regimen"
     ],
     "dose": [
      "100 мг одноразово інфузійно за 2 год. Наприкінці або одразу після інфузії починайте парентеральну антикоагуляцію, коли частковий тромбопластиновий чи тромбіновий час ≤2 норм і немає протипоказань.",
      "Administer 100 mg once over 2 h. Start parenteral anticoagulation near completion or immediately afterwards once partial thromboplastin time or thrombin time is ≤2 times normal and there is no contraindication."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0
    }
   ]
  },
  {
   "id": "argatroban",
   "name": [
    "Аргатробан",
    "Argatroban"
   ],
   "group": "hemostasis",
   "use": [
    "Профілактика та лікування тромбозу при імунній гепарин-індукованій тромбоцитопенії. Після припинення гепарину визначте вихідний АЧТЧ для титрування інфузії.",
    "Prevention and treatment of thrombosis in immune heparin-induced thrombocytopenia. Establish baseline aPTT after heparin withdrawal to guide infusion titration."
   ],
   "avoid": [
    "Велика кровотеча або гіперчутливість. Скасуйте всі джерела гепарину. Інші антикоагулянти та антиагреганти збільшують кровоточивість.",
    "Major bleeding or hypersensitivity. Stop every heparin source. Other anticoagulants and antiplatelets increase bleeding."
   ],
   "organ": [
    "При Child–Pugh B/C початкова інфузія 0,5 мкг/кг/хв. Ниркова недостатність сама по собі корекції не потребує.",
    "Start at 0.5 mcg/kg/min for Child–Pugh B/C. Isolated renal impairment needs no adjustment."
   ],
   "watch": [
    "Визначте вихідний АЧТЧ після припинення гепарину, повторіть через 2 год після початку та після кожної зміни дози. Аргатробан підвищує МНВ, враховуйте це під час переходу на варфарин.",
    "Measure baseline aPTT after heparin withdrawal. Recheck 2 h after initiation and after every dose change. Argatroban increases INR, complicating transition to warfarin."
   ],
   "forms": [
    "Концентрат 250 мг/2,5 мл потребує розведення до 1 мг/мл у 0,9% NaCl, 5% глюкозі або розчині Рінгера з лактатом. Перевірте, чи наявна форма вже готова до інфузії.",
    "Dilute 250 mg/2.5 mL concentrate to 1 mg/mL with 0.9% saline, 5% dextrose or lactated Ringer’s. Check whether the supplied formulation is already premixed."
   ],
   "refs": [
    [
     "ARGATROBAN · DailyMed §§ 2.1–2.2, 2.4–2.5, 4–5, 8.4, 12.3",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b0dedf95-8395-46bf-b94a-dcf2dd085942"
    ]
   ],
   "doses": [
    {
     "for": [
      "ГІТ без печінкової недостатності, поза коронарним втручанням",
      "HIT without hepatic impairment, outside PCI"
     ],
     "dose": [
      "Без болюса. Початок 2 мкг/кг/хв безперервно. Титруйте до АЧТЧ 1,5–3 вихідних, максимум 100 с. Не перевищуйте 10 мкг/кг/хв. У критичному стані початкову швидкість індивідуалізує реаніматолог. Тривалість і перехід узгодьте з гематологом.",
      "No bolus. Start 2 mcg/kg/min continuously. Titrate to aPTT 1.5–3 times baseline, maximum 100 s. Do not exceed 10 mcg/kg/min. Critical illness requires individualised starting rates by intensive care. Plan duration and transition with haematology."
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0,
     "manual": "infusion"
    }
   ]
  },
  {
   "id": "alendronate",
   "name": [
    "Алендронат",
    "Alendronate"
   ],
   "group": "bone",
   "use": [
    "Вторинна профілактика переломів при остеопорозі після низькоенергетичного перелому. Перед пероральною терапією оцініть ковтання, можливість вертикалізації та CrCl. Окремо подано лікування хвороби Педжета.",
    "Secondary fracture prevention in osteoporosis after a fragility fracture. Assess swallowing, ability to sit upright and CrCl before oral therapy. Paget disease is a separate indication below."
   ],
   "avoid": [
    "Гіпокальціємія, ахалазія, стриктура стравоходу, нездатність сидіти або стояти 30 хв. Кальцій та антациди знижують всмоктування.",
    "Hypocalcaemia, achalasia, oesophageal stricture or inability to remain upright for 30 min. Calcium and antacids reduce absorption."
   ],
   "organ": [
    "При кліренсі креатиніну <35 мл/хв не рекомендований. Корекція за функцією печінки не потрібна.",
    "Not recommended at CrCl <35 mL/min. No hepatic dose adjustment."
   ],
   "watch": [
    "Призначайте вранці натще зі склянкою звичайної води. Інтервал до їди й інших ліків ≥30 хв. Забезпечте вертикальне положення ≥30 хв і до завершення сніданку. При одинофагії скасуйте препарат і виключіть езофагіт.",
    "Schedule on waking with a full glass of plain water, ≥30 min before food or other drugs. Ensure upright positioning for ≥30 min and until after breakfast. Discontinue for odynophagia and assess for oesophagitis."
   ],
   "forms": [
    "Таблетка 70 мг. Після перелому перевірте здатність сидіти. Таблетка 40 мг за наявности відповідної форми.",
    "70 mg tablet. Check ability to sit upright after fracture. 40 mg tablet where this strength is available."
   ],
   "refs": [
    [
     "DailyMed · Alendronate sodium §§2, 4, 5, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2baf8516-4148-9007-e063-6394a90a8094"
    ],
    [
     "NOGG 2024 · §§6–7",
     "https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf"
    ],
    [
     "DailyMed · Alendronate § 2.5",
     "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=14e931fd-2c5f-4d90-b7db-5980706f4a56"
    ]
   ],
   "doses": [
    {
     "for": [
      "Лікування остеопорозу в жінок після менопаузи та чоловіків",
      "Treatment of osteoporosis in postmenopausal women and men"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "70 мг один раз на тиждень в обраний день. За NOGG планувати щонайменше 5 років, далі переоцінити ризик перелому.",
      "70 mg once weekly on the same day. NOGG advises planning at least 5 years before reassessing fracture risk."
     ],
     "ref": 0,
     "protocols": [
      "secondary-prevention"
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Хвороба Педжета · симптоматичний активний процес",
      "Paget disease · symptomatic active disease"
     ],
     "dose": [
      "40 мг перорально раз на добу протягом 6 місяців. Натще з простою водою, до їди й у вертикальному положенні ≥30 хв.",
      "40 mg orally once daily for 6 months. Take fasting with plain water and stay upright for ≥30 min before food."
     ],
     "ref": 2,
     "protocols": [
      "paget-bone"
     ]
    }
   ],
   "context": {
    "paget-bone": {
     "use": [
      "Хвороба Педжета з кістковим болем. Один бісфосфонат на курс. Виключіть одночасну терапію остеопорозу іншим бісфосфонатом.",
      "Paget disease with bone pain. Choose one bisphosphonate per course. Exclude concurrent osteoporosis treatment with another bisphosphonate."
     ],
     "forms": [
      "Таблетка 40 мг за наявности відповідної форми.",
      "40 mg tablet where this strength is available."
     ]
    }
   }
  },
  {
   "id": "risedronate",
   "name": [
    "Ризедронат",
    "Risedronate"
   ],
   "group": "bone",
   "use": [
    "Пероральна антирезорбтивна терапія остеопорозу. Схему при глюкокортикоїдному остеопорозі обирайте окремо з урахуванням тривалости експозиції стероїдів. Окремо подано лікування хвороби Педжета.",
    "Oral antiresorptive therapy for osteoporosis. Select the glucocorticoid-induced osteoporosis regimen separately according to steroid exposure. Paget disease is a separate indication below."
   ],
   "avoid": [
    "Гіпокальціємія, ахалазія, стриктура стравоходу, нездатність сидіти або стояти 30 хв. Кальцій та антациди знижують всмоктування.",
    "Hypocalcaemia, achalasia, oesophageal stricture or inability to remain upright for 30 min. Calcium and antacids reduce absorption."
   ],
   "organ": [
    "Не рекомендований при кліренсі креатиніну <30 мл/хв. При хворобі печінки корекції зазвичай не потрібно.",
    "Not recommended at CrCl <30 mL/min. Hepatic dose adjustment is generally unnecessary."
   ],
   "watch": [
    "Призначайте вранці натще зі склянкою звичайної води. Інтервал до їди й інших ліків ≥30 хв. Забезпечте вертикальне положення ≥30 хв і до завершення сніданку. При одинофагії скасуйте препарат і виключіть езофагіт.",
    "Schedule on waking with a full glass of plain water, ≥30 min before food or other drugs. Ensure upright positioning for ≥30 min and until after breakfast. Discontinue for odynophagia and assess for oesophagitis."
   ],
   "forms": [
    "Звичайні таблетки 5 або 35 мг. Інструкція для форми негайного вивільнення. Таблетка негайного вивільнення 30 мг.",
    "Immediate-release tablets, 5 or 35 mg. Instructions apply to this formulation only. Immediate-release 30 mg tablet."
   ],
   "refs": [
    [
     "DailyMed · Actonel §§2, 4, 5, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=24ed00e0-25e2-49a8-97fc-66c1b417dc0b"
    ],
    [
     "NOGG 2024 · §§6–7",
     "https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf"
    ],
    [
     "DailyMed · Risedronate sodium § 2.5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f715718a-407d-4e2a-9834-74a8f1361d03"
    ]
   ],
   "doses": [
    {
     "for": [
      "Лікування остеопорозу в жінок після менопаузи та чоловіків",
      "Treatment of osteoporosis in postmenopausal women and men"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "35 мг один раз на тиждень в обраний день. За NOGG планувати щонайменше 5 років, далі переоцінити ризик перелому.",
      "35 mg once weekly on the same day. NOGG advises planning at least 5 years before reassessing fracture risk."
     ],
     "ref": 0,
     "protocols": [
      "secondary-prevention"
     ]
    },
    {
     "for": [
      "Глюкокортикоїдний остеопороз",
      "Glucocorticoid-induced osteoporosis"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "5 мг щодня. Тривалість визначати за ризиком перелому та тривалістю стероїдної терапії. Не поєднувати з тижневою схемою.",
      "5 mg daily. Review duration against fracture risk and steroid exposure. Do not combine with weekly dosing."
     ],
     "ref": 0
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Хвороба Педжета · симптоматичний активний процес",
      "Paget disease · symptomatic active disease"
     ],
     "dose": [
      "30 мг перорально раз на добу протягом 2 місяців. Натще з простою водою, до їди й у вертикальному положенні ≥30 хв.",
      "30 mg orally once daily for 2 months. Take fasting with plain water and stay upright for ≥30 min before food."
     ],
     "ref": 2,
     "protocols": [
      "paget-bone"
     ]
    }
   ],
   "context": {
    "paget-bone": {
     "use": [
      "Хвороба Педжета з кістковим болем. Один бісфосфонат на курс. Виключіть одночасну терапію остеопорозу іншим бісфосфонатом.",
      "Paget disease with bone pain. Choose one bisphosphonate per course. Exclude concurrent osteoporosis treatment with another bisphosphonate."
     ],
     "forms": [
      "Таблетка негайного вивільнення 30 мг.",
      "Immediate-release 30 mg tablet."
     ]
    }
   }
  },
  {
   "id": "zoledronic-acid",
   "name": [
    "Золедронова кислота",
    "Zoledronic acid"
   ],
   "group": "bone",
   "use": [
    "В/в антирезорбтивна терапія остеопорозу, зокрема після низькоенергетичного перелому проксимального відділу стегна. До інфузії виключіть гіпокальціємію та оцініть нирковий кліренс. Окремо подано лікування хвороби Педжета.",
    "IV antiresorptive treatment of osteoporosis including after a fragility hip fracture. Exclude hypocalcaemia and assess renal clearance before infusion. Paget disease is a separate indication below."
   ],
   "avoid": [
    "Гіпокальціємія або гостре ураження нирок. Не дублювати онкологічні форми золедронату. Переглянути нефротоксичні препарати.",
    "Hypocalcaemia or acute kidney injury. Avoid duplicate oncology formulations of zoledronate. Review nephrotoxic drugs."
   ],
   "organ": [
    "Перед кожною інфузією обчислити кліренс креатиніну за Кокрофтом–Ґолтом за фактичною масою. При <35 мл/хв протипоказана.",
    "Before every infusion calculate Cockcroft–Gault CrCl using actual body weight. Contraindicated below 35 mL/min."
   ],
   "watch": [
    "Спершу відновити гідратацію, скоригувати дефіцит вітаміну D та гіпокальціємію. Оглянути ротову порожнину. Після першої дози можливі гарячка й міалгія.",
    "Ensure hydration, correct vitamin D deficiency and hypocalcaemia, and examine the mouth first. Fever and myalgia can follow the first dose."
   ],
   "forms": [
    "Готовий розчин 5 мг/100 мл. Окрема інфузійна лінія, без розчинів кальцію.",
    "Ready-to-infuse 5 mg/100 mL. Use a dedicated line without calcium solutions."
   ],
   "refs": [
    [
     "DailyMed · Reclast §§2–5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9b3737-9ce6-4a89-b76e-6aab79eba9cf"
    ],
    [
     "NOGG 2024 · §§6–7",
     "https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf"
    ],
    [
     "NOGG · Treatment options § 6",
     "https://www.nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options"
    ],
    [
     "DailyMed · Reclast §§ 2.3, 2.6 and 5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9b3737-9ce6-4a89-b76e-6aab79eba9cf"
    ],
    [
     "DailyMed · Reclast, safety and infusion",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9b3737-9ce6-4a89-b76e-6aab79eba9cf"
    ]
   ],
   "doses": [
    {
     "for": [
      "Лікування остеопорозу в жінок після менопаузи та чоловіків",
      "Treatment of osteoporosis in postmenopausal women and men"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "5 мг за ≥15 хв один раз на рік. Максимум 5 мг за інфузію. За NOGG планувати щонайменше 3 роки, далі переоцінити ризик.",
      "5 mg over ≥15 min once a year. Maximum 5 mg per infusion. NOGG advises planning at least 3 years before reassessment."
     ],
     "ref": 0,
     "protocols": [
      "secondary-prevention"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Після відміни деносумабу · окрема схема NOGG",
      "After stopping denosumab · separate NOGG schedule"
     ],
     "dose": [
      "5 мг в/в за ≥15 хв через 6 місяців після останнього деносумабу. Повтор залежить від CTX та ризику. Якщо CTX недоступний, ще 5 мг через 6 місяців після першої інфузії можна розглянути поза стандартною річною схемою.",
      "5 mg IV over ≥15 min at 6 months after the last denosumab dose. Reassessment depends on CTX and risk. If CTX is unavailable another 5 mg at 6 months after the first infusion may be considered outside standard annual dosing."
     ],
     "ref": 2,
     "protocols": [
      "denosumab-exit"
     ],
     "support": [
      4
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Хвороба Педжета · симптоматичний активний процес",
      "Paget disease · symptomatic active disease"
     ],
     "dose": [
      "5 мг в/в одноразово за ≥15 хв. За інструкцією Reclast 1500 мг елементарного кальцію на добу у розділених дозах та 800 МО вітаміну D на добу, особливо перші 2 тижні. Не повторюйте автоматично щороку.",
      "5 mg IV once over ≥15 min. Reclast specifies 1500 mg elemental calcium daily in divided doses and 800 IU vitamin D daily, particularly for the first 2 weeks. No automatic annual repeat."
     ],
     "ref": 3,
     "protocols": [
      "paget-bone"
     ]
    }
   ],
   "context": {
    "denosumab-exit": {
     "use": [
      "Послідовна антирезорбтивна терапія. Перед кожною інфузією перевірте попередні введення золедронату, гідратацію й CrCl.",
      "Sequential antiresorptive therapy. Before each infusion verify prior zoledronate exposure, hydration and CrCl."
     ]
    },
    "paget-bone": {
     "use": [
      "Хвороба Педжета з кістковим болем. Один бісфосфонат на курс. Виключіть одночасну терапію остеопорозу іншим бісфосфонатом.",
      "Paget disease with bone pain. Choose one bisphosphonate per course. Exclude concurrent osteoporosis treatment with another bisphosphonate."
     ]
    }
   }
  },
  {
   "id": "denosumab",
   "name": [
    "Деносумаб",
    "Denosumab"
   ],
   "group": "bone",
   "use": [
    "Остеопороз із високим ризиком переломів. До першої ін’єкції визначте термін повторного введення і план послідовної антирезорбтивної терапії на випадок припинення деносумабу.",
    "Osteoporosis at high fracture risk. Before initiation define the next dose date and a sequential antiresorptive plan if denosumab is stopped."
   ],
   "avoid": [
    "Гіпокальціємія, вагітність. Уникати одночасного застосування інших препаратів деносумабу. Кальциміметики посилюють ризик гіпокальціємії.",
    "Hypocalcaemia, pregnancy. Avoid overlapping denosumab products. Calcimimetics increase hypocalcaemia risk."
   ],
   "organ": [
    "Ниркового зниження дози немає. За рШКФ <30 мл/хв/1,73 м² або на діалізі спільно з нефрологом оцініть мінерально-кісткові розлади при ХХН і ризик тяжкої гіпокальціємії. Контроль кальцію щотижня впродовж першого місяця, далі щомісяця.",
    "No renal dose reduction. At eGFR <30 mL/min/1.73 m² or on dialysis, assess CKD mineral and bone disorder and severe hypocalcaemia risk with nephrology expertise. Monitor calcium weekly for the first month, then monthly."
   ],
   "watch": [
    "Перевірити кальцій і вітамін D. Затримка дози чи припинення без наступної антирезорбтивної терапії загрожує множинними переломами хребців.",
    "Check calcium and vitamin D. Delayed dosing or stopping without subsequent antiresorptive therapy risks multiple vertebral fractures."
   ],
   "forms": [
    "Попередньо наповнений шприц 60 мг/мл для підшкірного введення.",
    "60 mg/mL prefilled syringe for subcutaneous use."
   ],
   "refs": [
    [
     "DailyMed · Prolia §§2–5, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=49e5afe9-a0c7-40c4-af9f-f287a80c5c88"
    ],
    [
     "NOGG 2024 · §§6–7",
     "https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf"
    ]
   ],
   "doses": [
    {
     "for": [
      "Остеопороз із високим ризиком перелому",
      "Osteoporosis at high fracture risk"
     ],
     "age": "adult",
     "route": "SC",
     "dose": [
      "60 мг кожні 6 місяців у плече, стегно або живіт. За інструкцією Prolia щодня забезпечити 1000 мг кальцію та ≥400 МО вітаміну D. При тяжкій ХХН склад добавок узгодити з нефрологом.",
      "60 mg every 6 months into the upper arm, thigh or abdomen. The Prolia label specifies daily calcium 1000 mg and vitamin D ≥400 IU. In advanced CKD agree supplementation with nephrology."
     ],
     "ref": 0,
     "protocols": [
      "secondary-prevention"
     ]
    }
   ]
  },
  {
   "id": "teriparatide",
   "name": [
    "Терипаратид",
    "Teriparatide"
   ],
   "group": "bone",
   "use": [
    "Анаболічна терапія остеопорозу за дуже високого ризику переломів, особливо множинних переломів хребців. Плануйте перехід на антирезорбтивне лікування відразу після курсу.",
    "Anabolic treatment for osteoporosis at very high fracture risk, particularly with multiple vertebral fractures. Plan antiresorptive therapy promptly after the course."
   ],
   "avoid": [
    "Уникати при незакритих зонах росту, хворобі Педжета, кісткових метастазах, опроміненні скелета чи гіперкальціємії. Дигоксин підвищує ризик токсичності при гіперкальціємії.",
    "Avoid with open growth plates, Paget disease, skeletal metastases, skeletal irradiation or hypercalcaemia. Hypercalcaemia increases the risk of digoxin toxicity."
   ],
   "organ": [
    "За тяжкої ниркової недостатності уникати. За помірної оцінити кальцієвий обмін і ризик каменів.",
    "Avoid in severe renal impairment. Assess calcium balance and stone risk in moderate impairment."
   ],
   "watch": [
    "Перші дози вводити там, де можна сісти або лягти через ортостатичну гіпотензію. Після курсу без зволікання перейти на антирезорбтивну терапію.",
    "Give initial doses where the patient can sit or lie down if postural hypotension occurs. Follow the course promptly with antiresorptive therapy."
   ],
   "forms": [
    "Ручка 250 мкг/мл. Одна відміряна доза 20 мкг.",
    "250 micrograms/mL pen. One metered dose delivers 20 micrograms."
   ],
   "refs": [
    [
     "DailyMed · Forteo §§2–5, 7, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=aae667c5-381f-4f92-93df-2ed6158d07b0"
    ],
    [
     "NOGG 2024 · §§6–7",
     "https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf"
    ]
   ],
   "doses": [
    {
     "for": [
      "Курс за NOGG при дуже високому ризику",
      "Very high fracture risk, NOGG course"
     ],
     "age": "adult",
     "route": "SC",
     "dose": [
      "20 мкг один раз на добу підшкірно в ділянку живота або стегна. Один курс до 24 місяців.",
      "20 micrograms once daily under the skin of the abdomen or thigh. One course of up to 24 months."
     ],
     "ref": 1,
     "protocols": [
      "secondary-prevention"
     ]
    }
   ]
  },
  {
   "id": "romosozumab",
   "name": [
    "Ромосозумаб",
    "Romosozumab"
   ],
   "group": "bone",
   "use": [
    "Тяжкий постменопаузальний остеопороз із дуже високим ризиком повторного перелому. До початку оцініть серцево-судинний анамнез і визначте наступну антирезорбтивну терапію.",
    "Severe postmenopausal osteoporosis at very high risk of refracture. Assess cardiovascular history and plan subsequent antiresorptive therapy before initiation."
   ],
   "avoid": [
    "За NOGG протипоказаний після інфаркту міокарда або інсульту в анамнезі, при гіпокальціємії та алергії до складників.",
    "Under NOGG guidance contraindicated with any previous myocardial infarction or stroke, hypocalcaemia or component allergy."
   ],
   "organ": [
    "При тяжкій нирковій недостатності або діалізі зростає ризик гіпокальціємії. Контролювати кальцій, забезпечити вітамін D.",
    "Severe renal impairment and dialysis increase hypocalcaemia risk. Monitor calcium and ensure vitamin D intake."
   ],
   "watch": [
    "Оцінити серцево-судинний ризик. При інфаркті чи інсульті припинити. Після курсу відразу призначити антирезорбтивний препарат.",
    "Assess cardiovascular risk. Stop if myocardial infarction or stroke occurs. Arrange immediate antiresorptive treatment after the course."
   ],
   "forms": [
    "Один шприц містить 105 мг/1,17 мл. На дозу потрібно два шприци.",
    "Each syringe contains 105 mg/1.17 mL. Two syringes make one dose."
   ],
   "refs": [
    [
     "DailyMed · Evenity §§2–5, 8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=471baba2-7154-4488-9891-0db2f46791e7"
    ],
    [
     "NOGG 2024 · §§6–7",
     "https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf"
    ]
   ],
   "doses": [
    {
     "for": [
      "Після менопаузи",
      "Postmenopausal osteoporosis"
     ],
     "age": "adult",
     "route": "SC",
     "dose": [
      "210 мг раз на місяць, усього 12 доз. За один візит послідовно ввести дві ін’єкції по 105 мг у різні ділянки.",
      "210 mg once monthly for 12 doses. Give two consecutive 105 mg injections at separate sites during the same visit."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "calcitonin",
   "name": [
    "Кальцитонін лосося",
    "Salmon calcitonin"
   ],
   "group": "bone",
   "use": [
    "Короткочасне зниження кальціємії при гострій гіперкальціємії паралельно з етіологічним лікуванням. Оцінюйте ефект за клінічною динамікою та серійними рівнями кальцію.",
    "Short-term calcium reduction in acute hypercalcaemia alongside treatment of the underlying cause. Track clinical response and serial calcium levels."
   ],
   "avoid": [
    "Гіперчутливість до кальцитоніну лосося чи складників. Може знизити концентрацію літію.",
    "Allergy to salmon calcitonin or ingredients. May lower lithium levels."
   ],
   "organ": [
    "За ниркової недостатності індивідуально визначити обсяг регідратації. Окремої формули корекції дози в інструкції немає.",
    "Individualise rehydration in renal impairment. The label provides no separate renal dosing equation."
   ],
   "watch": [
    "Контролювати кальцій і клінічну відповідь. Бути готовим до анафілаксії. Не продовжувати автоматично при втраті ефекту.",
    "Monitor calcium and clinical response. Be prepared for anaphylaxis. Reassess promptly if the response wanes."
   ],
   "forms": [
    "Розчин 200 одиниць USP/мл для підшкірного або внутрішньом’язового введення.",
    "200 USP units/mL solution for subcutaneous or intramuscular use."
   ],
   "refs": [
    [
     "DailyMed · Miacalcin injection §§2.2, 3–5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=26caf31f-7f7c-48a8-a1ac-35d2ceefda2b"
    ]
   ],
   "doses": [
    {
     "for": [
      "Гостра гіперкальціємія, початкова доза",
      "Acute hypercalcaemia, initial dose"
     ],
     "age": "adult",
     "route": "SC/IM",
     "dose": [
      "4 одиниці USP/кг кожні 12 год. Переоцінити відповідь через 1–2 доби. Розрахунок лише для стартової дози.",
      "4 USP units/kg every 12 hours. Reassess after 1–2 days. Calculation covers the starting dose only."
     ],
     "ref": 0,
     "calc": {
      "per": 4,
      "unit": "units",
      "cap": null,
      "minKg": 20,
      "maxKg": 250,
      "minMonths": 216,
      "maxMonths": 1560
     }
    }
   ]
  },
  {
   "id": "cholecalciferol",
   "name": [
    "Холекальциферол · вітамін D₃",
    "Cholecalciferol · vitamin D₃"
   ],
   "group": "bone",
   "use": [
    "Доповнення до терапії остеопорозу або корекція дефіциту вітаміну D у дітей. Педіатричну схему визначають вік та вихідна концентрація 25(OH)D.",
    "Adjunct to osteoporosis therapy or correction of vitamin D deficiency in children. Select paediatric regimen by age and baseline 25(OH)D."
   ],
   "avoid": [
    "Гіперкальціємія, гіперкальціурія, нефролітіаз або гіпервітаміноз D. Тіазиди можуть підвищувати кальцій.",
    "Hypercalcaemia, hypercalciuria, kidney stones or vitamin D excess. Thiazides may increase calcium."
   ],
   "organ": [
    "За тяжкої ниркової недостатності цю форму не застосовувати. За порушеної функції нирок контролювати кальцій і фосфати.",
    "Do not use this formulation in severe renal impairment. Monitor calcium and phosphate in renal dysfunction."
   ],
   "watch": [
    "Не дублювати комбіновані добавки. За симптомної гіпокальціємії потрібна невідкладна оцінка. При лікуванні дефіциту повторити аналізи у немовляти через місяць, у старших дітей через 3 місяці.",
    "Check combined supplements for duplicate vitamin D. Symptomatic hypocalcaemia needs urgent assessment. During repletion, repeat tests after a month in infants or 3 months in older children."
   ],
   "forms": [
    "Дорослим капсули 1000 МО. Немовлятам краплі, обов’язково перевірити МО в краплі та в мілілітрі.",
    "Adults may use 1000 IU capsules. Use drops for infants, checking IU per drop and per mL."
   ],
   "refs": [
    [
     "UK SmPC · Colecalciferol 1000 IU §§4.2–4.5",
     "https://www.medicines.org.uk/emc/product/101202/smpc"
    ],
    [
     "RCH Melbourne · Vitamin D deficiency, treatment table",
     "https://www.rch.org.au/clinicalguide/guideline_index/Vitamin_D_deficiency/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Супровід специфічної терапії остеопорозу",
      "Adjunct to osteoporosis therapy"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "1000 МО щодня з основною їжею. Переглянути потребу під час наступного контролю кальцію й вітаміну D.",
      "1000 IU daily with the main meal. Reassess need at the next calcium and vitamin D review."
     ],
     "ref": 0,
     "protocols": [
      "secondary-prevention"
     ]
    },
    {
     "for": [
      "Доношені до 12 місяців, 25(OH)D 30–49 нмоль/л",
      "Term infants under 12 months, 25(OH)D 30–49 nmol/L"
     ],
     "age": "infant",
     "route": "PO",
     "dose": [
      "400 МО щодня 3 місяці. За постійного ризику надалі 400 МО щодня.",
      "400 IU daily for 3 months. Continue 400 IU daily if risk persists."
     ],
     "ref": 1
    },
    {
     "for": [
      "Доношені до 12 місяців, 25(OH)D <30 нмоль/л",
      "Term infants under 12 months, 25(OH)D <30 nmol/L"
     ],
     "age": "infant",
     "route": "PO",
     "dose": [
      "1000 МО щодня 3 місяці. У віці до 3 місяців узгодити з педіатром через обмежені дані.",
      "1000 IU daily for 3 months. If under 3 months, confirm with paediatrics as evidence is limited."
     ],
     "ref": 1
    },
    {
     "for": [
      "1–17 років, 25(OH)D 30–49 нмоль/л",
      "Ages 1–17, 25(OH)D 30–49 nmol/L"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "1000–2000 МО щодня 3 місяці. За постійного ризику підтримувальна доза 400–600 МО щодня.",
      "1000–2000 IU daily for 3 months. Maintenance 400–600 IU daily if risk persists."
     ],
     "ref": 1,
     "limits": {
      "minMonths": 12
     }
    },
    {
     "for": [
      "1–17 років, 25(OH)D <30 нмоль/л",
      "Ages 1–17, 25(OH)D <30 nmol/L"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "1000–2000 МО щодня 6 місяців. При клінічному рахіті застосуйте окремий педіатричний протокол із визначенням кальцію, фосфату, лужної фосфатази й паратгормону.",
      "1000–2000 IU daily for 6 months. Clinical rickets requires a separate paediatric pathway with calcium, phosphate, alkaline phosphatase and parathyroid hormone assessment."
     ],
     "ref": 1,
     "limits": {
      "minMonths": 12
     }
    }
   ]
  },
  {
   "id": "calcium-carbonate",
   "name": [
    "Кальцію карбонат",
    "Calcium carbonate"
   ],
   "group": "bone",
   "use": [
    "Компенсація недостатнього надходження кальцію. Визначте добовий дефіцит елементарного кальцію з урахуванням харчування й усіх комбінованих препаратів.",
    "Supplement inadequate calcium intake. Calculate the daily shortfall in elemental calcium after accounting for diet and all combination products."
   ],
   "avoid": [
    "Уникати при гіперкальціємії. Розділити з левотироксином щонайменше на 4 год. Не приймати одночасно з пероральними бісфосфонатами чи хінолонами.",
    "Avoid in hypercalcaemia. Separate from levothyroxine by at least 4 hours. Avoid simultaneous oral bisphosphonates or quinolones."
   ],
   "organ": [
    "При хронічній хворобі нирок або рецидивних каменях оцінити кальцій і ниркову функцію перед призначенням.",
    "Review calcium and renal function before prescribing in chronic kidney disease or recurrent stones."
   ],
   "watch": [
    "Призначайте з їжею. При метеоризмі або закрепі розподіліть добову дозу на кілька прийомів. За гіпохлоргідрії розгляньте цитрат кальцію.",
    "Prescribe with meals. Split the daily dose for bloating or constipation. Consider calcium citrate in hypochlorhydria."
   ],
   "forms": [
    "Карбонат містить 40% кальцію. 1250 мг солі відповідають 500 мг елементарного кальцію.",
    "Carbonate is 40% calcium. 1250 mg of the salt provides 500 mg of elemental calcium."
   ],
   "refs": [
    [
     "NIH ODS · Calcium, Table 1, supplements and interactions",
     "https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/"
    ],
    [
     "RCH Melbourne · Vitamin D deficiency, treatment table",
     "https://www.rch.org.au/clinicalguide/guideline_index/Vitamin_D_deficiency/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Цільове сумарне надходження від 19 років",
      "Daily intake target from age 19"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "19–50 років і чоловіки 51–70 років — 1000 мг/добу. Жінки 51–70 років і всі старші за 70 років — 1200 мг/добу. Додавати тільки дефіцит, оптимально до 500 мг елементарного кальцію за прийом.",
      "Ages 19–50 and men aged 51–70 need 1000 mg/day. Women aged 51–70 and everyone over 70 need 1200 mg/day. Supplement only the gap, ideally ≤500 mg elemental calcium per dose."
     ],
     "ref": 0,
     "protocols": [
      "secondary-prevention"
     ],
     "limits": {
      "minMonths": 228
     }
    },
    {
     "for": [
      "Аліментарний рахіт, під наглядом педіатра",
      "Nutritional rickets under paediatric supervision"
     ],
     "age": "child",
     "route": "PO",
     "dose": [
      "Забезпечити 500 мг елементарного кальцію щодня з їжі або добавок разом із лікувальним курсом вітаміну D щонайменше 3 місяці. Додавати лише різницю з харчуванням.",
      "Ensure 500 mg elemental calcium daily from diet or supplements during therapeutic vitamin D for at least 3 months. Supplement only the dietary shortfall."
     ],
     "ref": 1
    }
   ]
  },
  {
   "id": "dexamethasone",
   "name": [
    "Дексаметазон",
    "Dexamethasone"
   ],
   "group": "bone",
   "use": [
    "Профілактика післяопераційної нудоти та блювання в пацієнтів із чинниками ризику при загальній анестезії. Звірте вже введену дозу за анестезіологічною картою.",
    "Postoperative nausea and vomiting prophylaxis in at-risk patients undergoing general anaesthesia. Reconcile previous dosing against the anaesthetic record."
   ],
   "avoid": [
    "Системний мікоз або гіперчутливість до препарату. При діабеті передбачити тимчасову гіперглікемію. Уточнити застосування індукторів CYP3A4.",
    "Systemic fungal infection or product allergy. Anticipate transient hyperglycaemia in diabetes. Check for CYP3A4 inducers."
   ],
   "organ": [
    "Автоматичної перерахункової схеми при нирковій недостатності немає. При цирозі можливе посилення дії.",
    "No automatic renal conversion applies. Cirrhosis may enhance steroid effects."
   ],
   "watch": [
    "Перевірити, чи вже введено препарат під час операції. При блюванні після профілактики використати інший клас протиблювотних засобів.",
    "Check the anaesthetic record for prior dosing. Use another antiemetic class if vomiting occurs despite prophylaxis."
   ],
   "forms": [
    "Розчин натрію фосфату. Звірити, як виробник позначив концентрацію, за основою чи фосфатом.",
    "Sodium phosphate injection. Verify whether the vial strength refers to base or phosphate."
   ],
   "refs": [
    [
     "Gan et al. · Fourth Consensus Guidelines for PONV, Table 4",
     "https://www.ashp.org/-/media/assets/policy-guidelines/docs/endorsed-documents/endorsed-documents-fourth-consensus-guidelines-postop-nausea-vomiting.pdf?hash=51AA0BB14917B9FE4A6A74260899899A&rev=524685bbf01c492d9979f5bff5f4f5c2"
    ],
    [
     "Gan et al. · Fifth Consensus Guidelines for PONV, paediatric prophylaxis p. 40",
     "https://cdn-links.lww.com/permalink/aa/f/aa_1_1_2025_09_14_gan_aa-d-25-00465_sdc1.pdf#page=41"
    ],
    [
     "PONV 2025 · recommendation 12.2",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC13001765/"
    ],
    [
     "DailyMed · Dexamethasone sodium phosphate · contraindications and warnings",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0277cc0a-2fd4-4605-a310-b613be84ee26"
    ]
   ],
   "doses": [
    {
     "for": [
      "Профілактика в дорослих",
      "Adult prophylaxis"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "4–8 мг одноразово під час індукції анестезії.",
      "4–8 mg once at induction of anaesthesia."
     ],
     "ref": 0,
     "protocols": [
      "ponv"
     ]
    },
    {
     "for": [
      "Профілактика у віці 3–17 років",
      "Prophylaxis at ages 3–17"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "0,15 мг/кг одноразово під час індукції, максимум 4 мг. При високому ризику поєднати з протиблювотним засобом іншого класу.",
      "0.15 mg/kg once at induction, maximum 4 mg. In high-risk children combine with another antiemetic class."
     ],
     "ref": 1,
     "calc": {
      "per": 0.15,
      "unit": "mg",
      "cap": 4,
      "minKg": 5,
      "maxKg": 180,
      "minMonths": 36,
      "maxMonths": 216
     }
    }
   ]
  },
  {
   "id": "methylprednisolone",
   "name": [
    "Метилпреднізолон · ацетат",
    "Methylprednisolone acetate"
   ],
   "group": "bone",
   "use": [
    "Короткочасне лікування локального синовіту при остеоартрозі або ревматоїдному артриті. До внутрішньосуглобового введення виключіть септичний артрит.",
    "Short-term treatment of local synovitis in osteoarthritis or rheumatoid arthritis. Exclude septic arthritis before intra-articular injection."
   ],
   "avoid": [
    "Не вводити при підозрі на інфекцію суглоба, інфікованій шкірі над місцем проколу чи нестабільному суглобі. Перевірити антикоагулянти та ризик кровотечі.",
    "Avoid injection in suspected joint infection, infected overlying skin or joint instability. Review anticoagulants and bleeding risk."
   ],
   "organ": [
    "За ниркової недостатності контролювати набряки й тиск. Цироз може посилити системну дію стероїду.",
    "Monitor oedema and blood pressure in renal impairment. Cirrhosis may increase systemic steroid effects."
   ],
   "watch": [
    "При підозрі на септичний артрит спочатку виконати діагностичну пункцію. Дотримуватися асептики. Якщо наростають біль і набряк або з’явилася гарячка, терміново виключити інфекцію.",
    "Perform diagnostic aspiration first if septic arthritis is suspected. Use strict asepsis. Increasing pain, swelling or fever requires urgent exclusion of infection."
   ],
   "forms": [
    "Суспензія ацетату 40 або 80 мг/мл. Не вводити внутрішньовенно, інтратекально чи епідурально.",
    "Acetate suspension 40 or 80 mg/mL. Do not use intravenously, intrathecally or epidurally."
   ],
   "refs": [
    [
     "DailyMed · Depo-Medrol, local administration, joint size table",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9a7b3837-e038-48bf-97e9-78ad463760dc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Одна ін’єкція в один суглоб",
      "One injection into one joint"
     ],
     "age": "adult",
     "route": "IA",
     "dose": [
      "Колінний, надп’ятково-гомілковий або плечовий суглоб 20–80 мг. Ліктьовий або променево-зап’ястковий 10–40 мг. П’ястково-фаланговий або міжфаланговий 4–10 мг. Повторне введення лише після переоцінки.",
      "Knee, ankle or shoulder 20–80 mg. Elbow or wrist 10–40 mg. Metacarpophalangeal or interphalangeal joint 4–10 mg. Reassess before considering any repeat."
     ],
     "ref": 0
    }
   ]
  },
  {
   "id": "hydrocortisone",
   "name": [
    "Гідрокортизон",
    "Hydrocortisone"
   ],
   "group": "bone",
   "use": [
    "Періопераційна замісна терапія при наднирковій недостатності та великому хірургічному втручанні. До індукції зафіксуйте стресову дозу та післяопераційну схему.",
    "Perioperative glucocorticoid replacement for major surgery in adrenal insufficiency. Document induction stress dose and postoperative regimen before anaesthesia."
   ],
   "avoid": [
    "Ризик кризи при пропуску замісної терапії. Не затримувати невідкладне введення заради аналізів. Звірити всі супутні стероїди й індуктори ферментів, зокрема рифампіцин.",
    "Missed replacement risks crisis. Do not delay emergency treatment for laboratory tests. Review other steroids and enzyme inducers including rifampicin."
   ],
   "organ": [
    "При нирковій недостатності контролювати баланс рідини, натрій і калій. При цирозі можливе посилення дії.",
    "Monitor fluid balance, sodium and potassium in renal impairment. Cirrhosis may enhance steroid effects."
   ],
   "watch": [
    "Контролювати тиск і глюкозу. У дітей застосувати одну схему стресового покриття. Після стабілізації й відновлення харчування перейти на пероральні стресові дози з ендокринологом.",
    "Monitor blood pressure and glucose. Use one stress regimen in children. Once stable and tolerating feeds, move to oral sick-day doses with endocrinology."
   ],
   "forms": [
    "Розчинний натрію сукцинат. Для новонароджених лише форма й розчинник без консервантів.",
    "Water-soluble sodium succinate. Use preservative-free product and diluent in neonates."
   ],
   "refs": [
    [
     "Simpson et al. · adult adrenal insufficiency, Tables 2–3",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7385786/"
    ],
    [
     "BSPED 2023 · Table 4.2a–b, major surgery",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC10646833/"
    ],
    [
     "DailyMed · Solu-Cortef · warnings and preparation",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=386942d3-c75f-25f1-e063-6394a90a5af2"
    ]
   ],
   "doses": [
    {
     "for": [
      "Велика операція в дорослого",
      "Major surgery in an adult"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "100 мг при індукції, негайно розпочати безперервну інфузію 200 мг за 24 год. Продовжувати, доки пероральний прийом неможливий, далі скоригувати за перебігом відновлення.",
      "100 mg at induction, immediately followed by continuous infusion of 200 mg over 24 hours. Continue while oral intake is impossible, then adjust to recovery."
     ],
     "ref": 0
    },
    {
     "for": [
      "Велика операція, від 1 місяця до 17 років. Виключити недоношених зі скоригованим віком <28 діб",
      "Major surgery, 1 month to 17 years. Exclude preterm infants under 28 days corrected age"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "При індукції 2 мг/кг, максимум 100 мг. Якщо операція триває через 6 год, повторити цю дозу. Після операції потрібна нижча доза за окремою схемою.",
      "At induction give 2 mg/kg, maximum 100 mg. Repeat this dose at 6 hours if still in surgery. Use the separate lower dose postoperatively."
     ],
     "ref": 1,
     "calc": {
      "per": 2,
      "unit": "mg",
      "cap": 100,
      "minKg": 2,
      "maxKg": 180,
      "minMonths": 1,
      "maxMonths": 216
     }
    },
    {
     "for": [
      "Після великої операції, 1 місяць – 17 років. Виключити скоригований вік <28 діб і тяжке ожиріння",
      "After major surgery, 1 month to 17 years. Exclude corrected age under 28 days and severe obesity"
     ],
     "age": "child",
     "route": "IV",
     "dose": [
      "1 мг/кг кожні 6 год, максимум 50 мг за введення. Продовжувати до переходу на пероральну стресову схему. При нестабільності потрібен індивідуальний план.",
      "1 mg/kg every 6 hours, maximum 50 mg per dose, until oral sick-day dosing is possible. Instability requires an individual plan."
     ],
     "ref": 1,
     "calc": {
      "per": 1,
      "unit": "mg",
      "cap": 50,
      "minKg": 2,
      "maxKg": 180,
      "minMonths": 1,
      "maxMonths": 216
     }
    },
    {
     "for": [
      "Велика операція, новонароджені до 28 діб за скоригованим віком",
      "Major surgery, neonates under 28 days corrected age"
     ],
     "age": "neonate",
     "route": "IV",
     "dose": [
      "4 мг/кг при індукції. Якщо операція триває через 6 год, ввести 2 мг/кг. Після операції 2 мг/кг кожні 6 год до переходу на пероральну схему. Уточнити скоригований вік у неонатолога.",
      "4 mg/kg at induction. If still in surgery at 6 hours, give 2 mg/kg. Postoperatively give 2 mg/kg every 6 hours until oral transition. Confirm corrected age with neonatology."
     ],
     "ref": 1,
     "manual": "single"
    }
   ]
  },
  {
   "id": "prednisolone",
   "name": [
    "Преднізолон",
    "Prednisolone"
   ],
   "group": "bone",
   "use": [
    "Гостра поліартикулярна подагра після виключення септичного артриту, зокрема за протипоказань до НПЗП. Врахуйте вихідну глікемію та постійну стероїдну терапію.",
    "Acute polyarticular gout after exclusion of septic arthritis, particularly when NSAIDs are contraindicated. Review baseline glycaemia and maintenance glucocorticoids."
   ],
   "avoid": [
    "Не починати при підозрі на септичний артрит або системний мікоз. НПЗП підвищують ризик шлунково-кишкової кровотечі.",
    "Do not start if septic arthritis or systemic fungal infection is suspected. NSAIDs increase gastrointestinal bleeding risk."
   ],
   "organ": [
    "За ниркової недостатності контролювати тиск і затримку рідини. При цирозі можливе посилення ефекту.",
    "Check blood pressure and fluid retention with renal impairment. Cirrhosis may enhance steroid effects."
   ],
   "watch": [
    "Контролювати глікемію. За відсутності відповіді або появи гарячки переглянути діагноз. При тривалому застосуванні стероїдів узгодити повернення до базової дози.",
    "Monitor glucose. Reconsider the diagnosis with fever or poor response. In long-term steroid users plan a return to maintenance dosing."
   ],
   "forms": [
    "Пероральні таблетки. Дозу вказано за преднізолоном, а не масою його солі.",
    "Oral tablets. Dose expressed as prednisolone base."
   ],
   "refs": [
    [
     "Management of gout in the primary care setting · Table 2",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC9004428/"
    ],
    [
     "DailyMed · Orapred ODT §§3–5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1e379543-c4cf-4e72-953b-db15b7f0c2a1"
    ]
   ],
   "doses": [
    {
     "for": [
      "Поліартикулярна подагра",
      "Polyarticular gout"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "30–35 мг один раз на добу протягом 5 днів. Не продовжувати без переоцінки.",
      "30–35 mg once daily for 5 days. Reassess before any extension."
     ],
     "ref": 0,
     "protocols": [
      "gout-flare"
     ]
    }
   ]
  },
  {
   "id": "triamcinolone",
   "name": [
    "Тріамцинолон · ацетонід",
    "Triamcinolone acetonide"
   ],
   "group": "bone",
   "use": [
    "Внутрішньосуглобова терапія неінфекційного синовіту при загостренні артриту. Вибір початкової дози залежить від розміру суглоба. Виключіть інфекцію до ін’єкції.",
    "Intra-articular treatment of non-infectious synovitis during an arthritis flare. Select initial dose according to joint size. Exclude infection before injection."
   ],
   "avoid": [
    "Не вводити при підозрі на інфекцію суглоба, інфікованій шкірі над місцем проколу чи нестабільному суглобі. Перевірити антикоагулянти та ризик кровотечі.",
    "Avoid injection in suspected joint infection, infected overlying skin or joint instability. Review anticoagulants and bleeding risk."
   ],
   "organ": [
    "За ниркової недостатності контролювати набряки й тиск. Цироз може посилити системну дію стероїду.",
    "Monitor oedema and blood pressure in renal impairment. Cirrhosis may increase systemic steroid effects."
   ],
   "watch": [
    "Не вводити у сухожилок. Уникати потрапляння у підшкірну клітковину через ризик атрофії. При наростанні болю та гарячці терміново виключити септичний артрит.",
    "Avoid intratendinous injection and subcutaneous leakage due to atrophy risk. Worsening pain and fever require urgent exclusion of septic arthritis."
   ],
   "forms": [
    "Kenalog-40, суспензія 40 мг/мл. Не вводити внутрішньовенно, інтратекально чи епідурально.",
    "Kenalog-40 suspension, 40 mg/mL. Do not use intravenously, intrathecally or epidurally."
   ],
   "refs": [
    [
     "DailyMed · Kenalog-40 · Local dosage and administration, precautions",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0bc9c75f-963c-40b0-995b-dfcbd50371a5"
    ]
   ],
   "doses": [
    {
     "for": [
      "Початкова доза на один суглоб",
      "Initial dose per joint"
     ],
     "age": "adult",
     "route": "IA",
     "dose": [
      "Одноразово 2,5–5 мг у малий або 5–15 мг у великий суглоб. Обрати мінімальну дієву дозу. Повторне введення лише після переоцінки.",
      "Once, 2.5–5 mg into a small joint or 5–15 mg into a large joint. Use the lowest effective dose and reassess before repeating."
     ],
     "ref": 0,
     "protocols": [
      "knee-oa"
     ]
    }
   ],
   "context": {
    "knee-oa": {
     "use": [
      "Синовіт при гонартрозі, коли інші засоби не допомогли або неприйнятні. Застосуйте схему для великого суглоба.",
      "Knee osteoarthritis with synovitis when other measures fail or are unsuitable. Use the large-joint dose."
     ]
    }
   }
  },
  {
   "id": "colchicine",
   "name": [
    "Колхіцин",
    "Colchicine"
   ],
   "group": "bone",
   "use": [
    "Раннє лікування гострого нападу подагри або профілактика нападів під час титрування уратознижувальної терапії. До додаткової дози перевірте функцію нирок і печінки та потенційні взаємодії.",
    "Early gout flare treatment or prophylaxis during urate-lowering titration. Review renal and hepatic function and potential interactions before additional dosing."
   ],
   "avoid": [
    "При порушенні функції нирок або печінки протипоказане поєднання з інгібіторами P-gp або потужними інгібіторами CYP3A4, зокрема кларитроміцином. Статини підвищують ризик міопатії. Перевірте інгібітори CYP3A4 і P-gp зараз та за попередні 14 днів, зокрема кларитроміцин. Навіть за нормальної функції органів може знадобитися перерва або зниження дози.",
    "With renal or hepatic impairment, coadministration with P-gp or strong CYP3A4 inhibitors such as clarithromycin is contraindicated. Statins increase myopathy risk. Review CYP3A4 and P-gp inhibitors now and in the preceding 14 days, including clarithromycin. Dose reduction or interruption may be necessary even with normal organ function."
   ],
   "organ": [
    "При тяжкій нирковій чи печінковій недостатності курс при нападі не повторювати раніше ніж через 2 тижні. На діалізі при нападі лише 0,6 мг одноразово. За органної недостатності на тлі профілактики уникати додаткової дози для нападу.",
    "With severe renal or hepatic impairment do not repeat flare treatment within 2 weeks. On dialysis give only 0.6 mg once for a flare. In renal or hepatic impairment avoid extra flare doses during prophylaxis."
   ],
   "watch": [
    "При вираженій діареї, блюванні або м’язовій слабкості припинити й перевірити токсичність. Передозування потребує негайної госпіталізації.",
    "Stop and assess toxicity for marked diarrhoea, vomiting or muscle weakness. Overdose requires emergency admission."
   ],
   "forms": [
    "Схема для таблеток 0,6 мг. Для іншої сили таблетки перевірити місцеву інструкцію.",
    "Regimen for 0.6 mg tablets. Check local labelling for other strengths."
   ],
   "refs": [
    [
     "DailyMed · Colcrys §§2.1, 2.4–2.6, 4, 5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6adc880-5499-4691-93f3-27c87902d5fc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Напад, нормальна функція нирок і печінки, без значущих взаємодій",
      "Flare, normal renal and hepatic function, no significant interactions"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "1,2 мг при перших симптомах, потім 0,6 мг через 1 год. Максимум 1,8 мг за цей курс. Якщо пацієнт приймає профілактичну дозу, відновити її не раніше ніж через 12 год.",
      "1.2 mg at onset, then 0.6 mg after 1 hour. Maximum 1.8 mg for this course. Resume any prophylactic dosing no sooner than 12 hours later."
     ],
     "ref": 0,
     "protocols": [
      "gout-flare"
     ]
    },
    {
     "for": [
      "Профілактика, нормальна функція нирок і печінки, без значущих взаємодій",
      "Prevention, normal renal and hepatic function, no significant interactions"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "0,6 мг один або два рази на добу, максимум 1,2 мг/добу. Переглянути потребу при досягненні цільового рівня уратів і зникненні нападів.",
      "0.6 mg once or twice daily, maximum 1.2 mg/day. Review need when the urate target is reached and flares settle."
     ],
     "ref": 0,
     "protocols": [
      "gout-ult"
     ]
    }
   ],
   "context": {
    "gout-flare": {
     "use": [
      "Раннє лікування нападу подагри після виключення інфекції суглоба.",
      "Early treatment of a gout flare after excluding joint infection."
     ]
    },
    "gout-ult": {
     "use": [
      "Профілактика нападів на початку й під час титрування уратознижувальної терапії.",
      "Flare prevention during initiation and titration of urate-lowering therapy."
     ],
     "organ": [
      "Ця схема лише для нормальної функції нирок і печінки. При її порушенні перевірте спеціальну схему в інструкції. Під час профілактики за цих умов не додавайте колхіцин для лікування нападу.",
      "This schedule requires normal renal and hepatic function. For impairment check the specific label schedule and avoid extra colchicine for flares while on prophylaxis."
     ]
    }
   }
  },
  {
   "id": "allopurinol",
   "name": [
    "Алопуринол",
    "Allopurinol"
   ],
   "group": "bone",
   "use": [
    "Тривала уратознижувальна терапія при рецидивній або тофусній подагрі. Титруйте за сироватковим рівнем уратів. Для купірування гострого нападу потрібна окрема протизапальна терапія.",
    "Long-term urate lowering for recurrent or tophaceous gout. Titrate against serum urate. Treat active flares with separate anti-inflammatory therapy."
   ],
   "avoid": [
    "Гіперчутливість до алопуринолу. Азатіоприн та меркаптопурин потребують спеціалізованої корекції через ризик мієлосупресії. За високої поширеності HLA-B*58:01 розглянути тест до лікування.",
    "Allopurinol hypersensitivity. Azathioprine and mercaptopurine require specialist adjustment to avoid marrow suppression. Consider testing before treatment in groups with high HLA-B*58:01 prevalence."
   ],
   "organ": [
    "Початкова доза залежить від рШКФ. Контролюйте креатинін, печінкові проби та загальний аналіз крові. При діалізі визначте окрему схему з урахуванням режиму замісної ниркової терапії.",
    "Base starting dose on eGFR. Monitor creatinine, liver tests and blood count. Dialysis requires separate dosing tailored to the renal replacement schedule."
   ],
   "watch": [
    "При появі висипу негайно скасуйте алопуринол і виключіть SJS, TEN та DRESS. Під час титрування передбачте профілактику нападів. Ізольований напад подагри зазвичай не є підставою для припинення усталеної терапії.",
    "Discontinue allopurinol immediately for rash and urgently assess for SJS, TEN and DRESS. Provide flare prophylaxis during titration. An isolated gout flare generally does not warrant stopping established therapy."
   ],
   "forms": [
    "Таблетки 100 або 300 мг. Для дози 50 мг потрібна придатна для поділу форма.",
    "100 or 300 mg tablets. Use a suitable scored tablet for 50 mg doses."
   ],
   "refs": [
    [
     "DailyMed · Allopurinol §§2.1–2.3, 2.6 Table 1, 5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=005048dd-844f-468c-bf56-1a09727e3477"
    ]
   ],
   "doses": [
    {
     "for": [
      "Подагра, рШКФ >60 мл/хв",
      "Gout, eGFR >60 mL/min"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "Почати зі 100 мг/добу. За інструкцією США підвищувати на 100 мг/добу щотижня до рівня уратів ≤6 мг/дл. Максимум 800 мг/добу. Дози понад 300 мг/добу розділити на кілька прийомів.",
      "Start at 100 mg/day. The US label permits increases of 100 mg/day each week to serum urate ≤6 mg/dL. Maximum 800 mg/day. Divide doses over 300 mg/day."
     ],
     "ref": 0,
     "protocols": [
      "gout-ult"
     ]
    },
    {
     "for": [
      "Старт при подагрі й зниженій рШКФ без діалізу",
      "Starting doses in gout with reduced eGFR, no dialysis"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "рШКФ у мл/хв понад 30 до 60 включно — 50 мг щодня. Понад 15 до 30 включно — 50 мг через день. Від 5 до 15 включно — 50 мг двічі на тиждень. Нижче 5 — 50 мг раз на тиждень. Через 2–4 тижні оцініть урати, функцію нирок і переносимість для титрування.",
      "eGFR in mL/min above 30 through 60, 50 mg daily. Above 15 through 30, 50 mg every other day. From 5 through 15, 50 mg twice weekly. Below 5, 50 mg once weekly. Review serum urate, renal function and tolerability for titration at 2–4 weeks."
     ],
     "ref": 0,
     "protocols": [
      "gout-ult"
     ]
    }
   ]
  },
  {
   "id": "tetanus-vaccine",
   "name": [
    "Вакцина проти правця · DTaP, Tdap, Td",
    "Tetanus vaccine · DTaP, Tdap, Td"
   ],
   "group": "prevention",
   "use": [
    "Активна профілактика правця після травми. За невідомого чи незавершеного курсу вакцинуйте при будь-якій рані з дотриманням мінімальних інтервалів. Після повного курсу ревакцинація показана через ≥10 років при чистій малій рані або через ≥5 років при забрудненій чи великій рані, зокрема відкритому переломі.",
    "Active tetanus prophylaxis after injury. Vaccinate for any wound if the primary series is unknown or incomplete, observing minimum intervals. After a full series, boost at ≥10 years for clean minor wounds or ≥5 years for dirty or major wounds including open fractures."
   ],
   "avoid": [
    "Анафілаксія після попередньої дози чи до складника. Після реакції Артюса відкласти щонайменше на 10 років від останньої дози. Уточнити протипоказання до кашлюкового компонента.",
    "Anaphylaxis to a prior dose or component. After an Arthus reaction defer until at least 10 years after the last dose. Check pertussis-component contraindications."
   ],
   "organ": [
    "Дозу обирають за вакциною та віком. При тяжкому імунодефіциті або ВІЛ і забрудненій рані окремо потрібен протиправцевий імуноглобулін.",
    "Select product by age. With severe immunodeficiency or HIV and a dirty wound, also give tetanus immune globulin."
   ],
   "watch": [
    "Очистити рану, видалити сторонні тіла й нежиттєздатні тканини. Задокументувати дозу та призначити наступні щеплення за календарем. При показаннях до імуноглобуліну використати іншу ділянку та шприц. Починаючи з 6 тижнів, але до 2 повних місяців звіряйте календар за точним віком у тижнях без фільтра.",
    "Clean the wound and remove debris and nonviable tissue. Record the dose and arrange catch-up. When immune globulin is indicated, use a separate site and syringe. From 6 weeks to under 2 completed months check the unfiltered schedule using exact age in weeks."
   ],
   "forms": [
    "DTaP від 6 тижнів до 7 років. Tdap або Td від 7 років за схемою CDC.",
    "DTaP from 6 weeks to under 7 years. Tdap or Td from 7 years following CDC guidance."
   ],
   "refs": [
    [
     "ACIP · Vaccine administration, Table 6-1",
     "https://www.immunize.org/wp-content/uploads/acip/general-recs.pdf#page=101"
    ],
    [
     "CDC · Clinical guidance for wound management to prevent tetanus",
     "https://www.cdc.gov/tetanus/hcp/clinical-guidance/"
    ],
    [
     "CDC Pink Book · Chapter 21, tetanus prophylaxis in wounds",
     "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-21-tetanus.html"
    ],
    [
     "CDC Pink Book · Chapter 2, contraindications and precautions",
     "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-2-general-best-practice-guidance.html"
    ],
    [
     "CDC · Immunization schedule notes",
     "https://www.cdc.gov/vaccines/hcp/imz-schedules/child-adolescent-notes.html"
    ]
   ],
   "doses": [
    {
     "for": [
      "Вік від 6 тижнів до 7 років, якщо показано",
      "Age 6 weeks to under 7 years, when indicated"
     ],
     "age": "child",
     "route": "IM",
     "dose": [
      "DTaP 0,5 мл одноразово. Якщо дитині ще немає 6 тижнів, оцінити потребу в імуноглобуліні й запланувати початок щеплень із педіатром.",
      "DTaP 0.5 mL once. If under 6 weeks, assess the need for immune globulin and arrange vaccine initiation with paediatrics."
     ],
     "ref": 0,
     "protocols": [
      "open-fracture",
      "tetanus"
     ],
     "limits": {
      "minMonths": 2,
      "beforeMonths": 84
     },
     "support": [
      4
     ]
    },
    {
     "for": [
      "Від 7 років і дорослі, якщо показано",
      "From age 7 and adults, when indicated"
     ],
     "age": "all",
     "route": "IM",
     "dose": [
      "Tdap або Td 0,5 мл одноразово. Якщо попередньої Tdap не задокументовано, надати перевагу Tdap. Завершити неповний курс за календарем.",
      "Tdap or Td 0.5 mL once. Prefer Tdap if prior Tdap is undocumented. Complete any missing series doses on schedule."
     ],
     "ref": 0,
     "protocols": [
      "open-fracture",
      "tetanus"
     ],
     "limits": {
      "minMonths": 84
     },
     "support": [
      4
     ]
    }
   ]
  },
  {
   "id": "tetanus-immunoglobulin",
   "name": [
    "Протиправцевий імуноглобулін людини · TIG",
    "Human tetanus immune globulin · TIG"
   ],
   "group": "prevention",
   "use": [
    "Пасивна профілактика правця при забрудненій або великій рані, зокрема відкритому переломі, за невідомої чи неповної вакцинації. При ВІЛ-інфекції або тяжкому імунодефіциті показана при таких ранах незалежно від анамнезу вакцинації.",
    "Passive tetanus prophylaxis for dirty or major wounds including open fractures if vaccination history is unknown or incomplete. In HIV infection or severe immunodeficiency administer for these wounds regardless of vaccination history."
   ],
   "avoid": [
    "При чистій малій рані не показаний. Не вводити внутрішньовенно. Уточнити тяжкі реакції на імуноглобуліни людини.",
    "Not indicated for clean minor wounds. Never inject intravenously. Check for severe previous reactions to human immune globulin."
   ],
   "organ": [
    "CDC використовує фіксовану профілактичну дозу. При тяжкій тромбоцитопенії або коагулопатії оцінити ризик внутрішньом’язового введення.",
    "CDC specifies a fixed prophylactic dose. Assess intramuscular bleeding risk in severe thrombocytopenia or coagulopathy."
   ],
   "watch": [
    "Одночасно за показаннями ввести вакцину іншим шприцом в іншу кінцівку. Уточнити інтервали до живих вакцин. Схема не призначена для лікування клінічного правця.",
    "When indicated, vaccinate concurrently in a different limb using a separate syringe. Check timing of live vaccines. This regimen is for prophylaxis only."
   ],
   "forms": [
    "Людський TIG, перевірити кількість МО на шприц.",
    "Human TIG, confirm IU per syringe."
   ],
   "refs": [
    [
     "CDC · Clinical guidance for wound management to prevent tetanus",
     "https://www.cdc.gov/tetanus/hcp/clinical-guidance/"
    ],
    [
     "CDC Pink Book · Chapter 21, tetanus prophylaxis in wounds",
     "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-21-tetanus.html"
    ],
    [
     "DailyMed · HyperTET · precautions and administration",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=393fa198-7e07-4162-bd0a-9d873f1544a9"
    ]
   ],
   "doses": [
    {
     "for": [
      "Профілактика правця за CDC, усі вікові групи",
      "CDC wound prophylaxis, all ages"
     ],
     "age": "all",
     "route": "IM",
     "dose": [
      "250 МО глибоко внутрішньом’язово одноразово якомога раніше після травми.",
      "250 IU by deep intramuscular injection once as soon as possible after injury."
     ],
     "ref": 0,
     "protocols": [
      "open-fracture",
      "tetanus"
     ]
    }
   ],
   "keywords": "TIG"
  },
  {
   "id": "rabies-vaccine",
   "name": [
    "Антирабічна вакцина",
    "Rabies vaccine"
   ],
   "group": "prevention",
   "use": [
    "Постконтактна профілактика після оцінки ризику сказу. Негайно промивати всі рани водою з милом приблизно 15 хвилин. День 0 — день першої дози вакцини.",
    "Rabies post-exposure prophylaxis after risk assessment. Immediately wash all wounds with soap and water for about 15 minutes. Day 0 is the first vaccine dose."
   ],
   "avoid": [
    "Вагітність і грудне вигодовування не перешкоджають профілактиці. Не вводити в сідницю. Першу дозу й імуноглобулін вводити різними шприцами в різні ділянки.",
    "Pregnancy and lactation do not preclude prophylaxis. Avoid the gluteal site. Use separate syringes and sites for the first vaccine dose and immune globulin."
   ],
   "organ": [
    "За імуносупресії застосуйте відповідний режим постконтактної профілактики. Уникайте неістотної імуносупресивної терапії під час курсу, зберігаючи життєво необхідну. Після завершення визначте віруснейтралізувальні антитіла та оцініть відповідь зі службою громадського здоров’я.",
    "In immunosuppression use the appropriate post-exposure regimen. Avoid nonessential immunosuppression during prophylaxis while maintaining essential therapy. Check virus-neutralising antibodies after the course and review response with public health."
   ],
   "watch": [
    "Не відкладати вакцинацію через відсутність імуноглобуліну. Для внутрішньом’язового введення обрати дельтоподібний м’яз, у маленьких дітей передньобічну поверхню стегна. Дотримуватися однієї локально затвердженої схеми.",
    "Do not delay vaccination while seeking immune globulin. Use the deltoid for IM injection or anterolateral thigh in young children. Follow one locally approved schedule."
   ],
   "forms": [
    "США, HDCV або PCECV по 1 мл. Для внутрішньошкірної схеми ВООЗ потрібна придатна вакцина й навчений персонал.",
    "US products HDCV or PCECV, 1 mL. The WHO intradermal schedule requires a suitable vaccine and trained staff."
   ],
   "refs": [
    [
     "CDC · Rabies post-exposure prophylaxis guidance",
     "https://www.cdc.gov/rabies/hcp/clinical-care/post-exposure-prophylaxis.html"
    ],
    [
     "WHO · Rabies clinician FAQs, wound care, PEP and RIG",
     "https://www.who.int/docs/default-source/ntds/rabies/rabies-clinicians-faqs-20sep2018.pdf"
    ],
    [
     "WHO · International travel and health, Chapter 6, rabies",
     "https://cdn.who.int/media/docs/default-source/travel-and-health/9789241580472-eng-chapter-6.pdf#page=33"
    ],
    [
     "CDC Yellow Book · Rabies, post-exposure prophylaxis",
     "https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/rabies.html"
    ]
   ],
   "doses": [
    {
     "for": [
      "CDC, раніше не щеплені, усі вікові групи",
      "CDC, previously unvaccinated, all ages"
     ],
     "age": "all",
     "route": "IM",
     "dose": [
      "HDCV або PCECV по 1 мл у дні 0, 3, 7 і 14. При імунодефіциті додати 1 мл у день 28. Поєднати з одноразовим введенням антирабічного імуноглобуліну.",
      "HDCV or PCECV 1 mL on days 0, 3, 7 and 14. Add 1 mL on day 28 for immunocompromised patients. Combine with one dose of rabies immune globulin."
     ],
     "ref": 0,
     "protocols": [
      "rabies"
     ]
    },
    {
     "for": [
      "CDC, імунокомпетентні з підтвердженим повним попереднім курсом",
      "CDC, immunocompetent with documented complete previous vaccination"
     ],
     "age": "all",
     "route": "IM",
     "dose": [
      "HDCV або PCECV по 1 мл у дні 0 і 3. Не вводити антирабічний імуноглобулін.",
      "HDCV or PCECV 1 mL on days 0 and 3. Do not give rabies immune globulin."
     ],
     "ref": 0,
     "protocols": [
      "rabies"
     ]
    },
    {
     "for": [
      "ВООЗ, альтернативна схема для раніше нещеплених імунокомпетентних осіб",
      "WHO alternative for previously unvaccinated immunocompetent people"
     ],
     "age": "all",
     "route": "ID",
     "dose": [
      "У дні 0, 3 і 7 вводити внутрішньошкірно по 0,1 мл у кожну з двох ділянок за візит. При контакті категорії III також потрібен імуноглобулін.",
      "On days 0, 3 and 7 give 0.1 mL intradermally at each of two sites per visit. Category III exposures also require immune globulin."
     ],
     "ref": 2
    }
   ]
  },
  {
   "id": "rabies-immunoglobulin",
   "name": [
    "Антирабічний імуноглобулін людини · HRIG",
    "Human rabies immune globulin · HRIG"
   ],
   "group": "prevention",
   "use": [
    "Пасивний захист на початку постконтактної профілактики сказу. За CDC вводити раніше нещепленим разом із вакцинацією. За ВООЗ показаний при контакті категорії III, а при імунодефіциті також категорії II.",
    "Passive protection when starting rabies post-exposure prophylaxis. CDC includes HRIG with vaccination for previously unvaccinated people. WHO indications include category III exposures and category II in immunodeficiency."
   ],
   "avoid": [
    "Не застосовувати після належної попередньої вакцинації. Не змішувати з вакциною й не вводити в місце її першої дози. Цей розрахунок стосується лише людського імуноглобуліну.",
    "Do not use after adequate prior vaccination. Never mix with vaccine or inject at the first vaccine site. This calculation applies to human immune globulin only."
   ],
   "organ": [
    "Розрахуйте загальну дозу за масою тіла. На пальцях обмежте об’єм інфільтрації з огляду на ризик ішемії. При імунодефіциті визначте категорію експозиції та показання за обраною схемою CDC або ВООЗ.",
    "Calculate total dose by weight. Limit digital infiltration volume to avoid ischaemia. In immunodeficiency classify exposure and apply the selected CDC or WHO criteria."
   ],
   "watch": [
    "Якщо HRIG недоступний, негайно розпочати вакцинацію. За CDC пропущений HRIG можна ввести до дня 7 включно після першої вакцини. Не перевищувати розрахованої кількості.",
    "If unavailable, begin vaccination immediately. CDC permits missed HRIG through day 7 inclusive after the first vaccine. Do not exceed the calculated amount."
   ],
   "forms": [
    "Для розведення KEDRAB 150 МО/мл використовувати фізіологічний розчин. Для HyperRAB 300 МО/мл потрібна 5% глюкоза у воді.",
    "If dilution is needed, use normal saline for KEDRAB 150 IU/mL. HyperRAB 300 IU/mL requires 5% dextrose in water."
   ],
   "refs": [
    [
     "CDC · Rabies biologics, HRIG dose and diluent",
     "https://www.cdc.gov/rabies/hcp/clinical-care/biologics.html"
    ],
    [
     "CDC Yellow Book · Rabies, post-exposure prophylaxis",
     "https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/rabies.html"
    ],
    [
     "WHO · Rabies clinician FAQs, wound care, PEP and RIG",
     "https://www.who.int/docs/default-source/ntds/rabies/rabies-clinicians-faqs-20sep2018.pdf"
    ],
    [
     "DailyMed · KEDRAB §§2, 3, 16",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=53f2a23b-c479-4c24-8cab-ee7a33a2633e"
    ]
   ],
   "doses": [
    {
     "for": [
      "HRIG за CDC, усі вікові групи, раніше не щеплені",
      "CDC HRIG, all ages, previously unvaccinated"
     ],
     "age": "all",
     "route": "Local/IM",
     "dose": [
      "20 МО/кг загалом одноразово в день 0. Розподілити між усіма ранами, інфільтрувати в рани й навколо них у межах анатомічної безпеки. Залишок ввести внутрішньом’язово віддалено від вакцини.",
      "20 IU/kg total once on day 0. Divide among all wounds, infiltrating into and around them as anatomically safe. Inject the remainder intramuscularly distant from vaccine."
     ],
     "ref": 0,
     "calc": {
      "per": 20,
      "unit": "units",
      "cap": null,
      "minKg": 0.5,
      "maxKg": 300,
      "minMonths": 0,
      "maxMonths": 1560,
      "neonatal": true
     },
     "protocols": [
      "rabies"
     ]
    },
    {
     "for": [
      "HRIG за ВООЗ, альтернативний протокол, раніше не щеплені",
      "WHO HRIG, alternative protocol, previously unvaccinated"
     ],
     "age": "all",
     "route": "Local",
     "dose": [
      "Максимум 20 МО/кг загалом одноразово. Ввести лише необхідний для безпечної інфільтрації всіх ран об’єм. За ВООЗ залишок внутрішньом’язово не вводять. Не поєднувати зі схемою CDC.",
      "Maximum 20 IU/kg total once. Infiltrate only the volume needed to treat all wounds safely. WHO does not require distant intramuscular injection of the remainder. Do not combine with the CDC regimen."
     ],
     "ref": 2,
     "calc": {
      "unit": "units",
      "minMonths": 0,
      "maxMonths": 1560,
      "minKg": 0.5,
      "maxKg": 300,
      "per": 20,
      "cap": null,
      "neonatal": true,
      "ceiling": true
     }
    }
   ],
   "keywords": "HRIG"
  },
  {
   "id": "flucloxacillin",
   "name": [
    "Флуклоксацилін",
    "Flucloxacillin"
   ],
   "group": "antibiotics",
   "use": [
    "Пероральна терапія легкої інфекції діабетичної стопи за ймовірної чутливости стрептококів і MSSA. Окрема в/в схема для остеомієліту з виділенням MSSA із кістки. Не діє на MRSA.",
    "Oral treatment for mild diabetic foot infection with likely susceptible streptococci and MSSA. Separate IV regimen for osteomyelitis with MSSA isolated from bone. No MRSA activity."
   ],
   "avoid": [
    "Алергія на β-лактами, жовтяниця або порушення функції печінки після флуклоксациліну. Перевірте взаємодії з метотрексатом і варфарином.",
    "β-lactam hypersensitivity or previous flucloxacillin-related jaundice or liver injury. Check methotrexate and warfarin interactions."
   ],
   "organ": [
    "При CrCl <10 мл/хв зменште дозу або подовжте інтервал за інструкцією. За тривалого лікування контролюйте функцію нирок і печінки.",
    "If CrCl <10 mL/min, reduce dose or lengthen the interval according to product guidance. Monitor renal and liver function during prolonged treatment."
   ],
   "watch": [
    "За високих доз контролюйте калій. При сепсисі, недоїданні або тяжкій нирковій недостатності поєднання з парацетамолом підвищує ризик ацидозу з високою аніонною різницею.",
    "Monitor potassium with high doses. In sepsis, malnutrition or severe renal impairment, concomitant paracetamol increases the risk of high anion gap acidosis."
   ],
   "forms": [
    "Капсули 500 мг за 1 год до їди або через 2 год після неї. Для зниження ризику езофагіту призначайте зі склянкою води зі збереженням вертикального положення після дози. В/в форма — флакони по 1 г.",
    "Schedule 500 mg capsules 1 h before or 2 h after food with a full glass of water. Maintain upright positioning afterwards. IV formulation in 1 g vials."
   ],
   "refs": [
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "Flucloxacillin 500 mg capsules · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/14151/smpc"
    ],
    [
     "Flucloxacillin IV · Osteomyelitis · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/12396/smpc"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "IWGDF/IDSA · Table 5, duration by site and surgical findings",
     "https://academic.oup.com/view-large/461312701"
    ],
    [
     "NICE NG141 · §§ 1.1–1.4, tables 1 and 3",
     "https://www.nice.org.uk/guidance/ng141/resources/cellulitis-and-erysipelas-antimicrobial-prescribing-pdf-66141774778309"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Легка інфекція діабетичної стопи · перший вибір NICE",
      "Mild diabetic foot infection · NICE first choice"
     ],
     "dose": [
      "500 мг кожні 6 год упродовж 7 днів. Повторний огляд через 24–48 год або негайно при погіршенні.",
      "500 mg every 6 h for 7 days. Review in 24–48 h or immediately if worsening."
     ],
     "ref": 0,
     "protocols": [
      "dfi"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Остеомієліт діабетичної стопи · із кістки виділено лише MSSA",
      "Diabetic foot osteomyelitis · MSSA alone isolated from bone"
     ],
     "dose": [
      "При нормальній функції нирок — 2 г в/в кожні 6 год, до 8 г/добу. Без резекції кістки загалом 6 тижнів, включно з пероральним етапом за показаннями. Після резекції термін залежить від стану країв.",
      "With normal renal function give 2 g IV every 6 h, up to 8 g/day. Without bone resection treat for 6 weeks in total including oral step-down when appropriate. After resection use margin status to guide duration."
     ],
     "ref": 2,
     "protocols": [
      "dfo"
     ],
     "support": [
      4
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Неускладнений негнійний целюліт кінцівки",
      "Uncomplicated nonpurulent limb cellulitis"
     ],
     "dose": [
      "500 мг перорально кожні 6 год упродовж 5–7 діб. Повторна оцінка через 48–72 год за відсутности поліпшення або негайно при погіршенні.",
      "500 mg orally every 6 h for 5–7 days. Reassess at 48–72 h if not improving or immediately if worsening."
     ],
     "ref": 5,
     "protocols": [
      "cellulitis-limb"
     ]
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI діабетична стопа цукровий діабет остеомієліт стопи diabetes diabetic foot osteomyelitis DFO MSSA",
   "context": {
    "dfo": {
     "forms": [
      "В/в форма у флаконах по 1 г.",
      "IV formulation in 1 g vials."
     ],
     "use": [
      "Остеомієліт із підтвердженим MSSA. Не діє на MRSA.",
      "Confirmed MSSA osteomyelitis. No MRSA activity."
     ]
    },
    "dfi": {
     "forms": [
      "Капсули 500 мг за 1 год до їди або через 2 год після неї. Для зниження ризику езофагіту призначайте зі склянкою води зі збереженням вертикального положення після дози.",
      "Schedule 500 mg capsules 1 h before or 2 h after food with a full glass of water. Maintain upright positioning afterwards."
     ],
     "use": [
      "Легка інфекція за ймовірної чутливости стрептококів і MSSA. Не діє на MRSA.",
      "Mild infection with likely susceptible streptococci and MSSA. No MRSA activity."
     ]
    },
    "cellulitis-limb": {
     "use": [
      "Перший вибір NICE при неускладненій бешисі чи целюліті за відсутности алергії та ризику MRSA.",
      "NICE first choice for uncomplicated erysipelas or cellulitis without allergy or MRSA risk."
     ]
    }
   }
  },
  {
   "id": "clarithromycin",
   "name": [
    "Кларитроміцин",
    "Clarithromycin"
   ],
   "group": "antibiotics",
   "use": [
    "Альтернатива при легкій інфекції діабетичної стопи за непридатности флуклоксациліну. Оцініть локальну резистентність до макролідів, чутливість ізоляту та взаємодії через CYP3A4.",
    "Alternative for mild diabetic foot infection when flucloxacillin is unsuitable. Review local macrolide resistance, isolate susceptibility and CYP3A4 interactions."
   ],
   "avoid": [
    "Алергія на макроліди, подовжений QT, шлуночкові аритмії в анамнезі, гіпокаліємія або гіпомагніємія. Протипоказані, зокрема, колхіцин, симвастатин, ловастатин, тикагрелор і пероральний мідазолам.",
    "Macrolide allergy, prolonged QT, previous ventricular arrhythmia, hypokalaemia or hypomagnesaemia. Contraindicated combinations include colchicine, simvastatin, lovastatin, ticagrelor and oral midazolam."
   ],
   "organ": [
    "При CrCl <30 мл/хв зменште дозу вдвічі. Протипоказаний при тяжкій печінковій недостатності з порушенням функції нирок.",
    "Halve the dose if CrCl <30 mL/min. Contraindicated in severe hepatic failure with renal impairment."
   ],
   "watch": [
    "Перевірте взаємодії через CYP3A4, антикоагулянти й засоби, що подовжують QT. При лікуванні інсуліном або похідними сульфонілсечовини частіше вимірюйте глюкозу через ризик гіпоглікемії.",
    "Review CYP3A4 interactions, anticoagulants and drugs that prolong QT. Check glucose more often with insulin or sulfonylureas because of hypoglycaemia risk."
   ],
   "forms": [
    "Таблетки негайного вивільнення по 500 мг. Не підмінюйте пролонгованою формою.",
    "Immediate-release 500 mg tablets. Do not substitute modified-release tablets."
   ],
   "refs": [
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "Clarithromycin 500 mg tablets · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/15000/smpc"
    ],
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Легка інфекція діабетичної стопи · альтернатива при алергії на пеніциліни поза вагітністю",
      "Mild diabetic foot infection · penicillin allergy, non-pregnant adults"
     ],
     "dose": [
      "500 мг кожні 12 год упродовж 7 днів при CrCl ≥30 мл/хв. До першої дози перевірте взаємодії.",
      "500 mg every 12 h for 7 days if CrCl ≥30 mL/min. Check interactions before the first dose."
     ],
     "ref": 0,
     "protocols": [
      "dfi"
     ],
     "support": [
      1
     ]
    }
   ],
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI"
  },
  {
   "id": "glucose",
   "group": "diabetes",
   "keywords": "dextrose D10 D20 D10W D20W цукор декстроза гіпоглікемія hypoglycemia",
   "name": [
    "Глюкоза (декстроза)",
    "Glucose (dextrose)"
   ],
   "use": [
    "Невідкладна корекція гіпоглікемії в дорослих за JBDS. Шлях введення визначають рівень свідомости, безпечність ковтання та передопераційне голодування.",
    "Emergency treatment of adult hypoglycaemia per JBDS. Select route by consciousness, swallowing safety and perioperative fasting status."
   ],
   "avoid": [
    "Не давайте через рот за порушення ковтання чи заборони їсти й пити. Звірте інструкцію до розчину. Для наведеного 20% засобу протипоказання включають анурію, внутрішньочерепний або спінальний крововилив, ішемічний інсульт та алергію на кукурудзу. Негайно доберіть прийнятну альтернативу.",
    "Avoid oral treatment if swallowing is unsafe or the patient is nil by mouth. Check the product label. Contraindications to the cited 20% product include anuria, intracranial or spinal bleeding, ischaemic stroke and corn allergy. Choose a suitable alternative immediately."
   ],
   "organ": [
    "У разі серцевої або ниркової недостатности мінімізуйте об’єм. Стежте за балансом рідини, натрієм і калієм, особливо за повторних інфузій.",
    "Minimise volume in heart or kidney failure. Monitor fluid balance, sodium and potassium, especially with repeated infusions."
   ],
   "watch": [
    "Перевірте прохідність венозного доступу. При болю або набряку в місці канюлі негайно зупиніть інфузію через цей доступ. Обмежте об’єм призначеною дозою. Після корекції повторно визначте глікемію та усуньте причину рецидиву.",
    "Verify IV patency. Stop using the line immediately for pain or swelling at the cannula. Limit volume to the prescribed dose. After correction recheck glucose and address the cause of recurrence."
   ],
   "forms": [
    "Звірте грами глюкози в таблетці. В/в 10% містить 100 мг/мл, 20% містить 200 мг/мл. Концентрації потребують різних об’ємів.",
    "Check grams per tablet. IV 10% contains 100 mg/mL, 20% contains 200 mg/mL. The required volumes differ."
   ],
   "refs": [
    [
     "JBDS 01 · Hospital hypoglycaemia, adult algorithms A, C and D, pp. 11–17",
     "https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_01_Hypo_Guideline_with_QR_code_January_2023.pdf"
    ],
    [
     "Glucose 20% · UK SmPC §§4.1–4.4, emergency use",
     "https://www.medicines.org.uk/emc/product/3189/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Збережена свідомість, безпечне ковтання, немає обмежень перорального приймання",
      "Alert with safe swallowing and no restriction on oral intake"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "15–20 г зараз. Через 10–15 хв перевірте глікемію. Якщо <4,0 ммоль/л, повторіть, загалом до 3 прийомів. За відсутности ефекту негайно перейдіть на в/в лікування.",
      "Give 15–20 g now. Recheck in 10–15 min. If <4.0 mmol/L, repeat up to 3 doses in total. Escalate promptly to IV treatment if unsuccessful."
     ],
     "ref": 0,
     "protocols": [
      "hypo"
     ]
    },
    {
     "for": [
      "Небезпечно ковтати, натще перед операцією або без ефекту перорально",
      "Unsafe swallow, fasting for surgery or oral treatment unsuccessful"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "20 г глюкози в/в за 15 хв. Для периферичної вени оберіть 200 мл 10% розчину. Альтернатива — 100 мл 20% розчину через центральну вену. Для зазначеного 20% препарату виняток щодо доступу можливий лише при невідкладному лікуванні тяжкої гіпоглікемії. Через 10 хв після інфузії перевірте глікемію. Якщо <4,0 ммоль/л, повторіть дозу й терміново переоцініть стан.",
      "Give 20 g glucose IV over 15 min. For a peripheral line prefer 200 mL of 10% glucose. Alternatively give 100 mL of 20% via a central vein. For the cited 20% product, only emergency treatment of severe hypoglycaemia permits an exception to central access. Recheck glucose 10 min after infusion. If <4.0 mmol/L, repeat the dose and urgently reassess."
     ],
     "ref": 0,
     "protocols": [
      "hypo"
     ]
    }
   ]
  },
  {
   "id": "glucagon",
   "group": "diabetes",
   "keywords": "GlucaGen HypoKit Baqsimi назальний гіпоглікемія hypoglycemia rescue",
   "name": [
    "Глюкагон",
    "Glucagon"
   ],
   "use": [
    "Тяжка гіпоглікемія за небезпечного ковтання й відсутности негайного в/в доступу. Паралельно активуйте невідкладну допомогу та забезпечте венозний доступ.",
    "Severe hypoglycaemia with unsafe swallowing and no immediate IV access. Activate emergency response and obtain IV access in parallel."
   ],
   "avoid": [
    "Феохромоцитома або алергія на складники. За інсуліноми надайте перевагу глюкозі в/в. Baqsimi протипоказаний за інсуліноми.",
    "Phaeochromocytoma or hypersensitivity to ingredients. Prefer IV glucose in insulinoma. Baqsimi is contraindicated in insulinoma."
   ],
   "organ": [
    "За тривалого голодування, значного ураження печінки, вживання алкоголю чи недостатности надниркових залоз запаси глікогену можуть бути виснажені. Введіть глюкозу в/в.",
    "Prolonged fasting, advanced liver disease, alcohol exposure or adrenal insufficiency can deplete glycogen. Give IV glucose."
   ],
   "watch": [
    "Захистіть дихальні шляхи з огляду на ризик блювання. Після відновлення безпечного ковтання забезпечте надходження вуглеводів. За режиму натще — в/в глюкоза під контролем глікемії.",
    "Protect the airway because vomiting may occur. Provide carbohydrate after safe swallowing returns. For patients remaining nil by mouth use IV glucose with glycaemic monitoring."
   ],
   "forms": [
    "GlucaGen HypoKit після розчинення має концентрацію 1 мг/мл. Порошок Baqsimi для носа містить 3 мг. Оберіть одну форму.",
    "Reconstituted GlucaGen HypoKit contains 1 mg/mL. Baqsimi nasal powder contains 3 mg. Choose one formulation."
   ],
   "refs": [
    [
     "GlucaGen HypoKit · UK SmPC §§4.1–4.5, 6.6",
     "https://www.medicines.org.uk/emc/product/1289/smpc"
    ],
    [
     "Baqsimi · US prescribing information §§2–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1f5df9b-872f-44e5-a18f-f0b68e7e9254"
    ],
    [
     "JBDS 01 · Hospital hypoglycaemia, adult algorithms A, C and D, pp. 11–17",
     "https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_01_Hypo_Guideline_with_QR_code_January_2023.pdf"
    ]
   ],
   "doses": [
    {
     "for": [
      "GlucaGen HypoKit · тяжка гіпоглікемія на тлі інсулінотерапії",
      "GlucaGen HypoKit · severe insulin-related hypoglycaemia"
     ],
     "age": "adult",
     "route": "IM",
     "dose": [
      "Розчиніть комплектним розчинником. Негайно введіть 1 мг в/м одноразово. Перевірте глікемію й свідомість за 10 хв. Якщо відповіді немає, введіть глюкозу в/в.",
      "Reconstitute with the supplied solvent. Give 1 mg IM immediately as a single dose. Reassess glucose and consciousness at 10 min. If no response, give IV glucose."
     ],
     "ref": 0,
     "protocols": [
      "hypo"
     ]
    },
    {
     "for": [
      "Baqsimi · назальна альтернатива за інструкцією США",
      "Baqsimi · nasal alternative under the US label"
     ],
     "age": "adult",
     "route": "IN",
     "dose": [
      "3 мг інтраназально в один носовий хід, без синхронізації з вдихом. Негайно активуйте екстрене реагування. За відсутности відповіді через 15 хв можлива повторна доза 3 мг із нового пристрою під час невідкладної допомоги.",
      "Administer 3 mg into one nostril without coordinating inspiration. Activate emergency response immediately. For no response after 15 min a further 3 mg may be given using a new device during emergency care."
     ],
     "ref": 1,
     "protocols": [
      "hypo"
     ]
    }
   ]
  },
  {
   "id": "dasiglucagon",
   "group": "diabetes",
   "keywords": "Zegalogue rescue hypoglycemia гіпоглікемія автоінжектор",
   "name": [
    "Дасиглюкагон",
    "Dasiglucagon"
   ],
   "use": [
    "Тяжка гіпоглікемія в дорослого з діабетом. Готовий до підшкірного введення аналог глюкагону. За виснаження запасів глікогену пріоритет має глюкоза.",
    "Severe hypoglycaemia in adults with diabetes. Ready-to-use SC glucagon analogue. Prioritise glucose when glycogen stores are depleted."
   ],
   "avoid": [
    "Протипоказаний за феохромоцитоми й інсуліноми. Уникайте за відомої гіперчутливости.",
    "Contraindicated in phaeochromocytoma and insulinoma. Avoid with known hypersensitivity."
   ],
   "organ": [
    "Виснаження запасів глікогену в печінці через голодування, хронічну гіпоглікемію або недостатність надниркових залоз зменшує ефект. У цих випадках потрібна глюкоза.",
    "Hepatic glycogen depletion from starvation, chronic hypoglycaemia or adrenal insufficiency impairs the response. Use glucose in these situations."
   ],
   "watch": [
    "Негайно активуйте екстрене реагування. Контролюйте вентиляцію, глікемію і ризик аспірації при блюванні. Після відновлення свідомости та безпечного ковтання забезпечте вуглеводи за відсутности обмежень перорального приймання.",
    "Activate emergency response immediately. Monitor ventilation, glucose and aspiration risk from vomiting. Provide carbohydrate once alert and swallowing safely unless oral intake is restricted."
   ],
   "forms": [
    "Zegalogue, одноразовий автоінжектор або заповнений шприц 0,6 мг/0,6 мл. Лише підшкірно.",
    "Zegalogue, single-use autoinjector or prefilled syringe 0.6 mg/0.6 mL. Subcutaneous use only."
   ],
   "refs": [
    [
     "Zegalogue · US prescribing information §§2–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c6c32b47-c47c-4a7f-8d4d-23578f663217"
    ]
   ],
   "doses": [
    {
     "for": [
      "Тяжка гіпоглікемія · альтернатива глюкагону за інструкцією США",
      "Severe hypoglycaemia · alternative to glucagon under the US label"
     ],
     "age": "adult",
     "route": "SC",
     "dose": [
      "0,6 мг підшкірно у стегно, плече, сідницю або нижню ділянку живота. За відсутности відповіді через 15 хв можлива повторна доза 0,6 мг із нового пристрою під час невідкладної допомоги.",
      "Administer 0.6 mg SC into the thigh, outer upper arm, buttock or lower abdomen. For no response after 15 min a second 0.6 mg may be given using a new device during emergency care."
     ],
     "ref": 0,
     "protocols": [
      "hypo"
     ]
    }
   ]
  },
  {
   "id": "sodium-chloride",
   "group": "diabetes",
   "keywords": "NaCl normal saline isotonic NS фізрозчин фізіологічний розчин регідратація DKA ДКА",
   "name": [
    "Натрію хлорид 0,9%",
    "Sodium chloride 0.9%"
   ],
   "use": [
    "Початкове відновлення внутрішньосудинного об’єму при діабетичному кетоацидозі з гіповолемією. Альтернатива — збалансований кристалоїд. Швидкість визначають за перфузією й ризиком перевантаження об’ємом.",
    "Initial volume resuscitation in diabetic ketoacidosis with hypovolaemia. A balanced crystalloid is an alternative. Select rate by perfusion and risk of fluid overload."
   ],
   "avoid": [
    "Гіпергідратація, тяжка гіпернатріємія або гіперхлоремія. Ця схема не призначена для геморагічного шоку.",
    "Fluid overload, severe hypernatraemia or severe hyperchloraemia. This regimen excludes haemorrhagic shock."
   ],
   "organ": [
    "За серцевої або ниркової недостатности та в літньому віці уникайте стандартного темпу. За гіповолемії розгляньте окремі болюси по 250 мл із повторною оцінкою після кожного.",
    "Avoid standard rates in heart or kidney failure and older adults. For hypovolaemia consider individual 250 mL boluses with reassessment after each."
   ],
   "watch": [
    "Контролюйте перфузію, дихання, діурез, електроліти й кислотно-основний стан. Великі об’єми можуть спричинити гіперхлоремічний ацидоз.",
    "Monitor perfusion, breathing, urine output, electrolytes and acid–base status. Large volumes may cause hyperchloraemic acidosis."
   ],
   "forms": [
    "Ізотонічний розчин для інфузії, 9 г/л. Натрій і хлорид по 154 ммоль/л.",
    "Isotonic infusion solution, 9 g/L. Sodium and chloride each 154 mmol/L."
   ],
   "refs": [
    [
     "ADA/EASD/JBDS/AACE/DTS 2024 · Adult hyperglycaemic crises, figs 2, 4 and table 4",
     "https://diabetesjournals.org/care/article/doi/10.2337/dci24-0032/156808/Hyperglycemic-Crises-in-Adults-With-Diabetes-A"
    ],
    [
     "Sodium chloride 0.9% BP · UK SmPC §§2, 4.3–4.4",
     "https://www.medicines.org.uk/emc/product/15147/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "ДКА з дефіцитом рідини й низьким ризиком перевантаження, без серцевої чи ниркової недостатности",
      "Volume-depleted DKA with low overload risk and no cardiac or renal compromise"
     ],
     "age": "adult",
     "route": "IV",
     "dose": [
      "Спочатку 500–1000 мл/год в/в упродовж перших 2–4 год із частою переоцінкою. Надалі коригуйте розчин і швидкість за гемодинамікою, балансом рідини й натрієм. При еуглікемічному ДКА одночасно розпочніть 5–10% глюкозу за протоколом ДКА.",
      "Start at 500–1000 mL/h IV for the first 2–4 h with frequent reassessment. Then adjust fluid and rate to haemodynamics, fluid balance and sodium. In euglycaemic DKA start 5–10% dextrose concurrently under the DKA protocol."
     ],
     "ref": 0,
     "protocols": [
      "dka"
     ]
    }
   ]
  },
  {
   "id": "capsaicin",
   "name": [
    "Капсаїцин 8%",
    "Capsaicin 8%"
   ],
   "group": "pain",
   "keywords": "Qutenza Кутенза capsaicin patch пластир",
   "use": [
    "Локалізований нейропатичний біль у стопах при діабетичній полінейропатії. Перед аплікацією оцініть перфузію, чутливість і цілісність шкіри.",
    "Localised neuropathic foot pain due to diabetic polyneuropathy. Assess perfusion, sensation and skin integrity before application."
   ],
   "avoid": [
    "Лише суха, неушкоджена шкіра. Перед кожною процедурою перевірте чутливість, перфузію й цілісність шкіри обох стоп. Не наносіть на виразки. У разі погіршення чутливости перегляньте доцільність лікування.",
    "Dry, intact skin only. Check sensation, perfusion and skin on both feet before each treatment. Never apply to ulcers. Reconsider treatment if sensation worsens."
   ],
   "organ": [
    "При нирковій або печінковій недостатності корекції дози не потрібно.",
    "No dose adjustment for renal or hepatic impairment."
   ],
   "watch": [
    "Оцініть ризик за неконтрольованої гіпертензії або недавньої судинної події. Забезпечте вентиляцію, нітрилові рукавички, маску й захисні окуляри. Підготуйте знеболення, контролюйте тиск під час і після процедури. Сильний біль чи пухирі вимагають негайного огляду через ризик глибокого опіку.",
    "Assess risk with uncontrolled hypertension or recent vascular events. Use ventilation, nitrile gloves, a mask and goggles. Prepare analgesia and monitor blood pressure during and after treatment. Assess severe pain or blisters immediately for deep burns."
   ],
   "forms": [
    "Пластир Qutenza 8% · 179 мг в одному пластирі. Процедурна аплікація навченим медичним персоналом.",
    "Qutenza 8% · 179 mg per patch. Clinical application by trained staff."
   ],
   "refs": [
    [
     "DailyMed · Qutenza §§2–5 · DPN of the feet",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3ffbbcb0-ad93-4f15-bb38-5da76a71c735"
    ],
    [
     "Qutenza · UK SmPC §4.2 · Renal and hepatic impairment",
     "https://www.medicines.org.uk/emc/product/573/smpc"
    ]
   ],
   "doses": [
    {
     "for": [
      "Болісна діабетична полінейропатія стоп · схема США",
      "Painful diabetic polyneuropathy of the feet · US regimen"
     ],
     "age": "adult",
     "route": "Topical",
     "dose": [
      "До 4 пластирів загалом на болючі ділянки стоп на 30 хв одноразово. Повільно згорніть клейкою поверхнею всередину. Нанесіть гель із набору на ≥1 хв, витріть насухо, вимийте шкіру водою з м’яким милом і висушіть. За рецидиву болю повторіть не раніше ніж через 3 місяці.",
      "Apply up to 4 patches in total to painful areas of the feet once for 30 min. Roll off slowly with adhesive facing inward. Leave the supplied cleansing gel on for ≥1 min, wipe dry, wash with mild soap and water and dry. If pain recurs, allow at least 3 months before repeating."
     ],
     "ref": 0,
     "protocols": [
      "dmpain"
     ]
    }
   ]
  },
  {
   "id": "regular-insulin",
   "group": "diabetes",
   "name": [
    "Інсулін людський короткої дії",
    "Regular human insulin"
   ],
   "keywords": "regular insulin soluble Humulin R хумулін розчинний інсулін ДКА DKA",
   "use": [
    "Гіперглікемічний діабетичний кетоацидоз у невагітних дорослих. Стаціонарна в/в інфузія через помпу з перевіркою калію до початку та серійним контролем глікемії й електролітів.",
    "Hyperglycaemic diabetic ketoacidosis in nonpregnant adults. Inpatient IV pump infusion with potassium assessment before initiation and serial glucose and electrolyte monitoring."
   ],
   "avoid": [
    "Не застосовуйте при гіпоглікемії або гіперчутливості. Перевірте K⁺ до початку. При K⁺ <3,5 ммоль/л відкладіть інсулін, коригуйте калій під моніторингом до >3,5 ммоль/л. Для еуглікемічного ДКА, гіперосмолярного стану чи вагітности потрібен окремий протокол.",
    "Contraindicated in hypoglycaemia or hypersensitivity. Check K⁺ before starting. If K⁺ <3.5 mmol/L, defer insulin and replace potassium with monitoring until >3.5 mmol/L. Use a separate pathway for euglycaemic DKA, hyperosmolar states or pregnancy."
   ],
   "organ": [
    "Ниркова або печінкова недостатність підвищує ризик гіпоглікемії. Потрібні індивідуальна швидкість і частіший контроль. За діалізу цю схему не застосовуйте.",
    "Kidney or liver impairment increases hypoglycaemia risk. Individualise the rate and intensify monitoring. This pathway excludes dialysis."
   ],
   "watch": [
    "Перевіряйте глюкозу щогодини. Повторіть K⁺ через 2 год від початку інсуліну й далі щонайменше кожні 4 год. Кожні 4 год оцінюйте електроліти, β-гідроксибутират і венозний pH. Звірте препарат, одиниці, концентрацію та помпу з другим фахівцем.",
    "Check glucose hourly. Recheck K⁺ 2 h after starting insulin and at least every 4 h thereafter. Review electrolytes, β-hydroxybutyrate and venous pH every 4 h. Independently double-check product, units, strength and pump settings."
   ],
   "forms": [
    "Humulin R U-100, флакон 100 одиниць/мл. Для інфузії за інструкцією — 0,1–1 одиниця/мл у 0,9% натрію хлориді. Використовуйте стандартну концентрацію відділення. Не вводьте U-500 в/в.",
    "Humulin R U-100, vial strength 100 units/mL. Labelled infusion concentration 0.1–1 unit/mL in 0.9% sodium chloride. Use the unit’s standard concentration. Never give U-500 IV."
   ],
   "refs": [
    [
     "ADA/EASD/JBDS/AACE/DTS 2024 · Insulin therapy, potassium, resolution",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
    ],
    [
     "DailyMed · HUMULIN R U-100 §§2.2, 4, 5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=81199e55-ade9-46de-a5a3-c0415acee403"
    ]
   ],
   "doses": [
    {
     "for": [
      "ДКА · початкова глюкоза ≥13,9 ммоль/л, калій перевірено",
      "DKA · initial glucose ≥13.9 mmol/L and potassium checked"
     ],
     "age": "adult",
     "route": "IV",
     "ref": 0,
     "protocols": [
      "dka"
     ],
     "monitoredInfusion": true,
     "dose": [
      "Після початку регідратації та перевірки калію розпочніть безперервну інфузію 0,1 одиниці/кг/год. Коли глюкоза <13,9 ммоль/л, додайте 5–10% глюкозу та зменште швидкість до 0,05 одиниці/кг/год. Далі підтримуйте глікемію близько 11,1 ммоль/л до усунення ДКА. Забезпечте перекриття з базальним підшкірним інсуліном упродовж 1–2 год до зупинки інфузії.",
      "After starting fluids and checking potassium, begin a continuous infusion at 0.1 units/kg/h. When glucose falls below 13.9 mmol/L add 5–10% dextrose and reduce to 0.05 units/kg/h. Then titrate to about 11.1 mmol/L until DKA resolves. Ensure basal subcutaneous insulin overlaps the infusion for 1–2 h before stopping IV insulin."
     ]
    }
   ]
  },
  {
   "id": "bisacodyl",
   "group": "ward",
   "name": [
    "Бісакодил",
    "Bisacodyl"
   ],
   "keywords": "Dulcolax Дульколакс закреп проносне laxative OIC constipation",
   "use": [
    "Короткочасне лікування епізодичного закрепу за збереженої моторики кишківника.",
    "Short-term relief of occasional constipation with functioning bowel."
   ],
   "avoid": [
    "Кишкова непрохідність, парез, гостре запалення кишківника, гострий живіт, сильний біль із нудотою чи блюванням, тяжка дегідратація, алергія на складники.",
    "Obstruction, ileus, acute bowel inflammation, acute abdomen, severe pain with nausea or vomiting, severe dehydration or allergy to ingredients."
   ],
   "organ": [
    "У літніх людей і за ниркової недостатности припиніть препарат при втраті рідини. Перед відновленням перевірте гідратацію й електроліти.",
    "In older adults or kidney impairment stop if fluid loss occurs. Review hydration and electrolytes before restarting."
   ],
   "watch": [
    "Кишковорозчинну таблетку призначайте цілою з водою. Виключіть одночасне приймання молока, антацидів або інгібіторів протонної помпи. Контролюйте спазми й діарею, при значних втратах рідини — каліємію.",
    "Prescribe the intact enteric-coated tablet with water. Avoid coadministration with milk, antacids or proton pump inhibitors. Monitor cramps and diarrhoea and check potassium after substantial fluid loss."
   ],
   "forms": [
    "Dulcolax Adult, кишковорозчинні таблетки по 5 мг. Схема лише для таблеток.",
    "Dulcolax Adult, 5 mg gastro-resistant tablets. Tablet regimen only."
   ],
   "refs": [
    [
     "Dulcolax Adult 5 mg · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/361/smpc"
    ],
    [
     "Hyland et al. · Perioperative opioid stewardship, table 10",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC8001960/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Епізодичний закреп · короткий курс",
      "Occasional constipation · short course"
     ],
     "dose": [
      "5 мг через рот на ніч. За потреби підвищте до 10 мг на ніч, максимум 10 мг/добу. Припиніть після нормалізації випорожнень. Без переоцінки не довше 5 днів поспіль.",
      "Take 5 mg orally at bedtime. If necessary increase to 10 mg at bedtime, maximum 10 mg/day. Stop once regular. Limit to 5 consecutive days without reassessment."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "opioid-constipation"
     ]
    }
   ]
  },
  {
   "id": "senna",
   "group": "ward",
   "name": [
    "Сена · сенозиди",
    "Senna · sennosides"
   ],
   "keywords": "Senokot сенна сенокот сенозид проносне закреп laxative OIC constipation",
   "use": [
    "Короткочасна терапія епізодичного закрепу після неефективности дієтичних заходів. До призначення виключіть каловий завал і кишкову непрохідність.",
    "Short course for occasional constipation after dietary measures fail. Exclude faecal impaction and bowel obstruction first."
   ],
   "avoid": [
    "Для Senokot Adult протипоказані інші проносні одночасно, вагітність, грудне вигодовування, непрохідність, стеноз, атонія, апендицит, запальні хвороби кишківника, нез’ясований біль у животі, тяжке зневоднення або алергія на складники.",
    "Senokot Adult contraindications include concurrent laxatives, pregnancy, breastfeeding, obstruction, stenosis, atony, appendicitis, inflammatory bowel disease, unexplained abdominal pain, severe dehydration and ingredient allergy."
   ],
   "organ": [
    "За ниркової недостатности стежте за водно-електролітним балансом. При діареї чи олігурії припиніть і переоцініть стан.",
    "Monitor fluid and electrolyte balance in renal impairment. Stop and reassess for diarrhoea or oliguria."
   ],
   "watch": [
    "При втраті калію зростає ризик аритмії. Перевірте призначення дигоксину, антиаритмічних засобів, діуретиків і кортикостероїдів. Виключіть каловий завал.",
    "Potassium loss increases arrhythmia risk. Review digoxin, antiarrhythmics, diuretics and corticosteroids. Exclude faecal impaction."
   ],
   "forms": [
    "Senokot Adult, таблетка з еквівалентом 7,5 мг глікозидів у перерахунку на сенозид B.",
    "Senokot Adult tablet containing 7.5 mg glycosides expressed as sennoside B."
   ],
   "refs": [
    [
     "Senokot 7.5 mg Adult · UK SmPC §§4.1–4.6",
     "https://www.medicines.org.uk/emc/product/11140/smpc"
    ],
    [
     "Hyland et al. · Perioperative opioid stewardship, table 10",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC8001960/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Епізодичний закреп · монотерапія",
      "Occasional constipation · single agent"
     ],
     "dose": [
      "7,5 мг через рот на ніч за потреби, за недостатнього ефекту до 15 мг на ніч. Зазвичай досить 2–3 прийомів на тиждень. Без випорожнень за 3 дні потрібен огляд. Максимальна тривалість 7 днів.",
      "Take 7.5 mg orally at bedtime as needed, increasing to 15 mg at bedtime if necessary. Usually 2–3 doses per week suffice. Reassess if no bowel movement by 3 days. Maximum duration 7 days."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "opioid-constipation"
     ]
    }
   ]
  },
  {
   "id": "macrogol",
   "group": "ward",
   "name": [
    "Макрогол 3350 з електролітами",
    "Macrogol 3350 with electrolytes"
   ],
   "keywords": "Movicol PEG3350 PEG polyethylene glycol поліетиленгліколь проносне закреп laxative OIC constipation",
   "use": [
    "Осмотичний засіб при стійкому закрепі, зокрема на тлі регулярного вживання опіоїдів. Схема не охоплює калового завалу.",
    "Osmotic laxative for persistent constipation including regular opioid use. This regimen excludes impaction."
   ],
   "avoid": [
    "Непрохідність, парез, перфорація, тяжкі запальні захворювання кишківника, токсичний мегаколон або гіперчутливість. Макрогол розріджує суміші з крохмальними загусниками, що небезпечно при дисфагії.",
    "Obstruction, ileus, perforation, severe inflammatory bowel disease, toxic megacolon or hypersensitivity. Macrogol thins starch-thickened liquids, posing a risk in dysphagia."
   ],
   "organ": [
    "Ниркова недостатність не потребує зміни дози. Врахуйте близько 187 мг натрію в пакетику. За набряків, задишки чи дегідратації припиніть і перевірте електроліти.",
    "No renal dose adjustment. Allow for about 187 mg of sodium per sachet. Stop and check electrolytes for oedema, dyspnoea or dehydration."
   ],
   "watch": [
    "Витримуйте інтервал ≥1 год до і після інших пероральних препаратів. Врахуйте добовий баланс рідини та обмеження питного режиму. За діареї зменште дозу або тимчасово припиніть терапію.",
    "Separate from other oral drugs by ≥1 h on either side. Account for daily fluid balance and prescribed fluid restriction. Reduce or withhold dosing for diarrhoea."
   ],
   "forms": [
    "Movicol Plain, пакетик 13,7 г містить 13,125 г макроголу та електроліти. Розчиніть у 125 мл води.",
    "Movicol Plain, a 13.7 g sachet contains 13.125 g of macrogol plus electrolytes. Dissolve in 125 mL water."
   ],
   "refs": [
    [
     "Movicol Plain 13.7 g · UK SmPC §§2, 4.1–4.5",
     "https://www.medicines.org.uk/emc/product/257/smpc"
    ],
    [
     "Hyland et al. · Perioperative opioid stewardship, table 10",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC8001960/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Закреп без калового завалу",
      "Constipation without impaction"
     ],
     "dose": [
      "Почніть з 1 пакетика через рот на добу, за потреби до 3 пакетиків на добу окремими прийомами. Звичайний курс до 14 днів. Для тривалішого лікування повторно оцініть потребу й дозу.",
      "Start with 1 sachet orally daily. Titrate to 3 sachets per day in divided doses if needed. Usual course up to 14 days. Reassess indication and dose before extending."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "opioid-constipation"
     ]
    }
   ]
  },
  {
   "id": "naldemedine",
   "group": "ward",
   "name": [
    "Налдемедин",
    "Naldemedine"
   ],
   "keywords": "налдемедін Rizmoic Symproic PAMORA opioid induced constipation OIC опіоїдний закреп",
   "use": [
    "Периферичний антагоніст μ-опіоїдних рецепторів при стійкому закрепі на тлі опіоїдів після недостатнього ефекту проносних. Не застосовуйте як профілактику чи лікування післяопераційного парезу кишківника.",
    "Peripheral μ-opioid receptor antagonist for established opioid-induced constipation after inadequate laxative response. Do not use to prevent or treat postoperative ileus."
   ],
   "avoid": [
    "Відома або підозрювана непрохідність чи перфорація, високий ризик рецидиву непрохідности або гіперчутливість. За можливого ушкодження кишкової стінки, зокрема після операції на кишківнику, проведіть хірургічну оцінку ризику перфорації.",
    "Known or suspected obstruction or perforation, high risk of recurrent obstruction or hypersensitivity. Possible bowel wall compromise, including following bowel surgery, requires surgical assessment of perforation risk."
   ],
   "organ": [
    "Дозу при нирковій недостатності не змінюйте, за тяжкого порушення забезпечте посилений нагляд на початку. При тяжкій печінковій недостатності застосування не рекомендоване.",
    "No renal dose adjustment. Monitor closely at initiation in severe renal impairment. Use is not recommended in severe hepatic impairment."
   ],
   "watch": [
    "Уникайте сильних інгібіторів та індукторів CYP3A, зокрема кларитроміцину й рифампіцину. При сильному чи наростаючому болю в животі або синдромі відміни опіоїдів припиніть і терміново огляньте пацієнта. Стежте за діареєю та зневодненням.",
    "Avoid strong CYP3A inhibitors and inducers including clarithromycin and rifampicin. Stop and assess urgently for severe or worsening abdominal pain or opioid withdrawal. Monitor diarrhoea and dehydration."
   ],
   "forms": [
    "Rizmoic, таблетка 200 мкг (0,2 мг).",
    "Rizmoic, 200 microgram (0.2 mg) tablet."
   ],
   "refs": [
    [
     "Rizmoic 200 micrograms · UK SmPC §§4.1–4.6",
     "https://www.medicines.org.uk/emc/product/10816/smpc"
    ],
    [
     "NICE TA651 · Naldemedine after laxatives",
     "https://www.nice.org.uk/guidance/ta651/resources/naldemedine-for-treating-opioidinduced-constipation-pdf-82609193616325"
    ],
    [
     "European expert consensus · Opioid-induced constipation",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6374852/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Опіоїдний закреп після лікування проносними",
      "Opioid-induced constipation after laxative treatment"
     ],
     "dose": [
      "200 мкг через рот раз на добу в той самий час незалежно від їжі. Продовжуйте за наявности ефекту й потреби в опіоїді. Припиніть зі скасуванням опіоїду.",
      "Take 200 micrograms orally once daily at the same time with or without food. Continue while effective and opioid treatment is needed. Stop when the opioid is discontinued."
     ],
     "age": "adult",
     "route": "PO",
     "ref": 0,
     "protocols": [
      "opioid-constipation"
     ]
    }
   ]
  },
  {
   "id": "febuxostat",
   "name": [
    "Фебуксостат",
    "Febuxostat"
   ],
   "group": "bone",
   "keywords": "Uloric урати уратознижувальна терапія подагра ULT gout urate",
   "use": [
    "Тривала терапія подагри за інструкцією США, якщо алопуринол протипоказаний, погано переноситься або неефективний після повного титрування. Не застосовуйте при безсимптомній гіперурикемії.",
    "Long-term gout therapy under US labelling when allopurinol is inadvisable, intolerable or inadequate after full titration. Avoid for asymptomatic hyperuricaemia."
   ],
   "avoid": [
    "Протипоказане поєднання з азатіоприном або меркаптопурином. У пацієнтів із серцево-судинними захворюваннями дослідження CARES виявило вищу серцево-судинну смертність порівняно з алопуринолом. Обговоріть альтернативи.",
    "Contraindicated with azathioprine or mercaptopurine. In established cardiovascular disease, CARES found higher cardiovascular mortality than with allopurinol. Discuss alternatives."
   ],
   "organ": [
    "За CrCl 15–29 мл/хв максимум 40 мг/добу. При CrCl <15 мл/хв, діалізі чи тяжкій печінковій недостатності стандартну схему не екстраполюйте. Індивідуально оцініть співвідношення користи й ризику.",
    "For CrCl 15–29 mL/min limit to 40 mg/day. Do not extrapolate standard dosing to CrCl <15 mL/min, dialysis or severe hepatic impairment. Assess benefit and risk individually."
   ],
   "watch": [
    "До початку перевірте АЛТ, АСТ, лужну фосфатазу й білірубін. Жовтяниця, тяжкий висип або ознаки судинної події вимагають невідкладної оцінки. При підозрі на тяжку шкірну реакцію негайно припиніть лікування.",
    "Check ALT, AST, alkaline phosphatase and bilirubin before treatment. Jaundice, severe rash or vascular symptoms need urgent evaluation. Stop immediately for a suspected serious skin reaction."
   ],
   "forms": [
    "Таблетки Uloric 40 або 80 мг. Перевірте місцеву інструкцію.",
    "Uloric 40 or 80 mg tablets. Verify local labelling."
   ],
   "refs": [
    [
     "DailyMed · Uloric · Boxed warning, §§1–5, 8.6–8.7",
     "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=54de10ef-fe5f-4930-b91d-6bbb04c664bd&type=display"
    ],
    [
     "ACR 2020 · Gout · Tables 1–4",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/"
    ],
    [
     "NICE NG219 · Gout · §§1.1–1.6",
     "https://www.nice.org.uk/guidance/ng219/chapter/Recommendations"
    ]
   ],
   "doses": [
    {
     "for": [
      "Подагра · CrCl ≥30 мл/хв · США",
      "Gout · CrCl ≥30 mL/min · US"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "40 мг раз на добу. Якщо за 2 тижні урати ≥6 мг/дл, підвищте до 80 мг раз на добу. Надалі продовжуйте дозу, що утримує цільовий рівень, до 80 мг/добу.",
      "Start 40 mg once daily. After 2 weeks, if serum urate is ≥6 mg/dL, increase to 80 mg once daily. Continue the dose maintaining target, up to 80 mg/day."
     ],
     "ref": 0,
     "protocols": [
      "gout-ult"
     ]
    },
    {
     "for": [
      "Подагра · CrCl 15–29 мл/хв · США",
      "Gout · CrCl 15–29 mL/min · US"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "40 мг раз на добу тривало. Не збільшуйте дозу. Якщо цілі не досягнуто, перегляньте терапію з ревматологом.",
      "40 mg once daily long term. Do not escalate. If target is missed, review with rheumatology."
     ],
     "ref": 0,
     "protocols": [
      "gout-ult"
     ]
    }
   ]
  },
  {
   "id": "indomethacin",
   "name": [
    "Індометацин",
    "Indomethacin"
   ],
   "group": "pain",
   "keywords": "indometacin гостра подагра gout flare НПЗП NSAID",
   "use": [
    "Гострий напад подагри в дорослих із низьким ризиком ускладнень НПЗП. До першої дози оцініть ШКТ-кровотечі в анамнезі, функцію нирок та супутню антикоагуляцію.",
    "Acute gout in adults at low risk of NSAID complications. Assess prior gastrointestinal bleeding, renal function and concurrent anticoagulation before dosing."
   ],
   "avoid": [
    "Протипоказаний при гіперчутливості, астмі чи кропив’янці після аспірину або НПЗП і під час коронарного шунтування. Уникайте при активній виразці, кровотечі, тяжкій серцевій недостатності, вагітності та у віці ≥65 років через ризик токсичности.",
    "Contraindicated with hypersensitivity, asthma or urticaria after aspirin or NSAIDs and in the setting of coronary bypass. Avoid in active ulcer, bleeding, severe heart failure, pregnancy or age ≥65 years due to toxicity."
   ],
   "organ": [
    "Уникайте при гострому ураженні нирок, тяжкій хворобі нирок чи дегідратації. При хворобі печінки оцініть ризик кровотечі. Перевірте креатинін, калій і супутні діуретики, інгібітори АПФ або сартани.",
    "Avoid in acute kidney injury, advanced kidney disease or dehydration. Assess bleeding risk with liver disease. Check creatinine, potassium and concurrent diuretics, ACE inhibitors or ARBs."
   ],
   "watch": [
    "Не поєднуйте з іншим НПЗП. Перевірте антикоагулянти й артеріальний тиск. При кровотечі, сплутаності свідомости або олігурії негайно припиніть і обстежте пацієнта.",
    "Avoid combining NSAIDs. Review anticoagulants and blood pressure. Stop and assess urgently for bleeding, confusion or oliguria."
   ],
   "forms": [
    "Капсули 50 мг негайного вивільнення.",
    "Immediate-release 50 mg capsules."
   ],
   "refs": [
    [
     "DailyMed · Indomethacin · §§2.4, 4–5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db0f1127-ebd8-636c-e053-2a95a90a4d44"
    ],
    [
     "AGS Beers Criteria 2023 · Indomethacin",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
    ],
    [
     "NHS Specialist Pharmacy Service · NSAID monitoring",
     "https://sps.nhs.uk/monitorings/nsaids-monitoring/"
    ]
   ],
   "doses": [
    {
     "for": [
      "Гострий напад подагри · дорослі до 65 років",
      "Acute gout · adults under 65 years"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "50 мг тричі на добу лише до переносного рівня болю. Потім швидко знизьте дозу до повного скасування. При погіршенні терміново перегляньте діягноз.",
      "50 mg three times daily only until pain is tolerable. Then reduce rapidly to discontinuation. Reassess the diagnosis urgently if worsening."
     ],
     "ref": 0,
     "protocols": [
      "gout-flare"
     ],
     "limits": {
      "beforeMonths": 780
     }
    }
   ]
  },
  {
   "id": "omeprazole",
   "name": [
    "Омепразол",
    "Omeprazole"
   ],
   "group": "pain",
   "keywords": "гастропротекція виразка НПЗП ІПП PPI gastroprotection NSAID ulcer",
   "use": [
    "Гастропротекція під час приймання НПЗП при ризику гастродуоденальної виразки, зокрема у віці >60 років, після виразки або кровотечі з верхніх відділів травного тракту.",
    "Gastroprotection during NSAID use for patients at ulcer risk, including age >60 years, previous ulcer or upper gastrointestinal bleeding."
   ],
   "avoid": [
    "Протипоказаний при гіперчутливості до похідних бензімідазолу та з нелфінавіром. При прийманні клопідогрелю оберіть інший засіб гастропротекції.",
    "Contraindicated with hypersensitivity to substituted benzimidazoles or concurrent nelfinavir. Choose alternative gastroprotection with clopidogrel."
   ],
   "organ": [
    "При порушенні функції нирок дозу не змінюють. При печінковій недостатності може вистачити 10–20 мг/добу.",
    "No renal adjustment. In hepatic impairment 10–20 mg/day may suffice."
   ],
   "watch": [
    "Зберігається ризик кровотечі, ниркових і серцево-судинних ускладнень НПЗП. При мелені або гематемезисі негайно оцініть гемодинаміку й розпочніть ведення гострої кровотечі з верхніх відділів ШКТ. При підозрі на інтерстиційний нефрит скасуйте препарат і оцініть функцію нирок.",
    "NSAID-related bleeding, renal and cardiovascular risks persist. Melaena or haematemesis requires immediate haemodynamic assessment and acute upper GI bleeding management. Stop therapy and evaluate renal function for suspected interstitial nephritis."
   ],
   "forms": [
    "Кишковорозчинна таблетка 20 мг. Призначайте цілою без подрібнення.",
    "Gastro-resistant 20 mg tablet. Administer intact without crushing."
   ],
   "refs": [
    [
     "Omeprazole · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/663/smpc"
    ],
    [
     "NICE NG226 · Osteoarthritis · §§1.1–1.7",
     "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations"
    ],
    [
     "NICE NG219 · Gout · §§1.1–1.6",
     "https://www.nice.org.uk/guidance/ng219/chapter/Recommendations"
    ]
   ],
   "doses": [
    {
     "for": [
      "Профілактика виразки при прийманні НПЗП",
      "Ulcer prevention during NSAID therapy"
     ],
     "age": "adult",
     "route": "PO",
     "dose": [
      "20 мг один раз на добу вранці на час приймання перорального НПЗП. Після його скасування перегляньте потребу в гастропротекції.",
      "20 mg once daily in the morning while taking the oral NSAID. Review the need for gastroprotection when stopping the NSAID."
     ],
     "ref": 0,
     "protocols": [
      "gout-flare",
      "knee-oa",
      "hip-oa"
     ]
    }
   ]
  },
  {
   "id": "mupirocin",
   "name": [
    "Мупіроцин назальний",
    "Intranasal mupirocin"
   ],
   "group": "antibiotics",
   "keywords": "Bactroban Бактробан носійство MRSA MSSA стафілокок деколонізація decolonisation staphylococcus",
   "use": [
    "Носійство S. aureus перед ортопедичною операцією. Схема CDC для дорослих.",
    "Nasal S. aureus carriage before orthopaedic surgery. Adult CDC regimen."
   ],
   "avoid": [
    "Гіперчутливість до складників. Не застосовуйте шкірну мазь у носі. Уникайте контакту з очима.",
    "Allergy to ingredients. Do not substitute skin ointment for the nasal product. Avoid eye contact."
   ],
   "organ": [
    "Для місцевої назальної форми перерахунку за кліренсом креатиніну чи функцією печінки не передбачено.",
    "The local nasal regimen has no renal or hepatic dose calculation."
   ],
   "watch": [
    "За вираженого місцевого подразнення видаліть мазь і припиніть терапію. Уникайте необґрунтованого подовження курсу через ризик селекції резистентних штамів.",
    "Remove ointment and discontinue for marked local irritation. Avoid unnecessary prolongation because of selection for resistance."
   ],
   "forms": [
    "Назальна мазь 2% (20 мг/г).",
    "Nasal ointment 2% (20 mg/g)."
   ],
   "refs": [
    [
     "CDC · S. aureus prevention in acute care, high-risk surgery",
     "https://www.cdc.gov/staphylococcus-aureus/hcp/prevent-in-acute-care-facilities/"
    ],
    [
     "Bactroban Nasal 2% · SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/1155/smpc"
    ],
    [
     "WHO · SSI prevention in S. aureus carriers",
     "https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/ssi/fact-sheet-staphylococcus-web.pdf"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IN",
     "for": [
      "Носійство MSSA або MRSA",
      "MSSA or MRSA carriage"
     ],
     "dose": [
      "Невелику кількість завбільшки із сірникову голівку наносьте до переднього відділу кожної ніздрі двічі на добу протягом 5 днів перед днем операції. Обережно стисніть крила носа для розподілу мазі.",
      "Place a match-head amount inside the front of each nostril twice daily for the 5 days preceding surgery. Gently press the sides of the nose together to distribute."
     ],
     "ref": 0,
     "protocols": [
      "decolonisation"
     ]
    }
   ]
  },
  {
   "id": "chlorhexidine-wash",
   "name": [
    "Хлоргексидин · миття шкіри",
    "Chlorhexidine skin wash"
   ],
   "group": "prevention",
   "keywords": "хлоргексидину біглюконат Hibiclens CHG MSSA MRSA деколонізація disinfection decolonisation",
   "use": [
    "Передопераційне миття неушкодженої шкіри разом із назальною деколонізацією.",
    "Intact skin cleansing alongside preoperative nasal decolonisation."
   ],
   "forms": [
    "Водний мийний засіб із 4% хлоргексидину глюконату, який потрібно змити. Спиртовий розчин для операційного поля не підходить.",
    "Rinse-off 4% chlorhexidine gluconate wash. Do not substitute an alcohol-based surgical skin preparation."
   ],
   "avoid": [
    "Алергія на хлоргексидин. Не наносити на голову, обличчя, слизові, геніталії, відкриті рани. Берегти очі, вуха, рот і мозкові оболони.",
    "Chlorhexidine allergy. Avoid head, face, mucosa, genitals and open wounds. Keep away from eyes, ears, mouth and meninges."
   ],
   "organ": [
    "Для зовнішнього миття неушкодженої шкіри корекції за функцією нирок чи печінки не передбачено.",
    "No renal or hepatic adjustment is specified for washing intact skin."
   ],
   "watch": [
    "При подразненні припиніть експозицію й змийте засіб. Кропив’янка з гострим порушенням дихання — підозра на анафілаксію. Негайно розпочніть протокол її лікування.",
    "Stop exposure and rinse for irritation. Urticaria with acute respiratory compromise suggests anaphylaxis. Initiate the anaphylaxis protocol immediately."
   ],
   "refs": [
    [
     "CDC · S. aureus prevention in acute care, high-risk surgery",
     "https://www.cdc.gov/staphylococcus-aureus/hcp/prevent-in-acute-care-facilities/"
    ],
    [
     "Hibiclens 4% · DailyMed, warnings and skin cleansing",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=424b8852-87c2-4b53-abab-838c46034a79"
    ],
    [
     "WHO · SSI prevention in S. aureus carriers",
     "https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/ssi/fact-sheet-staphylococcus-web.pdf"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "Topical",
     "for": [
      "Передопераційне миття",
      "Preoperative bathing"
     ],
     "dose": [
      "Передопераційна обробка неушкодженої шкіри нижче шиї раз на добу до 5 днів перед операцією, за винятком протипоказаних ділянок. На зволоженій шкірі засіб обережно спінити, ретельно змити та висушити шкіру чистим рушником.",
      "Preoperative cleansing of intact skin below the neck once daily for up to 5 days before surgery, excluding contraindicated areas. Apply to wet skin, lather gently, rinse thoroughly and dry with a clean towel."
     ],
     "ref": 0,
     "protocols": [
      "decolonisation"
     ]
    }
   ]
  },
  {
   "id": "palonosetron",
   "name": [
    "Палоносетрон",
    "Palonosetron"
   ],
   "group": "emergency",
   "keywords": "PONV післяопераційна нудота блювання 5HT3 Aloxi prophylaxis antiemetic",
   "use": [
    "Профілактика післяопераційної нудоти й блювання в дорослих у перші 24 год. До введення перевірте попереднє застосування антагоністів рецепторів 5-HT₃.",
    "Prevention of postoperative nausea and vomiting in adults during the first 24 h. Check previous 5-HT₃ receptor antagonist use before dosing."
   ],
   "forms": [
    "0,05 мг/мл для в/в введення. Розрізняйте дози для операції та хіміотерапії.",
    "0.05 mg/mL IV solution. Distinguish surgical from chemotherapy dosing."
   ],
   "avoid": [
    "Гіперчутливість до складників. Не дублюйте з ондансетроном. Врахуйте інші серотонінергічні препарати, зокрема трамадол.",
    "Hypersensitivity to ingredients. Avoid duplication with ondansetron. Review serotonergic drugs including tramadol."
   ],
   "organ": [
    "За порушення функції нирок чи печінки стандартна разова доза зазвичай не потребує зміни.",
    "The standard single dose usually does not require renal or hepatic adjustment."
   ],
   "watch": [
    "Контролюйте пульс і прояви алергії. За збудження, клонусу й гіпертермії перевірте на серотоніновий синдром.",
    "Check pulse and watch for allergy. Assess agitation, clonus and hyperthermia for serotonin syndrome."
   ],
   "refs": [
    [
     "Palonosetron injection · DailyMed §§1–5, 7, 12.3",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee6f6f94-1ca7-481e-9909-b19ae64e80c2"
    ],
    [
     "PONV guidance 2025 · recommendations 2.1, 12.2, 21.1",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC13001765/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Профілактика до операції",
      "Preoperative prophylaxis"
     ],
     "dose": [
      "0,075 мг (75 мкг, тобто 1,5 мл при 0,05 мг/мл) в/в одноразово за 10 с безпосередньо перед індукцією анестезії.",
      "0.075 mg (75 micrograms, i.e. 1.5 mL at 0.05 mg/mL) IV once over 10 s immediately before induction of anaesthesia."
     ],
     "ref": 0,
     "protocols": [
      "ponv"
     ]
    }
   ]
  },
  {
   "id": "amisulpride-iv",
   "name": [
    "Амісульприд в/в",
    "Amisulpride IV"
   ],
   "group": "emergency",
   "keywords": "BARHEMSYS PONV nausea vomiting rescue протиблювотний нудота блювання",
   "use": [
    "Профілактика післяопераційної нудоти й блювання або лікування симптомів за відсутности профілактики чи після застосування антиеметика іншого класу. Дози для цих показань різні.",
    "Postoperative nausea and vomiting prophylaxis or rescue after no prophylaxis or a different antiemetic class. Select dose by indication."
   ],
   "forms": [
    "Ін’єкційна форма 2,5 мг/мл. Таблетки для цього показання непридатні.",
    "Injection 2.5 mg/mL. Do not substitute oral tablets."
   ],
   "avoid": [
    "Гіперчутливість. Уникайте при вродженому подовженні QT, застосуванні дроперидолу або леводопи.",
    "Hypersensitivity. Avoid with congenital long QT, droperidol or levodopa."
   ],
   "organ": [
    "Після одноразового введення системна експозиція при тяжкій нирковій недостатності вища. При діалізі або тяжкому ураженні печінки узгодьте вибір з анестезіологом.",
    "Single-dose exposure is higher with severe renal impairment. In dialysis or severe liver disease review selection with anaesthesia."
   ],
   "watch": [
    "Скоригуйте дефіцит калію й магнію. Моніторинг ЕКГ показаний при аритміях, серцевій недостатності, електролітних розладах та інших засобах, що подовжують QT.",
    "Correct low potassium and magnesium. Monitor ECG for arrhythmia, heart failure, electrolyte disturbance or concurrent QT-prolonging medicines."
   ],
   "refs": [
    [
     "BARHEMSYS · DailyMed §§1–5, 7, 12.3",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ab23bc6e-b6a8-165f-e053-2a95a90ab144"
    ],
    [
     "PONV guidance 2025 · recommendations 2.1, 12.2, 21.1",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC13001765/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Профілактика до операції",
      "Preoperative prophylaxis"
     ],
     "dose": [
      "5 мг в/в одноразово за 1–2 хв під час індукції анестезії.",
      "5 mg IV once over 1–2 min at induction of anaesthesia."
     ],
     "ref": 0,
     "protocols": [
      "ponv"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Лікування після операції",
      "Postoperative rescue"
     ],
     "dose": [
      "10 мг в/в одноразово за 1–2 хв при нудоті чи блюванні без попередньої профілактики або після профілактики іншим класом. Не повторюйте після профілактичної дози амісульприду.",
      "10 mg IV once over 1–2 min for nausea or vomiting after no prophylaxis or prophylaxis with a different class. Do not repeat after prophylactic amisulpride."
     ],
     "ref": 0,
     "protocols": [
      "ponv"
     ]
    }
   ]
  },
  {
   "id": "aprepitant",
   "name": [
    "Апрепітант",
    "Aprepitant"
   ],
   "group": "emergency",
   "keywords": "PONV Emend NK1 нудота блювання antiemetic high risk",
   "use": [
    "Профілактика післяопераційної нудоти та блювання в дорослих. Перед введенням перевірте взаємодії з варфарином та гормональними контрацептивами. Для лікування наявних симптомів оберіть інший засіб.",
    "Prevention of postoperative nausea and vomiting in adults. Check warfarin and hormonal contraceptive interactions. Select a different agent for established symptoms."
   ],
   "forms": [
    "Капсула 40 мг для приймання через рот.",
    "40 mg oral capsule."
   ],
   "avoid": [
    "Гіперчутливість. Не поєднуйте з пімозидом, терфенадином, астемізолом чи цизапридом. Перевірте взаємодії з індукторами та інгібіторами CYP3A4.",
    "Hypersensitivity. Do not combine with pimozide, terfenadine, astemizole or cisapride. Check CYP3A4 inducer and inhibitor interactions."
   ],
   "organ": [
    "При нирковій недостатності, у тому числі на гемодіалізі, корекція не потрібна. Обережно за тяжкої печінкової недостатности.",
    "No renal dose adjustment, including haemodialysis. Use caution in severe hepatic impairment."
   ],
   "watch": [
    "При тривалому лікуванні варфарином перевіряйте МНВ протягом 2 тижнів, особливо на 7–10-й день. Потрібна додаткова негормональна контрацепція протягом 1 місяця після дози.",
    "For long-term warfarin monitor INR for 2 weeks, especially on days 7–10. Advise non-hormonal backup contraception for 1 month after dosing."
   ],
   "refs": [
    [
     "EMEND · DailyMed §§2.2–2.5, 4–5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db16d6b9-3b89-431d-97f9-9b4a8300e913"
    ],
    [
     "PONV guidance 2025 · recommendations 2.1, 12.2, 21.1",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC13001765/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Профілактика до операції",
      "Preoperative prophylaxis"
     ],
     "dose": [
      "40 мг перорально одноразово в межах 3 год перед індукцією анестезії. Узгодьте приймання з анестезіологом.",
      "40 mg orally once within 3 h before induction of anaesthesia. Coordinate oral administration with anaesthesia."
     ],
     "ref": 0,
     "protocols": [
      "ponv"
     ]
    }
   ]
  },
  {
   "id": "salbutamol",
   "group": "emergency",
   "keywords": "albuterol β2 K+ crush калій небулайзер",
   "refs": [
    [
     "UK Kidney Association · Hyperkalaemia §§ 14–18, Appendix 4",
     "https://guidelines.ukkidney.org/wp-content/uploads/2026/06/FINAL-VERSION-UKKA-CLINICAL-PRACTICE-GUIDELINE-MANAGEMENT-OF-HYPERKALAEMIA-IN-ADULTS-UPDATED-JULY-2026.pdf"
    ],
    [
     "SmPC · Salbutamol 2 mg/mL §§ 4.3–4.8",
     "https://www.medicines.org.uk/emc/medicine/36430/spc"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "Neb",
     "for": [
      "Тяжка гіперкаліємія, додатково до інсуліну з глюкозою",
      "Severe hyperkalaemia alongside insulin and glucose"
     ],
     "dose": [
      "10 мг інгаляційно через небулайзер одноразово. За UKKA діапазон 10–20 мг за сеанс. Оцініть ЧСС, ЕКГ і K⁺ перед подальшими рішеннями.",
      "10 mg by nebuliser once. UKKA range 10–20 mg per treatment. Reassess heart rate, ECG and K⁺ before further treatment."
     ],
     "ref": 0,
     "protocols": [
      "crush-k"
     ]
    }
   ],
   "name": [
    "Сальбутамол",
    "Salbutamol"
   ],
   "use": [
    "Додатковий засіб для переміщення калію в клітини при тяжкій гіперкаліємії. Застосування поза зареєстрованим показанням за UKKA. Відповідь варіабельна.",
    "Adjunctive potassium shift in severe hyperkalaemia. Off-label use per UKKA. Response is variable."
   ],
   "forms": [
    "Для небулайзера 5 мг у 2,5 мл. Вводити лише інгаляційно.",
    "Nebuliser solution 5 mg in 2.5 mL. Inhalation only."
   ],
   "avoid": [
    "Гіперчутливість. При тахіаритмії чи активній ішемії міокарда зважте кардіальний ризик. Неселективні β-блокатори зменшують ефект.",
    "Hypersensitivity. Weigh cardiac risk in tachyarrhythmia or active myocardial ischaemia. Non-selective beta blockers attenuate response."
   ],
   "organ": [
    "При нирковій недостатності зберігається ризик рикошетної гіперкаліємії. При тяжкій хворобі печінки уникайте автоматичного повторення.",
    "Renal failure carries rebound risk. Avoid automatic redosing in severe hepatic disease."
   ],
   "watch": [
    "ЕКГ, ЧСС, калій і глюкоза. При персистентному тахіпное визначте лактат. При парадоксальному бронхоспазмі припиніть інгаляцію.",
    "Monitor ECG, heart rate, potassium and glucose. Check lactate for persistent tachypnoea. Stop for paradoxical bronchospasm."
   ]
  },
  {
   "id": "szc",
   "group": "emergency",
   "keywords": "Lokelma ZS-9 калій potassium K+ сорбент",
   "refs": [
    [
     "DailyMed · Lokelma §§ 1–2, 5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=8833d6e6-33ab-4ea9-b78f-3ec30a904ef8"
    ],
    [
     "UK Kidney Association · Hyperkalaemia §§ 14–18, Appendix 4",
     "https://guidelines.ukkidney.org/wp-content/uploads/2026/06/FINAL-VERSION-UKKA-CLINICAL-PRACTICE-GUIDELINE-MANAGEMENT-OF-HYPERKALAEMIA-IN-ADULTS-UPDATED-JULY-2026.pdf"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Початкова корекція за інструкцією США поза програмним гемодіалізом",
      "Initial correction per US label outside maintenance haemodialysis"
     ],
     "dose": [
      "10 г перорально 3 рази на добу до нормалізації K⁺, максимум 48 год у цій фазі. Не затримуйте невідкладну терапію чи діаліз.",
      "10 g orally 3 times daily until K⁺ normalises, for at most 48 h in this phase. Never delay emergency treatment or dialysis."
     ],
     "ref": 0,
     "protocols": [
      "crush-k"
     ]
    }
   ],
   "name": [
    "Натрію цирконію циклосилікат",
    "Sodium zirconium cyclosilicate"
   ],
   "use": [
    "Кишкове виведення калію на додаток до негайних заходів. Відстрочена дія виключає монотерапію при загрозі аритмії.",
    "Gastrointestinal potassium removal alongside immediate measures. Delayed onset precludes sole use for life-threatening hyperkalaemia."
   ],
   "forms": [
    "Пакет 10 г. Розмішати у щонайменше 45 мл води й одразу випити суспензію.",
    "10 g sachet. Mix in at least 45 mL water and drink the suspension promptly."
   ],
   "avoid": [
    "Уникайте при непрохідності, тяжкому закрепі, каловому завалі й післяопераційній дисмоториці. Інші пероральні ліки розділяйте інтервалом щонайменше 2 год.",
    "Avoid obstruction, severe constipation, impaction and postoperative dysmotility. Separate other oral drugs by at least 2 h."
   ],
   "organ": [
    "Наведена схема для дорослих поза програмним гемодіалізом. При серцевій, нирковій або печінковій недостатності врахуйте натрієве навантаження.",
    "This regimen excludes maintenance haemodialysis. Account for sodium load in cardiac, renal or hepatic failure."
   ],
   "watch": [
    "На кожні 5 г припадає близько 400 мг натрію. Контролюйте калій, набряки й баланс рідини. При гіпокаліємії припиніть корекцію.",
    "Each 5 g contains about 400 mg sodium. Follow potassium, oedema and fluid balance. Stop correction for hypokalaemia."
   ]
  },
  {
   "id": "oxacillin",
   "group": "antibiotics",
   "keywords": "MSSA метицилін чутливий стафілокок антистафілококовий penicillin",
   "refs": [
    [
     "DailyMed · Oxacillin sodium",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9d37aae5-78d6-4b72-832a-7152c3a7068e"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ],
    [
     "IDSA · SSTI, tables 2 and 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Нативний спондилодисцит, MSSA",
      "Native vertebral osteomyelitis, MSSA"
     ],
     "dose": [
      "2 г кожні 4 год в/в. Загальна тривалість активної терапії 6 тижнів за неускладненого перебігу.",
      "2 g every 4 h IV. Total active therapy 6 weeks in uncomplicated disease."
     ],
     "ref": 1,
     "protocols": [
      "native-spine"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Піоміозит, підтверджений MSSA, нормальний кліренс",
      "Pyomyositis, confirmed MSSA, normal clearance"
     ],
     "dose": [
      "2 г в/в кожні 4 год. Після дренування й за неускладненого перебігу загальний курс 2–3 тижні включно з пероральним етапом за критеріями IDSA.",
      "2 g IV every 4 h. With drainage and uncomplicated disease treat for 2–3 weeks total including oral step-down when IDSA criteria are met."
     ],
     "ref": 2,
     "protocols": [
      "pyomyositis"
     ]
    }
   ],
   "name": [
    "Оксацилін",
    "Oxacillin"
   ],
   "use": [
    "Цільова терапія інвазивної інфекції MSSA. При виявленні MRSA змініть антибіотик.",
    "Directed therapy of invasive MSSA infection. Change therapy if MRSA is identified."
   ],
   "forms": [
    "Оксацилін натрію для в/в введення. Врахуйте вміст натрію конкретної форми.",
    "Oxacillin sodium for IV use. Check sodium content of the formulation."
   ],
   "avoid": [
    "Гіперчутливість до пеніцилінів. Після тяжкої шкірної реакції на β-лактами уникайте повторної експозиції до з’ясування причинного препарату.",
    "Penicillin hypersensitivity. After a severe cutaneous beta-lactam reaction avoid re-exposure pending identification of the culprit."
   ],
   "organ": [
    "При нирковій недостатності розгляньте зменшення дози й контроль концентрацій. Контролюйте трансамінази та білірубін при порушенні функції печінки.",
    "Consider dose reduction and levels in renal impairment. Monitor transaminases and bilirubin in hepatic dysfunction."
   ],
   "watch": [
    "До початку й серійно перевіряйте формулу крові, креатинін, аналіз сечі й печінкові проби. Гарячка з нейтропенією або ознаками нефриту потребує перегляду препарату.",
    "Check differential count, creatinine, urinalysis and liver tests at baseline and serially. Fever with neutropenia or nephritis warrants drug review."
   ],
   "context": {
    "pyomyositis": {
     "use": [
      "Один із варіантів цільової терапії піоміозиту MSSA після дренування.",
      "One option for targeted MSSA pyomyositis therapy following drainage."
     ],
     "watch": [
      "Контролюйте формулу крові, функцію нирок, печінкові проби та елімінацію бактеріємії.",
      "Monitor blood counts, renal function, liver tests and clearance of bacteraemia."
     ]
    }
   }
  },
  {
   "id": "ceftazidime",
   "group": "antibiotics",
   "keywords": "Pseudomonas Vibrio синьогнійна морська вода Fortum",
   "refs": [
    [
     "SmPC · Ceftazidime 2 g §§ 4.2–4.8",
     "https://www.medicines.org.uk/emc/product/101531/smpc"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ],
    [
     "CDC · Vibrio wound infections",
     "https://www.cdc.gov/vibrio/hcp/clinical-overview/index.html"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Спондилодисцит, чутлива P. aeruginosa, альтернатива при CrCl >50 мл/хв",
      "Vertebral osteomyelitis, susceptible P. aeruginosa, alternative at CrCl >50 mL/min"
     ],
     "dose": [
      "2 г кожні 8 год в/в. Загальна тривалість активної терапії 6 тижнів за неускладненого перебігу.",
      "2 g every 8 h IV. Total active therapy 6 weeks in uncomplicated disease."
     ],
     "ref": 1,
     "protocols": [
      "native-spine"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Тяжка інфекція Vibrio, CrCl >50 мл/хв",
      "Severe Vibrio infection, CrCl >50 mL/min"
     ],
     "dose": [
      "2 г в/в кожні 8 год разом із доксицикліном. Орієнтир для комбінації 7–14 діб із переглядом після санації та посівів.",
      "2 g IV every 8 h with doxycycline. Plan 7–14 days of combination treatment with review after source control and cultures."
     ],
     "ref": 2,
     "protocols": [
      "vibrio-wound"
     ]
    }
   ],
   "name": [
    "Цефтазидим",
    "Ceftazidime"
   ],
   "use": [
    "Антисиньогнійний цефалоспорин при доведеній чутливості. При тяжкій інфекції Vibrio застосовуйте разом із доксицикліном.",
    "Antipseudomonal cephalosporin for susceptible isolates. Combine with doxycycline for severe Vibrio infection."
   ],
   "forms": [
    "Флакон 2 г для в/в ін’єкції або інфузії. Не змішуйте в одній системі з аміноглікозидом.",
    "2 g vial for IV injection or infusion. Keep separate from aminoglycosides."
   ],
   "avoid": [
    "Алергія на цефалоспорини або тяжка реакція на інший β-лактам. Спектр недостатній для самостійної емпіричної терапії полімікробного некрозу.",
    "Cephalosporin allergy or severe reaction to another beta-lactam. Insufficient as sole empirical therapy of polymicrobial necrosis."
   ],
   "organ": [
    "Повні дози при CrCl >50 мл/хв. При CrCl 31–50 мл/хв базова підтримувальна доза за інструкцією 1 г кожні 12 год, при 16–30 мл/хв 1 г кожні 24 год. Тяжка інфекція потребує окремої корекції за таблицею та контролю експозиції. При легкій печінковій дисфункції змін немає.",
    "Full doses at CrCl >50 mL/min. Label maintenance baseline at CrCl 31–50 mL/min is 1 g every 12 h, at 16–30 mL/min 1 g every 24 h. Severe infection requires separate table-based adjustment and exposure review. No change in mild liver dysfunction."
   ],
   "watch": [
    "Контролюйте кліренс щодня при нестабільній функції нирок. Міоклонус, сплутаність або судоми можуть означати накопичення.",
    "Review clearance daily in unstable renal function. Myoclonus, confusion or seizures may indicate accumulation."
   ]
  },
  {
   "id": "penicillin-g",
   "group": "antibiotics",
   "keywords": "penicillin G бензилпеніцилін натрієва сіль GAS S pyogenes",
   "refs": [
    [
     "DailyMed · Penicillin G sodium",
     "https://dailymed.nlm.nih.gov/dailymed/getFile.cfm?name=PENICILLIN+G+SODIUM&setid=23b6d4a3-b273-4e10-9da9-1376933fdbdf"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ],
    [
     "IDSA · SSTI, tables 2 and 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ],
    [
     "IDSA · SSTI, table 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Спондилодисцит, чутливі β-гемолітичні стрептококи",
      "Vertebral osteomyelitis, susceptible beta-haemolytic streptococci"
     ],
     "dose": [
      "4 млн одиниць кожні 4 год, разом 24 млн одиниць на добу в/в. Загальна тривалість активної терапії 6 тижнів за неускладненого перебігу.",
      "4 million units every 4 h, total 24 million units daily IV. Total active therapy 6 weeks in uncomplicated disease."
     ],
     "ref": 1,
     "protocols": [
      "native-spine"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Підтверджений GAS-фасціїт, у комбінації, нормальний кліренс",
      "Confirmed GAS fasciitis, combination, normal clearance"
     ],
     "dose": [
      "4 млн одиниць в/в кожні 4 год, разом 24 млн одиниць на добу з кліндаміцином. До завершення санації, поліпшення й відсутности гарячки 48–72 год за відсутности іншого вогнища.",
      "4 million units IV every 4 h, total 24 million units daily with clindamycin. Continue until debridement complete, clinical improvement and afebrile for 48–72 h if no other focus."
     ],
     "ref": 2,
     "protocols": [
      "gas-fasciitis"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Клостридійний міонекроз · цільова комбінація",
      "Clostridial myonecrosis · directed combination"
     ],
     "dose": [
      "4 млн ОД в/в кожні 4 год, сумарно 24 млн ОД на добу при нормальній функції нирок. Поєднуйте з кліндаміцином. Щоденний перегляд після санації.",
      "4 million units IV every 4 h, total 24 million units daily with normal renal function. Combine with clindamycin. Review daily after source control."
     ],
     "ref": 3,
     "protocols": [
      "clostridial-muscle"
     ]
    }
   ],
   "name": [
    "Бензилпеніцилін натрію",
    "Penicillin G sodium"
   ],
   "use": [
    "Чутливі β-гемолітичні стрептококи. При некротизуючому фасціїті групи A комбінуйте з кліндаміцином.",
    "Susceptible beta-haemolytic streptococci. Combine with clindamycin for group A necrotising fasciitis."
   ],
   "forms": [
    "Водорозчинна натрієва сіль для в/в введення. Бензатинові й прокаїнові форми непридатні для в/в введення.",
    "Aqueous sodium salt for IV use. Never administer benzathine or procaine formulations IV."
   ],
   "avoid": [
    "Гіперчутливість до пеніцилінів. Перевірте алергологічний анамнез і допустиме надходження натрію.",
    "Penicillin hypersensitivity. Review allergic reactions and sodium allowance."
   ],
   "organ": [
    "Зменшіть підтримувальну дозу при тяжкій нирковій недостатності за інструкцією, особливо при супутній печінковій дисфункції. В 1 млн одиниць міститься 1,68 мЕкв натрію.",
    "Reduce maintenance dosing per label for severe renal impairment, especially with concurrent hepatic dysfunction. Each 1 million units contains 1.68 mEq sodium."
   ],
   "watch": [
    "Креатинін, натрій, калій, формула крові. При високих дозах і зниженому кліренсі оцініть ризик енцефалопатії та судом.",
    "Follow creatinine, sodium, potassium and differential count. Assess encephalopathy and seizure risk with high doses and reduced clearance."
   ],
   "context": {
    "clostridial-muscle": {
     "use": [
      "Підтверджений клостридійний міонекроз. Комбіноване лікування після невідкладної ревізії.",
      "Confirmed clostridial myonecrosis. Combination treatment following emergency exploration."
     ]
    }
   }
  },
  {
   "id": "ertapenem",
   "group": "antibiotics",
   "keywords": "ESBL Enterobacterales Invanz карбапенем БЛРС",
   "refs": [
    [
     "DailyMed · Ertapenem §§ 2, 4, 5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5b050245-aa03-4e28-e063-6394a90aeabc"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ],
    [
     "IDSA · Antimicrobial resistance guidance, ESBL-E",
     "https://www.idsociety.org/practice-guideline/amr-guidance"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Спондилодисцит, чутливі Enterobacterales, стабільний стан, CrCl >30 мл/хв",
      "Vertebral osteomyelitis, susceptible Enterobacterales, stable patient, CrCl >30 mL/min"
     ],
     "dose": [
      "1 г за 30 хв кожні 24 год в/в. Загальна тривалість активної терапії 6 тижнів за неускладненого перебігу.",
      "1 g over 30 min every 24 h IV. Total active therapy 6 weeks in uncomplicated disease."
     ],
     "ref": 1,
     "protocols": [
      "native-spine"
     ]
    }
   ],
   "name": [
    "Ертапенем",
    "Ertapenem"
   ],
   "use": [
    "Цільова опція для чутливих Enterobacterales за потреби в карбапенемі. Не покриває Pseudomonas, Acinetobacter та ентерококи.",
    "Directed option for susceptible Enterobacterales when a carbapenem is warranted. Lacks reliable activity against Pseudomonas, Acinetobacter and enterococci."
   ],
   "forms": [
    "В/в інфузія за 30 хв. Не використовуйте розчини глюкози для розведення.",
    "IV infusion over 30 min. Avoid glucose-containing diluents."
   ],
   "avoid": [
    "Гіперчутливість до карбапенемів, анафілаксія на β-лактами. Уникайте поєднання з вальпроатом через ризик втрати контролю судом. За критичного стану або гіпоальбумінемії при інвазивній інфекції БЛРС оберіть меропенем або іміпенем за чутливістю.",
    "Carbapenem hypersensitivity or anaphylaxis to beta-lactams. Avoid valproate coadministration because seizure control may be lost. In critical illness or hypoalbuminaemia with invasive ESBL infection favour susceptible meropenem or imipenem."
   ],
   "organ": [
    "При CrCl ≤30 мл/хв поза діалізом за інструкцією США 500 мг в/в кожні 24 год. Для гемодіалізу звірте час процедури й потребу в додатковій дозі. Даних при печінковій недостатності мало.",
    "At CrCl ≤30 mL/min off dialysis the US label specifies 500 mg IV every 24 h. Check haemodialysis timing and need for supplementation. Hepatic data are limited."
   ],
   "watch": [
    "Контролюйте функцію нирок і неврологічний статус. Подовжений курс при остеомієліті виходить за межі зареєстрованої тривалости в/в застосування, потрібен серійний контроль крові й печінкових проб.",
    "Monitor renal function and neurological status. Extended osteomyelitis therapy exceeds labelled IV duration and warrants serial blood counts and liver tests."
   ]
  },
  {
   "id": "penicillin-v",
   "group": "antibiotics",
   "keywords": "penicillin V pen V пеніцилін V бешиха erysipelas",
   "refs": [
    [
     "SmPC · Phenoxymethylpenicillin 250 mg",
     "https://www.medicines.org.uk/emc/product/10628/smpc"
    ],
    [
     "NICE NG141 · §§ 1.1–1.4, tables 1 and 3",
     "https://www.nice.org.uk/guidance/ng141/resources/cellulitis-and-erysipelas-antimicrobial-prescribing-pdf-66141774778309"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Вторинна профілактика, перший вибір",
      "Secondary prevention, first choice"
     ],
     "dose": [
      "250 мг перорально кожні 12 год. Пробний курс із переглядом не пізніше 6 місяців та щонайменше кожні 6 місяців надалі. При рецидиві негайно перегляньте тактику.",
      "250 mg orally every 12 h. Trial with review by 6 months and at least every 6 months thereafter. Reassess immediately for breakthrough infection."
     ],
     "ref": 1,
     "protocols": [
      "cellulitis-prevention"
     ]
    }
   ],
   "name": [
    "Феноксиметилпеніцилін",
    "Phenoxymethylpenicillin"
   ],
   "use": [
    "Пробна вторинна профілактика рецидивів бешихи або негнійного целюліту у відібраних дорослих після лікування гострого епізоду.",
    "Trial of secondary prevention in selected adults with recurrent erysipelas or nonpurulent cellulitis after acute treatment."
   ],
   "forms": [
    "Таблетка 250 мг. Приймати за 30 хв до їди або через 2 год після.",
    "250 mg tablet. Take 30 min before or 2 h after food."
   ],
   "avoid": [
    "Гіперчутливість до пеніцилінів. Перевірте взаємодії з метотрексатом та антикоагулянтами. При блюванні або мальабсорбції експозиція ненадійна.",
    "Penicillin hypersensitivity. Review methotrexate and anticoagulant interactions. Exposure is unreliable with vomiting or malabsorption."
   ],
   "organ": [
    "За вираженої ниркової недостатности перегляньте інтервал та вміст калію конкретної солі. При поєднаній печінковій і нирковій дисфункції контролюйте накопичення.",
    "Review interval and formulation potassium in marked renal impairment. Assess for accumulation with combined liver and kidney dysfunction."
   ],
   "watch": [
    "Фіксуйте кількість рецидивів, діарею й висип. При тривалому застосуванні контролюйте формулу крові, ниркові та печінкові проби.",
    "Track recurrence frequency, diarrhoea and rash. Monitor blood counts, kidney and liver tests in prolonged use."
   ]
  },
  {
   "id": "erythromycin",
   "group": "antibiotics",
   "keywords": "macrolide еритроміцин бешиха prophylaxis penicillin allergy",
   "refs": [
    [
     "SmPC · Erythrocin 250 §§ 4.3–4.8",
     "https://www.medicines.org.uk/emc/medicine/20127/spc"
    ],
    [
     "NICE NG141 · §§ 1.1–1.4, tables 1 and 3",
     "https://www.nice.org.uk/guidance/ng141/resources/cellulitis-and-erysipelas-antimicrobial-prescribing-pdf-66141774778309"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Вторинна профілактика при алергії на пеніцилін",
      "Secondary prevention in penicillin allergy"
     ],
     "dose": [
      "250 мг перорально кожні 12 год. Пробний курс із переглядом не пізніше 6 місяців та щонайменше кожні 6 місяців надалі. При рецидиві негайно перегляньте тактику.",
      "250 mg orally every 12 h. Trial with review by 6 months and at least every 6 months thereafter. Reassess immediately for breakthrough infection."
     ],
     "ref": 1,
     "protocols": [
      "cellulitis-prevention"
     ]
    }
   ],
   "name": [
    "Еритроміцин",
    "Erythromycin"
   ],
   "use": [
    "Альтернатива при алергії на пеніцилін для профілактики рецидивів целюліту. Перевірте ризик подовження QT і взаємодії.",
    "Alternative in penicillin allergy for recurrent cellulitis prevention. Review QT risk and interactions."
   ],
   "forms": [
    "Еритроміцин 250 мг у таблетці для приймання всередину.",
    "Erythromycin 250 mg oral tablet."
   ],
   "avoid": [
    "Алергія на макроліди, подовжений QT, шлуночкові аритмії, гіпокаліємія чи гіпомагніємія. Протипоказані симвастатин, амісульприд, домперидон, ерготамін та інші комбінації за розділом 4.3 інструкції.",
    "Macrolide allergy, prolonged QT, ventricular arrhythmia, hypokalaemia or hypomagnesaemia. Simvastatin, amisulpride, domperidone, ergotamine and other combinations in label section 4.3 are contraindicated."
   ],
   "organ": [
    "При дисфункції печінки зважте ризик холестазу. При тяжкій нирковій недостатності перевірте ризик ототоксичности та взаємодії, зокрема з колхіцином.",
    "Assess cholestasis risk in hepatic dysfunction. In severe renal impairment check ototoxicity risk and interactions, particularly colchicine."
   ],
   "watch": [
    "До початку перевірте супутні препарати, калій і магній, за чинників ризику виконайте ЕКГ. Контролюйте МНВ при варфарині та печінкові проби.",
    "Check interacting medicines, potassium and magnesium before starting and obtain ECG for risk factors. Monitor INR with warfarin and liver tests."
   ]
  },
  {
   "id": "aceclofenac",
   "group": "pain",
   "keywords": "НПЗП NSAID Preservex коксартроз hip osteoarthritis",
   "refs": [
    [
     "SmPC · Preservex §§ 4.1–4.8",
     "https://www.medicines.org.uk/emc/medicine/21972/spc"
    ],
    [
     "NICE NG226 · §§ 1.3–1.6",
     "https://www.nice.org.uk/guidance/ng226/resources/osteoarthritis-in-over-16s-diagnosis-and-management-pdf-66143839026373"
    ],
    [
     "MHRA · Systemic NSAIDs and pregnancy",
     "https://www.gov.uk/drug-safety-update/non-steroidal-anti-inflammatory-drugs-nsaids-potential-risks-following-prolonged-use-after-20-weeks-of-pregnancy"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Коксартроз за збереженої функції нирок і печінки",
      "Hip osteoarthritis with preserved renal and liver function"
     ],
     "dose": [
      "100 мг перорально вранці та ввечері, максимум 200 мг/добу. Найкоротший ефективний курс до відновлення переносимости вправ. При відсутності функціонального ефекту або токсичності скасуйте.",
      "100 mg orally morning and evening, maximum 200 mg/day. Shortest effective course to restore exercise tolerance. Stop for absent functional benefit or toxicity."
     ],
     "ref": 0,
     "protocols": [
      "hip-oa"
     ]
    }
   ],
   "name": [
    "Ацеклофенак",
    "Aceclofenac"
   ],
   "use": [
    "Симптоматичне лікування остеоартрозу за недостатнього ефекту немедикаментозних заходів. Застосовуйте мінімальний ефективний курс.",
    "Symptomatic osteoarthritis treatment when nonpharmacological measures are insufficient. Use the shortest effective course."
   ],
   "forms": [
    "Таблетка 100 мг. Приймати з водою під час або після їди.",
    "100 mg tablet. Take with water during or after food."
   ],
   "avoid": [
    "Алергія або бронхоспазм на НПЗП, активна чи рецидивна виразка, кровотеча, пов’язана з НПЗП перфорація, коагулопатія, ІХС, периферична чи цереброваскулярна хвороба, СН NYHA II–IV, останній триместр вагітности. Уникайте інших НПЗП.",
    "NSAID allergy or bronchospasm, active or recurrent ulcer, bleeding, prior NSAID perforation, bleeding disorder, ischaemic heart disease, peripheral or cerebrovascular disease, NYHA II–IV heart failure, final trimester. Avoid other NSAIDs."
   ],
   "organ": [
    "Протипоказаний при нирковій або печінковій недостатності. При легкому порушенні функції печінки без недостатности рекомендована початкова доза 100 мг на добу. Уникайте при дегідратації.",
    "Contraindicated in renal or hepatic failure. For mild hepatic impairment without failure the suggested starting dose is 100 mg daily. Avoid dehydration."
   ],
   "watch": [
    "Перевірте АТ, креатинін, калій, гемоглобін, антикоагулянти, діуретики та блокатори РААС. При мелені, набряках або олігурії припиніть і оцініть ускладнення.",
    "Check BP, creatinine, potassium, haemoglobin, anticoagulants, diuretics and RAAS inhibitors. Stop and assess for melaena, oedema or oliguria."
   ]
  },
  {
   "id": "dexketoprofen",
   "group": "pain",
   "keywords": "НПЗП Keral dexketoprofen trometamol sprain розтягнення",
   "refs": [
    [
     "SmPC · Keral §§ 4.1–4.8",
     "https://www.medicines.org.uk/emc/product/159/smpc"
    ],
    [
     "ACP / AAFP · Acute non-low-back musculoskeletal pain",
     "https://www.acponline.org/acp-newsroom/acp-aafp-release-new-guideline-for-treatment-of-non-low-back-pain-from-musculoskeletal-injuries-in"
    ],
    [
     "MHRA · Systemic NSAIDs and pregnancy",
     "https://www.gov.uk/drug-safety-update/non-steroidal-anti-inflammatory-drugs-nsaids-potential-risks-following-prolonged-use-after-20-weeks-of-pregnancy"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Дорослі молодого й середнього віку, CrCl ≥90 мл/хв і нормальна функція печінки",
      "Non-elderly adults, CrCl ≥90 mL/min and normal liver function"
     ],
     "dose": [
      "25 мг перорально кожні 8 год за потреби, максимум 75 мг/добу. Лише на період гострих симптомів, припиніть після досягнення функціональної мети.",
      "25 mg orally every 8 h as needed, maximum 75 mg/day. Limit to acute symptoms and stop once the functional goal is met."
     ],
     "ref": 0,
     "protocols": [
      "acute-soft-pain"
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Початкова знижена доза в літньому віці, при CrCl 60–89 мл/хв або легкій чи помірній дисфункції печінки",
      "Reduced starting dose for older adults, CrCl 60–89 mL/min or mild to moderate liver impairment"
     ],
     "dose": [
      "12,5 мг перорально кожні 6 год за потреби, початкова межа 50 мг/добу. Лише на період гострих симптомів. При CrCl ≤59 мл/хв не застосовуйте.",
      "12.5 mg orally every 6 h as needed, initial limit 50 mg/day. Limit to acute symptoms. Do not use at CrCl ≤59 mL/min."
     ],
     "ref": 0,
     "protocols": [
      "acute-soft-pain"
     ]
    }
   ],
   "name": [
    "Декскетопрофен",
    "Dexketoprofen"
   ],
   "use": [
    "Короткочасне лікування гострого легкого або помірного м’язово-скелетного болю в дорослих, якщо місцева терапія недостатня.",
    "Short-term treatment of mild to moderate acute musculoskeletal pain in adults if topical therapy is insufficient."
   ],
   "forms": [
    "Подільна таблетка 25 мг декскетопрофену у формі трометамолу. Дозу вказано за декскетопрофеном.",
    "Scored tablet containing 25 mg dexketoprofen as trometamol. Doses refer to dexketoprofen."
   ],
   "avoid": [
    "Гіперчутливість до НПЗП, фототоксичність на кетопрофен чи фібрати, виразка або ШКТ-кровотеча в анамнезі, хронічна диспепсія, хвороба Крона, виразковий коліт, коагулопатія, тяжка СН чи дегідратація, останній триместр вагітности і лактація.",
    "NSAID hypersensitivity, ketoprofen or fibrate phototoxicity, previous ulcer or GI bleeding, chronic dyspepsia, Crohn disease, ulcerative colitis, bleeding disorder, severe heart failure or dehydration, final trimester and lactation."
   ],
   "organ": [
    "При CrCl 60–89 мл/хв, легкій або помірній печінковій дисфункції початкова межа 50 мг/добу. При CrCl ≤59 мл/хв або тяжкій печінковій дисфункції протипоказаний.",
    "At CrCl 60–89 mL/min or mild to moderate hepatic dysfunction initial limit 50 mg/day. Contraindicated at CrCl ≤59 mL/min or severe hepatic impairment."
   ],
   "watch": [
    "Оцініть кровотечу, діурез, АТ і взаємодії з антикоагулянтами, літієм та метотрексатом. Не поєднуйте з іншими НПЗП.",
    "Check bleeding, urine output, BP and interactions with anticoagulants, lithium and methotrexate. Avoid concomitant NSAIDs."
   ]
  },
  {
   "id": "daptomycin",
   "group": "antibiotics",
   "keywords": "Cubicin MRSA PJI КФК CPK DAIR ендопротез",
   "refs": [
    [
     "IDSA · Prosthetic joint infection, table 2",
     "https://academic.oup.com/cid/article/56/1/1/419472"
    ],
    [
     "SmPC · Daptomycin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/14666/smpc"
    ],
    [
     "EBJIS 2025 · DAIR in acute hip and knee PJI",
     "https://jbji.copernicus.org/articles/10/139/2025/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "MRSA · в/в альтернатива, CrCl ≥30 мл/хв",
      "MRSA · IV alternative, CrCl ≥30 mL/min"
     ],
     "dose": [
      "За схемою IDSA 6 мг/кг в/в за 30 хв кожні 24 год. На 7-му добу оцініть можливість переходу. При бактеріємії чи підозрі на ендокардит окремо визначте дозу та тривалість.",
      "IDSA option of 6 mg/kg IV over 30 min every 24 h. Assess step-down on day 7. Bacteraemia or suspected endocarditis requires separate dose and duration planning."
     ],
     "ref": 0,
     "protocols": [
      "dair-acute"
     ],
     "specialistSchedule": true,
     "support": [
      1
     ]
    }
   ],
   "name": [
    "Даптоміцин",
    "Daptomycin"
   ],
   "use": [
    "Альтернатива ванкоміцину при підтвердженій чутливій MRSA-інфекції ендопротеза після DAIR. Застосування при PJI поза зареєстрованими показаннями.",
    "Alternative to vancomycin for confirmed susceptible MRSA prosthetic joint infection after DAIR. PJI use is off-label."
   ],
   "forms": [
    "Порошок для в/в інфузії. Перевірте відновлення конкретної форми й сумісність із розчинником. Не використовуйте глюкозу.",
    "Powder for IV infusion. Check product-specific reconstitution and diluent compatibility. Do not use glucose solutions."
   ],
   "avoid": [
    "Гіперчутливість. Не застосовують для лікування пневмонії. Перегляньте потребу в статині через ризик міопатії.",
    "Hypersensitivity. Unsuitable for pneumonia. Review statin exposure because of myopathy risk."
   ],
   "organ": [
    "При CrCl <30 мл/хв або діалізі стандартний добовий інтервал непридатний. При тяжкій печінковій недостатності даних мало.",
    "At CrCl <30 mL/min or with dialysis, the standard daily interval does not apply. Data in severe hepatic impairment are limited."
   ],
   "watch": [
    "КФК та креатинін до початку й щонайменше щотижня. За ризику міопатії контролюйте КФК кожні 2–3 доби на початку. Нові міалгії чи гіпоксемія вимагають оцінки міотоксичности або еозинофільної пневмонії.",
    "Obtain CK and creatinine at baseline and at least weekly. Check CK every 2–3 days initially if at risk of myopathy. New myalgia or hypoxaemia warrants assessment for myotoxicity or eosinophilic pneumonia."
   ]
  },
  {
   "id": "levofloxacin",
   "group": "antibiotics",
   "keywords": "levo Tavanic PJI DAIR фторхінолон рифампіцин",
   "refs": [
    [
     "Nelson et al. · Periprosthetic joint infection, table 2 (CID)",
     "https://doi.org/10.1093/cid/ciad360"
    ],
    [
     "SmPC · Levofloxacin, contraindications and interactions",
     "https://www.medicines.org.uk/emc/product/12153/smpc"
    ],
    [
     "EBJIS 2025 · DAIR in acute hip and knee PJI",
     "https://jbji.copernicus.org/articles/10/139/2025/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Пероральний партнер · обидва препарати активні, CrCl >50 мл/хв",
      "Oral companion · both drugs active, CrCl >50 mL/min"
     ],
     "dose": [
      "750 мг перорально кожні 24 год із рифампіцином до завершення загалом 12 тижнів за EBJIS, включно з в/в етапом. Щотижня оцінюйте переносимість.",
      "750 mg orally every 24 h with rifampicin to complete 12 weeks total under EBJIS, including IV induction. Review tolerance weekly."
     ],
     "ref": 0,
     "protocols": [
      "dair-acute"
     ],
     "support": [
      1
     ]
    }
   ],
   "name": [
    "Левофлоксацин",
    "Levofloxacin"
   ],
   "use": [
    "Пероральний партнер рифампіцину при чутливій стафілококовій PJI після санації, якщо звичні безпечніші антибіотики непридатні. Схема поза інструкцією.",
    "Oral companion to rifampicin in susceptible staphylococcal PJI after source control when usual safer antibiotics are inappropriate. Off-label regimen."
   ],
   "forms": [
    "Таблетки. Розділіть із залізом, цинком, антацидами магнію або алюмінію щонайменше на 2 год.",
    "Tablets. Separate from iron, zinc, magnesium or aluminium antacids by at least 2 h."
   ],
   "avoid": [
    "Епілепсія, вагітність, лактація, алергія або тендинопатія після хінолонів. Уникайте одночасних системних стероїдів. Оцініть QT та ризик аневризми аорти.",
    "Epilepsy, pregnancy, lactation, quinolone allergy or prior quinolone tendinopathy. Avoid concurrent systemic steroids. Assess QT and aortic aneurysm risk."
   ],
   "organ": [
    "Подано лише для CrCl >50 мл/хв. При нижчому кліренсі перерахунок за відповідною лікарською формою. Ізольована печінкова дисфункція не потребує корекції.",
    "Shown only for CrCl >50 mL/min. At lower clearance adjust using the applicable formulation. Isolated hepatic dysfunction needs no dose change."
   ],
   "watch": [
    "При болю або набряку сухожилка негайно припиніть препарат і розвантажте сегмент. При нейропатії також припиніть. Одночасно замініть партнера рифампіцину або перегляньте всю схему.",
    "Stop immediately and unload the segment for tendon pain or swelling. Stop for neuropathy as well. Replace the rifampicin companion at once or revise the entire regimen."
   ]
  },
  {
   "id": "teicoplanin",
   "group": "antibiotics",
   "keywords": "Targocid MRSA teico глікопептид DFI",
   "refs": [
    [
     "NICE NG19 · Diabetic foot infection, table 2",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ],
    [
     "SmPC · Targocid 200 mg, complicated SSTI and TDM",
     "https://www.medicines.org.uk/emc/medicine/27319"
    ],
    [
     "IWGDF / IDSA 2023 · DFI recommendations 10–13, 18–20",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "М’які тканини · додаткова схема при MRSA, CrCl >80 мл/хв",
      "Soft tissue · MRSA add-on, CrCl >80 mL/min"
     ],
     "dose": [
      "6 мг/кг в/в за 30 хв кожні 12 год для перших 3 доз. Далі 6 мг/кг кожні 24 год під контролем концентрації. Через 48 год перегляньте потребу. Загальний курс зазвичай 7–14 діб.",
      "6 mg/kg IV over 30 min every 12 h for the first 3 doses. Then 6 mg/kg every 24 h guided by levels. Review need at 48 h. Usual overall course 7–14 days."
     ],
     "ref": 0,
     "protocols": [
      "dfi-mrsa"
     ],
     "specialistSchedule": true,
     "support": [
      1
     ]
    }
   ],
   "name": [
    "Тейкопланін",
    "Teicoplanin"
   ],
   "use": [
    "Додаткове покриття MRSA при помірній або тяжкій інфекції м’яких тканин діабетичної стопи. Для остеомієліту режим інший.",
    "Additional MRSA coverage for moderate or severe diabetic foot soft-tissue infection. Osteomyelitis requires a different regimen."
   ],
   "forms": [
    "Порошок для в/в інфузії. Не змішуйте з аміноглікозидами в одній системі.",
    "Powder for IV infusion. Do not mix with aminoglycosides in the same line."
   ],
   "avoid": [
    "Гіперчутливість до тейкопланіну. Обережність при тяжкій реакції на ванкоміцин, спільному застосуванні ото- й нефротоксичних засобів.",
    "Teicoplanin hypersensitivity. Use caution with serious vancomycin reactions and concurrent ototoxic or nephrotoxic drugs."
   ],
   "organ": [
    "Навантаження не знижують через ізольовану ниркову дисфункцію. На 4-ту добу перегляньте підтримувальну дозу за CrCl і концентрацією. Перевірте печінкові проби.",
    "Do not reduce loading solely for renal dysfunction. On day 4 reassess maintenance by CrCl and levels. Check liver tests."
   ],
   "watch": [
    "Залишкова концентрація після навантаження, далі щотижня при стабільній функції нирок. Мета для цієї схеми за FPIA >15 мг/л. Метод аналізу суттєвий. Контролюйте креатинін, тромбоцити й слух.",
    "Check trough after loading and weekly if renal function is stable. FPIA target for this regimen >15 mg/L. Assay method matters. Monitor creatinine, platelets and hearing."
   ]
  },
  {
   "id": "fluconazole",
   "group": "antibiotics",
   "keywords": "fluconazole Candida Diflucan кандидоз азол",
   "refs": [
    [
     "IDSA · Candidiasis §§ XI, 74–81",
     "https://www.idsociety.org/practice-guideline/candidiasis/"
    ],
    [
     "SmPC · Fluconazole, renal adjustment and interactions",
     "https://www.medicines.org.uk/emc/product/4719/smpc"
    ],
    [
     "ECMM / ISHAM / ASM 2025 · Global guideline, appendix, tables 40–41 and figures 29, 32",
     "https://doi.org/10.1016/S1473-3099(24)00749-7"
    ],
    [
     "Cornely et al. 2025 · Supplement, joint and bone algorithms, pp. 127–136",
     "https://www.researchgate.net/profile/Rosanne-Sprute/publication/389051456_Cornely_TLID_2025_Suppl_Global_guideline_for_the_diagnosis_and_management_of_candidiasis_an_initiapdf/data/67b300ef461fb56424dcc17f/Cornely-TLID-2025-Suppl-Global-guideline-for-the-diagnosis-and-management-of-candidiasis-an-initia.pdf#page=127"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Суглоб · чутлива C. albicans, CrCl >50 мл/хв",
      "Joint · susceptible C. albicans, CrCl >50 mL/min"
     ],
     "dose": [
      "Після дренування й індукції за ECMM 2025 перейдіть на 400 мг перорально кожні 24 год до загальної тривалости 6–12 місяців. Індивідуалізуйте строк за контролем вогнища та відповіддю. Розбіжність з IDSA описана в протоколі.",
      "After drainage and induction under ECMM 2025 switch to 400 mg orally every 24 h for 6–12 months total. Individualise duration per source control and response. See the pathway for the difference from IDSA."
     ],
     "ref": 2,
     "protocols": [
      "candida-joint"
     ],
     "support": [
      3,
      1,
      0
     ]
    },
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Кістка · чутлива C. albicans, CrCl >50 мл/хв",
      "Bone · susceptible C. albicans, CrCl >50 mL/min"
     ],
     "dose": [
      "400 мг перорально кожні 24 год. За ECMM 2025 загальний курс 6–12 місяців разом з індукцією. У стабільних випадках за доведеної чутливости можливе лікування флуконазолом від початку.",
      "400 mg orally every 24 h. ECMM 2025 suggests 6–12 months total including induction. In stable cases with proven susceptibility fluconazole may be used from the outset."
     ],
     "ref": 2,
     "protocols": [
      "candida-bone"
     ],
     "support": [
      3,
      1,
      0
     ]
    }
   ],
   "name": [
    "Флуконазол",
    "Fluconazole"
   ],
   "use": [
    "Підтверджений остеоартикулярний кандидоз, чутливий ізолят. Початкова пероральна терапія у відібраних стабільних хворих або перехід з ехінокандину.",
    "Proven osteoarticular candidiasis with a susceptible isolate. Initial oral treatment in selected stable cases or step-down from an echinocandin."
   ],
   "forms": [
    "Пероральна форма за надійної абсорбції. Наведено фіксовану дорослу дозу за алгоритмами ECMM 2025, окремо для кістки й нативного суглоба.",
    "Oral formulation with reliable absorption. Fixed adult dose from the ECMM 2025 pathways for bone and native joint infection."
   ],
   "avoid": [
    "Алергія на азоли. Не поєднувати з еритроміцином, пімозидом чи хінідином. Перевірте QT, варфарин, препарати сульфонілсечовини та ризик вагітности.",
    "Azole hypersensitivity. Do not combine with erythromycin, pimozide or quinidine. Review QT, warfarin, sulfonylureas and pregnancy risk."
   ],
   "organ": [
    "Для багаторазового введення при CrCl ≤50 мл/хв без діалізу після початкової дози застосовують 50% підтримувальної. Діаліз вимагає окремої синхронізації. При хворобах печінки потрібен лабораторний нагляд.",
    "For multiple dosing at CrCl ≤50 mL/min without dialysis use 50% maintenance after the initial dose. Dialysis requires separate timing. Monitor liver disease closely."
   ],
   "watch": [
    "Видова ідентифікація, чутливість, трансамінази, креатинін і взаємодії при кожній зміні лікування. Не переносити ці дози на C. krusei, C. auris або C. glabrata.",
    "Check species, susceptibility, transaminases, creatinine and interactions at every treatment change. Do not extrapolate to C. krusei, C. auris or C. glabrata."
   ],
   "context": {
    "candida-joint": {
     "use": [
      "Candida-артрит нативного суглоба після дренування. Показана схема ECMM 2025 із переходом за чутливістю. При кандидемії паралельно потрібне системне лікування.",
      "Native joint Candida arthritis after drainage. ECMM 2025 sequence with susceptibility-guided step-down. Concurrent candidaemia requires systemic management in parallel."
     ]
    }
   }
  },
  {
   "id": "micafungin",
   "group": "antibiotics",
   "keywords": "Mycamine Candida ехінокандин мікоз",
   "refs": [
    [
     "IDSA · Candidiasis §§ XI, 74–81",
     "https://www.idsociety.org/practice-guideline/candidiasis/"
    ],
    [
     "SmPC · Micafungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/11959/smpc"
    ],
    [
     "ECMM / ISHAM / ASM 2025 · Global guideline, appendix, tables 40–41 and figures 29, 32",
     "https://doi.org/10.1016/S1473-3099(24)00749-7"
    ],
    [
     "Cornely et al. 2025 · Supplement, joint and bone algorithms, pp. 127–136",
     "https://www.researchgate.net/profile/Rosanne-Sprute/publication/389051456_Cornely_TLID_2025_Suppl_Global_guideline_for_the_diagnosis_and_management_of_candidiasis_an_initiapdf/data/67b300ef461fb56424dcc17f/Cornely-TLID-2025-Suppl-Global-guideline-for-the-diagnosis-and-management-of-candidiasis-an-initia.pdf#page=127"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Суглоб · маса >40 кг",
      "Joint · weight >40 kg"
     ],
     "dose": [
      "100 мг в/в за 60 хв кожні 24 год. Індукція 14 діб, далі флуконазол за чутливістю.",
      "100 mg IV over 60 min every 24 h. Induction for 14 days, then fluconazole if susceptible."
     ],
     "ref": 2,
     "protocols": [
      "candida-joint"
     ],
     "limits": {
      "overKg": 40
     },
     "support": [
      3,
      1,
      0
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Кістка · маса >40 кг",
      "Bone · weight >40 kg"
     ],
     "dose": [
      "100 мг в/в за 60 хв кожні 24 год. Індукція 14 діб, далі флуконазол за чутливістю.",
      "100 mg IV over 60 min every 24 h. Induction for 14 days, then fluconazole if susceptible."
     ],
     "ref": 2,
     "protocols": [
      "candida-bone"
     ],
     "limits": {
      "overKg": 40
     },
     "support": [
      3,
      1,
      0
     ]
    }
   ],
   "name": [
    "Мікафунгін",
    "Micafungin"
   ],
   "use": [
    "Один із варіантів початкового лікування інвазивного кандидозу кістки або суглоба, коли інші протигрибкові препарати непридатні.",
    "One induction option for invasive bone or joint candidiasis when other antifungals are unsuitable."
   ],
   "forms": [
    "В/в інфузія приблизно за 60 хв. Швидке введення підвищує ризик гістамінових реакцій.",
    "IV infusion over approximately 60 min. Faster infusion increases histamine-mediated reactions."
   ],
   "avoid": [
    "Гіперчутливість до ехінокандинів. Зважте ризик ураження печінки, особливо при тривалому лікуванні або фіброзі.",
    "Echinocandin hypersensitivity. Weigh hepatic risk, especially with prolonged exposure or fibrosis."
   ],
   "organ": [
    "Ниркової корекції не потрібно. При тяжкій печінковій недостатності застосування не рекомендоване. Ця фіксована доза лише при масі >40 кг.",
    "No renal adjustment. Use in severe hepatic impairment is not recommended. This fixed dose is restricted to weight >40 kg."
   ],
   "watch": [
    "Контролюйте АЛТ, АСТ, білірубін і загальний аналіз крові. Стійке істотне підвищення трансаміназ потребує зміни препарату.",
    "Monitor ALT, AST, bilirubin and blood count. Change therapy for significant persistent transaminase elevation."
   ],
   "context": {
    "candida-joint": {
     "use": [
      "Candida-артрит нативного суглоба після дренування. Показана схема ECMM 2025 із переходом за чутливістю. При кандидемії паралельно потрібне системне лікування.",
      "Native joint Candida arthritis after drainage. ECMM 2025 sequence with susceptibility-guided step-down. Concurrent candidaemia requires systemic management in parallel."
     ]
    }
   }
  },
  {
   "id": "caspofungin",
   "group": "antibiotics",
   "keywords": "Cancidas Candida ехінокандин мікоз",
   "refs": [
    [
     "IDSA · Candidiasis §§ XI, 74–81",
     "https://www.idsociety.org/practice-guideline/candidiasis/"
    ],
    [
     "SmPC · Caspofungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/726/smpc"
    ],
    [
     "ECMM / ISHAM / ASM 2025 · Global guideline, appendix, tables 40–41 and figures 29, 32",
     "https://doi.org/10.1016/S1473-3099(24)00749-7"
    ],
    [
     "Cornely et al. 2025 · Supplement, joint and bone algorithms, pp. 127–136",
     "https://www.researchgate.net/profile/Rosanne-Sprute/publication/389051456_Cornely_TLID_2025_Suppl_Global_guideline_for_the_diagnosis_and_management_of_candidiasis_an_initiapdf/data/67b300ef461fb56424dcc17f/Cornely-TLID-2025-Suppl-Global-guideline-for-the-diagnosis-and-management-of-candidiasis-an-initia.pdf#page=127"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Суглоб · збережена функція печінки",
      "Joint · preserved liver function"
     ],
     "dose": [
      "70 мг в/в у 1-шу добу, далі 50 мг кожні 24 год. При масі >80 кг підтримувальна доза 70 мг кожні 24 год. Кожну дозу вводьте за 1 год. Індукція 14 діб, далі флуконазол за чутливістю.",
      "70 mg IV on day 1 then 50 mg every 24 h. For weight >80 kg maintain 70 mg every 24 h. Infuse each dose over 1 h. Induction for 14 days, then fluconazole if susceptible."
     ],
     "ref": 2,
     "protocols": [
      "candida-joint"
     ],
     "support": [
      3,
      1,
      0
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Кістка · збережена функція печінки",
      "Bone · preserved liver function"
     ],
     "dose": [
      "70 мг в/в у 1-шу добу, далі 50 мг кожні 24 год. При масі >80 кг підтримувальна доза 70 мг кожні 24 год. Кожну дозу вводьте за 1 год. Індукція 14 діб, далі флуконазол за чутливістю.",
      "70 mg IV on day 1 then 50 mg every 24 h. For weight >80 kg maintain 70 mg every 24 h. Infuse each dose over 1 h. Induction for 14 days, then fluconazole if susceptible."
     ],
     "ref": 2,
     "protocols": [
      "candida-bone"
     ],
     "support": [
      3,
      1,
      0
     ]
    }
   ],
   "name": [
    "Каспофунгін",
    "Caspofungin"
   ],
   "use": [
    "Індукційне лікування інвазивного кандидозу кісток або суглобів за чутливістю та з урахуванням функції печінки.",
    "Induction for invasive bone or joint candidiasis guided by susceptibility and liver function."
   ],
   "forms": [
    "В/в інфузія приблизно за 1 год. Не розводьте в глюкозі й не змішуйте з іншими препаратами.",
    "IV infusion over about 1 h. Avoid glucose diluents and admixture with other medications."
   ],
   "avoid": [
    "Гіперчутливість. Перевірте індуктори метаболізму, зокрема рифампіцин, і взаємодії з такролімусом та циклоспорином.",
    "Hypersensitivity. Review metabolic inducers including rifampicin, as well as tacrolimus and ciclosporin interactions."
   ],
   "organ": [
    "Ниркової корекції не потрібно. При Child–Pugh 7–9 після 70 мг у першу добу за інструкцією підтримувальна доза 35 мг кожні 24 год. При тяжкій недостатності даних мало.",
    "No renal adjustment. For Child–Pugh 7–9 the label gives 70 mg on the first day then 35 mg every 24 h. Data in severe impairment are limited."
   ],
   "watch": [
    "Контролюйте трансамінази, калій та реакції на інфузію. Щодня перевіряйте, чи виконано навантаження і коли почато підтримувальну дозу.",
    "Monitor transaminases, potassium and infusion reactions. Check loading and the first maintenance dose against the administration record."
   ],
   "context": {
    "candida-joint": {
     "use": [
      "Candida-артрит нативного суглоба після дренування. Показана схема ECMM 2025 із переходом за чутливістю. При кандидемії паралельно потрібне системне лікування.",
      "Native joint Candida arthritis after drainage. ECMM 2025 sequence with susceptibility-guided step-down. Concurrent candidaemia requires systemic management in parallel."
     ]
    }
   }
  },
  {
   "id": "anidulafungin",
   "group": "antibiotics",
   "keywords": "Ecalta Candida ехінокандин мікоз",
   "refs": [
    [
     "IDSA · Candidiasis §§ XI, 74–81",
     "https://www.idsociety.org/practice-guideline/candidiasis/"
    ],
    [
     "SmPC · Anidulafungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/14427/smpc"
    ],
    [
     "ECMM / ISHAM / ASM 2025 · Global guideline, appendix, tables 40–41 and figures 29, 32",
     "https://doi.org/10.1016/S1473-3099(24)00749-7"
    ],
    [
     "Cornely et al. 2025 · Supplement, joint and bone algorithms, pp. 127–136",
     "https://www.researchgate.net/profile/Rosanne-Sprute/publication/389051456_Cornely_TLID_2025_Suppl_Global_guideline_for_the_diagnosis_and_management_of_candidiasis_an_initiapdf/data/67b300ef461fb56424dcc17f/Cornely-TLID-2025-Suppl-Global-guideline-for-the-diagnosis-and-management-of-candidiasis-an-initia.pdf#page=127"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Суглоб · навантаження й підтримка · альтернатива IDSA 2016",
      "Joint · loading and maintenance · IDSA 2016 alternative"
     ],
     "dose": [
      "200 мг в/в у 1-шу добу, далі 100 мг кожні 24 год. Швидкість ≤1,1 мг/хв. Індукція 2 тижні, далі флуконазол за чутливістю. В алгоритмі ECMM 2025 для ехінокандинів прямі клінічні дані наведено лише для каспофунгіну й мікафунгіну.",
      "200 mg IV on day 1 then 100 mg every 24 h. Rate ≤1.1 mg/min. Induction for 2 weeks, then fluconazole if susceptible. In the ECMM 2025 pathway direct clinical evidence for echinocandins is limited to caspofungin and micafungin."
     ],
     "ref": 0,
     "protocols": [
      "candida-joint"
     ],
     "support": [
      1,
      2
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Кістка · навантаження й підтримка · альтернатива IDSA 2016",
      "Bone · loading and maintenance · IDSA 2016 alternative"
     ],
     "dose": [
      "200 мг в/в у 1-шу добу, далі 100 мг кожні 24 год. Швидкість ≤1,1 мг/хв. Індукція щонайменше 2 тижні, далі флуконазол за чутливістю. В алгоритмі ECMM 2025 для ехінокандинів прямі клінічні дані наведено лише для каспофунгіну й мікафунгіну.",
      "200 mg IV on day 1 then 100 mg every 24 h. Rate ≤1.1 mg/min. Induction for at least 2 weeks, then fluconazole if susceptible. In the ECMM 2025 pathway direct clinical evidence for echinocandins is limited to caspofungin and micafungin."
     ],
     "ref": 0,
     "protocols": [
      "candida-bone"
     ],
     "support": [
      1,
      2
     ]
    }
   ],
   "name": [
    "Анідулафунгін",
    "Anidulafungin"
   ],
   "use": [
    "В/в індукція при інвазивному кандидозі кістки чи суглоба. Перехід на азол залежить від чутливости й контролю вогнища.",
    "IV induction for invasive bone or joint candidiasis. Azole step-down depends on susceptibility and source control."
   ],
   "forms": [
    "В/в інфузія зі швидкістю ≤1,1 мг/хв. Перевірте кінцеву концентрацію та мінімальний час інфузії конкретної форми.",
    "IV infusion at ≤1.1 mg/min. Verify final concentration and minimum infusion time for the specific formulation."
   ],
   "avoid": [
    "Гіперчутливість до ехінокандинів. Уникайте форм із фруктозою при спадковій непереносимості фруктози.",
    "Echinocandin hypersensitivity. Avoid fructose-containing formulations in hereditary fructose intolerance."
   ],
   "organ": [
    "Ниркової чи печінкової корекції не потрібно. Введення не залежить від часу гемодіалізу.",
    "No renal or hepatic adjustment. Administration is independent of haemodialysis timing."
   ],
   "watch": [
    "Контролюйте трансамінази та реакції під час інфузії. При бронхоспазмі або гіпотензії зупиніть введення й оцініть анафілаксію.",
    "Monitor transaminases and infusion reactions. For bronchospasm or hypotension stop infusion and assess for anaphylaxis."
   ],
   "context": {
    "candida-joint": {
     "use": [
      "Альтернатива за IDSA 2016 після дренування. В ECMM 2025 на рисунку 29 первинні дані щодо ехінокандинів обмежені двома іншими препаратами класу.",
      "IDSA 2016 alternative following drainage. In ECMM 2025 figure 29 direct evidence for echinocandins is limited to two other agents in the class."
     ]
    }
   }
  },
  {
   "id": "ibandronate",
   "group": "bone",
   "keywords": "Bonviva Boniva ібандронова кислота vertebral fracture",
   "refs": [
    [
     "SmPC · Bonviva 150 mg §§ 4.1–4.5",
     "https://www.medicines.org.uk/emc/product/9383/smpc"
    ],
    [
     "SmPC · Bonviva 3 mg IV §§ 4.1–4.5",
     "https://www.medicines.org.uk/emc/product/9384/smpc"
    ],
    [
     "NOGG · Treatment options § 6",
     "https://www.nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Пероральна альтернатива · один день місяця",
      "Oral option · same calendar day each month"
     ],
     "dose": [
      "150 мг раз на місяць після ≥6 год нічного голодування. Запити простою водою, їжа й інші ліки через ≥60 хв. Потребу переоцінити особливо після 5 років.",
      "150 mg monthly after ≥6 h overnight fasting. Use plain water and wait ≥60 min for food or other medicines. Reassess need especially after 5 years."
     ],
     "ref": 0,
     "protocols": [
      "spine-fragility"
     ]
    },
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "В/в альтернатива · без паралельних таблеток",
      "IV option · no concurrent tablets"
     ],
     "dose": [
      "3 мг в/в за 15–30 секунд кожні 3 місяці. Перевіряйте ниркову функцію та кальцій. Періодично переглядайте доцільність, особливо після 5 років.",
      "3 mg IV over 15–30 seconds every 3 months. Check renal function and calcium. Reassess periodically, especially after 5 years."
     ],
     "ref": 1,
     "protocols": [
      "spine-fragility"
     ]
    }
   ],
   "name": [
    "Ібандронат",
    "Ibandronate"
   ],
   "use": [
    "Постменопаузальний остеопороз із переважним ризиком перелому хребця. Зниження ризику перелому стегна не доведене.",
    "Postmenopausal osteoporosis with predominantly vertebral risk. Hip fracture risk reduction is unproven."
   ],
   "forms": [
    "Таблетка 150 мг або заповнений шприц 3 мг для в/в введення. Обрати одну форму.",
    "150 mg tablet or 3 mg prefilled IV syringe. Select one formulation."
   ],
   "avoid": [
    "Гіпокальціємія або гіперчутливість. Таблетки протипоказані при сповільненні проходження стравоходом або неможливості зберігати вертикальне положення 60 хв.",
    "Hypocalcaemia or hypersensitivity. Oral use is contraindicated with delayed oesophageal emptying or inability to remain upright for 60 min."
   ],
   "organ": [
    "Не рекомендовано при CrCl <30 мл/хв. Для в/в форми також при креатиніні >200 мкмоль/л. Печінкової корекції не потрібно.",
    "Not recommended at CrCl <30 mL/min. IV use is also discouraged with creatinine >200 micromol/L. No liver adjustment."
   ],
   "watch": [
    "До лікування скоригуйте дефіцит кальцію й вітаміну D, оцініть стан ротової порожнини. При дисфагії припиніть таблетки. Новий біль у стегні потребує виключення атипового перелому.",
    "Correct calcium and vitamin D deficits and assess oral health first. Stop tablets for dysphagia. New thigh pain warrants exclusion of atypical fracture."
   ]
  },
  {
   "id": "raloxifene",
   "group": "bone",
   "keywords": "Evista SERM vertebral VTE естроген",
   "refs": [
    [
     "SmPC · Raloxifene 60 mg §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/10406/smpc"
    ],
    [
     "NOGG · Treatment options § 6",
     "https://www.nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "PO",
     "for": [
      "Повністю мобільна хвора · низький ризик ВТЕ",
      "Fully mobile · low VTE risk"
     ],
     "dose": [
      "60 мг перорально раз на добу тривало. Перегляньте при кожній зміні мобільности. Припиніть за 3 доби до планової тривалої іммобілізації.",
      "60 mg orally once daily long term. Reassess whenever mobility changes. Stop 3 days before planned prolonged immobilisation."
     ],
     "ref": 0,
     "protocols": [
      "spine-fragility"
     ],
     "support": [
      1
     ]
    }
   ],
   "name": [
    "Ралоксифен",
    "Raloxifene"
   ],
   "use": [
    "Профілактика переломів хребців після менопаузи за низького тромботичного ризику. Захист стегна не доведений.",
    "Postmenopausal vertebral fracture prevention with low thrombotic risk. Hip protection is unproven."
   ],
   "forms": [
    "Таблетки 60 мг, незалежно від їди.",
    "60 mg tablets, with or without food."
   ],
   "avoid": [
    "Протипоказаний при ВТЕ тепер або в анамнезі, нез’ясованій матковій кровотечі, ознаках раку ендометрія або збереженій фертильності. Оцініть ризик інсульту.",
    "Contraindicated with current or prior VTE, unexplained uterine bleeding, signs of endometrial cancer or childbearing potential. Assess stroke risk."
   ],
   "organ": [
    "Протипоказані тяжка ниркова й будь-яка печінкова недостатність, зокрема холестаз. При легкій і помірній нирковій дисфункції потрібна обережність.",
    "Contraindicated in severe renal impairment and any hepatic impairment including cholestasis. Exercise caution with mild to moderate renal dysfunction."
   ],
   "watch": [
    "При новій травмі з тривалою нерухомістю припиніть одразу. При плановій іммобілізації припиніть за 3 доби. Відновлення лише після усунення причини й повної мобілізації.",
    "Stop promptly after injury causing prolonged immobility. Stop 3 days before planned immobilisation. Resume only after the cause resolves and full mobility returns."
   ]
  },
  {
   "id": "abaloparatide",
   "group": "bone",
   "keywords": "Eladynos Tymlos PTHrP anabolic анаболічна терапія",
   "refs": [
    [
     "SmPC · Eladynos 80 µg §§ 4.1–4.5",
     "https://www.medicines.org.uk/emc/product/100022/smpc"
    ],
    [
     "NOGG · Treatment options § 6",
     "https://www.nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "SC",
     "for": [
      "Дуже високий ризик · Eladynos",
      "Very high risk · Eladynos"
     ],
     "dose": [
      "80 мкг підшкірно кожні 24 год, не довше 18 місяців загалом. Після останньої ін’єкції без затримки перейдіть на антирезорбтивну терапію.",
      "80 micrograms SC every 24 h for a maximum of 18 months in total. Follow the last injection without delay with antiresorptive therapy."
     ],
     "ref": 0,
     "protocols": [
      "spine-fragility"
     ],
     "support": [
      1
     ]
    }
   ],
   "name": [
    "Абалопаратид",
    "Abaloparatide"
   ],
   "use": [
    "Анаболічна терапія при дуже високому постменопаузальному ризику переломів, особливо множинних переломах хребців. Режим Eladynos за британською інструкцією.",
    "Anabolic option for very high postmenopausal fracture risk, particularly multiple vertebral fractures. UK Eladynos schedule."
   ],
   "forms": [
    "Шприц-ручка. Підшкірно в нижню частину живота з ротацією місця ін’єкції. Перші введення з можливістю сісти або лягти.",
    "Pen. Inject subcutaneously into the lower abdomen, rotating sites. Give initial doses where sitting or lying down is possible."
   ],
   "avoid": [
    "Гіперкальціємія, нез’ясоване підвищення лужної фосфатази, променева терапія скелета, рак кістки чи метастази, вагітність або лактація. Виключіть підвищений ризик остеосаркоми.",
    "Hypercalcaemia, unexplained alkaline phosphatase elevation, skeletal irradiation, bone malignancy or metastases, pregnancy or lactation. Exclude increased osteosarcoma risk."
   ],
   "organ": [
    "Тяжка ниркова недостатність протипоказана. Легка чи помірна не потребує зміни дози. Спеціальних досліджень при печінковій дисфункції немає.",
    "Severe renal impairment is a contraindication. No dose change in mild or moderate impairment. No dedicated hepatic impairment studies."
   ],
   "watch": [
    "Оцініть серцево-судинний статус, артеріальний тиск, кальцій і ризик нефролітіазу. Після перших ін’єкцій стежте за ортостазом і тахікардією.",
    "Assess cardiovascular status, blood pressure, calcium and stone risk. Monitor orthostatic symptoms and tachycardia after initial injections."
   ]
  },
  {
   "id": "liposomal-amb",
   "group": "antibiotics",
   "keywords": "L-AMB AmBisome amphotericin liposomal Candida амфотерицин ліпосомальний",
   "refs": [
    [
     "ECMM / ISHAM / ASM 2025 · Global guideline, appendix, tables 40–41 and figures 29, 32",
     "https://doi.org/10.1016/S1473-3099(24)00749-7"
    ],
    [
     "DailyMed · AmBisome, administration, incompatibilities and monitoring",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f7be6506-4d20-401e-a0ff-02ad7c33158a"
    ],
    [
     "Cornely et al. 2025 · Supplement, joint and bone algorithms, pp. 127–136",
     "https://www.researchgate.net/profile/Rosanne-Sprute/publication/389051456_Cornely_TLID_2025_Suppl_Global_guideline_for_the_diagnosis_and_management_of_candidiasis_an_initiapdf/data/67b300ef461fb56424dcc17f/Cornely-TLID-2025-Suppl-Global-guideline-for-the-diagnosis-and-management-of-candidiasis-an-initia.pdf#page=127"
    ]
   ],
   "doses": [
    {
     "age": "adult",
     "route": "IV",
     "for": [
      "Кістка · індукція AmBisome за ECMM, рис. 32",
      "Bone · AmBisome induction per ECMM, fig. 32"
     ],
     "dose": [
      "3 мг/кг в/в кожні 24 год за приблизно 120 хв упродовж 4 тижнів. За чутливости та клінічної відповіді перейдіть на пероральний флуконазол. Загальний курс 6–12 місяців, включно з індукцією.",
      "3 mg/kg IV every 24 h over approximately 120 min for 4 weeks. With susceptibility and clinical response switch to oral fluconazole. Total treatment 6–12 months including induction."
     ],
     "ref": 0,
     "protocols": [
      "candida-bone"
     ],
     "specialistSchedule": true,
     "support": [
      1,
      2
     ]
    }
   ],
   "name": [
    "Амфотерицин B ліпосомальний",
    "Liposomal amphotericin B"
   ],
   "use": [
    "Альтернатива для індукції при Candida-остеомієліті за ECMM 2025. Перед переходом на азол потрібне підтвердження чутливости.",
    "Induction option for Candida osteomyelitis under ECMM 2025. Confirm susceptibility before step-down to an azole."
   ],
   "forms": [
    "Лише AmBisome. Відновити стерильною водою для ін’єкцій без консерванта, розвести у 5% глюкозі за інструкцією. Не використовуйте NaCl для приготування або промивання цієї лінії перед інфузією.",
    "AmBisome only. Reconstitute with preservative-free sterile water for injection and dilute in 5% dextrose per label. Do not use saline for preparation or pre-infusion line flushing."
   ],
   "avoid": [
    "Не замінюйте на дезоксихолат чи ліпідний комплекс у тій самій дозі. Звірте назву форми на флаконі. Перевірте анафілаксію в анамнезі й супутні нефротоксичні препарати.",
    "Do not substitute deoxycholate or lipid complex at this dose. Verify the formulation on the vial. Check for prior anaphylaxis and concomitant nephrotoxins."
   ],
   "organ": [
    "Контролюйте діурез, креатинін і печінкові проби. При наростанні азотемії чи значній втраті електролітів перегляньте наступне введення та вибір препарату.",
    "Monitor urine output, creatinine and hepatic indices. Reconsider the next infusion and agent selection with progressive azotaemia or major electrolyte loss."
   ],
   "watch": [
    "Перевірте K⁺, Mg²⁺, функцію нирок і гемограму до початку й серійно під час курсу. При гострій тяжкій реакції на інфузію негайно припиніть введення та оцініть анафілаксію.",
    "Check K⁺, Mg²⁺, renal function and blood count at baseline and serially. Stop immediately for a severe acute infusion reaction and assess for anaphylaxis."
   ]
  }
 ],
 "protocols": [
  {
   "id": "open-fracture",
   "title": [
    "Відкритий перелом · антибіотикопрофілактика",
    "Open fracture · antibiotic prophylaxis"
   ],
   "scope": [
    "Відкритий перелом кінцівки без клінічних ознак інфекції. Вибір схеми за віком, ступенем ушкодження за Gustilo–Anderson і характером контамінації. Педіатричний алгоритм у кроці 4.",
    "Open limb fracture without clinical infection. Select prophylaxis by age, Gustilo–Anderson grade and contamination. Paediatric pathway in step 4."
   ],
   "steps": [
    [
     "Негайно розпочніть в/в антибіотикопрофілактику, цільовий інтервал від травми до першої дози — до 1 год. Задокументуйте обидва моменти. Візуалізація й остаточна класифікація перелому не мають затримувати введення.",
     "Start IV antibiotic prophylaxis immediately, aiming for the first dose within 1 hour of injury. Document both times. Imaging and definitive fracture grading must not delay administration."
    ],
    [
     "Дорослі. Gustilo I–II без особливого забруднення. За нормальної функції нирок і маси тіла <120 кг один із варіантів — цефазолін 2 г в/в кожні 8 год упродовж 24 год. При тяжкій алергії на цефалоспорини оцініть можливість застосування кліндаміцину.",
     "Adults. Gustilo I–II without special contamination. One option with normal renal function and weight <120 kg is cefazolin 2 g IV every 8 hours for 24 hours. For severe cephalosporin allergy, assess suitability of clindamycin."
    ],
    [
     "Дорослі, IIIA–IIIC. AAST радить охопити грамнегативні бактерії, SIS не радить рутинно розширювати спектр. Без грубого забруднення один із варіантів за протоколом Nebraska Medicine — цефтріаксон. У разі контакту із землею, гноєм тварин чи водою потрібен окремий вибір за локальним протоколом.",
     "Adults, IIIA–IIIC. AAST advises Gram-negative coverage, SIS advises against routine broadening. Without gross contamination ceftriaxone is one Nebraska Medicine option. Soil, manure or water exposure needs a separate choice under local guidance."
    ],
    [
     "Діти, I–II. За протоколом Children’s Minnesota без зовнішнього забруднення застосовують цефазолін, із забрудненням — піперацилін/тазобактам. Дози у відповідних картках. Для типу III, тяжкої алергії або ризику MRSA негайно узгодьте схему з дитячою травматологічною командою.",
     "Children, I–II. Children’s Minnesota uses cefazolin without external contamination and piperacillin/tazobactam with contamination. See the corresponding dose cards. For type III, severe allergy or MRSA risk, coordinate immediately with the paediatric trauma team."
    ],
    [
     "Оцініть показання до профілактики правця. Задокументуйте дистальну перфузію, чутливість і рухи до та після шинування. Ішемія, компартмент-синдром чи масивне забруднення — показання до негайної операції.",
     "Assess tetanus prophylaxis. Document distal perfusion, sensation and motor function before and after splinting. Ischaemia, compartment syndrome or gross contamination mandates immediate surgery."
    ],
    [
     "Перед операцією звірте час попередніх доз. У дорослих стандартна профілактика за AAST триває 24 год. Дотримуйтеся одного протоколу, не поєднуйте тривалість із різних схем. При підозрі на інфекцію перейдіть до діагностики й лікування.",
     "Reconcile doses before surgery. Routine adult AAST prophylaxis lasts 24 h. Follow one protocol throughout. Do not combine durations from different pathways. Suspected infection requires diagnostic sampling and treatment."
    ]
   ],
   "alert": [
    "Якщо немає умов для хірургічної обробки й закриття дефекту, розпочніть переведення одразу після первинної стабілізації. Введіть першу дозу до транспортування.",
    "If debridement and coverage are unavailable, arrange transfer immediately after initial stabilisation. Give the first dose before transport."
   ],
   "drugs": [
    "cefazolin",
    "clindamycin",
    "ceftriaxone",
    "piperacillin-tazobactam",
    "tetanus-vaccine",
    "tetanus-immunoglobulin"
   ],
   "refs": [
    [
     "AAST 2024 · Antibiotic prophylaxis in injury, extremity fractures",
     "https://tsaco.bmj.com/content/9/1/e001304"
    ],
    [
     "SIS 2022 · Open extremity fractures",
     "https://pubmed.ncbi.nlm.nih.gov/36350736/"
    ],
    [
     "BOAST 4 · Open fractures",
     "https://www.boa.ac.uk/resource/boast-4-pdf.html"
    ],
    [
     "Nebraska Medicine · Open fractures I–III",
     "https://www.unmc.edu/intmed/_documents/id/asp/surgical-antibiotic-prophylaxis-in-open-fractures-guideline.pdf"
    ],
    [
     "Children’s Minnesota · Open fracture prophylaxis, p. 1",
     "https://www.childrensmn.org/references/CDS/recommendations-for-open-fracture-antibiotic-prophylaxis.pdf"
    ]
   ]
  },
  {
   "id": "surgical-prophylaxis",
   "title": [
    "Антибіотикопрофілактика перед розрізом",
    "Antibiotics before incision"
   ],
   "scope": [
    "Дорослі. Чистий остеосинтез або ендопротезування без активної інфекції.",
    "Adults undergoing clean fixation or joint replacement without active infection."
   ],
   "steps": [
    [
     "До індукції перевірте масу тіла, препарат і тип попередньої алергічної реакції, носійство MRSA, час останньої дози антибіотика. Для стандартної профілактики цефазоліном розрахуйте дозу за масою.",
     "Before induction document body weight, the culprit drug and allergy phenotype, MRSA carriage and time of the last antibiotic dose. Select the prophylactic cefazolin dose by weight."
    ],
    [
     "Розпочніть введення цефазоліну протягом останніх 60 хв до розрізу. Завершіть інфузію до роздування турнікета. Якщо показаний ванкоміцин, його введення можна почати за 120 хв.",
     "Start cefazolin within 60 minutes before incision. Finish the infusion before tourniquet inflation. If vancomycin is indicated, it may start 120 minutes before incision."
    ],
    [
     "За нормальної функції нирок повторіть цефазолін через 4 год від початкового введення, якщо операція триває. При крововтраті понад 1500 мл оцініть потребу в додатковій дозі раніше.",
     "With normal renal function, repeat cefazolin 4 hours after the initial dose if surgery continues. Reassess earlier if blood loss exceeds 1500 mL."
    ],
    [
     "За SHEA припиніть профілактику після закриття розрізу, зокрема за наявности дренажу. Зафіксуйте час останньої інтраопераційної дози.",
     "Under SHEA guidance stop prophylaxis at incisional closure, including when a drain remains. Document the last intraoperative dose time."
    ]
   ],
   "alert": [
    "При гної або підозрі на інфекцію навколо імплантату потрібні глибокі зразки й окремий план лікування.",
    "Pus or suspected implant infection requires deep sampling and a separate treatment plan."
   ],
   "drugs": [
    "cefazolin",
    "clindamycin",
    "vancomycin"
   ],
   "refs": [
    [
     "NICE NG125 · Surgical site infection, 1.2",
     "https://www.nice.org.uk/guidance/ng125/chapter/Recommendations"
    ],
    [
     "SHEA 2022 update · SSI prevention, section 4",
     "https://www.cambridge.org/core/journals/infection-control-and-hospital-epidemiology/article/strategies-to-prevent-surgical-site-infections-in-acutecare-hospitals-2022-update/2F824B9ADD6066B29F89C8A2A127A9DC"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "osteomyelitis",
   "title": [
    "Остеомієліт без імплантата · біопсія й антибіотикотерапія",
    "Native bone osteomyelitis · biopsy and antimicrobial therapy"
   ],
   "scope": [
    "Дорослі без імплантатів. Окрема гілка для бактеріального остеомієліту хребта.",
    "Adults without implants. A distinct pathway for native bacterial vertebral osteomyelitis."
   ],
   "steps": [
    [
     "Оцініть сепсис, абсцес і некроз кістки. При болю в спині перевірте силу, чутливість і функцію тазових органів. При підозрі на ураження хребта призначте термінову МРТ.",
     "Assess sepsis, abscess and bone necrosis. With back pain, check motor, sensory and sphincter function. Arrange urgent MRI for suspected spinal involvement."
    ],
    [
     "Візьміть 2 комплекти посівів крові, визначте СРБ і ШОЕ. У стабільного пацієнта з невідомим збудником організуйте біопсію кістки для посіву й гістології до лікування.",
     "Obtain 2 sets of blood cultures, CRP and ESR. For a stable patient with an unknown pathogen, arrange bone sampling for culture and histology before treatment."
    ],
    [
     "За сепсису або прогресування неврологічного дефіциту негайно почніть емпіричну в/в терапію. При ураженні хребта охопіть MRSA, стрептококи й грамнегативні палички. Прогресування дефіциту потребує екстреної оцінки показань до декомпресії та стабілізації хребта.",
     "Start empiric IV antibiotics immediately for sepsis or progressive neurological deficit. In spinal infection cover MRSA, streptococci and Gram-negative bacilli. A progressive deficit requires emergency assessment for decompression and spinal stabilisation."
    ],
    [
     "Дренуйте абсцес за показаннями, видаліть секвестри. Після ідентифікації збудника звузьте спектр. Для більшості бактеріальних інфекцій хребта курс становить 6 тижнів в/в або перорально препаратом із високою біодоступністю.",
     "Drain abscesses when indicated and remove sequestra. Narrow once the pathogen is known. Most bacterial vertebral infections require 6 weeks of IV or highly bioavailable oral treatment."
    ]
   ],
   "alert": [
    "При ураженні хребта оцініть неврологічний статус, біль і динаміку СРБ або ШОЕ приблизно через 4 тижні лікування. При прогресуванні дефіциту — негайна повторна МРТ і декомпресія за показаннями. За підозри на туберкульоз або бруцельоз потрібні специфічні дослідження й окремі схеми.",
    "For vertebral infection review neurological status, pain and CRP or ESR trends at about 4 weeks of treatment. Progressive deficits require immediate reassessment with MRI and decompression as indicated. Suspected tuberculosis or brucellosis requires pathogen-specific tests and treatment."
   ],
   "drugs": [
    "vancomycin",
    "cefepime",
    "cefazolin"
   ],
   "refs": [
    [
     "IDSA · Native vertebral osteomyelitis in adults",
     "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/"
    ],
    [
     "Musculoskeletal infections in the emergency department",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6214631/"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "fri",
   "title": [
    "Інфекція після остеосинтезу · тактика при FRI",
    "Fracture-related infection · fixation strategy"
   ],
   "scope": [
    "Дорослі після остеосинтезу. Вибір між хірургічною обробкою зі збереженням фіксатора, його заміною до зрощення або видаленням після консолідації.",
    "Adults after fracture fixation. Select debridement with implant retention, exchange before union or removal after union."
   ],
   "steps": [
    [
     "Нориця, що сполучається з кісткою або імплантатом, чи гній у ділянці перелому підтверджують FRI. Оцініть консолідацію, стабільність фіксації та можливість закриття дефекту. За сепсису негайно візьміть гемокультури й розпочніть антибіотикотерапію.",
     "A sinus communicating with bone or implant, or pus at the fracture site, confirms FRI. Assess union, fixation stability and soft-tissue coverage. In sepsis obtain urgent blood cultures and start antibiotics immediately."
    ],
    [
     "Якщо стан стабільний, на початку операції до антибіотиків візьміть 5 окремих глибоких зразків різними інструментами. Надішліть матеріал на посів і гістологію.",
     "If stable, take 5 separate deep samples with different instruments at the start of surgery before antibiotics. Send material for culture and histology."
    ],
    [
     "Видаліть нежиттєздатні тканини. Після забору матеріалу введіть глікопептид і препарат проти грамнегативних паличок з урахуванням місцевої резистентності. Звузьте спектр за результатами.",
     "Debride nonviable tissue. After sampling start a glycopeptide plus Gram-negative cover adapted to local resistance. Narrow to culture results."
    ],
    [
     "Після зрощення й повного видалення фіксатора орієнтовний курс — 6 тижнів від видалення. Якщо стабільний імплантат залишено й можлива активна проти біоплівки схема, орієнтир — 12 тижнів.",
     "After union and complete hardware removal, consensus suggests 6 weeks from removal. If stable hardware is retained and biofilm-active therapy is feasible, the suggested course is 12 weeks."
    ],
    [
     "При чутливому стафілококу й залишеному імплантаті додавайте рифампіцин до іншого активного засобу після санації, герметизації рани та видалення дренажів. Перевірте взаємодії.",
     "For susceptible staphylococci with retained hardware, add rifampicin to another active drug after debridement, wound sealing and drain removal. Check interactions."
    ]
   ],
   "alert": [
    "За нестабільної фіксації чи неприйнятної репозиції відновіть стабільність шляхом ревізійного остеосинтезу. Якщо активна проти біоплівки схема недоступна, оцініть заміну імплантата. Супресія до зрощення можлива лише за реальної перспективи консолідації.",
    "Unstable fixation or unacceptable reduction requires revision to restore stability. If biofilm-active therapy is unavailable, assess implant exchange. Suppression until union is an option only when fracture healing is achievable."
   ],
   "drugs": [
    "vancomycin",
    "cefepime",
    "rifampicin",
    "ciprofloxacin"
   ],
   "refs": [
    [
     "FRI Consensus Group · General treatment principles",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7351827/"
    ],
    [
     "FRI Consensus Group · Systemic antimicrobial therapy",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6903362/"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "pji",
   "title": [
    "Гостра перипротезна інфекція · PJI",
    "Acute periprosthetic joint infection · PJI"
   ],
   "scope": [
    "Болючий або набряклий суглоб після ендопротезування в дорослого.",
    "Painful or swollen joint after arthroplasty in an adult."
   ],
   "steps": [
    [
     "Уточніть дату імплантації, тривалість симптомів, стан рани й останні антибіотики. Призначте загальний аналіз крові, СРБ, креатинін і рентгенографію.",
     "Document implantation date, symptom duration, wound condition and recent antibiotics. Obtain blood count, CRP, creatinine and radiographs."
    ],
    [
     "За сепсису одночасно розпочніть реанімацію, візьміть гемокультури й введіть емпіричні в/в антибіотики без затримки. Забезпечте невідкладне дренування. Орієнтир BOASt для пацієнта з гострою декомпенсацією — операція в межах 6 год, щойно її можна безпечно виконати.",
     "In sepsis initiate resuscitation, obtain blood cultures and administer empiric IV antibiotics without delay. Arrange emergency drainage. In an acutely unwell patient BOASt targets surgery as soon as safe, within 6 hours unless precluded by specific factors."
    ],
    [
     "За відсутности сепсису отримайте аспірат і глибокі зразки до початку антибіотикотерапії. Під час ревізії візьміть 5 окремих тканинних зразків на посів різними стерильними інструментами. За сумнівного діягнозу гострої PJI додайте 2 зразки для гістології.",
     "In the absence of sepsis obtain aspirate and appropriate deep specimens before starting antibiotics. At revision take 5 tissue cultures with separate sterile instruments. If acute PJI remains uncertain, add 2 specimens for histology."
    ],
    [
     "За стабільних компонентів і відсутности нориці розгляньте DAIR — хірургічну обробку з антибіотикотерапією та збереженням імплантата — при тривалості симптомів <3 тижнів або в межах 30 діб після імплантації. Розхитування компонента потребує ревізійної стратегії.",
     "With a well-fixed prosthesis and no sinus, consider debridement, antibiotics and implant retention (DAIR) for symptoms lasting <3 weeks or within 30 days of implantation. Component loosening requires a revision strategy."
    ],
    [
     "Після посівів підберіть лікування відповідно до збудника та операції. При збереженні протеза і чутливому стафілококу узгодьте комбінацію з рифампіцином. Не призначайте його окремо.",
     "Use cultures and surgical strategy to direct treatment. With retention and susceptible staphylococci, discuss a rifampicin combination. Never use it alone."
    ]
   ],
   "alert": [
    "Нормальний СРБ не виключає PJI, особливо при імуносупресії. Уникайте пробного курсу антибіотика до забору матеріалу в стабільного пацієнта.",
    "Normal CRP cannot exclude PJI, especially with immunosuppression. Avoid trial antibiotics before sampling in a stable patient."
   ],
   "drugs": [
    "cefazolin",
    "vancomycin",
    "rifampicin"
   ],
   "refs": [
    [
     "BOAST 2024 · Acute periprosthetic joint infection",
     "https://www.boa.ac.uk/resource/boast-acute-management-of-peri-prosthetic-joint-infection.html"
    ],
    [
     "IDSA · Prosthetic joint infection, recommendations 18–23",
     "https://www.idsociety.org/globalassets/idsa/practice-guidelines/diagnosis-and-management-of-prosthetic-joint-infection-clinical-practice-guidelines-by-the-infectious-diseases-society-of-america.pdf"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "septic-joint",
   "title": [
    "Септичний артрит нативного суглоба",
    "Septic arthritis of a native joint"
   ],
   "scope": [
    "Дорослі з підозрою на гострий бактеріальний артрит без протеза.",
    "Adults with suspected acute bacterial arthritis of a native joint."
   ],
   "steps": [
    [
     "Негайно аспіруйте суглоб. Пріоритети при малому об’ємі — посів, кількість лейкоцитів із формулою, кристали. Замовте забарвлення за Грамом і посіви крові при гарячці чи підозрі на бактеріємію.",
     "Aspirate promptly. With scant fluid prioritise culture, cell count with differential, then crystals. Request Gram stain and take blood cultures if febrile or bacteraemia is suspected."
    ],
    [
     "Після забору матеріалу розпочніть в/в антибіотикотерапію. За сепсису не відкладайте введення заради пункції. Для великого суглоба плануйте термінову артроскопічну санацію. За виражених спайок або деструкції хряща чи кістки розгляньте артротомію.",
     "Start IV antibiotics after sampling. In sepsis do not delay treatment for aspiration. Plan urgent arthroscopic lavage of a large joint. Consider arthrotomy for extensive adhesions or cartilage or bone destruction."
    ],
    [
     "За негативної мікроскопії без факторів резистентності SANJO пропонує цефазолін із цефтріаксоном або амоксицилін/клавуланат. При ризику MRSA чи стійких грамнегативних бактерій адаптуйте схему.",
     "With a negative Gram stain and no resistance risk, SANJO suggests cefazolin plus ceftriaxone or amoxicillin/clavulanate. Adapt for MRSA or resistant Gram-negative risk."
    ],
    [
     "Звузьте спектр за посівом. За клінічного поліпшення й зниження СРБ після 1–2 тижнів в/в терапії розгляньте перехід на активний пероральний препарат ще на 2–4 тижні. Доказовість цих строків обмежена.",
     "Narrow to culture. If symptoms and CRP improve after 1–2 weeks IV, consider an active oral agent for another 2–4 weeks. Evidence for these intervals is limited."
    ]
   ],
   "alert": [
    "Кристали не виключають інфекції. При посиленні болю, виділеннях або повторному зростанні СРБ оцініть потребу в повторній санації. Розпочніть мобілізацію суглоба після контролю інфекції, видалення дренажів і закриття рани.",
    "Crystals do not exclude infection. Worsening pain, drainage or rising CRP warrants reassessment for repeat debridement. Start joint mobilisation once infection is controlled, drains are removed and the wound is closed."
   ],
   "drugs": [
    "cefazolin",
    "vancomycin"
   ],
   "refs": [
    [
     "EBJIS · SANJO 2023, recommendations 12–13",
     "https://jbji.copernicus.org/articles/8/29/2023/"
    ]
   ],
   "minMonths": 216,
   "keywords": "гарячий суглоб набряк гарячка біль при русі hot swollen joint fever"
  },
  {
   "id": "nsti",
   "title": [
    "Некротизувальна інфекція м’яких тканин",
    "Necrotising soft-tissue infection"
   ],
   "scope": [
    "Дорослі. Швидке поширення набряку чи непропорційний біль, особливо із системною токсичністю.",
    "Adults. Rapidly progressive swelling or disproportionate pain, especially with systemic toxicity."
   ],
   "steps": [
    [
     "Активуйте невідкладну хірургічну ревізію. Паралельно з підготовкою операційної розпочніть гемодинамічну ресусцитацію, візьміть гемокультури та введіть емпіричні антибіотики.",
     "Activate emergency surgical exploration. While theatre is prepared, begin haemodynamic resuscitation, obtain blood cultures and administer empiric antibiotics."
    ],
    [
     "Введіть в/в ванкоміцин або лінезолід разом із піперациліном/тазобактамом або меропенемом. Урахуйте алергію, функцію нирок і локальну чутливість.",
     "Give IV vancomycin or linezolid plus piperacillin/tazobactam or meropenem. Account for allergies, renal function and local susceptibility."
    ],
    [
     "Виконайте невідкладну ревізію та висічення некрозу, візьміть глибокі тканини на посів. Заплануйте повторну ревізію через 24–36 год або раніше при погіршенні. Повторюйте ревізії щодня, доки не залишиться тканин, що потребують висічення.",
     "Explore and excise necrotic tissue immediately and collect deep cultures. Plan another exploration in 24–36 hours or sooner if deteriorating. Repeat exploration daily until no further debridement is required."
    ],
    [
     "При підтвердженні стрептокока групи A перейдіть на пеніцилін G із кліндаміцином. За інших збудників звузьте спектр відповідно до посівів.",
     "For confirmed group A streptococcus switch to penicillin G plus clindamycin. Otherwise narrow to cultures."
    ]
   ],
   "alert": [
    "Не відкладайте операцію до КТ або отримання результату LRINEC. Антибіотики без видалення некрозу не забезпечують контролю джерела.",
    "Do not wait for CT or an LRINEC score to operate. Antibiotics alone cannot control a necrotic focus."
   ],
   "drugs": [
    "vancomycin",
    "linezolid",
    "clindamycin"
   ],
   "refs": [
    [
     "IDSA · Skin and soft tissue infections, VIII",
     "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "multimodal-analgesia",
   "title": [
    "Знеболення після операції · мультимодальна аналгезія",
    "Multimodal postoperative analgesia"
   ],
   "scope": [
    "Дорослі після ортопедичної операції. Критерії ефекту — контроль болю в спокої та під час мобілізації зі збереженою вентиляцією і без надмірної седації.",
    "Adults after orthopaedic surgery. Assess pain at rest and during mobilisation alongside ventilation and sedation level."
   ],
   "steps": [
    [
     "Оцініть біль у спокої та під час руху. Уточніть звичні опіоїди, функцію нирок і печінки, виразки, антикоагулянти й останні дози в операційній.",
     "Assess pain at rest and on movement. Review baseline opioids, renal and liver function, ulcer history, anticoagulants and the last theatre doses."
    ],
    [
     "Призначте парацетамол перорально за відсутності протипоказань. Порахуйте добову кількість з усіх комбінованих препаратів. В/в шлях залиште для тих, хто не може приймати препарат перорально.",
     "Use oral paracetamol if appropriate. Count the daily total from all combination products. Reserve IV dosing for patients unable to take it orally."
    ],
    [
     "Розгляньте короткий курс ібупрофену, якщо немає ниркового чи геморагічного ризику. Уникайте НПЗП при переломі проксимального відділу стегна та в літніх або ослаблених пацієнтів із переломом.",
     "Consider a short course of ibuprofen if renal and bleeding risks permit. Avoid NSAIDs for hip fractures and in frail or older patients with fractures."
    ],
    [
     "При помірному чи сильному болю титруйте опіоїд негайного вивільнення до функціональної мети. До повторної дози оцініть частоту дихання й рівень седації. При гіповентиляції припиніть опіоїд і відновіть вентиляцію. Щодня переглядайте потребу в опіоїді.",
     "For moderate or severe pain titrate an immediate-release opioid to the functional target. Assess respiratory rate and sedation before redosing. Withhold opioids and support ventilation for hypoventilation. Review opioid requirements daily."
    ]
   ],
   "alert": [
    "Раптове посилення болю, особливо при пасивному розтягненні, потребує термінового огляду кінцівки й виключення компартмент-синдрому.",
    "Sudden worsening, especially pain on passive stretch, requires urgent limb examination for compartment syndrome."
   ],
   "drugs": [
    "paracetamol",
    "ibuprofen",
    "morphine",
    "oxycodone",
    "naloxone"
   ],
   "refs": [
    [
     "NICE NG180 · Perioperative care, postoperative pain",
     "https://www.nice.org.uk/guidance/ng180/chapter/Recommendations"
    ],
    [
     "NICE NG38 · Fractures, 1.1",
     "https://www.nice.org.uk/guidance/ng38/chapter/recommendations"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "vte",
   "title": [
    "Тромбопрофілактика · травма й ендопротезування",
    "VTE prevention · trauma and arthroplasty"
   ],
   "scope": [
    "Дорослі. Варіанти NICE для профілактики за умови переважання ризику тромбозу над ризиком кровотечі.",
    "Adults. NICE prevention options when VTE risk outweighs bleeding risk."
   ],
   "steps": [
    [
     "При госпіталізації та зміні стану оцініть ризики ВТЕ й кровотечі, функцію нирок, тромбоцити та анамнез гепарин-індукованої тромбоцитопенії. Погодьте час введення з анестезіологом при нейроаксіальній блокаді.",
     "At admission and after clinical changes assess VTE and bleeding risks, kidney function, platelets and prior heparin-induced thrombocytopenia. Coordinate neuraxial timing with anaesthesia."
    ],
    [
     "Низькоенергетичний перелом таза або проксимального відділу стегнової кістки. Один із варіантів — низькомолекулярний гепарин (НМГ) через 6–12 год після операції за надійного гемостазу, курс один місяць. За протипоказань розгляньте переміжну пневмокомпресію.",
     "Fragility fracture of the pelvis or proximal femur. One option is low molecular weight heparin (LMWH) starting 6–12 hours after surgery once haemostasis is secure, for one month. Consider intermittent pneumatic compression if drugs are contraindicated."
    ],
    [
     "Планове ендопротезування. Варіант із НМГ та протиемболічними панчохами до виписки передбачає 28 днів НМГ після заміни кульшового суглоба або 14 днів після заміни колінного суглоба.",
     "Elective arthroplasty. The LMWH option with anti-embolism stockings until discharge uses 28 days of LMWH after hip replacement or 14 days after knee replacement."
    ],
    [
     "При іммобілізації нижньої кінцівки розгляньте НМГ або фондапаринукс індивідуально. Якщо іммобілізація триває понад 42 дні, розгляньте припинення профілактики.",
     "For lower-limb immobilisation consider LMWH or fondaparinux individually. If immobilisation exceeds 42 days, consider stopping prophylaxis."
    ]
   ],
   "alert": [
    "При підозрі на ТГВ чи ТЕЛА негайно перейдіть до діягностичного алгоритму. Профілактичні дози не забезпечують лікувальної антикоагуляції. Для профілактики оберіть повну схему з одного джерела, звіривши показання, дозу та тривалість. Строки NICE можуть відрізнятися від інструкцій окремих препаратів.",
    "Suspected DVT or PE requires immediate diagnostic assessment. Prophylactic dosing does not provide therapeutic anticoagulation. Use one complete prevention regimen with its matching indication, dose and duration. NICE durations may differ from individual product labels."
   ],
   "drugs": [
    "enoxaparin",
    "dalteparin",
    "fondaparinux",
    "rivaroxaban",
    "apixaban"
   ],
   "refs": [
    [
     "NICE NG89 · Orthopaedic surgery, 1.11",
     "https://www.nice.org.uk/guidance/ng89/chapter/Recommendations"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "haemorrhage",
   "title": [
    "Масивна травматична кровотеча",
    "Major traumatic haemorrhage"
   ],
   "scope": [
    "Дорослі з активною кровотечею чи значним ризиком крововтрати.",
    "Adults with ongoing bleeding or risk of significant haemorrhage."
   ],
   "steps": [
    [
     "Активуйте протокол масивної кровотечі. Притисніть рану, за показаннями накладіть турнікет або тазовий бандаж. Забезпечте негайний хірургічний чи ендоваскулярний гемостаз.",
     "Activate the major haemorrhage protocol. Apply direct pressure and use a tourniquet or pelvic binder when indicated. Arrange immediate surgical or endovascular haemostasis."
    ],
    [
     "У межах 3 год від травми якнайшвидше введіть транексамову кислоту 1 г в/в протягом 10 хв, потім 1 г в/в упродовж 8 год. Звірте догоспітальну дозу. Не чекайте результатів коагулограми.",
     "Within 3 hours of injury give tranexamic acid as early as possible, 1 g IV over 10 minutes followed by 1 g IV over 8 hours. Check prehospital doses. Do not wait for coagulation results."
    ],
    [
     "Розпочніть переливання підігрітих компонентів крові за місцевим протоколом. Перевіряйте гемоглобін, лактат, коагуляцію, фібриноген, іонізований кальцій і температуру в динаміці.",
     "Begin warmed blood components under the local protocol. Reassess haemoglobin, lactate, coagulation, fibrinogen, ionised calcium and temperature serially."
    ],
    [
     "При масивній кровотечі й фібриногені за Клауссом ≤1,5 г/л або функціональному дефіциті за в’язкоеластичним тестом введіть концентрат фібриногену чи кріопреципітат. Підтримуйте іонізований кальцій у межах норми. За показаннями негайно нейтралізуйте дію антикоагулянтів.",
     "For major bleeding with Clauss fibrinogen ≤1.5 g/L or a functional deficit on viscoelastic testing, give fibrinogen concentrate or cryoprecipitate. Maintain ionised calcium in the normal range. Reverse anticoagulants immediately when indicated."
    ]
   ],
   "alert": [
    "Не починайте транексамову кислоту пізніше ніж через 3 год після травми без ознак гіперфібринолізу. Перевірте шлях введення, інтратекальне введення смертельно небезпечне.",
    "Do not start tranexamic acid beyond 3 hours after injury without evidence of hyperfibrinolysis. Check the route. Intrathecal injection can be fatal."
   ],
   "drugs": [
    "tranexamic-acid",
    "fibrinogen",
    "calcium-gluconate"
   ],
   "refs": [
    [
     "NICE NG39 · Major trauma, haemorrhage",
     "https://www.nice.org.uk/guidance/ng39/chapter/recommendations"
    ],
    [
     "European trauma bleeding guideline · 6th edition, recommendation 23",
     "https://pubmed.ncbi.nlm.nih.gov/36859355/"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "crush",
   "title": [
    "Синдром тривалого стискання · рабдоміоліз",
    "Crush syndrome · rhabdomyolysis"
   ],
   "scope": [
    "Дорослі. Після первинної стабілізації з урахуванням супутньої кровотечі та серцевої недостатності.",
    "Adults after initial stabilisation, accounting for concomitant bleeding and heart failure."
   ],
   "steps": [
    [
     "Безперервна ЕКГ, погодинний діурез. Визначте й контролюйте калій, креатинін, кальцій, фосфат і кислотно-основний стан. Відстежуйте креатинкіназу до піку, зазвичай через 24–72 год, та подальшого стійкого зниження.",
     "Institute continuous ECG and hourly urine output monitoring. Measure and trend potassium, creatinine, calcium, phosphate and acid–base status. Follow creatine kinase to its peak, typically at 24–72 h, and until it falls consistently."
    ],
    [
     "За відсутності перевантаження рідиною розпочніть інфузію ізотонічного кристалоїду. Орієнтир AAST для дорослого — 400 мл/год із подальшим титруванням до діурезу 1–3 мл/кг/год, ціль не вище 300 мл/год.",
     "If not fluid overloaded, begin isotonic crystalloid. AAST suggests an adult starting rate of 400 mL/h, titrated to a urine output of 1–3 mL/kg/h with a target ceiling of 300 mL/h."
    ],
    [
     "При гіперкаліємії зі змінами ЕКГ негайно введіть в/в кальцій за невідкладним протоколом, потім інсулін із глюкозою. Контролюйте калій та глікемію. При рефрактерній гіперкаліємії терміново організуйте діаліз. Не переносіть сюди дозу кальцію для гіпокальціємії.",
     "For hyperkalaemia with ECG changes give IV calcium immediately under the emergency protocol, followed by insulin with glucose. Monitor potassium and glucose. Arrange urgent dialysis for refractory hyperkalaemia. Do not use the hypocalcaemia dosing schedule here."
    ],
    [
     "Оцініть компартмент-синдром. При анурії попри відновлення перфузії припиніть підвищувати темп інфузії та залучіть нефролога. Не застосовуйте рутинно манітол чи бікарбонат для профілактики ураження нирок.",
     "Assess for compartment syndrome. With anuria despite restored perfusion, stop escalating fluids and involve nephrology. Avoid routine mannitol or bicarbonate to prevent kidney injury."
    ]
   ],
   "alert": [
    "Ранню безсимптомну гіпокальціємію зазвичай не коригують, за винятком потреби в захисті міокарда при тяжкій гіперкаліємії.",
    "Usually avoid treating asymptomatic early hypocalcaemia unless myocardial protection is needed in severe hyperkalaemia."
   ],
   "drugs": [],
   "refs": [
    [
     "AAST · Rhabdomyolysis consensus",
     "https://tsaco.bmj.com/content/7/1/e000836"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "sedation",
   "title": [
    "Седація для репозиції · кетамін",
    "Sedation for reduction · ketamine"
   ],
   "scope": [
    "Діти від 12 місяців. Дисоціативна седація для короткочасної закритої репозиції у відділенні невідкладної допомоги.",
    "Children aged ≥12 months. Dissociative sedation for brief closed reduction in the emergency department."
   ],
   "steps": [
    [
     "Перевірте дихальні шляхи, інфекцію дихальних шляхів, супутні хвороби, попередні реакції та останній прийом їжі. При високому ризику залучіть дитячого анестезіолога.",
     "Review airway, respiratory infection, comorbidities, previous reactions and last intake. Involve paediatric anaesthesia for high-risk cases."
    ],
    [
     "Виділіть окремого фахівця для спостереження. Підготуйте кисень, відсмоктувач, мішок із маскою й обладнання для інтубації. Виміряйте АТ, частоту дихання та пульс. Підключіть пульсоксиметр, кардіомонітор і за можливості капнограф.",
     "Assign a dedicated monitor. Prepare oxygen, suction, bag-mask and intubation equipment. Record BP, respiratory rate and pulse. Use pulse oximetry, cardiac monitoring and capnography where available."
    ],
    [
     "За схемою RCH введіть кетамін 1–1,5 мг/кг в/в протягом 1–2 хв. За недостатньої седації можна додавати по 0,25–0,5 мг/кг з інтервалом 10 хв. Стежте за сумарною дозою.",
     "Under the RCH pathway give ketamine 1–1.5 mg/kg IV over 1–2 minutes. If sedation is inadequate, increments of 0.25–0.5 mg/kg may be given at 10-minute intervals. Track the cumulative dose."
    ],
    [
     "Якщо потрібно понад 2,5 мг/кг, зупиніться й перегляньте план через зростання ризику ускладнень. Гранична сумарна доза за схемою RCH — 4,5 мг/кг.",
     "If more than 2.5 mg/kg is needed, pause and reconsider the plan because adverse events increase. The RCH cumulative ceiling is 4.5 mg/kg."
    ],
    [
     "Після репозиції перевірте перфузію й функцію нервів. Продовжуйте моніторинг до відновлення вихідного стану свідомості, мовлення й рухів відповідно до віку.",
     "After reduction reassess perfusion and nerve function. Monitor until consciousness, speech and movements return to age-appropriate baseline."
    ]
   ],
   "alert": [
    "Перед введенням підтвердьте готовність команди до вентиляції мішком із маскою та інтубації. За відсутности цих умов седацію не починайте. При ожирінні визначте розрахункову масу до набору препарату.",
    "Confirm personnel and equipment for bag-mask ventilation and intubation before administration. Defer sedation if rescue capability is absent. In obesity determine the dosing weight before preparing ketamine."
   ],
   "drugs": [
    "ketamine"
   ],
   "refs": [
    [
     "RCH Melbourne · Ketamine for procedural sedation",
     "https://www.rch.org.au/clinicalguide/guideline_index/Ketamine_use_for_procedural_sedation/"
    ],
    [
     "ACEP · Procedural sedation in the emergency department",
     "https://www.acep.org/siteassets/uploads/uploaded-files/acep/clinical-and-practice-management/clinical-policies/clinical-policy-procedural-sedation-and-analgesia-in-the-emergency-department.pdf"
    ]
   ],
   "minMonths": 12,
   "maxMonths": 216
  },
  {
   "id": "reversal",
   "title": [
    "Антикоагулянти · невідкладна реверсія",
    "Anticoagulants · urgent reversal"
   ],
   "scope": [
    "Дорослі з небезпечною кровотечею або перед операцією, яку не можна відкласти.",
    "Adults with life-threatening bleeding or surgery that cannot wait."
   ],
   "steps": [
    [
     "Припиніть антикоагулянт. Уточніть препарат, час і дозу останнього прийому, кліренс креатиніну та терміновість операції. Одночасно контролюйте джерело кровотечі й залучіть гематолога.",
     "Hold the anticoagulant. Establish agent, last dose and time, creatinine clearance and surgical urgency. Control the bleeding source and involve haematology in parallel."
    ],
    [
     "Варфарин. Визначте МНВ. За потреби негайної реверсії введіть чотирифакторний концентрат протромбінового комплексу (КПК) за масою та МНВ разом із вітаміном K в/в. Повторно перевірте МНВ.",
     "Warfarin. Check INR. Where immediate reversal is needed give four-factor prothrombin complex concentrate (PCC) by weight and INR with IV vitamin K. Recheck INR."
    ],
    [
     "Дабігатран. За клінічно значущої залишкової активності та невідкладних показань введіть ідаруцизумаб 5 г в/в. Контролюйте повторну кровотечу, особливо при нирковій недостатності.",
     "Dabigatran. With clinically significant residual activity and an emergency indication give idarucizumab 5 g IV. Watch for recurrent bleeding, particularly in renal impairment."
    ],
    [
     "Апіксабан або ривароксабан. За можливості перевірте калібровану анти-Xa активність. При небезпечній кровотечі обговоріть із гематологом КПК поза зареєстрованими показаннями відповідно до місцевого протоколу. Рутинно перед операцією КПК не вводьте.",
     "Apixaban or rivaroxaban. Check calibrated anti-Xa activity if available. In life-threatening bleeding discuss off-label PCC with haematology under local guidance. Avoid routine preoperative PCC."
    ],
    [
     "Дози КПК за МНВ стосуються лише варфарину. Після гемостазу погодьте термін відновлення антикоагуляції з огляду на ризик тромбозу й повторної кровотечі.",
     "INR-based PCC dosing here applies only to warfarin. After haemostasis agree on anticoagulation restart based on thrombosis and rebleeding risks."
    ]
   ],
   "alert": [
    "Нормальне МНВ не виключає клінічно значущої концентрації прямого перорального антикоагулянту. До вибору засобу реверсії визначте препарат, час останньої дози, функцію нирок та доступність специфічного антидоту за місцевими показаннями.",
    "A normal INR does not exclude clinically significant direct oral anticoagulant activity. Base reversal on the agent, last dose time, renal function and availability of a specific antidote for the local indication."
   ],
   "drugs": [
    "vitamin-k",
    "pcc",
    "idarucizumab"
   ],
   "refs": [
    [
     "ACC · Management of anticoagulant-related bleeding",
     "https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2020/07/10/11/26/2020-acc-expert-consensus-decision-pathway-on-bleeding"
    ],
    [
     "FDA · Andexxa safety update, December 2025",
     "https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication"
    ],
    [
     "UKCPA · Apixaban, emergency surgery",
     "https://periop-handbook.ukclinicalpharmacy.org/drug/apixaban-2/"
    ],
    [
     "UKCPA · Dabigatran, emergency surgery",
     "https://periop-handbook.ukclinicalpharmacy.org/drug/dabigatran-2/"
    ],
    [
     "NICE NG39 · Major trauma, haemorrhage",
     "https://www.nice.org.uk/guidance/ng39/chapter/recommendations"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "tetanus",
   "title": [
    "Правець · профілактика після травми",
    "Tetanus prevention after injury"
   ],
   "scope": [
    "Діти й дорослі. Схема CDC залежить від характеру рани й документованих щеплень.",
    "Children and adults. CDC pathway by wound type and documented vaccination."
   ],
   "steps": [
    [
     "Очистьте рану, видаліть сторонні тіла та некротичні тканини. Відкритий перелом, укус, прокол або розчавлення належать до забруднених чи великих ран.",
     "Clean the wound, remove foreign bodies and debride necrosis. Open fractures, bites, punctures and crush injuries count as dirty or major wounds."
    ],
    [
     "За відсутньої, неповної або недокументованої первинної імунізації почніть чи завершіть вікову серію вакцинації незалежно від типу рани. Якщо вік немовляти менший за мінімальний для вакцини, негайно оцініть показання до імуноглобуліну з педіатром.",
     "For absent, incomplete or undocumented primary immunisation initiate or complete the age-appropriate series for any wound. In infants below the minimum vaccine age perform immediate paediatric assessment for tetanus immunoglobulin."
    ],
    [
     "Після повного первинного курсу для чистої малої рани дайте бустер, якщо минуло ≥10 років, для забрудненої чи великої — ≥5 років від останньої дози.",
     "After a complete primary series give a booster if the last dose was ≥10 years ago for a clean minor wound or ≥5 years ago for a dirty or major wound."
    ],
    [
     "Лише для забрудненої чи великої рани введіть людський протиправцевий імуноглобулін 250 МО в/м одноразово, якщо курс невідомий, відсутній або неповний. При ВІЛ або тяжкому імунодефіциті введіть його незалежно від попередніх щеплень.",
     "Only for a dirty or major wound, give human tetanus immune globulin 250 IU IM once if the series is unknown, absent or incomplete. Give it regardless of prior vaccination in HIV or severe immunodeficiency."
    ]
   ],
   "alert": [
    "Вакцину й імуноглобулін вводьте різними шприцами в різні ділянки. Не призначайте антибіотики лише для профілактики правця.",
    "Use separate syringes and sites for vaccine and immunoglobulin. Do not prescribe antibiotics solely to prevent tetanus."
   ],
   "drugs": [
    "tetanus-vaccine",
    "tetanus-immunoglobulin"
   ],
   "refs": [
    [
     "CDC · Wound management to prevent tetanus",
     "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
    ]
   ]
  },
  {
   "id": "anaphylaxis",
   "title": [
    "Анафілаксія · адреналін в/м",
    "Anaphylaxis · IM adrenaline"
   ],
   "scope": [
    "Дорослі й діти зі збереженим кровообігом. Раптове ураження дихальних шляхів, дихання чи кровообігу можливе без висипу.",
    "Adults and children with a pulse. Sudden airway, breathing or circulatory compromise can occur without a rash."
   ],
   "steps": [
    [
     "Активуйте реанімаційну бригаду й припиніть введення ймовірного тригера. Положення лежачи на спині, під час вагітности — на лівому боці. При вираженій задишці можливе сидяче положення з випростаними ногами. Вертикалізація протипоказана.",
     "Activate the resuscitation team and stop the suspected trigger. Position supine or in the left lateral position during pregnancy. Severe dyspnoea may require sitting with legs extended. Avoid standing or walking."
    ],
    [
     "Негайно введіть адреналін 1 мг/мл в/м у передньобічну поверхню стегна. За схемою ASCIA для ампул доза 0,01 мг/кг (0,01 мл/кг), максимум 0,5 мг (0,5 мл). За дорослим алгоритмом RCUK альтернативою є фіксована доза 0,5 мг. Оберіть одну схему. Повторіть через 5 хв за недостатнього ефекту.",
     "Immediately inject adrenaline 1 mg/mL IM into the anterolateral thigh. ASCIA ampoule dose 0.01 mg/kg (0.01 mL/kg), maximum 0.5 mg (0.5 mL). The alternative RCUK adult pathway uses a fixed 0.5 mg dose. Choose one pathway. Repeat after 5 minutes if response is inadequate."
    ],
    [
     "Дайте кисень, контролюйте ЕКГ, АТ та сатурацію. Забезпечте в/в доступ і швидко введіть ізотонічний кристалоїд при шоку. Повторно оцініть перфузію й дихання.",
     "Give oxygen and monitor ECG, BP and oxygen saturation. Obtain IV access and give a rapid isotonic crystalloid bolus for shock. Reassess perfusion and breathing."
    ],
    [
     "Якщо після 2 належних доз зберігається дихальна чи циркуляторна недостатність, викличте реанімаційну бригаду для контрольованої в/в інфузії адреналіну. Поки її готують, продовжуйте в/м введення кожні 5 хв за потреби.",
     "If respiratory or circulatory compromise persists after 2 appropriate doses, request critical care support for a monitored IV adrenaline infusion. While preparing it continue IM doses every 5 minutes if needed."
    ],
    [
     "За ASCIA спостерігайте щонайменше 4 год після останньої дози. При тяжкій або рефрактерній реакції продовжте стаціонарне спостереження на ніч.",
     "ASCIA advises observation for at least 4 hours after the final dose. Continue inpatient observation overnight after severe or refractory reactions."
    ]
   ],
   "alert": [
    "Не вводьте цей розчин в/в болюсно. Антигістамінні засоби й стероїди не повинні відтерміновувати адреналін. При зупинці кровообігу перейдіть до СЛР.",
    "Do not give this solution as an IV bolus. Antihistamines and steroids must not delay adrenaline. Start CPR for cardiac arrest."
   ],
   "drugs": [
    "adrenaline"
   ],
   "refs": [
    [
     "RCUK 2025 · Special circumstances, anaphylaxis",
     "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines"
    ],
    [
     "ASCIA 2026 · Acute management of anaphylaxis",
     "https://allergy.org.au/hp/anaphylaxis/acute-management-guidelines/"
    ],
    [
     "RCUK · Refractory anaphylaxis",
     "https://www.resus.org.uk/sites/default/files/2021-05/Emergency%20Treatment%20of%20Anaphylaxis%20May%202021_0.pdf"
    ]
   ]
  },
  {
   "id": "last",
   "title": [
    "Системна токсичність місцевих анестетиків · LAST",
    "Local anaesthetic systemic toxicity · LAST"
   ],
   "scope": [
    "Судоми, аритмія або гемодинамічна нестабільність після місцевого анестетика. Алгоритм ASRA.",
    "Seizure, arrhythmia or haemodynamic compromise following local anaesthesia. ASRA pathway."
   ],
   "steps": [
    [
     "Припиніть введення місцевого анестетика. Активуйте реанімаційну бригаду та протокол LAST. Забезпечте оксигенацію й вентиляцію, підготуйте ліпідну емульсію. При судомах препарати першої лінії — бензодіазепіни.",
     "Stop local anaesthetic administration. Activate the resuscitation team and LAST protocol. Secure oxygenation and ventilation while preparing lipid emulsion. Benzodiazepines are first-line agents for seizures."
    ],
    [
     "Рано почніть 20% ліпідну емульсію в/в. До 70 кг включно — болюс 1,5 мл/кг за 2–3 хв, потім 0,25 мл/кг/хв. Для маси рівно 70 кг використано вагову формулу RCUK. Понад 70 кг — близько 100 мл за 2–3 хв, потім близько 250 мл за 15–20 хв.",
     "Start IV lipid emulsion 20% early. Up to and including 70 kg give 1.5 mL/kg over 2–3 min followed by 0.25 mL/kg/min. At exactly 70 kg this uses the RCUK weight formula. Above 70 kg give about 100 mL over 2–3 min, then about 250 mL over 15–20 min."
    ],
    [
     "Якщо нестабільність зберігається, повторіть болюс і подвойте темп інфузії. Після стабілізації продовжуйте щонайменше 15 хв. Загалом з урахуванням болюсів та інфузії не перевищуйте 12 мл/кг.",
     "If instability persists repeat the bolus and double the infusion rate. Continue for at least 15 minutes after stabilisation. Do not exceed 12 mL/kg in total including boluses and infusion."
    ],
    [
     "При зупинці кровообігу негайно почніть СЛР. Якщо потрібен адреналін, ASRA радить почати з ≤1 мкг/кг. При рефрактерному колапсі рано залучіть команду екстракорпоральної підтримки.",
     "Start CPR immediately for cardiac arrest. If adrenaline is needed ASRA advises starting at ≤1 mcg/kg. Activate the extracorporeal support team early for refractory collapse."
    ],
    [
     "Спостерігайте щонайменше 2 год після ізольованих судом, 4–6 год після серцево-судинної нестабільності. Після зупинки кровообігу потрібна інтенсивна терапія.",
     "Monitor at least 2 hours after isolated seizures and 4–6 hours after cardiovascular instability. Provide critical care after cardiac arrest."
    ]
   ],
   "alert": [
    "Уникайте вазопресину, β-блокаторів, блокаторів кальцієвих каналів і додаткових місцевих анестетиків, включно з лідокаїном проти аритмії. Не застосовуйте дози адреналіну для анафілаксії.",
    "Avoid vasopressin, beta blockers, calcium channel blockers and additional local anaesthetics, including lidocaine for arrhythmia. Do not use anaphylaxis adrenaline doses here."
   ],
   "drugs": [
    "lipid-emulsion"
   ],
   "refs": [
    [
     "ASRA · LAST checklist 2020",
     "https://asra.com/docs/default-source/guidelines-articles/local-anesthetic-systemic-toxicity-rgb.pdf"
    ],
    [
     "RCUK 2025 · Special circumstances · Local anaesthetic systemic toxicity, weight-based dose",
     "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines"
    ]
   ]
  },
  {
   "id": "rabies",
   "title": [
    "Контакт із твариною · профілактика сказу",
    "Animal exposure · rabies prophylaxis"
   ],
   "scope": [
    "Усі вікові групи. Внутрішньом’язова схема CDC/ACIP для людини з показаннями до профілактики.",
    "All ages. CDC/ACIP intramuscular schedule when post-exposure prophylaxis is indicated."
   ],
   "steps": [
    [
     "Негайно ретельно промийте всі рани водою з милом. Оцініть контакт разом зі службою громадського здоров’я, перевірте сухожилки, нерви, судини та захист від правця.",
     "Immediately wash every wound thoroughly with soap and water. Assess exposure with public health services and check tendons, nerves, vessels and tetanus protection."
    ],
    [
     "Без попередньої вакцинації введіть людський антирабічний імуноглобулін одноразово 20 МО/кг. Інфільтруйте всі рани в межах анатомічно безпечного об’єму. За схемою CDC решту введіть в/м віддалено від вакцини. На пальцях уникайте компресії.",
     "If not previously vaccinated give human rabies immune globulin 20 IU/kg once. Infiltrate all wounds as anatomy permits. Under CDC guidance inject the remainder IM away from the vaccine site. Avoid pressure injury in digits."
    ],
    [
     "Нещепленим введіть HDCV або PCECV по 1 мл в/м у дні 0, 3, 7 і 14. Місце введення — дельтоподібний м’яз або в дітей передньобічна поверхня стегна. За імуносупресії додайте дозу на день 28 і перевірте антитіла після курсу.",
     "For unvaccinated patients give HDCV or PCECV 1 mL IM on days 0, 3, 7 and 14. Use the deltoid or, in children, the anterolateral thigh. For immunosuppression add a dose on day 28 and check antibodies after the course."
    ],
    [
     "Після документованої повної попередньої вакцинації в імунокомпетентних введіть вакцину в дні 0 і 3 без імуноглобуліну. За імуносупресії або непевного анамнезу негайно визначте повноту попередньої імунізації та схему постконтактної профілактики разом зі службою громадського здоров’я.",
     "In immunocompetent patients with documented complete prior vaccination give vaccine on days 0 and 3 without immunoglobulin. For immunosuppression or uncertain vaccination history, urgently verify prior immunisation and select the post-exposure regimen with the public health team."
    ]
   ],
   "alert": [
    "Не відкладайте вакцинацію через брак імуноглобуліну. Його можна додати до дня 7 включно після першої дози вакцини. Не вводьте вакцину в сідницю й не змішуйте з імуноглобуліном.",
    "Do not delay vaccination for unavailable immunoglobulin. It may be added up to day 7 inclusive after the first vaccine dose. Never inject vaccine into the buttock or mix it with immunoglobulin."
   ],
   "drugs": [
    "rabies-vaccine",
    "rabies-immunoglobulin"
   ],
   "refs": [
    [
     "CDC · Rabies post-exposure prophylaxis",
     "https://www.cdc.gov/rabies/hcp/clinical-care/post-exposure-prophylaxis.html"
    ],
    [
     "CDC · Rabies biologics",
     "https://www.cdc.gov/rabies/hcp/clinical-care/biologics.html"
    ],
    [
     "CDC Yellow Book · Rabies",
     "https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/rabies.html"
    ]
   ]
  },
  {
   "id": "paediatric-analgesia",
   "title": [
    "Знеболення переломів у дітей",
    "Paediatric fracture analgesia"
   ],
   "scope": [
    "Підозра на перелом довгої кістки у дитини до 16 років. Окрема схема інтраназального фентанілу від 12 місяців.",
    "Suspected long-bone fracture in a child under 16 years. Separate intranasal fentanyl pathway from 12 months."
   ],
   "steps": [
    [
     "Оцініть біль за віковою шкалою, виміряйте масу, перевірте останні дози, перфузію й чутливість. Підтримайте та знерухомте кінцівку, не відкладаючи знеболення.",
     "Use an age-appropriate pain score, measure weight and check prior doses, perfusion and sensation. Support and splint without delaying analgesia."
    ],
    [
     "При легкому чи помірному болю дайте перорально парацетамол, ібупрофен або обидва в дозволених вікових і вагових межах. За дегідратації або ниркового ризику уникайте ібупрофену.",
     "For mild or moderate pain give oral paracetamol, ibuprofen or both within licensed age and weight limits. Avoid ibuprofen with dehydration or renal risk."
    ],
    [
     "При помірному чи сильному болю підготуйте моніторинг і засоби вентиляції. Якщо в/в доступ наявний, титруйте в/в опіоїд за педіатричним протоколом. Без доступу оцініть можливість інтраназального введення.",
     "For moderate or severe pain prepare monitoring and ventilation equipment. With IV access titrate an IV opioid per paediatric protocol. Without access assess the intranasal route."
    ],
    [
     "Від 12 місяців за схемою RCH перша інтраназальна доза фентанілу — 1,5 мкг/кг. Калькулятор лише для розчину 300 мкг/мл, максимум 100 мкг. Для 50 мкг/мл звичайна межа 75 мкг через обмежений об’єм. При надмірній масі використовуйте ідеальну масу.",
     "From 12 months the RCH initial intranasal fentanyl dose is 1.5 mcg/kg. The calculator is for 300 mcg/mL only, maximum 100 mcg. At 50 mcg/mL the usual volume-limited ceiling is 75 mcg. Use ideal weight in overweight children."
    ],
    [
     "До повторної дози оцініть рівень седації, частоту дихання, SpO₂, біль та дистальну перфузію. За надмірної седації припиніть опіоїди, забезпечте прохідність дихальних шляхів, підтримайте вентиляцію й підготуйте налоксон.",
     "Before redosing assess sedation, respiratory rate, SpO₂, pain and distal perfusion. With excessive sedation withhold opioids, secure the airway, support ventilation and prepare naloxone."
    ]
   ],
   "alert": [
    "Не застосовуйте цей інтраназальний режим при порушенні свідомості, активній носовій кровотечі чи двобічній непрохідності носових ходів.",
    "Avoid this intranasal regimen with altered consciousness, active epistaxis or bilateral nasal obstruction."
   ],
   "drugs": [
    "paracetamol",
    "ibuprofen",
    "fentanyl",
    "morphine",
    "naloxone"
   ],
   "refs": [
    [
     "NICE NG38 · Fractures, 1.1",
     "https://www.nice.org.uk/guidance/ng38/chapter/recommendations"
    ],
    [
     "RCH Melbourne · Intranasal fentanyl",
     "https://www.rch.org.au/clinicalguide/guideline_index/Intranasal_fentanyl/"
    ]
   ],
   "maxMonths": 192
  },
  {
   "id": "opioid-overdose",
   "title": [
    "Передозування опіоїдів · пригнічення дихання",
    "Opioid overdose · respiratory depression"
   ],
   "scope": [
    "Дорослі й діти з підозрою на опіоїдну гіповентиляцію або апное. Наведена схема стосується лише готового назального спрею налоксону 4 мг.",
    "Adults and children with suspected opioid-induced hypoventilation or apnoea. This regimen applies only to the ready-to-use 4 mg intranasal naloxone spray."
   ],
   "steps": [
    [
     "Припиніть введення опіоїду. Викличте реанімаційну бригаду. Перевірте реакцію, дихання та пульс. Відновіть прохідність дихальних шляхів.",
     "Stop opioid delivery. Activate emergency response. Check responsiveness, breathing and pulse. Open the airway."
    ],
    [
     "За наявності пульсу й неефективного дихання негайно вентилюйте мішком із маскою та киснем. Якщо немає впевнено визначеного пульсу, почніть СЛР і підключіть дефібрилятор.",
     "If a pulse is present but breathing is ineffective, ventilate immediately with bag-mask and oxygen. Without a definite pulse start CPR and attach a defibrillator."
    ],
    [
     "Введіть 4 мг налоксону одним розпиленням в одну ніздрю. Якщо дихання не відновлюється або знову пригнічується, повторюйте кожні 2–3 хв новим пристроєм, чергуючи ніздрі. Не переривайте вентиляцію чи СЛР.",
     "Give 4 mg naloxone as one spray into one nostril. If breathing does not recover or deteriorates again repeat every 2–3 minutes with a new device, alternating nostrils. Do not interrupt ventilation or CPR."
    ],
    [
     "Після відповіді спостерігайте до стійкого відновлення дихання, свідомості та життєвих показників без ризику повторного пригнічення. При рецидиві розгляньте інфузію налоксону з токсикологом.",
     "Following response observe until breathing, consciousness and vital signs remain normal and recurrence risk has resolved. For relapse consider a naloxone infusion with toxicology support."
    ]
   ],
   "alert": [
    "Ефект опіоїду може тривати довше за ефект налоксону. Не переносіть дозу назального спрею на ін’єкційну форму.",
    "The opioid may outlast naloxone. Never transfer a nasal spray dose to an injectable formulation."
   ],
   "drugs": [
    "naloxone"
   ],
   "refs": [
    [
     "AHA 2025 · Opioid overdose, adults and children",
     "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation/"
    ],
    [
     "NARCAN 4 mg · Drug Facts",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a0ebc83d-2892-40de-bc0a-775ce90b30db"
    ]
   ]
  },
  {
   "id": "secondary-prevention",
   "title": [
    "Профілактика повторних низькоенергетичних переломів",
    "Secondary prevention after fragility fracture"
   ],
   "scope": [
    "Жінки після менопаузи та чоловіки від 50 років після низькоенергетичного перелому.",
    "Postmenopausal women and men aged 50 years or older after a fragility fracture."
   ],
   "steps": [
    [
     "До виписки організуйте оцінку ризику повторного перелому й падінь. Уточніть попередні переломи та приймання глюкокортикоїдів. Замовте денситометрію, якщо результат змінить план.",
     "Before discharge arrange fracture and falls risk assessment. Review prior fractures and glucocorticoid use. Request DXA if it will change management."
    ],
    [
     "Перевірте кальцій, вітамін D і функцію нирок, виключіть вторинні причини. Перед парентеральною антирезорбтивною терапією усуньте гіпокальціємію і дефіцит вітаміну D.",
     "Check calcium, vitamin D and renal function and investigate secondary causes. Correct hypocalcaemia and vitamin D deficiency before parenteral antiresorptives."
    ],
    [
     "Після перелому проксимального відділу стегна розгляньте в/в золедронову кислоту як першу лінію, якщо дозволяє функція нирок. Інші варіанти — алендронат чи ризедронат перорально за безпечного ковтання й можливості залишатися вертикально.",
     "After hip fracture consider IV zoledronate first line if renal function permits. Oral alendronate or risedronate are options if swallowing is safe and the patient can stay upright."
    ],
    [
     "При дуже високому ризику, особливо за множинних переломів хребців, оцініть показання до анаболічної терапії в межах програми вторинної профілактики. До початку курсу заплануйте перехід на антирезорбтивний препарат без перерви після його завершення.",
     "At very high risk, especially with multiple vertebral fractures, assess eligibility for anabolic therapy within the fracture prevention service. Plan antiresorptive treatment before initiation so it follows the anabolic course without delay."
    ],
    [
     "Перевіряйте дотримання схеми й нові переломи. Повторно оцініть ризик після 5 років перорального бісфосфонату або 3 років в/в золедронату. При новому переломі перегляньте план раніше.",
     "Review adherence and new fractures. Reassess risk after 5 years of oral bisphosphonate or 3 years of IV zoledronate. Reassess earlier after a new fracture."
    ]
   ],
   "alert": [
    "До початку деносумабу узгодьте наступну ін’єкцію та стратегію переходу. Незапланована перерва підвищує ризик переломів хребців.",
    "Before denosumab agree on the next injection and an exit strategy. An unplanned interruption raises vertebral fracture risk."
   ],
   "drugs": [
    "zoledronic-acid",
    "alendronate",
    "risedronate",
    "denosumab",
    "teriparatide",
    "cholecalciferol",
    "calcium-carbonate"
   ],
   "refs": [
    [
     "NOGG · Pharmacological treatment, section 6",
     "https://www.nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options"
    ],
    [
     "NOGG · Fracture prevention services, section 9",
     "https://www.nogg.org.uk/full-guideline/section-9-models-care-fracture-prevention"
    ],
    [
     "NOGG · Duration of treatment",
     "https://www.nogg.org.uk/frequently-asked-questions"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "dfu",
   "title": [
    "Діабетична стопа · виразка й розвантаження",
    "Diabetic foot ulcer · wound care and offloading"
   ],
   "keywords": "DFU SINBAD TCC diabetic foot plantar ulcer total contact cast debridement flexor tenotomy diabetic foot ulcer діабетична стопа виразка підошви гіпс ґіпс дебридмент тенотомія діабет цд diabetes dm діабетична стопа діабетичної стопи diabetic foot",
   "scope": [
    "Дорослі з діабетичною виразкою стопи. До вибору методу розвантаження визначте локалізацію дефекту, його глибину, ступінь ішемії, тяжкість інфекції й потребу в частих перев’язках.",
    "Adults with diabetes-related foot ulceration. Select offloading according to ulcer site, depth, ischaemia, infection severity and frequency of dressing changes."
   ],
   "alert": [
    "Гарячка, сепсис, ішемія, підозра на глибоку інфекцію чи гангрена — показання до невідкладної стаціонарної оцінки. За відсутности цих ознак активуйте маршрут мультидисциплінарного лікування діабетичної стопи в межах 1 робочого дня.",
    "Fever, sepsis, ischaemia, suspected deep infection or gangrene warrants immediate hospital assessment. Otherwise initiate multidisciplinary diabetic foot referral within 1 working day."
   ],
   "steps": [
    [
     "Огляньте обидві стопи й взуття. Оцініть кровоплин, чутливість та інфекцію. За SINBAD опишіть локалізацію, ішемію, нейропатію, інфекцію, площу в см² і глибину до ураженої тканини. Якщо кістку видно або зонд торкається її, обстежте пацієнта на остеомієліт.",
     "Examine both feet and footwear. Assess perfusion, sensation and infection. Record each SINBAD feature including site, ischaemia, neuropathy, infection, area in cm² and deepest tissue involved. Investigate osteomyelitis if bone is visible or palpable with a probe."
    ],
    [
     "За достатньої перфузії видаліть скальпелем мозоль і нежиттєздатні тканини за потреби. Пов’язка має поглинати ексудат і підтримувати вологість рани. За тяжкої ішемії відкладіть обробку неінфікованої виразки. За відсутности інфекції антибіотиків не призначайте.",
     "If perfusion is adequate, sharply debride callus and devitalised tissue as needed. Choose a dressing that absorbs exudate and keeps the wound moist. Defer debridement of an uninfected ulcer in severe ischaemia. Do not prescribe antibiotics for an uninfected ulcer."
    ],
    [
     "Для неускладненої нейропатичної виразки підошви в передньому чи середньому відділі стопи оберіть незнімний засіб до коліна — повноконтактну пов’язку або ортез, зафіксований як незнімний. Перевірте шкіру й безпечність ходи.",
     "For an uncomplicated neuropathic plantar forefoot or midfoot ulcer use a non-removable knee-high device, either a total contact cast or a walker secured against removal. Check skin and gait safety."
    ],
    [
     "Якщо цей засіб не підходить, використовуйте знімний ортез до коліна або кісточок при кожному навантаженні. За відсутности ортезів розгляньте розвантажувальну прокладку з повстяної піни у взутті відповідного розміру. Для непідошовної виразки усуньте тиск взуття, доберіть ортез або міжпальцевий розділювач.",
     "If unsuitable, use a removable knee-high or ankle-high device for every weight-bearing activity. If devices are unavailable, consider felted foam with well-fitting footwear. For a non-plantar ulcer relieve shoe pressure and fit an orthosis or toe spacer as appropriate."
    ],
    [
     "Знімний засіб полегшує огляд рани. Оберіть його за рясного ексудату, поєднання легкої ішемії з легкою інфекцією або якщо один із цих станів середньої тяжкости. Якщо обидва стани середньої тяжкости або один тяжкий, насамперед лікуйте ці ускладнення й індивідуально розвантажте стопу.",
     "Heavy exudate, concurrent mild infection and mild ischaemia, or either condition of moderate severity calls for wound access. Choose a removable device. If both are moderate or either is severe, prioritise treatment of these complications and individualise offloading."
    ],
    [
     "Вимірюйте площу одним методом. При ішемії або інфекції оглядайте рану щонайменше щотижня, а за погіршення — негайно. Якщо за 4 тижні належного лікування площа зменшилась менш ніж на 50%, повторно оцініть перфузію, інфекцію, глікемію й розвантаження та залучіть судинного хірурга.",
     "Track area by the same method. With ischaemia or infection inspect at least weekly and immediately if worse. If after 4 weeks of adequate care the area has fallen by less than 50%, review perfusion, infection, glucose and offloading and involve a vascular specialist."
    ],
    [
     "За тяжкої ішемії хірургічне розвантаження протипоказане. За достатньої перфузії при гнучкій деформації й нейропатичній виразці на верхівці чи підошовній поверхні пальця (2–5-й) показана тенотомія згинача. Якщо виразка під головкою плеснової кістки не загоюється попри розвантаження, розгляньте подовження ахіллового сухожилка або резекцію головки з подальшим розвантаженням.",
     "Severe ischaemia precludes surgical offloading. With adequate perfusion, a neuropathic plantar or tip ulcer caused by a flexible deformity of toes 2–5 warrants flexor tenotomy. For a metatarsal head ulcer that fails conservative offloading, consider Achilles lengthening or metatarsal head resection with continued offloading."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "NICE NG19 · §§1.4–1.7",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ],
    [
     "IWGDF 2023 · Practical guidelines §§3–4, appendices 1–2",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-01-Practical-Guidelines.pdf"
    ],
    [
     "IWGDF 2023 · Offloading · recommendations 1–11",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-06-Offloading-Guideline.pdf"
    ],
    [
     "IWGDF 2023 · ESVS/SVS · PAD · recommendations 3–22",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-05-PAD-Guideline.pdf"
    ],
    [
     "IWGDF/IDSA 2023 · Infection · recommendation 11",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "dfpad",
   "title": [
    "Ішемія діабетичної стопи · показання до реваскуляризації",
    "Diabetic foot ischaemia · indications for revascularisation"
   ],
   "keywords": "PAD CLTI ABI TBI TcPO2 TcPO₂ WIfI SPP Doppler revascularization ischemia gangrene діабетична стопа гангрена ішемія артерій доплер допплер реваскуляризація ампутація КПІ діабет цд diabetes dm діабетична стопа діабетичної стопи diabetic foot",
   "scope": [
    "Дорослі з цукровим діабетом і виразкою або гангреною стопи. Оцінка периферичних артерій і показань до реваскуляризації.",
    "Adults with diabetes and a foot ulcer or gangrene. Assess peripheral artery disease (PAD) and the need for revascularisation."
   ],
   "alert": [
    "Ішемічна виразка чи гангрена потребує невідкладної стаціонарної оцінки. При поєднанні артеріальної недостатности з інфекцією чи гангреною хірургічна й судинна команди негайно визначають послідовність дренування та реваскуляризації. Відсутність гемодинамічних тестів не має затримувати переведення.",
    "An ischaemic ulcer or gangrene warrants immediate hospital assessment. With peripheral arterial disease and infection or gangrene, the surgical and vascular teams must urgently determine the sequence of drainage and revascularisation. Do not delay transfer for haemodynamic tests."
   ],
   "steps": [
    [
     "Тяжка ішемія. Достатньо одного критерію для термінової судинної консультації — кісточково-плечовий індекс (ABI) <0,4, тиск на кісточці <50 мм рт. ст., на пальці <30 мм рт. ст., черезшкірний тиск кисню (TcPO₂) <30 мм рт. ст., монофазний або відсутній доплерівський сигнал на стопі.",
     "Severe ischaemia. Any single finding warrants urgent vascular consultation — ankle–brachial index (ABI) <0.4, ankle pressure <50 mmHg, toe pressure <30 mmHg, transcutaneous oxygen pressure (TcPO₂) <30 mmHg, or monophasic or absent pedal Doppler signals."
    ],
    [
     "Пальпуйте тильну артерію стопи й задню великогомілкову артерію. Поєднайте доплерографію з ABI та пальце-плечовим індексом (TBI). Якщо тиск на пальці виміряти неможливо, оцініть загоєння за TcPO₂ або шкірним перфузійним тиском.",
     "Palpate dorsalis pedis and posterior tibial pulses. Combine pedal Doppler waveforms with ABI and toe–brachial index (TBI). If toe pressure is unavailable, use TcPO₂ or skin perfusion pressure to estimate healing potential."
    ],
    [
     "При ABI 0,9–1,3, TBI ≥0,70 і дво- чи трифазному сигналі ураження артерій менш імовірне. Жоден тест самостійно його не виключає. Кальциноз артерій може завищити ABI.",
     "ABI 0.9–1.3, TBI ≥0.70 and biphasic or triphasic waveforms make PAD less likely. No single test rules it out. Arterial calcification can falsely elevate ABI."
    ],
    [
     "Навіть без критеріїв тяжкої ішемії відсутній пульс, тиск на кісточці <100 мм рт. ст. або на пальці <60 мм рт. ст. є підставою обговорити реваскуляризацію. Оцініть рану, ішемію й інфекцію за WIfI для прогнозу загоєння та ризику ампутації.",
     "Even without severe ischaemia, absent pulses, ankle pressure <100 mmHg or toe pressure <60 mmHg warrant vascular assessment for revascularisation. Grade wound, ischaemia and foot infection with WIfI to estimate healing and amputation risk."
    ],
    [
     "Перед втручанням оцініть артерії від аорти до стопи, зокрема гомілкові й артерії стопи. Мета — відновити прямий кровоплин хоча б до однієї артерії стопи. Після втручання об’єктивно перевірте перфузію.",
     "Before intervention image the arterial tree from aorta to foot, detailing tibial and pedal vessels. Aim for direct flow into at least one pedal artery. Confirm perfusion objectively after revascularisation."
    ],
    [
     "Повторно оцініть перфузію негайно за погіршення рани. Якщо за 4 тижні належного лікування площа виразки зменшилась менш ніж на 50%, повторіть судинне обстеження й перегляньте показання до реваскуляризації із судинним хірургом незалежно від початкових показників.",
     "Reassess perfusion immediately for wound deterioration. If after 4 weeks of appropriate care ulcer area has fallen by less than 50%, repeat vascular assessment and review revascularisation with the vascular team regardless of baseline results."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "IWGDF 2023 · ESVS/SVS · PAD · recommendations 3–22",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-05-PAD-Guideline.pdf"
    ],
    [
     "IWGDF 2023 · Practical guidelines §§3–4, appendices 1–2",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-01-Practical-Guidelines.pdf"
    ],
    [
     "NICE NG19 · §§1.4–1.7",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "charcot",
   "title": [
    "Активна нейроостеоартропатія Шарко · іммобілізація",
    "Active Charcot neuro-osteoarthropathy · immobilisation"
   ],
   "keywords": "діабетична стопа нейроостеоартропатія нейроартропатія стопа Шарко артропатія почервоніння CNO Charcot neuroarthropathy neuro-osteoarthropathy red hot foot TCC діабет цд diabetes dm діабетична стопа діабетичної стопи diabetic foot",
   "scope": [
    "Дорослі з діабетом, нейропатією та цілою шкірою. Однобічне локальне тепло, почервоніння або набряк можливі й без болю чи деформації.",
    "Adults with diabetes, neuropathy and intact skin. Unilateral warmth, redness or swelling can occur without pain or deformity."
   ],
   "alert": [
    "За підозри на активну артропатію Шарко негайно іммобілізуйте стопу й гомілковостопний суглоб ортезом до коліна. Призначте режим без опори до профільного огляду. Скеруйте до команди діабетичної стопи в межах 1 робочого дня без очікування МРТ. Паралельно виключіть глибоку інфекцію та ішемію.",
    "For suspected active Charcot disease immediately immobilise the foot and ankle in a knee-high device. Prescribe non-weight-bearing pending specialist assessment. Refer to the multidisciplinary foot team within 1 working day without waiting for MRI. Exclude deep infection and ischaemia in parallel."
   ],
   "steps": [
    [
     "Огляньте обидві стопи, міжпальцеві проміжки й підошви. Перевірте пульс і чутливість. Виключіть інфекцію, перелом, подагру та тромбоз глибоких вен. За наявности виразки паралельно оцініть ризик остеомієліту. Нормальні СРБ і ШОЕ не виключають активної артропатії Шарко.",
     "Inspect both feet, toe webs and soles. Check pulses and sensation. Assess for infection, fracture, gout and deep vein thrombosis. If ulcerated, also evaluate for osteomyelitis. Normal CRP and ESR do not exclude active Charcot disease."
    ],
    [
     "Зробіть знімки обох стоп і гомілковостопних суглобів для порівняння, стоячи лише якщо це безпечно. Для стопи потрібні пряма, коса й бічна проєкції, для суглоба — пряма, проєкція суглобової вилки й бічна. Ранні зміни можуть бути непомітними.",
     "Obtain comparative radiographs of both feet and ankles, standing only if safe. Use AP, oblique and lateral foot views and AP, mortise and lateral ankle views. Early disease can be radiographically occult."
    ],
    [
     "За нормальних знімків і стійкої підозри виконайте МРТ. Якщо МРТ недоступна чи протипоказана, розгляньте КТ, ОФЕКТ/КТ або сцинтиграфію. Продовжуйте іммобілізацію під час обстеження.",
     "If radiographs are normal but suspicion persists, obtain MRI. If unavailable or contraindicated, consider CT, SPECT/CT or scintigraphy. Maintain immobilisation during the work-up."
    ],
    [
     "При активній формі надайте перевагу повноконтактній пов’язці до коліна або фіксованому незнімному ортезу тієї ж висоти. Якщо обидва варіанти неможливі, знімний ортез до коліна слід носити постійно. Доберіть милиці, ходунки чи колісне крісло для розвантаження.",
     "For active disease favour a knee-high total contact cast, then a knee-high walker rendered non-removable. If neither is suitable, use a removable knee-high device continuously. Arrange crutches, a walking frame or a wheelchair to reduce loading."
    ],
    [
     "Нестабільність суглобів стопи чи гомілковостопного суглоба, загроза виразки в ортезі через деформацію або стійкий біль попри іммобілізацію — підстави для оцінки показань до реконструкції. Бісфосфонати для лікування активної артропатії Шарко не показані.",
     "Assess for reconstruction if there is foot or ankle instability, deformity threatening ulceration in the device or persistent pain despite immobilisation. Bisphosphonates are not indicated for active Charcot disease."
    ],
    [
     "Коли набряк швидко спадає, щотижня перевіряйте шкіру й прилягання пов’язки. Після стабілізації інтервал можна збільшити до 3–5 тижнів. Порівнюйте температуру симетричних ділянок обох стоп, набряк і знімки в динаміці. Самої лише різниці температур недостатньо для підтвердження ремісії.",
     "As swelling rapidly subsides, check skin and cast fit weekly. Once stable, reviews may be spaced to 3–5 weeks. Compare temperatures at matched sites on both feet, swelling and serial imaging. No temperature threshold alone establishes remission."
    ],
    [
     "Після клінічної та візуалізаційної оцінки ремісії поступово відновлюйте навантаження в індивідуальному ортезі чи взутті. Рецидив гіпертермії або набряку — підстава негайно відновити розвантаження й виключити реактивацію процесу.",
     "After clinical and imaging assessment of remission, gradually reintroduce loading in custom footwear or an orthosis. Recurring local warmth or swelling warrants immediate offloading and reassessment for reactivation."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "IWGDF 2023 · Charcot · recommendations 1–26",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-08-Charcot-Guideline.pdf"
    ],
    [
     "NICE NG19 · §§1.4–1.7",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ],
    [
     "IWGDF 2023 · Practical guidelines §§3–4, appendices 1–2",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-01-Practical-Guidelines.pdf"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "dfprevent",
   "title": [
    "Діабетична стопа · ризик виразки й профілактика рецидиву",
    "Diabetic foot · ulcer risk and recurrence prevention"
   ],
   "keywords": "IWGDF LOPS PAD neuropathy screening monofilament Ipswich footwear діабетична стопа монофіламент нейропатія чутливість ампутація профілактика ремісія взуття діабет цд diabetes dm діабетична стопа діабетичної стопи diabetic foot",
   "scope": [
    "Дорослі з діабетом без активної виразки. Втрата захисної чутливости (LOPS) і захворювання периферичних артерій (PAD) визначають частоту оглядів за IWGDF.",
    "Adults with diabetes and no active ulcer. Loss of protective sensation (LOPS) and peripheral artery disease (PAD) guide IWGDF screening intervals."
   ],
   "alert": [
    "Нова виразка, пухир, тріщина чи крововилив під мозолем потребують швидкої оцінки. За появи гарячої набряклої стопи негайно припиніть навантаження й перевірте на артропатію Шарко, навіть якщо немає болю.",
    "Examine a new ulcer, blister, fissure or haemorrhage under callus promptly. If the foot becomes hot and swollen, stop weight-bearing immediately and assess for Charcot disease even if painless."
   ],
   "steps": [
    [
     "З’ясуйте, чи були виразки й ампутації та чи є термінальна ниркова недостатність. Перевірте пульс, ознаки ішемії, деформації, шкіру, нігті, взуття та здатність самостійно оглядати стопи.",
     "Ask about previous ulcers, amputations and end-stage renal disease. Check pulses, signs of ischaemia, deformities, skin, nails, footwear and ability to inspect the feet."
    ],
    [
     "Монофіламент 10 г. Попросіть пацієнта заплющити очі. Перевірте на кожній підошві великий палець і ділянки під головками 1-ї та 5-ї плеснових кісток, оминаючи мозолі й рубці. Притискайте нитку перпендикулярно до шкіри, доки вона не зігнеться. У кожній точці проведіть 2 дотики й 1 імітацію впереміш. За ≥2 помилок із 3 захисна чутливість у цій точці втрачена.",
     "Use a 10 g monofilament with the patient’s eyes closed. Test each plantar hallux and the 1st and 5th metatarsal heads, avoiding callus and scars. Press perpendicularly until it bows. Randomly mix 2 real contacts and 1 sham per site. At least 2 incorrect answers out of 3 indicate loss of protection at that site."
    ],
    [
     "Без монофіламента й камертона можна застосувати тест Іпсвіча. Пацієнт заплющує очі. Ледь торкніться на 1–2 с кінчиків 1-го, 3-го і 5-го пальців обох стоп без натиску. Якщо пацієнт не відчуває ≥2 із 6 дотиків, імовірна LOPS.",
     "If monofilament and tuning fork are unavailable, use the Ipswich touch test. Ask the patient to close their eyes. Lightly touch for 1–2 s the tips of the 1st, 3rd and 5th toes on both feet without pressure. Missing ≥2 of 6 touches suggests LOPS."
    ],
    [
     "Ризик 0. За відсутности LOPS і PAD оглядайте стопи щороку. Ризик 1. Лише LOPS або лише PAD без інших чинників — кожні 6–12 місяців.",
     "Risk 0. Neither LOPS nor PAD — yearly. Risk 1. Isolated LOPS or PAD without additional factors — every 6–12 months."
    ],
    [
     "Ризик 2. LOPS разом із PAD або один із цих станів у поєднанні з деформацією стопи — кожні 3–6 місяців, якщо немає ознак вищого ризику.",
     "Risk 2. LOPS with PAD, or either condition with foot deformity — every 3–6 months unless higher-risk criteria apply."
    ],
    [
     "Ризик 3. LOPS або PAD у поєднанні з перенесеною виразкою, ампутацією нижньої кінцівки на будь-якому рівні чи термінальною нирковою недостатністю — кожні 1–3 місяці.",
     "Risk 3. LOPS or PAD plus previous foot ulcer, lower limb amputation at any level or end-stage renal disease — every 1–3 months."
    ],
    [
     "Оцініть здатність до щоденного самоогляду стоп і взуття та потребу в сторонній допомозі. Перевірте техніку догляду за шкірою, зокрема між пальцями, та використання захисного взуття. Організуйте обробку мозолів і нігтів. Після загоєння підошовної виразки призначте взуття з підтвердженим зниженням тиску в зоні рубця для ходьби вдома й надворі.",
     "Assess capacity for daily foot and footwear inspection and need for assistance. Verify skin care including interdigital drying and use of protective footwear. Arrange professional callus and nail care. After plantar ulcer healing prescribe footwear with demonstrated pressure relief at the scar for indoor and outdoor use."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "IWGDF 2023 · Prevention · table 1, recommendations 1–9, 14",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-02-Prevention-Guideline.pdf"
    ],
    [
     "IWGDF 2023 · Practical guidelines §§3–4, appendices 1–2",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-01-Practical-Guidelines.pdf"
    ],
    [
     "IWGDF 2023 · Charcot · recommendations 1–26",
     "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-08-Charcot-Guideline.pdf"
    ],
    [
     "NICE NG19 · §§1.4–1.7",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ]
   ],
   "minMonths": 216
  },
  {
   "id": "dfi",
   "minMonths": 216,
   "keywords": "діабетична стопа цукровий діабет інфекція діабетичної стопи diabetes diabetic foot infection DFI SIRS IWGDF IDSA целюліт гангрена абсцес gangrene sepsis cellulitis anaerobes MRSA Pseudomonas діабет цд diabetes dm діабетична стопа діабетичної стопи diabetic foot",
   "title": [
    "Діабетична стопа · інфекція м’яких тканин",
    "Diabetic foot · soft tissue infection"
   ],
   "scope": [
    "Дорослі. Оцініть загрозу кінцівці, глибину ураження й системну відповідь. Схеми NICE потребують звірки з місцевою чутливістю.",
    "Adults. Check limb threat, depth and systemic response. Verify NICE regimens against local susceptibility."
   ],
   "alert": [
    "Сепсис, тяжка інфекція, гангрена, виразка з гарячкою чи ішемією, підозра на глибоку інфекцію або компартмент-синдром потребують негайного направлення до стаціонару й огляду хірурга. Розпочніть стабілізацію та в/в антибіотики при тяжкій інфекції до переведення.",
    "Sepsis, severe infection, gangrene, ulcer with fever or ischaemia, suspected deep infection or compartment syndrome require emergency referral and surgical review. Start resuscitation and IV treatment for severe infection before transfer."
   ],
   "steps": [
    [
     "Огляньте обидві стопи. Перевірте пульс, перфузію та чутливість. Зафіксуйте глибину виразки й позначте межу еритеми. За інфекції з артеріальною недостатністю терміново узгодьте дренування й відновлення кровоплину із судинним хірургом.",
     "Examine both feet. Assess pulses, perfusion and sensation. Record ulcer depth and mark the erythema border. With infection and arterial disease, involve vascular surgery urgently to coordinate drainage and revascularisation."
    ],
    [
     "Місцева інфекція ймовірна за ≥2 ознак без іншої причини. Шукайте набряк або ущільнення, еритему >0,5 см від краю, болючість, локальне тепло, гній. Виключіть стопу Шарко, подагру й травму. Ступінь 1 — без ознак інфекції. За відсутности інфекції не призначайте антибіотиків навіть при позитивному посіві.",
     "Look for ≥2 otherwise unexplained findings. Check for swelling or induration, erythema >0.5 cm from the edge, tenderness, local warmth and pus. Exclude Charcot disease, gout and trauma. Grade 1 means no signs of infection. Do not treat uninfected ulcers with antibiotics, even if cultures are positive."
    ],
    [
     "Без системної відповіді. Ступінь 2 — уражені шкіра й підшкірна клітковина, еритема <2 см, якщо є. Ступінь 3 — еритема ≥2 см у будь-якому напрямку або ураження сухожилка, м’яза, суглоба чи кістки. При ішемії або значній супутній патології розгляньте госпіталізацію.",
     "Without systemic response, grade 2 is limited to skin and subcutis with erythema <2 cm if present. Grade 3 means erythema ≥2 cm in any direction or tendon, muscle, joint or bone involvement. Consider admission with ischaemia or major comorbidity."
    ],
    [
     "Ступінь 4 — інфекція та ≥2 критерії SIRS. Температура >38 або <36 °C, пульс >90/хв, дихання >20/хв або PaCO₂ <32 мм рт. ст., лейкоцити >12 або <4 × 10⁹/л чи >10% паличкоядерних. За підозри на сепсис дійте негайно незалежно від кількости критеріїв.",
     "Grade 4 means infection with ≥2 SIRS criteria. Temperature >38 or <36 °C, pulse >90/min, respiratory rate >20/min or PaCO₂ <32 mmHg, white count >12 or <4 × 10⁹/L or >10% bands. Act immediately on suspected sepsis regardless of the count."
    ],
    [
     "Очистьте рану й візьміть тканину з глибини для посіву до першої дози, якщо це не затримає допомоги. За недоступности біопсії чи кюретажу візьміть глибокий мазок з очищеної основи. Перевірте глікемію, функцію нирок, алергії, попередні посіви й антибіотики.",
     "Clean the wound and obtain deep tissue for culture before the first dose if this causes no delay. If curettage or biopsy is unavailable, take a deep swab from the cleaned base. Check glucose, renal function, allergies, prior cultures and recent antibiotics."
    ],
    [
     "Легка інфекція. За ймовірних MSSA та стрептококів — флуклоксацилін перорально на 7 днів. За алергії на пеніциліни поза вагітністю оберіть одну альтернативу за чутливістю. Розвантажте стопу. Скеруйте до команди діабетичної стопи впродовж 1 робочого дня.",
     "Mild infection. For likely MSSA and streptococci, use oral flucloxacillin for 7 days. In penicillin allergy outside pregnancy select one active alternative. Offload the foot and refer to the foot team within 1 working day."
    ],
    [
     "Помірна інфекція. Варіанти — амоксицилін із клавуланатом або цефтріаксон із метронідазолом. За тяжкої інфекції почніть в/в терапію за місцевим протоколом щонайменше на 48 год і до стабілізації. Оцініть ризик MRSA. У помірному кліматі рутинне покриття Pseudomonas не потрібне.",
     "Moderate infection. Options include co-amoxiclav or ceftriaxone plus metronidazole. For severe infection start local protocol IV therapy for at least 48 h and until stable. Assess MRSA risk. Routine empirical Pseudomonas coverage is unnecessary in temperate climates."
    ],
    [
     "За помірної або тяжкої інфекції оцініть показання до хірургічної обробки з висіченням інфікованих і некротичних тканин упродовж 24–48 год на тлі антибіотикотерапії. Глибокий абсцес чи некротизувальна інфекція потребують негайної ревізії та дренування без очікування МРТ.",
     "For moderate or severe infection consider operative debridement of infected and necrotic tissue within 24–48 h alongside antibiotics. Deep abscess or necrotising infection requires immediate exploration and drainage without waiting for MRI."
    ],
    [
     "За погіршення повторіть огляд негайно. Без поліпшення за 24–48 год шукайте абсцес, ішемію чи остеомієліт. Звузьте спектр за посівом та оцініть перехід на пероральну форму. Після обробки помірної або тяжкої інфекції м’яких тканин без ураження кістки за поліпшення можна розглянути 10 днів лікування.",
     "Reassess deterioration immediately. Without improvement in 24–48 h look for abscess, ischaemia or osteomyelitis. Narrow to cultures and review for oral switch. After debridement of moderate or severe soft tissue infection without bone involvement, consider 10 days of therapy if improving."
    ],
    [
     "За рекомендацією 12 IWGDF/IDSA звичайний курс при інфекції м’яких тканин становить 1–2 тижні. Якщо є поліпшення, але поширена інфекція регресує повільно або є тяжка артеріальна недостатність, розгляньте продовження до 3–4 тижнів. Якщо за 4 тижні прояви зберігаються, перегляньте діягноз і лікування.",
     "IWGDF/IDSA recommendation 12 advises a usual soft tissue course of 1–2 weeks. If improving but extensive infection resolves slowly or severe peripheral arterial disease is present, consider extending to 3–4 weeks. Persistent infection at 4 weeks warrants diagnostic and treatment review."
    ]
   ],
   "drugs": [
    "flucloxacillin",
    "clarithromycin",
    "doxycycline",
    "amoxicillin-clavulanate",
    "ceftriaxone",
    "metronidazole",
    "piperacillin-tazobactam",
    "linezolid"
   ],
   "refs": [
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "IWGDF/IDSA · Table 1, infection severity and SIRS",
     "https://academic.oup.com/view-large/461312610"
    ],
    [
     "NICE NG19 · Adult diabetic foot infection, antimicrobial choices and doses (2024)",
     "https://www.nice.org.uk/guidance/ng19/resources/visual-summary-pdf-6954030109"
    ],
    [
     "IWGDF/IDSA · Table 5, duration by site and surgical findings",
     "https://academic.oup.com/view-large/461312701"
    ],
    [
     "Clinical Infectious Diseases 2024 · Table 5 correction, postoperative duration",
     "https://academic.oup.com/cid/article/79/1/286/7684748"
    ],
    [
     "NICE NG19 · Referral and microbiological sampling, §§1.4, 1.6",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ]
   ]
  },
  {
   "id": "dfo",
   "minMonths": 216,
   "keywords": "діабетична стопа цукровий діабет остеомієліт стопи diabetes diabetic foot osteomyelitis DFO MSSA проба зондом до кістки ампутація резекція probe to bone PTB amputation bone biopsy bone margins діабет цд diabetes dm діабетична стопа діабетичної стопи diabetic foot",
   "title": [
    "Діабетична стопа · остеомієліт",
    "Diabetic foot · osteomyelitis"
   ],
   "scope": [
    "Дорослі з глибокою або тривалою виразкою, оголеною кісткою чи дифузно набряклим пальцем. У класифікації IWGDF/IDSA підтверджене ураження кістки позначайте 3(O) або 4(O) залежно від системної відповіді.",
    "Adults with a deep or longstanding ulcer, exposed bone or a diffusely swollen toe. Mark confirmed bone infection as IWGDF/IDSA 3(O) or 4(O) according to systemic response."
   ],
   "alert": [
    "При сепсисі, абсцесі, некрозі чи загрозливій ішемії терміново залучіть хірурга та судинного фахівця. Не відкладайте контроль вогнища й антибіотики заради біопсії чи візуалізації.",
    "Sepsis, abscess, necrosis or limb-threatening ischaemia requires urgent surgical and vascular input. Biopsy or imaging must not delay source control or antibiotics."
   ],
   "steps": [
    [
     "Обережно проведіть стерильним тупим зондом через виразку. Тверда шорстка поверхня під зондом підсилює підозру. Додайте оглядові рентґенограми стопи й ШОЕ або С-реактивний білок. Жоден із цих тестів окремо не виключає остеомієліту.",
     "Pass a sterile blunt probe gently into the ulcer. A hard, gritty surface raises suspicion. Add plain foot radiographs and ESR or CRP. No single negative test excludes osteomyelitis."
    ],
    [
     "За діягностичної невизначености виконайте МРТ. Реактивний набряк кісткового мозку після травми, операції або при артропатії Шарко знижує специфічність МРТ. Альтернативи — ПЕТ, сцинтиграфія з міченими лейкоцитами чи ОФЕКТ. Якщо первинні рентґенограми нормальні, а підозра зберігається, у стабільного пацієнта повторіть знімки через 2–3 тижні.",
     "Obtain MRI if the diagnosis remains uncertain. Reactive marrow oedema after injury or surgery or from Charcot disease reduces MRI specificity. Alternatives include PET, labelled leucocyte scintigraphy or SPECT. In stable patients with persistent suspicion despite normal initial radiographs, repeat radiography in 2–3 weeks."
    ],
    [
     "За можливости візьміть кістку для посіву під час операції або через неушкоджену шкіру. Після резекції окремо позначте зразок залишкового краю для посіву й гістології. Поверхневий мазок не визначає збудника у кістці.",
     "When feasible obtain bone for culture intraoperatively or through intact skin. After resection label the residual margin separately for culture and histology. A surface swab cannot identify the bone pathogen reliably."
    ],
    [
     "Розгляньте ощадну резекцію інфікованої кістки із системною антибіотикотерапією. Лікування лише антибіотиками можна розглядати при ураженні переднього відділу стопи за всіх умов одночасно — дренування не потрібне негайно, немає захворювання периферичних артерій і кістка не оголена.",
     "Consider limited resection of infected bone with systemic antibiotics. Consider antibiotics alone for forefoot disease only when all conditions hold. No immediate drainage is needed, peripheral arterial disease is absent and bone is not exposed."
    ],
    [
     "Обирайте антибіотики за результатом посіву кістки. Наведені схеми стосуються лише підтвердженої моноінфекції MSSA. За стабільного стану, належного контролю вогнища й надійного всмоктування узгодьте активну пероральну схему з інфекціоністом.",
     "Target the bone isolate. The linked regimens apply only to confirmed monomicrobial MSSA. Once stable with adequate source control and reliable absorption, discuss an active oral regimen with infectious diseases."
    ],
    [
     "Тривалість за IWGDF/IDSA. Після повної резекції без залишкової інфекції м’яких тканин — 2–5 днів. Після малої ампутації за позитивного посіву або гістології кісткового краю — до 3 тижнів. Без резекції або за залишку нежиттєздатної кістки — 6 тижнів. Враховуйте в/в і пероральний етапи разом.",
     "IWGDF/IDSA durations. After complete resection without residual soft tissue infection allow 2–5 days. After minor amputation with positive bone margin culture or histology allow up to 3 weeks. Without resection or with retained dead bone use 6 weeks. Count IV and oral treatment together."
    ],
    [
     "Розвантажте стопу. При кожному огляді оцінюйте рану, перфузію й переносимість ліків. Новий гній, поширення еритеми чи системні симптоми потребують негайної переоцінки. Ремісію оцінюйте щонайменше через 6 місяців після закінчення антибіотикотерапії.",
     "Offload the foot. Review the wound, perfusion and drug tolerance at every visit. New pus, advancing erythema or systemic symptoms need immediate reassessment. Assess remission at least 6 months after completing antibiotics."
    ]
   ],
   "drugs": [
    "cefazolin",
    "flucloxacillin"
   ],
   "refs": [
    [
     "IWGDF/IDSA 2023 · Diabetes-related foot infections, recommendations 1–23",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "IWGDF/IDSA · Table 1, infection severity and SIRS",
     "https://academic.oup.com/view-large/461312610"
    ],
    [
     "IWGDF/IDSA · Table 5, duration by site and surgical findings",
     "https://academic.oup.com/view-large/461312701"
    ],
    [
     "UCSF · Non-vertebral osteomyelitis, targeted MSSA therapy and bone sampling",
     "https://idmp.ucsf.edu/content/non-vertebral-osteomyelitis"
    ],
    [
     "Flucloxacillin IV · Osteomyelitis · UK SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/12396/smpc"
    ]
   ]
  },
  {
   "id": "dmperi",
   "keywords": "діабет цукровий ЦД глікемія гіперглікемія інсулін натще анестезія метформін гліфлозин гліфлозини семаглутид тирзепатид diabetic surgery fasting glycemia glucose insulin metformin GLP-1 GLP1 SGLT2 SGLT-2 HbA1c NPO CGM perioperative diabetes діабет цд diabetes dm",
   "title": [
    "Цукровий діабет · періопераційний контроль глікемії",
    "Diabetes · perioperative glycaemic management"
   ],
   "scope": [
    "Дорослі з діабетом при плановому чи невідкладному втручанні. До індукції задокументуйте базальне інсулінове покриття, тривалість голодування, метод контролю глікемії та план відновлення харчування.",
    "Adults with diabetes undergoing elective or emergency surgery. Before induction document basal insulin coverage, fasting duration, glucose monitoring and the plan for resuming nutrition."
   ],
   "alert": [
    "За діабету 1 типу забезпечте безперервне базальне покриття інсуліном навіть натще. Після приймання інгібітора SGLT2 нормальна глікемія не виключає кетоацидозу.",
    "Maintain basal insulin coverage in type 1 diabetes even while fasting. After SGLT2 inhibitor use, normal glucose does not exclude ketoacidosis."
   ],
   "steps": [
    [
     "Під час госпіталізації виміряйте глікемію. Уточніть тип діабету, час останньої їжі та останніх доз ліків, включно з інсуліном. Для планової операції орієнтир HbA1c <8% за останні 3 місяці. Сам показник не є підставою відкладати втручання.",
     "Check glucose on admission. Establish diabetes type, last meal and medication timing, including insulin. For elective surgery aim for HbA1c <8% within 3 months. Do not defer surgery on this value alone."
    ],
    [
     "Перед плановим втручанням припиніть інгібітори SGLT2 щонайменше за 3 доби, ертугліфлозин за 4 доби. За невідкладного втручання припиніть одразу, контролюйте кетони крові, зокрема після операції. За нудоти, блювання чи тахіпное терміново перевірте венозний pH.",
     "Before elective surgery withhold SGLT2 inhibitors for at least 3 days, ertugliflozin for 4 days. In emergency surgery stop immediately and monitor blood ketones, including postoperatively. Nausea, vomiting or tachypnoea warrants urgent venous pH testing."
    ],
    [
     "У день операції пропустіть метформін та інші пероральні цукрознижувальні засоби. Для агоністів GLP-1 окремо оцініть дозу, шлунково-кишкові симптоми, терміновість і ризик аспірації. За гострого тяжкого стану тимчасово припиніть їх.",
     "Hold metformin and other oral glucose-lowering agents on the day of surgery. For GLP-1 agonists assess dose, gastrointestinal symptoms, urgency and aspiration risk individually. Withhold during serious acute illness."
    ],
    [
     "Для щоденного базального аналога ввечері напередодні планової операції розгляньте 75–80% звичної дози. За діабету 1 типу зменшення дози підходить не всім. Для помпи, сумішей і щотижневого інсуліну потрібен окремий план. До вимкнення помпи забезпечте альтернативне введення інсуліну.",
     "For a daily long-acting basal analogue the evening before elective surgery, consider 75–80% of the usual dose. A reduction may be inappropriate in type 1 diabetes. Pumps, premixed and weekly insulins require separate plans. Arrange replacement insulin before stopping a pump."
    ],
    [
     "Звичайна ціль до, під час і після операції становить 5,6–10,0 ммоль/л (100–180 мг/дл). Натще контролюйте глікемію кожні 2–4 год, під час в/в інсулінотерапії кожні 30–120 хв за протоколом. В операційній підтверджуйте покази сенсора вимірюванням глюкози крові.",
     "The usual target before, during and after surgery is 5.6–10.0 mmol/L (100–180 mg/dL). Check glucose every 2–4 h while fasting and every 30–120 min on IV insulin per protocol. Confirm sensor values with blood glucose measurements in theatre."
    ],
    [
     "Коли хворий знову їсть, узгодьте введення інсуліну перед їдою з фактичним часом і обсягом прийому їжі. Відновлюйте інгібітор SGLT2 лише після стабілізації стану, відновлення харчування й нормалізації кетонів. Після кетоацидозу не відновлюйте його рутинно.",
     "Match mealtime insulin to actual intake once eating resumes. Restart an SGLT2 inhibitor only after clinical stabilisation, resumed nutrition and normal blood ketones. Do not routinely restart after ketoacidosis."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "ADA 2027 · Hospital care §§16.12–16.17, table 16.1",
     "https://diabetesjournals.org/care/article/50/Supplement_1/S383/173028/16-Diabetes-Care-in-the-Hospital-Standards-of-Care"
    ],
    [
     "MHRA · SGLT2 inhibitors, perioperative ketone monitoring and restart",
     "https://www.gov.uk/drug-safety-update/sglt2-inhibitors-monitor-ketones-in-blood-during-treatment-interruption-for-surgical-procedures-or-acute-serious-medical-illness"
    ],
    [
     "ADA/EASD/JBDS/AACE/DTS 2024 · Adult hyperglycaemic crises, figs 2, 4 and table 4",
     "https://diabetesjournals.org/care/article/doi/10.2337/dci24-0032/156808/Hyperglycemic-Crises-in-Adults-With-Diabetes-A"
    ]
   ]
  },
  {
   "id": "hypo",
   "keywords": "гіпоглікемія гіпоглікемічна кома глюкагон глюкоза декстроза інсулін низький цукор hypoglycemia hypoglycaemia low sugar JBDS nil by mouth NPO insulin glucagon dextrose діабет цд diabetes dm",
   "title": [
    "Гіпоглікемія · невідкладна допомога",
    "Hypoglycaemia · rescue"
   ],
   "scope": [
    "Дорослі з діабетом у стаціонарі. За алгоритмом JBDS дійте негайно при глікемії <4,0 ммоль/л, навіть без симптомів.",
    "Adult inpatients with diabetes. The JBDS pathway calls for immediate treatment at glucose <4.0 mmol/L even without symptoms."
   ],
   "alert": [
    "Судоми чи порушення свідомости вимагають негайної допомоги й захисту дихальних шляхів. За небезпечного ковтання нічого не давайте через рот.",
    "Seizures or impaired consciousness require immediate help and airway protection. Give nothing orally if swallowing is unsafe."
   ],
   "steps": [
    [
     "Оцініть дихання й кровообіг, виміряйте глікемію. Якщо інсулін вводять для лікування ДКА, негайно залучіть відповідальну команду й коригуйте глюкозу та інсулін за протоколом ДКА. За іншої в/в інсулінотерапії призупиніть інфузію інсуліну на час невідкладної корекції.",
     "Assess breathing, circulation and glucose. If treating DKA, involve the responsible team now and adjust dextrose and insulin under the DKA protocol. For other IV insulin regimens pause the insulin infusion during rescue."
    ],
    [
     "За збереженої свідомости, безпечного ковтання й відсутности обмежень перорального приймання введіть 15–20 г глюкози перорально. Повторно визначте глікемію за 10–15 хв. Якщо <4,0 ммоль/л, повторіть дозу, загалом до 3 прийомів. За погіршення стану негайно перейдіть на в/в введення.",
     "If alert, able to swallow safely and not fasting for a procedure, give 15–20 g oral glucose. Recheck blood glucose after 10–15 min. If <4.0 mmol/L repeat up to 3 doses in total. Switch immediately to IV glucose if the patient deteriorates."
    ],
    [
     "Ковтати небезпечно, пацієнт натще або приймання глюкози через рот не допомогло. 20 г глюкози в/в за 15 хв. Для периферичної вени оберіть 200 мл 10% розчину. Альтернатива — 100 мл 20% розчину через центральну вену. Для зазначеного 20% препарату виняток щодо доступу можливий лише при невідкладному лікуванні тяжкої гіпоглікемії. Через 10 хв після інфузії перевірте глікемію. Якщо <4,0 ммоль/л, повторіть дозу й терміново переоцініть стан.",
     "Unsafe swallowing, nil by mouth or failed oral treatment. Give 20 g glucose IV over 15 min. For a peripheral line prefer 200 mL of 10% glucose. Alternatively give 100 mL of 20% via a central vein. For the cited 20% product, only emergency treatment of severe hypoglycaemia permits an exception to central access. Recheck glucose 10 min after infusion. If <4.0 mmol/L, repeat the dose and urgently reassess."
    ],
    [
     "Немає венозного доступу, тяжка гіпоглікемія на тлі інсулінотерапії. Введіть глюкагон 1 мг в/м і продовжуйте встановлювати доступ. Без відповіді за 10 хв потрібна глюкоза в/в. За виснаження запасів глікогену глюкагон може не подіяти. Готові засоби в картках мають окремі схеми.",
     "No IV access and severe insulin-related hypoglycaemia. Give glucagon 1 mg IM while obtaining access. If no response in 10 min give IV glucose. Glycogen depletion limits glucagon efficacy. Ready-to-use alternatives have separate product regimens below."
    ],
    [
     "Після відновлення свідомости, безпечного ковтання й глікемії >4,0 ммоль/л відновіть харчування або призначте 20 г вуглеводів повільного всмоктування, після глюкагону — 40 г. За режиму натще розгляньте підтримувальну інфузію глюкози з моніторингом глікемії.",
     "Once alert with safe swallowing and blood glucose >4.0 mmol/L, resume a meal or give 20 g longer-acting carbohydrate, increasing to 40 g after glucagon. If nil by mouth, consider a maintenance glucose infusion with glucose monitoring."
    ],
    [
     "Задокументуйте епізод, перевірте харчування, функцію нирок і час попередніх доз. Після корекції перегляньте швидкість і відновіть потрібну інфузію інсуліну. Не скасовуйте базальне покриття за діабету 1 типу. Контролюйте глікемію ще 24–48 год, особливо після сульфонілсечовини чи інсуліну тривалої дії.",
     "Document the event and review intake, renal function and dose timing. After recovery reassess the rate and resume required insulin infusion. Maintain basal coverage in type 1 diabetes. Continue glucose checks for 24–48 h, especially after a sulfonylurea or long-acting insulin."
    ]
   ],
   "drugs": [
    "glucose",
    "glucagon",
    "dasiglucagon"
   ],
   "refs": [
    [
     "JBDS 01 · Hospital hypoglycaemia, adult algorithms A, C and D, pp. 11–17",
     "https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_01_Hypo_Guideline_with_QR_code_January_2023.pdf"
    ],
    [
     "GlucaGen HypoKit · UK SmPC §§4.1–4.5, 6.6",
     "https://www.medicines.org.uk/emc/product/1289/smpc"
    ],
    [
     "Glucose 20% · UK SmPC §§4.1–4.4, emergency use",
     "https://www.medicines.org.uk/emc/product/3189/smpc"
    ],
    [
     "Baqsimi · US prescribing information §§2–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1f5df9b-872f-44e5-a18f-f0b68e7e9254"
    ],
    [
     "Zegalogue · US prescribing information §§2–5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c6c32b47-c47c-4a7f-8d4d-23578f663217"
    ],
    [
     "ADA 2027 · Hospital care §§16.12–16.17, table 16.1",
     "https://diabetesjournals.org/care/article/50/Supplement_1/S383/173028/16-Diabetes-Care-in-the-Hospital-Standards-of-Care"
    ]
   ]
  },
  {
   "id": "dka",
   "keywords": "кетоацидоз діабетичний еуглікемічний евглікемічний ДКА еДКА ацидоз кетони кетонемія гліфлозини гіперглікемія блювання SGLT2 SGLT-2 DKA eDKA euDKA diabetic ketoacidosis euglycemic ketones Kussmaul діабет цд diabetes dm",
   "title": [
    "Діабетичний кетоацидоз · критерії та стабілізація",
    "Diabetic ketoacidosis · diagnosis and stabilisation"
   ],
   "scope": [
    "Дорослі поза вагітністю. Розпізнавання і стабілізація до початку повного протоколу ДКА, зокрема еуглікемічного.",
    "Nonpregnant adults. Recognition and stabilisation while activating the full DKA pathway, including euglycaemic DKA."
   ],
   "alert": [
    "Активуйте стаціонарний протокол ДКА. Шок, порушення свідомости, сепсис або тяжкий ацидоз потребують лікування у відділенні інтенсивної терапії. За неможливости серійного контролю калію, глікемії та кислотно-основного стану розпочніть стабілізацію й негайне переведення до оснащеного відділення.",
    "Activate the inpatient DKA protocol. Shock, altered consciousness, sepsis or severe acidosis warrants intensive care. If serial potassium, glucose and acid–base monitoring are unavailable, stabilise and arrange immediate transfer to a suitably equipped unit."
   ],
   "steps": [
    [
     "Блювання, біль у животі, дегідратація або глибоке часте дихання після травми чи операції потребують перевірки кетонів. Інгібітори SGLT2 і голодування можуть маскувати ДКА за майже нормальної глікемії. Припиніть інгібітор SGLT2.",
     "Vomiting, abdominal pain, dehydration or rapid deep breathing after trauma or surgery warrants ketone testing. SGLT2 inhibitors and fasting can mask DKA behind near-normal glucose. Stop the SGLT2 inhibitor."
    ],
    [
     "Забезпечте венозний доступ. Визначте глюкозу, β-гідроксибутират крові, венозний pH, бікарбонат, електроліти й креатинін. Зробіть загальний аналіз крові. Виконайте ЕКГ. Шукайте інфекцію, ішемію або пропуск інсуліну.",
     "Obtain IV access. Check glucose, blood β-hydroxybutyrate, venous pH, bicarbonate, electrolytes, creatinine and blood count. Obtain an ECG. Look for infection, ischaemia or interrupted insulin."
    ],
    [
     "Для діягнозу потрібні всі 3 компоненти. Відомий діабет або глюкоза ≥11,1 ммоль/л (200 мг/дл). Кетонемія за β-гідроксибутиратом ≥3,0 ммоль/л або кетони сечі ≥2+. Венозний pH <7,3 або бікарбонат <18 ммоль/л. Негативна смужка сечі на ранньому етапі не виключає ДКА.",
     "Diagnosis requires all 3 components. Known diabetes or glucose ≥11.1 mmol/L (200 mg/dL). Blood β-hydroxybutyrate ≥3.0 mmol/L or urine ketones ≥2+. Venous pH <7.3 or bicarbonate <18 mmol/L. A negative early urine strip cannot exclude DKA."
    ],
    [
     "За гіповолемії розпочніть в/в збалансований кристалоїд або 0,9% натрію хлорид. За серцевої чи ниркової недостатности та в літньому віці потрібні менші об’єми й часта переоцінка. При еуглікемічному ДКА від початку додайте 5–10% глюкозу за протоколом ДКА.",
     "For hypovolaemia start an IV balanced crystalloid or 0.9% sodium chloride. Use smaller volumes and frequent reassessment in heart or kidney failure and older adults. In euglycaemic DKA start 5–10% dextrose concurrently under the DKA protocol."
    ],
    [
     "Перевірте калій до інфузії інсуліну. Якщо K⁺ <3,5 ммоль/л, спершу коригуйте гіпокаліємію під моніторингом і відкладіть інфузію інсуліну до K⁺ >3,5 ммоль/л. Далі ведіть за повним стаціонарним протоколом ДКА із введенням інсуліну, рідини й корекцією електролітів.",
     "Check potassium before insulin infusion. If K⁺ <3.5 mmol/L, correct hypokalaemia under monitoring and delay insulin infusion until K⁺ >3.5 mmol/L. Continue with the full inpatient DKA pathway for insulin, fluids and electrolytes."
    ],
    [
     "У стаціонарі оберіть протокол інфузії інсуліну короткої дії. Для типової гіперглікемічної форми див. картку людського інсуліну. Якщо K⁺ знизився до <5,0 ммоль/л, за достатнього діурезу та збереженої функції нирок поповнюйте калій за протоколом до цілі 4–5 ммоль/л. Калій в/в струминно не вводьте.",
     "Use a monitored inpatient short-acting insulin infusion protocol. See the regular insulin card for typical hyperglycaemic DKA. When K⁺ falls below 5.0 mmol/L, with adequate urine output and preserved renal function, replace potassium per protocol to target 4–5 mmol/L. Never give potassium by IV push."
    ],
    [
     "Контролюйте глюкозу кожні 1–2 год, калій через 2 год від початку інсуліну, далі кожні 4 год. Кожні 4 год визначайте електроліти, фосфат, креатинін, кетони крові та венозний pH. Коли глюкоза знизиться до <13,9 ммоль/л, додайте 5–10% глюкозу, якщо її ще не вводять, і скоригуйте інфузію інсуліну за протоколом.",
     "Check glucose every 1–2 h and potassium 2 h after insulin starts, then every 4 h. Repeat electrolytes, phosphate, creatinine, blood ketones and venous pH every 4 h. When glucose falls to <13.9 mmol/L, add 5–10% dextrose if not already running and adjust the insulin infusion per protocol."
    ],
    [
     "Критерії усунення ДКА — β-гідроксибутират <0,6 ммоль/л разом із венозним pH ≥7,3 або бікарбонатом ≥18 ммоль/л. Не оцінюйте одужання за кетонами сечі. Плануючи перехід, забезпечте базальне покриття підшкірним інсуліном щонайменше за 1–2 год до припинення в/в інфузії, враховуючи вже введені дози.",
     "Resolution requires β-hydroxybutyrate <0.6 mmol/L together with either venous pH ≥7.3 or bicarbonate ≥18 mmol/L. Avoid using urine ketones to judge recovery. When transitioning, ensure subcutaneous basal coverage at least 1–2 h before stopping the IV infusion, accounting for doses already given."
    ]
   ],
   "drugs": [
    "sodium-chloride",
    "regular-insulin"
   ],
   "refs": [
    [
     "ADA/EASD/JBDS/AACE/DTS 2024 · Adult hyperglycaemic crises, figs 2, 4 and table 4",
     "https://diabetesjournals.org/care/article/doi/10.2337/dci24-0032/156808/Hyperglycemic-Crises-in-Adults-With-Diabetes-A"
    ],
    [
     "ADA 2027 · Hospital care §§16.12–16.17, table 16.1",
     "https://diabetesjournals.org/care/article/50/Supplement_1/S383/173028/16-Diabetes-Care-in-the-Hospital-Standards-of-Care"
    ],
    [
     "MHRA · SGLT2 inhibitors, perioperative ketone monitoring and restart",
     "https://www.gov.uk/drug-safety-update/sglt2-inhibitors-monitor-ketones-in-blood-during-treatment-interruption-for-surgical-procedures-or-acute-serious-medical-illness"
    ],
    [
     "ADA/EASD/JBDS/AACE/DTS 2024 · Insulin therapy, potassium, resolution",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
    ],
    [
     "DailyMed · HUMULIN R U-100 §§2.2, 4, 5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=81199e55-ade9-46de-a5a3-c0415acee403"
    ]
   ]
  },
  {
   "id": "dmpain",
   "title": [
    "Болісна діабетична полінейропатія",
    "Painful diabetic polyneuropathy"
   ],
   "minMonths": 216,
   "scope": [
    "Дорослі з діабетом і дистальним симетричним нейропатичним болем у стопах, парестезіями чи механічною алодинією.",
    "Adults with diabetes and distal symmetric neuropathic foot pain, paraesthesia or mechanical allodynia."
   ],
   "keywords": "ДПН діабетична нейропатія нейропатичний біль парестезії алодинія оніміння печуть ноги DPN PDN neuropathy burning feet allodynia діабет цд diabetes dm",
   "alert": [
    "Гарячу набряклу стопу негайно розвантажте й терміново виключіть стопу Шарко та інфекцію. Гостра ішемія, гангрена, підозра на глибоку інфекцію або сепсис потребують невідкладної госпіталізації.",
    "Immediately offload a hot swollen foot and urgently assess for Charcot disease and infection. Acute ischaemia, gangrene, suspected deep infection or sepsis require emergency hospital assessment."
   ],
   "steps": [
    [
     "Огляньте обидві стопи й перевірте пульсацію артерій. Оцініть температурну або больову чутливість і вібрацію камертоном 128 Гц. Монофіламентом 10 г перевірте захисну чутливість.",
     "Inspect both feet and palpate pedal pulses. Test temperature or pinprick, then vibration with a 128 Hz tuning fork. Check protective sensation with a 10 g monofilament."
    ],
    [
     "Гострий початок, асиметрія або м’язова слабкість потребують неврологічного обстеження. Перевірте інші причини, зокрема дефіцит вітаміну B12 під час тривалого приймання метформіну.",
     "Acute onset, asymmetry or weakness warrants neurological evaluation. Check for other causes, including vitamin B12 deficiency with long-term metformin."
    ],
    [
     "До першої дози задокументуйте інтенсивність болю, кількість нічних пробуджень, настрій і дистанцію ходьби. Виберіть функціональний показник для повторної оцінки. Перевірте функцію нирок, лікарські взаємодії та ризик падінь.",
     "Before treatment document pain intensity, nocturnal awakenings, mood and walking distance. Select a functional measure for reassessment. Review renal function, drug interactions and falls risk."
    ],
    [
     "Почніть з одного засобу. Для дулоксетину врахуйте стан печінки, для прегабаліну — кліренс креатиніну. Амітриптилін обмежують аритмії й антихолінергічні ефекти, особливо в старшому віці. При локальному болю можна розглянути капсаїцин 8%. Уникайте опіоїдів, включно з трамадолом.",
     "Start one agent. Check liver status for duloxetine and creatinine clearance for pregabalin. Arrhythmias and anticholinergic effects limit amitriptyline, especially in older adults. Consider capsaicin 8% for focal pain. Avoid opioids including tramadol."
    ],
    [
     "Оцініть переносимість після початку лікування та кожного титрування. Якщо ризик переважає користь або за приблизно 12 тижнів терапевтичної дози немає відчутного ефекту, поступово скасуйте пероральний препарат і перейдіть на інший клас. Виражене функціональне обмеження потребує мультидисциплінарного лікування болю.",
     "Review tolerability after initiation and each titration. If harm outweighs benefit or there is no meaningful response after about 12 weeks at a therapeutic dose, taper the oral drug and switch classes. Major functional impairment warrants multidisciplinary pain management."
    ]
   ],
   "drugs": [
    "duloxetine",
    "pregabalin",
    "amitriptyline",
    "capsaicin"
   ],
   "refs": [
    [
     "ADA 2026 · §12 · Neuropathy and foot care",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690177/"
    ],
    [
     "AAN · Treatment of painful diabetic polyneuropathy · Trial and review",
     "https://doi.org/10.1212/WNL.0000000000013038"
    ],
    [
     "NICE CG173 · Initial treatment and review",
     "https://www.nice.org.uk/guidance/cg173/chapter/recommendations"
    ],
    [
     "NICE NG19 · Acute foot problems and Charcot arthropathy",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ]
   ]
  },
  {
   "id": "compartment",
   "title": [
    "Гострий компартмент-синдром · фасціотомія",
    "Acute compartment syndrome · fasciotomy"
   ],
   "scope": [
    "Дорослі після травми, операції чи відновлення кровоплину. Особливий ризик при переломі великогомілкової кістки та розчавленні.",
    "Adults after trauma, surgery or reperfusion. Be particularly vigilant after tibial fracture or crush injury."
   ],
   "keywords": "ACS compartment syndrome fasciotomy pressure delta ΔP ICP passive stretch ischaemia ischemia crush compartmental leg tibia forearm компартмент синдром компартмент-синдром фасціальний футляр фасціотомія декомпресія ішемія тиск ложе гомілка передпліччя непропорційний біль посилення болю пасивне розтягнення тугий гіпс напруження м’язів pain out of proportion passive stretch tight cast",
   "alert": [
    "Біль, непропорційний травмі, його посилення при пасивному розтягненні чи зростання потреби в анальгетиках вимагають негайного огляду хірурга. Пульс може зберігатися. За переконливої клінічної картини негайно виконайте фасціотомію, не чекаючи вимірювання тиску.",
    "Disproportionate pain, pain with passive stretch or escalating analgesic requirements demand immediate surgical review. Pulses may persist. A clear acute clinical diagnosis requires fasciotomy now, without waiting for pressure measurements."
   ],
   "steps": [
    [
     "Розсічіть усі циркулярні шари пов’язки чи ґіпсу разом із підкладкою до шкіри. Утримуйте кінцівку на рівні серця, коригуйте гіпотензію. Якщо діягноз лишається непевним, повторіть огляд у межах 30 хв, а за погіршення — негайно.",
     "Release every circumferential layer of cast or dressing, including padding, down to skin. Keep the limb at heart level and correct hypotension. If uncertainty remains, recheck within 30 min or immediately on deterioration."
    ],
    [
     "Поки є ризик, щогодини фіксуйте час, рівень свідомости, біль, реакцію на розтягнення, напруження лож, рухи, чутливість і кровоплин. Запишіть дози й швидкість введення анальгетиків. При переломі великогомілкової кістки зберігайте пильність упродовж 48 год після травми чи фіксації.",
     "While at risk, document time, consciousness, pain, stretch response, compartment tension, motor and sensory findings and perfusion hourly. Record analgesic doses and administration rates. After tibial fracture remain vigilant for 48 h after injury or fixation."
    ],
    [
     "Якщо огляд ненадійний через порушення свідомости, реґіонарну блокаду чи суперечливі ознаки, забезпечте негайну оцінку досвідченим травматологом. Виміряйте тиск у кожному підозрілому ложі одночасно з діастолічним АТ. За неможливости серійного клінічного огляду розгляньте безперервний моніторинг тиску в ложах.",
     "For an unreliable examination due to impaired consciousness, regional blockade or equivocal findings, arrange immediate senior orthopaedic assessment. Measure pressure in each suspected compartment with simultaneous diastolic blood pressure. Consider continuous pressure monitoring if serial examination is unreliable."
    ],
    [
     "ΔP = діастолічний артеріальний тиск мінус тиск у ложі. За BOASt ΔP <30 мм рт. ст. означає підвищений ризик. При тиску в ложі >40 мм рт. ст. терміново розгляньте декомпресію. Зіставте показники з клінічною динамікою. Одного вимірювання недостатньо для виключення синдрому.",
     "ΔP = diastolic blood pressure minus compartment pressure. BOASt flags ΔP <30 mmHg as increased risk. Consider urgent release for compartment pressure >40 mmHg. Interpret readings with the clinical trend. A single measurement cannot exclude an evolving syndrome."
    ],
    [
     "За обґрунтованої підозри й відсутности манометра дійте за клінічними ознаками. Якщо місцева команда може виконати невідкладну декомпресію, не відкладайте її заради переведення. Інакше одразу організуйте екстрене переведення до хірургічного центру.",
     "With strong clinical suspicion and no monitor, act on clinical findings. If local staff can decompress safely, do not delay release for transfer. Otherwise arrange emergency transfer directly to a surgical team."
    ],
    [
     "Відкрийте всі уражені ложа. На гомілці через 2 розрізи декомпресуйте 4 ложа, зокрема глибоке заднє. Висічіть нежиттєздатні м’язи, опишіть стан тканин кожного ложа. При пізньому зверненні з імовірним незворотним некрозом рішення про операцію чи нагляд ухвалюють двоє старших хірургів з оцінкою й захистом функції нирок.",
     "Release all affected compartments. In the leg use 2 incisions to release all 4 compartments, including the deep posterior one. Excise non-viable muscle and document each compartment. In delayed cases with likely irreversible necrosis, two senior surgeons should weigh surgery against observation with renal assessment and protection."
    ],
    [
     "Після фасціотомії повторно оцініть перфузію, рухи й чутливість. Стійкі симптоми вимагають негайної перевірки повноти декомпресії. Залучіть пластичного хірурга в межах 24 год. Повторно ревізуйте рану в межах 72 год або раніше за показаннями, сплануйте закриття дефекту.",
     "Recheck perfusion, motor and sensory function after fasciotomy. Persistent symptoms require immediate review for incomplete release. Discuss with plastic surgery within 24 h. Re-explore within 72 h or earlier if indicated and plan definitive coverage."
    ]
   ],
   "drugs": [],
   "minMonths": 216,
   "refs": [
    [
     "BOASt · Compartment syndrome · July 2025 · §§2–13 and pressure thresholds",
     "https://www.boa.ac.uk/resource/boast-10-pdf.html"
    ],
    [
     "NICE NG37 · Vascular injury and compartment syndrome · §§1.2.1–1.2.7, p. 8",
     "https://www.nice.org.uk/guidance/ng37/resources/fracturescomplex-assessment-and-management-pdf-1837397402053#page=8"
    ],
    [
     "AO Surgery Reference · Compartment syndrome in the leg · Diagnosis, pressure measurement and timing",
     "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/further-reading/compartment-syndrome-leg"
    ],
    [
     "Donaldson et al. · Acute compartment syndrome · Treatment",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC4110398/"
    ]
   ]
  },
  {
   "id": "arterial-injury",
   "title": [
    "Травма артерії кінцівки · відновлення кровоплину",
    "Limb arterial injury · restoring perfusion"
   ],
   "scope": [
    "Дорослі з переломом, вивихом чи травмою м’яких тканин і підозрою на ушкодження артерії.",
    "Adults with suspected arterial injury after fracture, dislocation or soft-tissue trauma."
   ],
   "keywords": "vascular trauma arterial injury limb ischaemia ischemia tourniquet shunt revascularisation revascularization reperfusion CTA ABI popliteal graft arterial repair турнікет ішемія судинна травма артерії кінцівок КТА ангіографія шунт шунтування реваскуляризація реперфузія холодна стопа бліда нога відсутній пульс кровотеча пульсуюча гематома cold foot pale limb absent pulse bleeding expanding haematoma hematoma",
   "alert": [
    "Шок із неконтрольованою кровотечею потребує одночасної реанімації й операції. При загрозі кінцівці відновлюйте кровоплин негайно. Орієнтир BOASt — розпочати реваскуляризацію в межах 1 год після прибуття до лікарні. Безпечного часу ішемії немає.",
    "Shock with uncontrolled bleeding requires simultaneous resuscitation and surgery. Restore flow immediately in a threatened limb. BOASt targets initiation of revascularisation within 1 h of hospital arrival. No duration of ischaemia is safe."
   ],
   "steps": [
    [
     "Зупиніть кровотечу прямим тиском або тампонадою. За загрозливої кровотечі, яку не вдається спинити, накладіть турнікет проксимальніше рани й запишіть час. Не затискайте судини наосліп. Одразу залучіть ортопеда й судинного хірурга.",
     "Control bleeding with direct pressure or wound packing. For uncontrolled life-threatening limb bleeding apply a tourniquet proximal to the wound and record the time. Avoid blind clamping. Call orthopaedic and vascular surgeons immediately."
    ],
    [
     "Порівняйте пульс з обох боків, колір і температуру кінцівок. Запишіть час, рухи й чутливість у зонах відповідних нервів. За деформації кінцівки без пальпованого пульсу терміново відновіть вісь, вправте вивих, накладіть шину й одразу повторіть огляд.",
     "Compare bilateral pulses, colour and temperature. Record time and motor and sensory function by nerve. For a pulseless deformed limb urgently realign, reduce any dislocation and splint. Repeat the examination immediately."
    ],
    [
     "Якщо після вправлення пульс не пальпується, триває кровотеча або збільшується гематома, негайно виконайте хірургічну ревізію. Не затримуйте реваскуляризацію заради ангіографії. Капілярне наповнення чи сигнал доплера не виключають ушкодження.",
     "If a palpable pulse remains absent, bleeding continues or a haematoma expands after reduction, explore immediately. Do not delay revascularisation for angiography. Capillary refill or a Doppler signal cannot exclude injury."
    ],
    [
     "У стабільного пацієнта без показань до негайної ревізії слабший пульс або інша підозра на ушкодження потребують термінової КТ-ангіографії, за потреби разом із КТ усього тіла. Якщо обстеження чи реконструкція недоступні, негайно узгодьте переведення, передайте час ішемії, накладання турнікета й результати повторних оглядів.",
     "In a stable patient without indications for immediate exploration, weaker pulses or other suspicion warrant urgent CT angiography, combined with whole-body CT if needed. If imaging or reconstruction is unavailable, arrange emergency transfer and hand over ischaemia onset, tourniquet time and serial findings."
    ],
    [
     "При припиненні кровоплину через перелом довгої кістки спершу відновіть перфузію тимчасовим внутрішньосудинним шунтом. Далі швидко стабілізуйте перелом, перевірте дистальний кровоплин і виконайте остаточну реконструкцію артерії прямим швом або вставкою трансплантата.",
     "For a devascularised limb after long-bone fracture restore perfusion first with a temporary intravascular shunt. Rapidly stabilise the fracture, recheck distal flow and proceed to definitive direct repair or interposition grafting."
    ],
    [
     "Судинна команда може обрати нагляд за окремими неоклюзійними ушкодженнями ступеня 1 або 2 за ESVS, якщо перфузія збережена, активної кровотечі немає та доступні повторні огляди й візуалізація. При погіршенні перфузії негайно перегляньте тактику.",
     "The vascular team may observe selected non-occlusive ESVS grade 1 or 2 lesions with intact perfusion, no active bleeding and reliable clinical and imaging follow-up. Any deterioration in perfusion requires immediate reassessment."
    ],
    [
     "Після реперфузії завжди оцініть потребу у фасціотомії. Якщо її відкладено, вкажіть підстави й відповідального хірурга. Поки зберігається ризик компартмент-синдрому, щогодини перевіряйте біль, напруження лож, рухи, чутливість і кровоплин. Втрата пульсу чи сигналу потребує негайного огляду судинного хірурга.",
     "Always assess the need for fasciotomy after reperfusion. If deferred, document why and name the senior surgeon. While compartment syndrome remains a risk, check pain, compartment tension, movement, sensation and perfusion hourly. Loss of a pulse or signal requires immediate vascular review."
    ],
    [
     "Після реконструкції оцініть співвідношення ризиків тромбозу й кровотечі перед призначенням монотерапії антиагрегантом. Заплануйте контроль зони реконструкції з оцінкою пульсу та перфузії. Розгляньте дуплексне сканування через 1 місяць, раніше — за появи симптомів або патологічних знахідок при огляді.",
     "After arterial reconstruction balance thrombosis and bleeding risk before single antiplatelet therapy. Schedule vascular follow-up with pulse and perfusion assessment. Consider duplex ultrasound at 1 month or earlier for symptoms or abnormal examination findings."
    ]
   ],
   "drugs": [],
   "minMonths": 216,
   "refs": [
    [
     "BOASt · Arterial injuries · June 2026 · §§1–18 and note ii",
     "https://www.boa.ac.uk/resource/diagnosis-and-management-of-arterial-injuries-associated-with-musculoskeletal-trauma.html"
    ],
    [
     "NICE NG37 · Vascular injury and compartment syndrome · §§1.2.1–1.2.7, p. 8",
     "https://www.nice.org.uk/guidance/ng37/resources/fracturescomplex-assessment-and-management-pdf-1837397402053#page=8"
    ],
    [
     "ESVS 2025 · Vascular trauma · recommendations 82–84, 89, 94, 96–98",
     "https://uu.diva-portal.org/smash/get/diva2%3A1943947/FULLTEXT01.pdf#page=35"
    ],
    [
     "BOASt · Compartment syndrome · July 2025 · §§2–13 and pressure thresholds",
     "https://www.boa.ac.uk/resource/boast-10-pdf.html"
    ]
   ]
  },
  {
   "id": "knee-dislocation",
   "title": [
    "Вивих гомілки · підколінна артерія та нерви",
    "Knee dislocation · popliteal artery and nerves"
   ],
   "scope": [
    "Дорослі з тибіофеморальним вивихом або підозрою на самовільне вправлення. Значний набряк і груба нестабільність після епізоду деформації важливі навіть за нормальної осі на знімку.",
    "Adults with tibiofemoral dislocation or suspected spontaneous reduction. Marked swelling and gross instability after transient deformity matter even with normal radiographic alignment."
   ],
   "keywords": "knee dislocation tibiofemoral MLKI KD multiligament ligament popliteal artery peroneal nerve foot drop ABI ABPI CTA вивих коліна гомілки колінного суглоба зв’язки ушкодження кількох зв’язок підколінна артерія малогомілковий нерв КПІ КТА нестабільне коліно звих коліна деформація після вправлення зміщення unstable knee popliteal injury spontaneous reduction",
   "alert": [
    "Негайно вправте вивих. Навіть тепла стопа зі збереженим пульсом не виключає ушкодження підколінної артерії або відстроченого тромбозу. Зникнення пульсу, похолодання стопи чи новий неврологічний дефіцит вимагають негайного огляду хірурга.",
    "Reduce a persisting dislocation immediately. A warm foot with palpable pulses cannot exclude popliteal injury or delayed thrombosis. Pulse loss, a cool foot or a new neurological deficit requires immediate surgical review."
   ],
   "steps": [
    [
     "До та відразу після вправлення й шинування зафіксуйте час, порівняйте пульс на тильних артеріях стоп і задніх великогомілкових артеріях. Перевірте тильне й підошовне згинання стопи та чутливість тилу й підошви для оцінки малогомілкового й великогомілкового нервів.",
     "Before and immediately after reduction and splinting, record the time and compare dorsalis pedis and posterior tibial pulses bilaterally. Check ankle dorsiflexion, plantar flexion and dorsal and plantar sensation for peroneal and tibial nerve function."
    ],
    [
     "Забезпечте знеболення та за потреби седацію під моніторингом. Якщо закрите вправлення неможливе, переходьте до екстреного відкритого вправлення. Після успішного вправлення зафіксуйте коліно шиною чи ортезом і підтвердьте конґруентність на прямому й бічному знімках.",
     "Provide analgesia and monitored sedation as needed. If closed reduction fails, proceed to emergency open reduction. After successful reduction immobilise in a splint or brace and confirm congruity on AP and lateral radiographs."
    ],
    [
     "Якщо після вправлення немає пальпованого пульсу, триває кровотеча або збільшується гематома, негайно залучіть судинного хірурга для ревізії. Візуалізація не має затримувати відновлення кровоплину.",
     "If a palpable pulse is absent after reduction, bleeding persists or a haematoma expands, involve vascular surgery for immediate exploration. Imaging must not delay restoration of flow."
    ],
    [
     "За стабільної гемодинаміки без показань до негайної ревізії виконайте термінову КТ-ангіографію за протоколом для підозрюваного вивиху. Слабший пульс або будь-які сумніви щодо перфузії вимагають негайної консультації судинного хірурга, навіть за нормальних результатів досліджень.",
     "If stable without indications for immediate exploration, obtain urgent CT angiography under a suspected-dislocation pathway. A weaker pulse or persistent concern about perfusion warrants immediate vascular consultation even after reassuring investigations."
    ],
    [
     "Якщо місцевий протокол передбачає кісточково-плечовий індекс (КПІ), за порогом MSD значення ≤0,90 вимагає негайної судинної консультації. ESVS застерігає від використання КПІ для підтвердження або виключення травми судини. Нормальний КПІ не скасовує показань до ангіографії.",
     "Where local protocols include an ankle–brachial index (ABI), the MSD threshold of ≤0.90 triggers immediate vascular consultation. ESVS advises against using ABI to diagnose or exclude traumatic arterial injury. A normal ABI does not override indications for angiography."
    ],
    [
     "Після вправлення спостерігайте в стаціонарі 24–48 год з повторними оглядами судин, нервів і м’язових лож. За ризику компартмент-синдрому оглядайте щогодини. При будь-якій зміні — негайно. Якщо неможливо забезпечити необхідну ангіографію, судинну допомогу чи надійний нагляд, організуйте термінове переведення.",
     "Observe in hospital for 24–48 h after reduction with serial vascular, nerve and compartment checks. Assess hourly while at risk of compartment syndrome and immediately on any change. Arrange urgent transfer if required angiography, vascular care or reliable monitoring is unavailable."
    ],
    [
     "Якщо ортез не втримує вправлення, застосуйте тимчасовий зовнішній фіксатор через колінний суглоб. Розгляньте його також при тяжкій відкритій травмі, нестабільному переломі чи потребі захистити судинну реконструкцію. Після фіксації повторно перевірте кровоплин і нерви.",
     "If bracing fails to maintain reduction, use a temporary knee-spanning external fixator. Also consider it for a severe open injury, an unstable associated fracture or protection of a vascular repair. Recheck perfusion and nerve function after fixation."
    ],
    [
     "Після відновлення перфузії та стабілізації суглоба сплануйте оцінку зв’язкового апарату й етапність реконструкції з хірургом коліна. У призначеннях вкажіть режим фіксації, межі рухів та осьового навантаження з урахуванням стану м’яких тканин і захисту судинного шва.",
     "After perfusion and joint stability are restored, plan ligament assessment and staged reconstruction with the knee team. Specify brace settings, range of motion and weight-bearing limits according to soft-tissue condition and protection of any vascular repair."
    ]
   ],
   "drugs": [],
   "minMonths": 216,
   "refs": [
    [
     "Wharton et al. · JAAOS 2026 · Evaluation and management of knee dislocations, pp. e477–e487",
     "https://pubmed.ncbi.nlm.nih.gov/40986691/"
    ],
    [
     "Adams & Roward · Orthop Clin North Am 2025 · Post-reduction monitoring, pp. 299–304",
     "https://pubmed.ncbi.nlm.nih.gov/41101918/"
    ],
    [
     "Frimley Health NHS · Knee dislocation and MLKI · December 2025 · local pathway §§2–11",
     "https://guidelines.fhft.nhs.uk/Orthopaedics_and_Trauma-Knee_Dislocation_and_Suspected_Multi-Ligament_Knee_Injury_Initial_Management"
    ],
    [
     "MSD Manual · Tibiofemoral dislocations · September 2026 · Diagnosis and treatment",
     "https://www.msdmanuals.com/professional/injuries-poisoning/dislocations/knee-tibiofemoral-dislocations"
    ],
    [
     "BOASt · Arterial injuries · June 2026 · §§1–18 and note ii",
     "https://www.boa.ac.uk/resource/diagnosis-and-management-of-arterial-injuries-associated-with-musculoskeletal-trauma.html"
    ],
    [
     "NICE NG37 · Vascular injury and compartment syndrome · §§1.2.1–1.2.7, p. 8",
     "https://www.nice.org.uk/guidance/ng37/resources/fracturescomplex-assessment-and-management-pdf-1837397402053#page=8"
    ],
    [
     "ESVS 2025 · Vascular trauma · recommendations 82–84, 89, 94, 96–98",
     "https://uu.diva-portal.org/smash/get/diva2%3A1943947/FULLTEXT01.pdf#page=35"
    ],
    [
     "BOASt · Compartment syndrome · July 2025 · §§2–13 and pressure thresholds",
     "https://www.boa.ac.uk/resource/boast-10-pdf.html"
    ]
   ]
  },
  {
   "id": "bite-hand",
   "minMonths": 216,
   "keywords": "укушена рана укус кисті людини кота собаки зуб кулак human cat dog animal bite hand fight bite clenched fist Eikenella Pasteurella MCP п’ястково-фаланговий правець сказ tetanus rabies рана після бійки кулак зуби подряпина котячий укус собаки cat dog bite fight wound over knuckle",
   "title": [
    "Укуси кисті · людина, кіт, собака",
    "Hand bites · human, cat and dog"
   ],
   "scope": [
    "Дорослі з укусом людини, кота чи собаки в ділянці кисті. Оцініть глибину ушкодження, показання до ревізії та наявність інфекції. Для укусів диких і екзотичних тварин визначте специфічні ризики з інфекціоністом.",
    "Adults with human, cat or dog bites to the hand. Assess depth, indications for exploration and evidence of infection. For wild or exotic animals assess species-specific risks with infectious diseases."
   ],
   "alert": [
    "Рана над п’ястково-фаланговим суглобом після удару кулаком об зуби потребує термінової хірургічної ревізії. Інфекція, ішемія, проникнення в суглоб або піхву, відкритий перелом чи значна втрата тканин вимагають негайної допомоги хірурга кисті.",
    "A wound over a knuckle after punching teeth needs urgent surgical exploration. Infection, ischaemia, joint or sheath penetration, open fracture or major tissue loss requires emergency hand surgery assessment."
   ],
   "steps": [
    [
     "Запишіть час і механізм. Оцініть кровоплин, чутливість і рухи. При ударі об зуби огляньте рану також зі зігнутими пальцями. Перевірте розгинач і капсулу. На рентґенограмах шукайте перелом та уламок зуба.",
     "Record time and mechanism. Test perfusion, sensation and motion. For a fight bite also inspect with the fist flexed. Assess the extensor and capsule. Obtain radiographs for fracture and tooth fragments."
    ],
    [
     "Рясно промийте рану, видаліть забруднення. Залиште рану після удару об зуби відкритою. Перевірте профілактику правця, після контакту з твариною — сказу. При укусі людини оцініть ризик контакту з кров’ю для обох осіб і потребу в постконтактній профілактиці.",
     "Irrigate thoroughly and remove debris. Leave fight bites open. Assess tetanus protection and, after animal exposure, rabies risk. For human bites assess blood exposure and post-exposure prophylaxis for both people."
    ],
    [
     "Скеруйте всі укуси людини з порушенням цілости шкіри до хірурга кисті. За показаннями виконайте первинну обробку в межах 24 год від травми. При загрозі глибоким структурам, значному забрудненні або сепсисі дійте негайно. За відсутности належних умов організуйте переведення.",
     "Refer all skin-breaking human bites for hand surgery review. Perform indicated initial surgery within 24 h of injury. Act immediately for threatened deep structures, gross contamination or sepsis. Transfer if adequate facilities are unavailable."
    ],
    [
     "Без інфекції. За цілої шкіри антибіотик не потрібний. Після укусу людини або кота до крові призначте профілактику. За ушкодження шкіри без кровотечі розгляньте її при укусі людини в кисть або ймовірно глибокому укусі кота.",
     "Uninfected wound. Intact skin needs no antibiotic. Offer prophylaxis for human or cat bites drawing blood. If skin is broken without bleeding, consider prophylaxis for a human bite to the hand or a potentially deep cat bite."
    ],
    [
     "Укус собаки. За NICE без кровотечі профілактику не призначають. Якщо є кровотеча, призначте її при проколі, розчавленні, глибокій або забрудненій рані, значному ушкодженні тканин. В інших випадках із кровотечею розгляньте профілактику через локалізацію на кисті.",
     "Dog bite. NICE advises no prophylaxis if no blood was drawn. If bleeding occurred, offer prophylaxis for puncture, crush, deep or contaminated wounds or significant tissue injury. Otherwise consider it for a bleeding wound because the hand is high risk."
    ],
    [
     "Наростання болю, запалення, виділення чи гарячка потребують лікування. Візьміть виділення для посіву, при операції — глибокі зразки. Розпочніть антибіотик без зволікання. За тяжкого стану або неможливости приймати ліки перорально почніть в/в.",
     "Increasing pain, inflammation, discharge or fever warrants treatment. Culture discharge and collect deep samples at surgery. Start antibiotics promptly. Use IV therapy for severe illness or inability to take oral treatment."
    ],
    [
     "За NICE профілактика триває 3 дні, лікування більшости інфікованих ран — 5 днів. За значного руйнування тканин після огляду можливий курс до 7 днів. При інфекції суглоба, піхви або кістки потрібен окремий план.",
     "NICE prophylaxis lasts 3 days and treatment of most infected wounds 5 days. Consider up to 7 days after review for substantial tissue destruction. Septic arthritis, sheath or bone infection needs its own plan."
    ],
    [
     "Призначте елевацію кисті щонайменше на 48 год і ранню мобілізацію з урахуванням реконструйованих структур. За прогресування симптомів або непропорційного болю негайно повторіть огляд. За відсутности поліпшення через 24–48 год перевірте глибокі простори кисті, сухожилкові піхви й суглоби.",
     "Prescribe hand elevation for at least 48 h and early mobilisation within the limits of the repair. Reassess immediately for progression or disproportionate pain. If there is no improvement in 24–48 h reassess deep spaces, tendon sheaths and joints."
    ]
   ],
   "drugs": [
    "amoxicillin-clavulanate",
    "doxycycline",
    "metronidazole",
    "cefuroxime"
   ],
   "refs": [
    [
     "BSSH · Human and animal bites to the hand",
     "https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/8%20Bites.pdf"
    ],
    [
     "NICE NG184 · Bites, §§1.1–1.2 and adult Table 1",
     "https://www.nice.org.uk/guidance/ng184/resources/human-and-animal-bites-antimicrobial-prescribing-pdf-66142021681861#page=10"
    ],
    [
     "American Family Physician · Acute hand infections, deep infections and fight bites",
     "https://www.aafp.org/afp/2019/0215/p228"
    ]
   ]
  },
  {
   "id": "flexor-sheath",
   "minMonths": 216,
   "keywords": "кисть палець згинач інфекція сухожилкова піхва гнійний тендовагініт теносиновіт Канавела Канавеля Kanavel pyogenic flexor sheath infection PFT hand finger набряк пальця біль при пасивному розгинанні веретеноподібний зігнутий палець swollen finger painful passive extension fusiform swelling",
   "title": [
    "Гнійний теносиновіт згиначів пальця",
    "Pyogenic flexor tenosynovitis"
   ],
   "scope": [
    "Дорослі. Болісно набряклий палець після проколу, порізу або укусу. Оцініть поширення інфекції на долоню.",
    "Adults. Painful swollen digit after puncture, cut or bite. Check for spread into the palm."
   ],
   "alert": [
    "Підозра на інфекцію піхви згиначів — показання до невідкладної оцінки в хірургії кисті, в/в антибіотикотерапії та підготовки до промивання піхви. Якщо операційна недоступна, розпочніть антибіотикотерапію до термінового переведення.",
    "Suspected flexor sheath infection requires immediate hand surgery assessment, IV antibiotics and preparation for sheath irrigation. If surgery is unavailable, start IV antibiotics before urgent transfer."
   ],
   "steps": [
    [
     "Перевірте ознаки Канавела. Біль при пасивному розгинанні, болючість уздовж піхви згиначів, веретеноподібний набряк і напівзігнуте положення пальця. Неповна картина й нормальні маркери запалення не виключають інфекції.",
     "Check Kanavel signs. Pain on passive extension, flexor sheath tenderness, fusiform swelling and a partly flexed resting posture. Incomplete signs and normal inflammatory markers do not exclude infection."
    ],
    [
     "Оцініть перфузію, чутливість і системний стан. Підніміть кисть і накладіть шину в безпечному положенні зі згинанням п’ястково-фалангових суглобів і розгинанням міжфалангових у межах переносимості.",
     "Check perfusion, sensation and systemic status. Elevate and splint in the safe position with metacarpophalangeal flexion and interphalangeal extension as tolerated."
    ],
    [
     "Негайно розпочніть в/в терапію проти стафілококів і стрептококів за місцевим протоколом. Врахуйте MRSA. Після укусу й при імуносупресії передбачте також грамнегативну та анаеробну флору. Візьміть матеріал із піхви під час операції та звузьте спектр за посівом.",
     "Start local protocol IV therapy against staphylococci and streptococci immediately. Address MRSA risk. Include Gram-negative and anaerobic cover after bites and in immunosuppression. Collect sheath specimens at surgery and narrow to culture results."
    ],
    [
     "Більшості потрібне термінове промивання. Лише за дуже ранніх легких проявів хірург кисті може обрати в/в терапію під постійним наглядом у стаціонарі. Оперуйте при будь-якому погіршенні або за відсутности чіткого поліпшення за 12–24 год.",
     "Most patients require urgent washout. Only in very early mild cases may the hand surgeon trial IV therapy under close inpatient observation. Operate if worse at any point or without clear improvement in 12–24 h."
    ],
    [
     "Оперуйте якнайшвидше, за стандартом BSSH не пізніше 24 год від рішення. За життєздатного сухожилка промийте піхву фізіологічним розчином від проксимального до дистального доступу до чистого відтоку. Забезпечте вільний вихід рідини, щоб не підвищити тиск у пальці.",
     "Operate as soon as possible, within the BSSH maximum of 24 h from the decision. If the tendon is viable, irrigate the sheath with saline from proximal to distal access until clear. Ensure free drainage to avoid raising digital pressure."
    ],
    [
     "При некрозі розширте доступ для відкритої хірургічної обробки. За наявности гною BSSH рекомендує запланувати повторне промивання через 48 год. При погіршенні проведіть ревізію раніше.",
     "With necrosis extend exposure for open debridement. For purulence BSSH recommends a planned repeat washout at 48 h. Re-explore earlier if deteriorating."
    ],
    [
     "За життєздатного сухожилка й відсутности обмежень через супутню реконструкцію розпочніть контрольовані активні рухи з терапевтом кисті вже наступного дня. Щотижня впродовж щонайменше 6 тижнів оцінюйте набряк, сумарну амплітуду активних рухів і ковзання сухожилка.",
     "With a viable tendon and no restrictions from concomitant repairs, start supervised active motion as early as the first postoperative day. Review oedema, total active motion and tendon glide at weekly hand therapy sessions for at least 6 weeks."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "BSSH · Flexor sheath infection",
     "https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/10%20Flexor%20sheath%20infection.pdf"
    ],
    [
     "American Family Physician · Acute hand infections, deep infections and fight bites",
     "https://www.aafp.org/afp/2019/0215/p228"
    ],
    [
     "Chapman & Ilyas · Pyogenic flexor tenosynovitis, treatment strategies",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6894957/"
    ],
    [
     "Pyogenic flexor tenosynovitis · Assessment and management",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC4753835/"
    ]
   ]
  },
  {
   "id": "flexor-tendon",
   "minMonths": 216,
   "keywords": "кисть пальці палець згинач сухожилок сухожилля поріз рана розрив шов FDP FDS DIP PIP flexor tendon laceration repair volar zone II hand finger не згинається палець не може зігнути палець поріз долоні cannot flex finger palm cut",
   "title": [
    "Відкрите ушкодження сухожилків згиначів",
    "Open flexor tendon injury"
   ],
   "scope": [
    "Дорослі. Рана долонної поверхні пальця або кисті. Збережене згинання не виключає часткового перетину.",
    "Adults. Volar finger or palm wound. Preserved flexion does not exclude partial division."
   ],
   "alert": [
    "Ішемія пальця, неконтрольована кровотеча, відкритий перелом або глибока інфекція вимагають невідкладної хірургічної допомоги. Не відкладайте переведення заради УЗД.",
    "Digital ischaemia, uncontrolled bleeding, open fracture or deep infection requires emergency surgical care. Do not delay transfer for ultrasound."
   ],
   "steps": [
    [
     "До анестезії задокументуйте капілярне наповнення та двоточкову дискримінацію з обох боків пальця. Оцініть каскад пальців у спокої й тенодезний ефект при розгинанні зап’ястка. Уточніть положення кисті в момент травми.",
     "Before anaesthesia document capillary refill and two-point discrimination on both sides of the digit. Assess the resting digital cascade and tenodesis effect with wrist extension. Establish hand position at injury."
    ],
    [
     "Ізольована проба FDP — активне згинання дистального міжфалангового суглоба при утриманні проксимального в розгинанні. Проба FDS — активне згинання проксимального міжфалангового суглоба при фіксації інших пальців у розгинанні.",
     "Isolate FDP by testing active distal interphalangeal flexion with the proximal interphalangeal joint held extended. Test FDS by assessing active proximal interphalangeal flexion with the other digits held extended."
    ],
    [
     "Шукайте стороннє тіло й перелом за механізмом травми. За підозри на скло виконайте рентґенографію. Якщо безперервність сухожилка сумнівна, розгляньте УЗД. Промийте рану, накладіть стерильну пов’язку й захисну шину, перевірте профілактику правця.",
     "Assess for a foreign body and fracture according to mechanism. Obtain radiographs for suspected glass. Consider ultrasound for uncertain tendon continuity. Irrigate, apply a sterile dressing and protective splint, and review tetanus prophylaxis."
    ],
    [
     "За ізольованої травми зі збереженим кровоплином організуйте огляд хірурга кисті бажано впродовж 24 год. Повний перетин із втратою функції зазвичай потребує шва. За окремих часткових ушкоджень після ревізії можливе захищене відновлення рухів без шва, якщо сухожилок ковзає вільно.",
     "For an isolated perfused injury arrange hand review ideally within 24 h. Complete division with lost function usually requires repair. Selected partial injuries may undergo protected mobilisation without repair after exploration confirms free gliding."
    ],
    [
     "За показаннями відновіть сухожилок у чистій рані протягом 4 діб від травми за стандартом BSSH. За інфекції чи значного забруднення спершу проведіть хірургічну обробку. Узгодьте відтерміноване відновлення.",
     "When indicated, repair in a clean wound within 4 days of injury under BSSH standards. For infection or gross contamination, debride first and plan delayed reconstruction."
    ],
    [
     "Приклад BSSH для зони II в дорослого — блокувальний внутрішньосухожилковий шов щонайменше з 4 нитками через лінію розриву, калібр 3-0 або товщий відповідно до розміру сухожилка. Запишіть рівень, техніку та стан кільцеподібних зв’язок.",
     "A BSSH example for adult zone II uses a locking core repair with at least 4 strands crossing the repair, calibre 3-0 or thicker according to tendon size. Document level, technique and any pulley damage or release."
    ],
    [
     "Перший сеанс терапії кисті через 3–5 днів після операції, далі щотижня щонайменше 6 тижнів. Визначте межі захищених рухів, строки відмови від ортеза й початку силового захвату за зоною ушкодження, міцністю шва та супутніми реконструкціями.",
     "Start hand therapy 3–5 days after repair, then review weekly for at least 6 weeks. Prescribe protected motion, orthosis weaning and timing of resisted grip according to the injury zone, repair strength and associated reconstructions."
    ],
    [
     "Контроль щонайменше до 12 тижнів. Вимірюйте сумарну амплітуду активних рухів. Раптова втрата згинання потребує негайного огляду через можливий розрив шва. Поступове відставання активних рухів від пасивних може свідчити про спайки.",
     "Follow for at least 12 weeks. Measure total active motion. Sudden loss of flexion needs immediate assessment for repair rupture. A gradually widening gap between active and passive motion may indicate adhesions."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "BSSH · Lacerations with flexor tendon involvement",
     "https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/3%20Flexor%20tendon%20final.pdf"
    ],
    [
     "BSSH · Flexor tendon injury, rehabilitation and complications",
     "https://www.bssh.ac.uk/patients/conditions/26/flexor_tendon_injury"
    ],
    [
     "Flexor tendon lacerations · Examination and early care",
     "https://www.ncbi.nlm.nih.gov/books/NBK493223/"
    ],
    [
     "AAOS · Flexor tendon injuries",
     "https://orthoinfo.aaos.org/en/diseases--conditions/flexor-tendon-injuries/"
    ],
    [
     "Al-Qattan · Selected partial zone II injuries, J Hand Surg Am",
     "https://pubmed.ncbi.nlm.nih.gov/11119672/"
    ],
    [
     "BSSH · Human and animal bites to the hand",
     "https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/8%20Bites.pdf"
    ]
   ]
  },
  {
   "id": "hip-fracture",
   "minMonths": 216,
   "title": [
    "Перелом проксимального відділу стегна",
    "Hip fracture · older adults"
   ],
   "keywords": "старший вік ортогеріатрія шийка стегна перелом шийки стегнової кістки вертлюговий остеосинтез ендопротезування кульшовий суглоб прихований перелом МРТ рентген рентґен пулюївський hip fracture fragility neck of femur NOF extracapsular intracapsular occult trochanteric THA DHS CMN orthogeriatrics біль у пахвині в паху кульшовому суглобі після падіння не може стати на ногу коротша нога негативний знімок groin hip pain after fall unable to bear weight negative xray",
   "scope": [
    "Пацієнти старшого віку після низькоенергетичної травми. До вибору операції зафіксуйте вихідну мобільність, когнітивний стан та незалежність у повсякденній діяльності.",
    "Older adults after low-energy injury. Document pre-fracture mobility, cognition and independence in activities of daily living before selecting surgery."
   ],
   "alert": [
    "За стійкого пахвинного болю чи неможливости осьового навантаження попри негативні рентґенограми виключіть окультний перелом. До уточнення діягнозу розвантажте кінцівку.",
    "Persistent groin pain or inability to bear weight despite negative radiographs warrants investigation for occult fracture. Protect the limb from loading pending diagnosis."
   ],
   "steps": [
    [
     "Розпочніть аналгезію негайно. Оцініть ефект у межах 30 хв, надалі щогодини до переведення у відділення. За недостатнього ефекту або для зменшення потреби в опіоїдах додайте периферичну нервову блокаду за наявности відповідної компетенції. Рутинне витягнення не показане.",
     "Start analgesia immediately. Reassess within 30 min and hourly until settled on the ward. For inadequate relief or opioid sparing, add a peripheral nerve block by a trained practitioner. Routine traction is not indicated."
    ],
    [
     "Якщо на якісних знімках перелому не видно, але підозра зберігається, призначте МРТ. За протипоказань або неможливости виконати МРТ упродовж 24 год розгляньте КТ. Якщо сумніви залишилися після КТ, потрібна МРТ. Без доступу до візуалізації чи операції організуйте переведення зі знеболенням і розвантаженням кінцівки.",
     "If adequate radiographs are negative but suspicion persists, obtain MRI. Consider CT if MRI is contraindicated or unavailable within 24 h. Obtain MRI if suspicion persists after CT. If imaging or surgery is unavailable, arrange transfer with analgesia and protect the limb from loading."
    ],
    [
     "Оперуйте в день госпіталізації або наступного дня. Разом з анестезіологом і геріатром одразу коригуйте гіповолемію, анемію, електролітні порушення та серцево-легеневу декомпенсацію. Звірте останню дозу антикоагулянту й узгодьте тромбопрофілактику.",
     "Operate on admission day or the following day. Work with anaesthesia and geriatrics to correct hypovolaemia, anaemia, electrolyte derangement and cardiopulmonary decompensation promptly. Check the last anticoagulant dose and plan thromboprophylaxis."
    ],
    [
     "При зміщеному внутрішньокапсульному переломі запропонуйте ендопротезування з цементованою ніжкою. Тотальне розгляньте, якщо пацієнт ходив надворі самостійно щонайбільше з ціпком, переносить таке втручання і, ймовірно, збереже побутову самостійність понад 2 роки. В інших випадках розгляньте геміартропластику.",
     "For displaced intracapsular fractures offer arthroplasty with a cemented stem. Consider total replacement if the patient walked independently outdoors with at most a stick, is fit for the procedure and is likely to remain independent in daily activities beyond 2 years. Otherwise consider hemiarthroplasty."
    ],
    [
     "При стабільному вколоченому переломі шийки обговоріть внутрішню фіксацію, ендопротезування або у вибраних випадках консервативне лікування з наглядом. За паліятивної мети оцініть, чи полегшить операція біль і догляд.",
     "For a stable impacted neck fracture discuss fixation, hemiarthroplasty or selected nonoperative care with surveillance. Even when care is palliative, assess whether surgery would improve comfort and nursing care."
    ],
    [
     "За AAOS при стабільному міжвертлюговому переломі оберіть ковзний стегновий ґвинт із пластиною або цефаломедулярний стрижень. За нестабільного, зворотно-косого чи підвертлюгового перелому рекомендований цефаломедулярний стрижень.",
     "AAOS recommends a sliding hip screw or cephalomedullary nail for stable intertrochanteric fractures. Use a cephalomedullary nail for unstable intertrochanteric, reverse oblique or subtrochanteric fractures."
    ],
    [
     "Мета операції — одразу дозволити повне навантаження за переносністю. Запишіть винятки та їх причини. За відсутности протипоказань наступного дня з фізичним терапевтом почніть пересаджування, вставання і ходьбу з опорою. Мобілізуйте щодня.",
     "Aim for immediate full weight bearing as tolerated. Document any restrictions and why. Unless contraindicated, start transfers, standing and assisted walking with physiotherapy the next day. Mobilise daily."
    ],
    [
     "Щодня перевіряйте свідомість і стан шкіри. Перед ранньою випискою з підтримкою підтвердіть медичну стабільність, здатність брати участь у реабілітації, пересідати й долати коротку відстань. Організуйте подальшу реабілітацію, профілактику падінь і лікування остеопорозу.",
     "Review cognition and skin daily. Before early supported discharge confirm medical stability, capacity to participate in rehabilitation, transfers and short-distance mobility. Arrange ongoing rehabilitation, falls prevention and osteoporosis care."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "NICE CG124 · Hip fracture management §§1.1–1.8",
     "https://www.nice.org.uk/guidance/cg124/resources/hip-fracture-management-35109449902789"
    ],
    [
     "AAOS · Management of Hip Fractures in Older Adults, pp. 7–11",
     "https://www.aaos.org/globalassets/quality-and-practice-resources/hip-fractures-in-the-elderly/hipfxcpg.pdf"
    ],
    [
     "Kellock et al. · CT for occult proximal femoral fractures, meta-analysis",
     "https://pubmed.ncbi.nlm.nih.gov/31461322/"
    ],
    [
     "NICE CG103 · Delirium §§1.2–1.7",
     "https://www.nice.org.uk/guidance/cg103/resources/delirium-prevention-diagnosis-and-management-in-hospital-and-longterm-care-pdf-35109327290821"
    ]
   ]
  },
  {
   "id": "delirium",
   "minMonths": 216,
   "title": [
    "Післяопераційний делірій",
    "Postoperative delirium"
   ],
   "keywords": "делірій деліріум сплутаність свідомости свідомості сонливість збудження дезорієнтація деменція галюцинації ортогеріатрія 4AT CAM ICU ICDSC confusion cognition dementia agitation sleepy hypoactive hyperactive сплутаність свідомості дезорієнтація сонливість збудження галюцинації confusion agitation disorientation drowsiness",
   "scope": [
    "Дорослі в ортопедичному відділенні. Особливо високий ризик за перелому стегна, деменції, тяжкого стану або віку ≥65 років.",
    "Adults on an orthopaedic ward. Hip fracture, dementia, severe illness or age ≥65 years increases risk."
   ],
   "alert": [
    "Раптове пригнічення свідомости, гіповентиляція після опіоїдів, гіпоксія, гіпоглікемія, сепсис або новий вогнищевий дефіцит потребують негайного втручання. Не чекайте результату скринінгу.",
    "Acute reduced consciousness, hypoventilation after opioids, hypoxia, hypoglycaemia, sepsis or a new focal deficit require immediate action. Do not wait for screening."
   ],
   "steps": [
    [
     "Уточніть у близьких звичний стан пацієнта. Упродовж 24 год від госпіталізації складіть план профілактики. Забезпечте окуляри, слуховий апарат, видимий годинник і календар, денне світло та нічний спокій.",
     "Ask family about the usual mental state. Plan prevention within 24 h of admission. Provide glasses, hearing aids, a visible clock and calendar, daylight and a quiet night."
    ],
    [
     "Щонайменше щодня шукайте зміни за останні години чи дні. Неуважність, відстороненість, уповільнені відповіді та відмова від їжі можуть бути проявами гіпоактивного делірію.",
     "Check at least daily for changes over hours or days. Inattention, withdrawal, slowed responses and reduced intake may signal hypoactive delirium."
    ],
    [
     "За появи змін у палаті використайте 4AT. Результат ≥4 вказує на можливий делірій, 1–3 на можливе когнітивне порушення. Навіть 0 не виключає делірію. У післянаркозній палаті та інтенсивній терапії застосуйте CAM-ICU або ICDSC. Діягноз підтвердіть клінічно.",
     "For new changes on the ward use 4AT. A score ≥4 suggests delirium, 1–3 suggests cognitive impairment. Even 0 cannot exclude delirium. Use CAM-ICU or ICDSC in recovery or intensive care. Confirm clinically."
    ],
    [
     "Перевірте дихання, сатурацію, тиск, температуру й глікемію. Оцініть біль, крововтрату, інфекцію, дегідратацію, затримку сечі та закреп. За показаннями перевірте гемоглобін, електроліти й функцію нирок. Після травми голови або за вогнищевих симптомів терміново оцініть потребу в КТ голови.",
     "Check breathing, oxygen saturation, blood pressure, temperature and glucose. Assess pain, blood loss, infection, dehydration, urinary retention and constipation. Check haemoglobin, electrolytes and renal function as indicated. After head injury or with focal signs urgently assess the need for head CT."
    ],
    [
     "Усуньте причини. Перегляньте опіоїди, антихолінергічні та седативні препарати. Виключіть синдром відміни алкоголю чи бензодіазепінів. Забезпечте знеболення, пиття з урахуванням обмежень, ранню мобілізацію й видаліть непотрібні катетери.",
     "Treat the causes. Review opioids, anticholinergics and sedatives. Assess for alcohol or benzodiazepine withdrawal. Provide analgesia, fluids within restrictions and early mobilisation. Remove unnecessary catheters."
    ],
    [
     "Проводьте реорієнтацію із залученням близьких. При психомоторному збудженні розпочніть вербальну й невербальну деескалацію, зменште сенсорне перевантаження. Рутинне застосування антипсихотиків і бензодіазепінів не показане. Синдром відміни потребує окремого лікування.",
     "Reorient with family support. For agitation use verbal and non-verbal de-escalation and reduce sensory overload. Avoid routine antipsychotics and benzodiazepines. Manage withdrawal syndromes separately."
    ],
    [
     "При стійкому тяжкому дистресі чи ризику травмування попри деескалацію невідкладно переоцініть причину та показання до короткочасної медикаментозної корекції з урахуванням кардіальних і неврологічних ризиків. За персистенції делірію повторіть пошук тригерів і заплануйте когнітивну оцінку. Відобразіть перебіг у виписці.",
     "For persistent severe distress or risk of injury despite de-escalation, urgently reassess causes and the indication for short-term drug therapy, accounting for cardiac and neurological risks. For persistent delirium reassess triggers and arrange cognitive follow-up. Document the course at discharge."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "NICE CG103 · Delirium §§1.2–1.7",
     "https://www.nice.org.uk/guidance/cg103/resources/delirium-prevention-diagnosis-and-management-in-hospital-and-longterm-care-pdf-35109327290821"
    ],
    [
     "4AT · Clinical user guide and interpretation",
     "https://www.the4at.com/userguide"
    ],
    [
     "Scottish Delirium Association · Acute management pathway",
     "https://www.rightdecisions.scot.nhs.uk/media/20efk2b1/scottish-delirium-association-delirium-management-comprehensive-pathway.pdf"
    ],
    [
     "American Geriatrics Society · Postoperative delirium in older adults",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC5901697/"
    ],
    [
     "Hyland et al. · Perioperative opioid stewardship, table 10",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC8001960/"
    ]
   ]
  },
  {
   "id": "opioid-constipation",
   "minMonths": 216,
   "title": [
    "Закреп на тлі опіоїдів",
    "Opioid-induced constipation"
   ],
   "keywords": "закреп запор опіоїд морфін оксикодон трамадол випорожнення каловий завал парез кишківника кишкова непрохідність проносні послаблювальні OIC constipation laxatives PAMORA ileus faecal impaction fecal impaction немає випорожнень затримка калу no bowel movement constipation",
   "scope": [
    "Дорослі після ортопедичної операції на тлі опіоїдної аналгезії. Пероральні схеми застосовні за збереженого ковтання, прохідности кишківника й відсутности режиму натще.",
    "Adults on postoperative opioid analgesia after orthopaedic surgery. Oral regimens require safe swallowing, bowel patency and no restriction on oral intake."
   ],
   "alert": [
    "Наростання болю чи здуття живота, блювання із затримкою газів або перитонеальні симптоми потребують термінового огляду хірурга. До виключення парезу кишківника, непрохідности чи перфорації утримайтеся від проносних і налдемедину.",
    "Increasing abdominal pain or distension, vomiting with absent flatus or peritoneal signs require urgent surgical assessment. Withhold laxatives and naldemedine until ileus, obstruction and perforation are excluded."
   ],
   "steps": [
    [
     "Визначте дату останньої дефекації, вихідну частоту й консистенцію випорожнень, наявність натужування та відходження газів. Пальпуйте живіт і зіставте початок симптомів із призначенням опіоїду чи підвищенням його дози.",
     "Record last bowel movement, baseline stool frequency and consistency, straining and passage of flatus. Examine the abdomen and correlate symptom onset with opioid initiation or dose escalation."
    ],
    [
     "Зменшуйте потребу в опіоїді завдяки мультимодальному знеболенню. Організуйте ранню мобілізацію, доступ до туалету, приватність і достатнє пиття в межах призначеного об’єму. Щодня ведіть облік випорожнень.",
     "Reduce opioid requirements with multimodal analgesia. Provide early mobilisation, toilet access, privacy and hydration within fluid limits. Chart bowel movements daily."
    ],
    [
     "На початку регулярної опіоїдної терапії передбачте профілактику за місцевим протоколом. За збереженої роботи кишківника розгляньте один стимулювальний засіб. Не поєднуйте сену з бісакодилом.",
     "Plan prevention when regular opioids start, following local policy. If bowel function is intact consider a single stimulant laxative. Avoid combining senna and bisacodyl."
    ],
    [
     "При твердому калі або недостатній відповіді розгляньте макрогол з електролітами. Звірте сумісність препаратів. За інструкцією Senokot Adult не можна одночасно вживати інше проносне, тому при переході спершу скасуйте цей препарат.",
     "For hard stools or inadequate response consider macrogol with electrolytes. Check product compatibility. The Senokot Adult label prohibits other concurrent laxatives, so discontinue that product before switching."
    ],
    [
     "За відсутности ефекту повторно огляньте пацієнта. Рідкі підтікання можливі при каловому завалі. За підозри й відсутности протипоказань виконайте пальцеве дослідження прямої кишки. Завал потребує окремого лікування.",
     "If treatment fails, re-examine. Liquid seepage can indicate overflow around impacted stool. If suspected and safe, perform digital rectal examination. Impaction requires separate management."
    ],
    [
     "Налдемедин розгляньте лише при стійкому опіоїдному закрепі після адекватного курсу проносних і повторної оцінки. Не застосовуйте для рутинної ранньої післяопераційної профілактики. Після зменшення дози опіоїду перегляньте потребу в проносних. Коли опіоїд скасовано, припиніть налдемедин.",
     "Only consider naldemedine for persistent opioid-induced constipation after adequate laxative treatment and reassessment. Avoid routine early postoperative prophylaxis with it. Review laxative need as opioid doses fall. Stop naldemedine when the opioid stops."
    ]
   ],
   "drugs": [
    "bisacodyl",
    "senna",
    "macrogol",
    "naldemedine"
   ],
   "refs": [
    [
     "Hyland et al. · Perioperative opioid stewardship, table 10",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC8001960/"
    ],
    [
     "European expert consensus · Opioid-induced constipation",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6374852/"
    ],
    [
     "Postoperative ileus · Clinical findings and differential diagnosis",
     "https://www.ncbi.nlm.nih.gov/books/NBK560780/"
    ],
    [
     "NICE TA651 · Naldemedine after laxatives",
     "https://www.nice.org.uk/guidance/ta651/resources/naldemedine-for-treating-opioidinduced-constipation-pdf-82609193616325"
    ],
    [
     "Senokot 7.5 mg Adult · UK SmPC §§4.1–4.6",
     "https://www.medicines.org.uk/emc/product/11140/smpc"
    ],
    [
     "Rizmoic 200 micrograms · UK SmPC §§4.1–4.6",
     "https://www.medicines.org.uk/emc/product/10816/smpc"
    ]
   ]
  },
  {
   "id": "dvt-workup",
   "minMonths": 216,
   "keywords": "ВТЕ ТГВ ТЕЛА венозний тромбоз тромбоемболія антикоагуляція VTE DVT PE venous thrombosis pulmonary embolism anticoagulation Wells D-dimer duplex ultrasound D-димер Д-димер УЗД компресія набряк флегмазія phlegmasia набряк литки гомілки ноги однобічний біль у литці calf pain swollen leg swelling unilateral",
   "title": [
    "Підозра на тромбоз глибоких вен ноги",
    "Suspected lower limb DVT"
   ],
   "scope": [
    "Дорослі поза вагітністю. Однобічний набряк чи біль після травми, операції або іммобілізації. Строки за NICE стосуються результату обстеження.",
    "Nonpregnant adults. Unilateral swelling or pain after injury, surgery or immobilisation. NICE time targets refer to results being available."
   ],
   "alert": [
    "Задишка, біль у грудях, непритомність або гіпоксемія потребують негайної оцінки щодо ТЕЛА. Масивний болючий набряк із ціанозом чи порушенням чутливости загрожує кінцівці. Негайно залучіть судинного хірурга й виключіть компартмент-синдром.",
    "Dyspnoea, chest pain, syncope or hypoxaemia requires immediate PE assessment. Massive painful swelling with cyanosis or sensory loss threatens the limb. Obtain emergency vascular review and assess for compartment syndrome."
   ],
   "steps": [
    [
     "Порівняйте обидві нижні кінцівки, оцініть операційну рану, пов’язки та дистальний нейроваскулярний статус. Диференціюйте ТГВ із гематомою, інфекцією та компресією під ґіпсом. Проведена тромбопрофілактика не виключає ТГВ.",
     "Compare both lower limbs, inspect the surgical wound and dressings and document distal neurovascular status. Differentiate DVT from haematoma, infection and cast compression. Prior thromboprophylaxis does not exclude DVT."
    ],
    [
     "У стаціонарі низька оцінка за Wells ненадійна, а після операції D-димер часто підвищений. За клінічної підозри після значної травми організуйте компресійне УЗД без зволікання. Позитивний D-димер сам по собі не підтверджує ТГВ.",
     "Inpatients may have DVT despite a low Wells score. D-dimer is often elevated after surgery. When suspicion persists after major injury obtain urgent compression ultrasound. A positive D-dimer alone cannot confirm DVT."
    ],
    [
     "Якщо за алгоритмом потрібен D-димер, візьміть зразок до тимчасової лікувальної антикоагуляції. Після її початку негативний результат може бути хибним. За стійкої підозри потрібна візуалізація.",
     "If the pathway calls for D-dimer, collect it before interim therapeutic anticoagulation. A negative result drawn after treatment starts can be false. Obtain imaging for persistent suspicion."
    ],
    [
     "Якщо застосовна дворівнева шкала Wells для ТГВ і сума ≥2, потрібне УЗД проксимальних вен у межах 4 год. Якщо результат затримається, візьміть D-димер, за прийнятного ризику кровотечі розпочніть тимчасову лікувальну антикоагуляцію й отримайте результат УЗД у межах 24 год.",
     "When the two-level DVT Wells pathway applies and the score is ≥2, obtain proximal vein ultrasound within 4 h. If delayed, draw D-dimer, start interim therapeutic anticoagulation if bleeding risk permits and obtain the scan result within 24 h."
    ],
    [
     "За Wells ≤1 визначте високочутливий D-димер у межах 4 год. Негативний результат у цій групі виключає ТГВ. За позитивного потрібне УЗД у межах 4 год або до 24 год із тимчасовою лікувальною антикоагуляцією, якщо безпечно. Якщо результат D-димеру затримується понад 4 год, на час очікування також призначте таку антикоагуляцію, якщо безпечно.",
     "With Wells ≤1 obtain a high-sensitivity D-dimer within 4 h. A negative result excludes DVT in this group. If positive obtain ultrasound within 4 h or by 24 h with interim therapeutic anticoagulation if safe. Also offer interim therapy if D-dimer is delayed beyond 4 h."
    ],
    [
     "Перевірте гемостаз і час останньої дози антикоагулянту. За активної кровотечі утримайтеся від антикоагуляції. Після травми голови чи хребта, нещодавньої операції або за епідурального катетера негайно узгодьте тактику з хірургом та анестезіологом. Прискорте обстеження й переведення.",
     "Check haemostasis and the last anticoagulant dose. Withhold anticoagulation during active bleeding. Head or spinal injury, recent surgery or an epidural catheter requires immediate surgical and anaesthetic review. Expedite imaging and transfer."
    ],
    [
     "До першої лікувальної дози візьміть кров на загальний аналіз із тромбоцитами, показники функції нирок і печінки, ПЧ та АЧТЧ. За відсутности протипоказань не затримуйте показану антикоагуляцію, очікуючи аналізів. Перегляньте результати й скоригуйте лікування в межах 24 год.",
     "Before therapeutic dosing draw a full blood count with platelets, kidney and liver tests, PT and aPTT. If safe to proceed, do not delay indicated anticoagulation for results. Review and act on results within 24 h."
    ],
    [
     "За Wells ≥2 і негативного УЗД проксимальних вен використайте D-димер зі зразка, взятого до антикоагуляції, або визначте його зараз, якщо лікування ще не починали. Якщо він позитивний, припиніть тимчасову лікувальну антикоагуляцію й повторіть УЗД через 6–8 днів. За неінформативного дослідження чи погіршення стану терміново повторіть або розширте візуалізацію.",
     "With Wells ≥2 and a negative proximal scan use the pre-treatment D-dimer sample or obtain one now if anticoagulation has not started. If positive stop interim therapeutic anticoagulation and repeat ultrasound after 6–8 days. An inadequate scan or worsening symptoms warrants urgent repeat or additional imaging."
    ],
    [
     "Підтверджений проксимальний ТГВ потребує лікування. За Wells ≤1 та якісного негативного УЗД шукайте іншу причину симптомів. Для ізольованого дистального тромбозу потрібна окрема оцінка. Після виключення ТГВ скасуйте лише тимчасове лікування, перевірте інші показання до антикоагуляції та поясніть ознаки ТЕЛА.",
     "Treat confirmed proximal DVT. With Wells ≤1 and an adequate negative scan assess alternative causes. Assess isolated distal thrombosis separately. Once DVT is excluded stop only interim therapy, review other anticoagulation indications and explain PE warning signs."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "NICE NG158 · Diagnosis §§1.1–1.2, anticoagulation §§1.3–1.4, reperfusion and filters §§1.6–1.7",
     "https://www.nice.org.uk/guidance/ng158/chapter/Recommendations"
    ],
    [
     "ASH · Diagnosis of VTE, D-dimer limitations and serial imaging",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6258916/"
    ],
    [
     "Inpatient Wells score · JAMA Internal Medicine 2015",
     "https://doi.org/10.1001/jamainternmed.2015.1687"
    ],
    [
     "Iliofemoral DVT and phlegmasia · CMAJ guideline",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC4646749/"
    ],
    [
     "ASRA · 5th edition, therapeutic apixaban and rivaroxaban around neuraxial procedures",
     "https://rapm.bmj.com/content/early/2025/10/16/rapm-2024-105766"
    ],
    [
     "Mohamad et al. · Effect of rivaroxaban on D-dimer testing",
     "https://pubmed.ncbi.nlm.nih.gov/35687980/"
    ]
   ]
  },
  {
   "id": "pe-workup",
   "minMonths": 216,
   "keywords": "ВТЕ ТГВ ТЕЛА венозний тромбоз тромбоемболія антикоагуляція VTE DVT PE venous thrombosis pulmonary embolism anticoagulation задишка емболія легеневої артерії гіпоксемія шок Wells D-димер КТ-ангіографія CTPA VQ D-dimer PERT shock thrombolysis тромболізис задишка біль у грудях кровохаркання синкопе тахікардія гіпоксія бракує повітря dyspnea dyspnoea shortness of breath chest pain haemoptysis hemoptysis syncope",
   "title": [
    "Підозра на ТЕЛА після травми чи операції",
    "Suspected PE after trauma or surgery"
   ],
   "scope": [
    "Дорослі поза вагітністю. Нова задишка, біль у грудях, кровохаркання, непритомність або незрозуміла десатурація.",
    "Nonpregnant adults. New dyspnoea, chest pain, haemoptysis, syncope or unexplained desaturation."
   ],
   "alert": [
    "Шок, стійка гіпотензія або наростання дихальної недостатности вимагають негайної реанімаційної допомоги. Паралельно виключайте кровотечу, напружений пневмоторакс і тампонаду. Не чекайте на D-димер.",
    "Shock, persistent hypotension or worsening respiratory failure requires immediate resuscitation support. Check simultaneously for haemorrhage, tension pneumothorax and tamponade. Do not wait for D-dimer."
   ],
   "steps": [
    [
     "Проведіть первинну оцінку ABC, підключіть моніторинг ЕКГ, SpO₂ й АТ. За гіпоксемії розпочніть оксигенотерапію. Забезпечте венозний доступ. Якщо недоступні невідкладна візуалізація або інтенсивна терапія, одночасно організуйте переведення з моніторингом.",
     "Assess airway, breathing and circulation, monitor ECG, SpO₂ and blood pressure, and treat hypoxaemia with oxygen. Establish IV access. Arrange concurrent monitored transfer if emergency imaging or critical care is unavailable."
    ],
    [
     "За нестабільної гемодинаміки виконайте невідкладну КТ-ангіографію легеневих артерій, якщо транспортування безпечне. Інакше потрібна ехокардіографія біля ліжка з оцінкою правого шлуночка. Компресійне УЗД вен ніг може виявити проксимальний ТГВ. Негативне УЗД ніг не виключає ТЕЛА.",
     "If unstable obtain emergency CT pulmonary angiography (CTPA) if transport is safe. Otherwise use bedside echocardiography to assess the right ventricle. Leg compression ultrasound may detect proximal DVT. A negative leg scan cannot exclude PE."
    ],
    [
     "За підтвердженої ТЕЛА з шоком негайно залучіть інтенсивну терапію та команду реперфузії. За NICE, якщо немає протипоказань, почніть безперервну в/в інфузію нефракціонованого гепарину за лікарняним протоколом. Одразу оцініть можливість реперфузії.",
     "Confirmed PE with shock requires immediate critical care and reperfusion team involvement. Under NICE guidance start continuous IV unfractionated heparin per hospital protocol unless contraindicated. Assess reperfusion options immediately."
    ],
    [
     "За ESC велика травма, операція або травма голови впродовж останніх 3 тижнів є протипоказанням до системного тромболізису. Терміново обговоріть механічну тромбектомію чи хірургічну емболектомію. За стабільної гемодинаміки системний тромболізис рутинно не застосовують.",
     "ESC lists major trauma, surgery or head injury within the preceding 3 weeks as a contraindication to systemic thrombolysis. Urgently discuss mechanical thrombectomy or surgical embolectomy. Avoid routine systemic thrombolysis in haemodynamically stable PE."
    ],
    [
     "У стабільного пацієнта оцініть клінічну ймовірність. Після значної травми шкали ризику недостатньо надійні, після операції D-димер часто підвищений. За високої підозри або за Wells для ТЕЛА >4 негайно виконайте КТ-ангіографію. За алергії на контраст або CrCl <30 мл/хв розгляньте вентиляційно-перфузійну сцинтиграфію.",
     "In stable patients assess clinical probability. Major trauma limits prediction scores and surgery often elevates D-dimer. High suspicion or a PE Wells score >4 warrants immediate CTPA. For contrast allergy or CrCl <30 mL/min consider a ventilation–perfusion scan."
    ],
    [
     "Якщо за алгоритмом потрібен D-димер, візьміть зразок до тимчасової лікувальної антикоагуляції. Після її початку негативний результат може бути хибним. За стійкої підозри потрібна візуалізація.",
     "If the pathway calls for D-dimer, collect it before interim therapeutic anticoagulation. A negative result drawn after treatment starts can be false. Obtain imaging for persistent suspicion."
    ],
    [
     "Якщо дворівнева шкала Wells застосовна й сума ≤4, отримайте високочутливий D-димер у межах 4 год. Негативний результат виключає ТЕЛА в цій групі. За позитивного негайно візуалізуйте легеневі артерії. Якщо показана візуалізація недоступна одразу або D-димер затримується понад 4 год, за прийнятного ризику кровотечі призначте тимчасову лікувальну антикоагуляцію.",
     "When the two-level Wells pathway applies and the score is ≤4 obtain a high-sensitivity D-dimer within 4 h. A negative result rules out PE in this group. A positive result warrants immediate imaging. If indicated imaging is unavailable immediately or D-dimer is delayed beyond 4 h, offer interim therapeutic anticoagulation when bleeding risk permits."
    ],
    [
     "Перевірте гемостаз і час останньої дози антикоагулянту. За активної кровотечі утримайтеся від антикоагуляції. Після травми голови чи хребта, нещодавньої операції або за епідурального катетера негайно узгодьте тактику з хірургом та анестезіологом. Прискорте обстеження й переведення.",
     "Check haemostasis and the last anticoagulant dose. Withhold anticoagulation during active bleeding. Head or spinal injury, recent surgery or an epidural catheter requires immediate surgical and anaesthetic review. Expedite imaging and transfer."
    ],
    [
     "До першої лікувальної дози візьміть кров на загальний аналіз із тромбоцитами, показники функції нирок і печінки, ПЧ та АЧТЧ. За відсутности протипоказань не затримуйте показану антикоагуляцію, очікуючи аналізів. Перегляньте результати й скоригуйте лікування в межах 24 год.",
     "Before therapeutic dosing draw a full blood count with platelets, kidney and liver tests, PT and aPTT. If safe to proceed, do not delay indicated anticoagulation for results. Review and act on results within 24 h."
    ],
    [
     "За підтвердженої ТЕЛА оцініть правий шлуночок, тропонін і потребу в моніторингу. За високої підозри попри негативну КТ-ангіографію узгодьте додаткове обстеження. Після надійного виключення ТЕЛА перевірте наявність ТГВ і скасуйте лише тимчасову терапію без інших показань.",
     "With confirmed PE assess right ventricular function, troponin and monitoring needs. If suspicion remains high despite negative CTPA discuss further testing. Once PE is reliably excluded check for DVT and stop only interim therapy with no other indication."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "NICE NG158 · Diagnosis §§1.1–1.2, anticoagulation §§1.3–1.4, reperfusion and filters §§1.6–1.7",
     "https://www.nice.org.uk/guidance/ng158/chapter/Recommendations"
    ],
    [
     "ASH · Diagnosis of VTE, D-dimer limitations and serial imaging",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6258916/"
    ],
    [
     "ESC/ERS · Acute PE, figures 4–5 and table 10",
     "https://doi.org/10.1093/eurheartj/ehz405"
    ],
    [
     "AHA/ACC multisociety guideline 2026 · Adult acute PE, risk assessment, treatment and follow-up",
     "https://doi.org/10.1016/j.jacc.2025.11.005"
    ],
    [
     "PE prediction after trauma · American Journal of Surgery 2021",
     "https://pubmed.ncbi.nlm.nih.gov/33608103/"
    ],
    [
     "ASRA · 5th edition, therapeutic apixaban and rivaroxaban around neuraxial procedures",
     "https://rapm.bmj.com/content/early/2025/10/16/rapm-2024-105766"
    ],
    [
     "Mohamad et al. · Effect of rivaroxaban on D-dimer testing",
     "https://pubmed.ncbi.nlm.nih.gov/35687980/"
    ]
   ]
  },
  {
   "id": "vte-treatment",
   "minMonths": 216,
   "keywords": "ВТЕ ТГВ ТЕЛА венозний тромбоз тромбоемболія антикоагуляція VTE DVT PE venous thrombosis pulmonary embolism anticoagulation апіксабан ривароксабан apixaban rivaroxaban DOAC ПОАК лікування Кліренс епідуральний neuraxial",
   "title": [
    "Проксимальний ТГВ або стабільна ТЕЛА · лікування",
    "Proximal DVT or stable PE · treatment"
   ],
   "scope": [
    "Дорослі від 18 років із підтвердженою ВТЕ без ускладнень, стабільним CrCl ≥30 мл/хв та надійним гемостазом. Нижче наведено дві альтернативи для початку лікування.",
    "Adults aged ≥18 with confirmed uncomplicated VTE, stable CrCl ≥30 mL/min and secure haemostasis. The two initial treatment options below are alternatives."
   ],
   "alert": [
    "За шоку чи дихальної недостатности активуйте інтенсивну терапію й оцініть показання до реперфузії. При загрозі кінцівці потрібна невідкладна судинна оцінка, при активній кровотечі — контроль джерела. У цих ситуаціях і перед терміновою операцією наведені пероральні схеми не розпочинайте.",
    "For shock or respiratory failure activate critical care and assess the need for reperfusion. Limb threat warrants emergency vascular assessment and active bleeding requires source control. Do not start these oral regimens in these situations or before urgent surgery."
   ],
   "steps": [
    [
     "Підтвердьте локалізацію тромбу, оцініть тяжкість ТЕЛА, ризик кровотечі, рану та дренажі. Якщо антикоагуляція протипоказана, терміново обговоріть тимчасовий кава-фільтр і план його видалення. Повторно оцінюйте можливість антикоагуляції.",
     "Confirm clot location and assess PE severity, bleeding risk, wound and drains. If anticoagulation is contraindicated urgently discuss a retrievable vena cava filter with a removal plan. Reassess when anticoagulation can begin."
    ],
    [
     "Перевірте гемоглобін, тромбоцити, ПЧ, АЧТЧ, печінкові проби та CrCl за Кокрофтом–Ґолтом. За гострого ураження нирок, CrCl <30 мл/хв, маси <50 або >120 кг, активного раку, вагітности, грудного вигодовування чи антифосфоліпідного синдрому потрібен окремий план.",
     "Check haemoglobin, platelets, PT, aPTT, liver tests and Cockcroft–Gault CrCl. Individualise care for acute kidney injury, CrCl <30 mL/min, weight <50 or >120 kg, active cancer, pregnancy, breastfeeding or antiphospholipid syndrome."
    ],
    [
     "Нейроаксіальний катетер. Не починайте лікувальні дози апіксабану чи ривароксабану з катетером на місці. За ASRA від пункції або видалення катетера до першої післяопераційної лікувальної дози має минути щонайменше 24 год. Після травматичної пункції для апіксабану потрібно щонайменше 48 год. За високого ризику кровотечі інтервал може бути довшим. Негайно погодьте альтернативу з анестезіологом.",
     "Neuraxial catheter. Do not start therapeutic apixaban or rivaroxaban with a catheter in place. ASRA suggests at least 24 h between needle placement or catheter removal and the first postoperative treatment dose. After traumatic puncture allow at least 48 h for apixaban. High bleeding risk may require longer. Agree an alternative with anaesthesia immediately."
    ],
    [
     "За відсутности протипоказань почніть один препарат у лікувальній дозі. Попередня терапія гепарином для цих схем не обов’язкова. Перевірте час останньої ін’єкції. Якщо лікування вже почато, узгодьте перехід без дублювання доз або повторного початку курсу.",
     "If eligible start one agent at treatment strength. Neither regimen requires a heparin lead-in. Check the last injection time. If treatment has begun arrange a supervised switch without overlapping doses or restarting the initial course."
    ],
    [
     "Звірте взаємодії, особливо з антиагрегантами, НПЗП, азольними протигрибковими засобами та рифампіцином. Перед випискою запишіть дату зміни дози й перевірте доступність препарату. За кровотечі, травми голови, посилення задишки чи непритомности потрібна невідкладна оцінка.",
     "Review interactions, particularly antiplatelets, NSAIDs, azole antifungals and rifampicin. Document the dose transition date and ensure supply before discharge. Bleeding, head injury, worsening dyspnoea or syncope warrants emergency assessment."
    ],
    [
     "Після ТЕЛА зв’яжіться з пацієнтом упродовж 1 тижня після виписки. Через 1 місяць від початку пероральної терапії перевірте дотримання схеми та ознаки кровотечі. За стійкої задишки оцініть можливість хронічної тромбоемболічної хвороби.",
     "After PE arrange contact within 1 week of discharge. Review adherence and bleeding 1 month after starting oral treatment. Investigate persistent dyspnoea for chronic thromboembolic disease."
    ],
    [
     "Лікуйте щонайменше 3 місяці. За неускладненої ВТЕ після великої операції чи травми розгляньте скасування через 3 місяці, лише якщо чинник ризику усунено. За тривалої нерухомости, рецидиву або неспровокованої ВТЕ переоцініть користь подовження та ризик кровотечі.",
     "Treat for at least 3 months. For uncomplicated VTE after major surgery or trauma consider stopping at 3 months only if the provoking factor has resolved. With persistent immobility, recurrence or unprovoked VTE review the benefit of extension against bleeding risk."
    ]
   ],
   "drugs": [
    "apixaban",
    "rivaroxaban"
   ],
   "refs": [
    [
     "NICE NG158 · Diagnosis §§1.1–1.2, anticoagulation §§1.3–1.4, reperfusion and filters §§1.6–1.7",
     "https://www.nice.org.uk/guidance/ng158/chapter/Recommendations"
    ],
    [
     "AHA/ACC multisociety guideline 2026 · Adult acute PE, risk assessment, treatment and follow-up",
     "https://doi.org/10.1016/j.jacc.2025.11.005"
    ],
    [
     "ASRA · 5th edition, therapeutic apixaban and rivaroxaban around neuraxial procedures",
     "https://rapm.bmj.com/content/early/2025/10/16/rapm-2024-105766"
    ],
    [
     "NHS SPS · DOAC monitoring and creatinine clearance",
     "https://sps.nhs.uk/monitorings/doacs-direct-oral-anticoagulants-monitoring/"
    ],
    [
     "ELIQUIS · DailyMed §§ 2.1–2.2, Table 1, 4–5, 7–8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418a-acb6-c5450daae9b0"
    ],
    [
     "XARELTO · DailyMed §§ 2.1–2.2, Tables 1–2, 4–5, 7–8",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610"
    ]
   ]
  },
  {
   "id": "gout-flare",
   "minMonths": 216,
   "title": [
    "Гострий подагричний артрит · диференційна діягностика й лікування",
    "Acute gouty arthritis · differential diagnosis and treatment"
   ],
   "scope": [
    "Дорослі з гострим артритом нативного суглоба. Для протезованого суглоба застосуйте окремий протокол.",
    "Adults with acute arthritis in a native joint. Use the separate pathway for a prosthetic joint."
   ],
   "keywords": "подагра подагричний артрит кристали моноартрит сечова кислота пункція gout acute arthritis podagra monoarthritis arthrocentesis crystals гарячий суглоб набряк почервоніння біль великий палець стопи red hot swollen joint big toe pain",
   "alert": [
    "Кристали моноурату натрію чи відсутність гарячки не виключають септичного артриту. За підозри на інфекцію невідкладно виконайте артроцентез. За сепсису не затримуйте антибіотикотерапію заради пункції. Внутрішньосуглобове введення стероїду протипоказане до виключення інфекції.",
    "Monosodium urate crystals or absence of fever do not exclude septic arthritis. Perform urgent arthrocentesis for suspected infection. In sepsis do not delay antibiotics for aspiration. Withhold intra-articular glucocorticoids until infection is excluded."
   ],
   "steps": [
    [
     "Оцініть гемодинаміку, шкіру, рани й недавні втручання. При сепсисі негайно розпочніть реанімаційні заходи й емпіричну антибіотикотерапію. Не чекайте пункції чи переведення.",
     "Assess haemodynamics, skin, wounds and recent procedures. In sepsis start resuscitation and empirical antibiotics immediately. Do not wait for aspiration or transfer."
    ],
    [
     "При підозрі на інфекцію без сепсису терміново аспіруйте рідину до антибіотиків. Пріоритет має посів, далі лейкоцити з формулою й кристали. Додайте фарбування за Грамом і посіви крові при гарячці або підозрі на бактеріємію. Після забору матеріалу розпочніть емпіричні антибіотики. Якщо пункція недоступна, негайно організуйте переведення.",
     "If infection is suspected without sepsis, aspirate urgently before antibiotics. Prioritise culture, then differential cell count and crystals. Include Gram stain and obtain blood cultures for fever or suspected bacteraemia. Start empirical antibiotics after sampling. Arrange immediate transfer if aspiration is unavailable."
    ],
    [
     "Якщо діягноз подагри сумнівний, шукайте кристали в аспіраті. Якщо пункція неможлива, розгляньте УЗД або двоенергетичну КТ. При рівні уратів <360 мкмоль/л повторіть аналіз через ≥2 тижні після стихання нападу.",
     "When gout is uncertain, look for crystals in aspirate. If aspiration is impractical, consider ultrasound or dual-energy CT. For serum urate <360 µmol/L repeat testing ≥2 weeks after resolution."
    ],
    [
     "Після виключення інфекції почніть лікування рано. Оберіть низькодозовий колхіцин, один НПЗП або короткий курс перорального стероїду. За поліартриту з протипоказаннями до НПЗП розгляньте преднізолон із контролем глікемії.",
     "Once infection is excluded, treat early. Choose low-dose colchicine, one NSAID or a short course of oral steroid. For polyarthritis with NSAID contraindications, consider prednisolone with glucose monitoring."
    ],
    [
     "До призначення перевірте функцію нирок, антикоагулянти й взаємодії колхіцину, зокрема з кларитроміцином. При тяжкій нирковій недостатності уникайте НПЗП і стандартної схеми колхіцину. При прийманні НПЗП розгляньте гастропротекцію.",
     "Check renal function, anticoagulants and colchicine interactions, especially clarithromycin. Avoid NSAIDs and standard colchicine dosing in severe renal impairment. Consider gastroprotection with oral NSAIDs."
    ],
    [
     "Продовжуйте раніше призначену уратознижувальну терапію за відсутности токсичности. При погіршенні, гарячці чи відсутності відповіді терміново повторно оцініть ризик інфекції. Після стихання нападу обговоріть профілактику рецидивів.",
     "Continue established urate-lowering therapy unless toxicity develops. Worsening, fever or lack of response warrants urgent reassessment for infection. Review prevention after the flare."
    ]
   ],
   "drugs": [
    "colchicine",
    "naproxen",
    "prednisolone",
    "indomethacin",
    "omeprazole"
   ],
   "refs": [
    [
     "EBJIS · SANJO 2023 · Diagnosis and timing of antibiotics",
     "https://jbji.copernicus.org/articles/8/29/2023/"
    ],
    [
     "NICE NG219 · Gout · §§1.1–1.6",
     "https://www.nice.org.uk/guidance/ng219/chapter/Recommendations"
    ],
    [
     "ACR 2020 · Gout · Tables 1–4",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/"
    ],
    [
     "EULAR · Gout flares · Recommendations 1–3",
     "https://ard.bmj.com/content/76/1/29"
    ],
    [
     "AGS Beers Criteria 2023 · Indomethacin",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
    ]
   ]
  },
  {
   "id": "gout-ult",
   "minMonths": 216,
   "title": [
    "Подагра · уратознижувальна терапія до цільового рівня",
    "Gout · treat-to-target urate-lowering therapy"
   ],
   "scope": [
    "Дорослі з підтвердженою подагрою. Тривала профілактика нападів і ушкодження суглобів.",
    "Adults with established gout. Long-term prevention of flares and joint damage."
   ],
   "keywords": "подагра урати тофуси гіперурикемія сечова кислота уратознижувальна терапія ULT gout tophi uric acid hyperuricaemia",
   "alert": [
    "Новий висип при прийманні алопуринолу потребує негайного скасування препарату й термінового огляду. Фебуксостат протипоказаний з азатіоприном або меркаптопурином. Для алопуринолу така комбінація потребує спеціалізованої корекції.",
    "Stop allopurinol immediately for a new rash and assess urgently. Febuxostat is contraindicated with azathioprine or mercaptopurine. Allopurinol with either requires specialist dose adjustment."
   ],
   "steps": [
    [
     "За ACR розпочніть терапію за наявности тофусів, спричиненого подагрою ушкодження суглоба на знімках або ≥2 нападів на рік. Після першого нападу обговоріть лікування при ХХН ≥3 стадії, уратах >9 мг/дл або сечокам’яній хворобі.",
     "ACR recommends treatment for tophi, imaging evidence of gout damage or ≥2 attacks per year. After a first flare discuss therapy if CKD stage ≥3, urate >9 mg/dL or urinary stones are present."
    ],
    [
     "До першої дози визначте урати, рШКФ, показники крові й печінкові проби. Перед алопуринолом розгляньте HLA-B*58:01 для осіб китайського походження з етнічної групи хань, корейського чи тайського походження та афроамериканців.",
     "Check urate, eGFR, blood count and liver tests before treatment. Consider HLA-B*58:01 testing before allopurinol in people of Han Chinese, Korean or Thai ancestry and African Americans."
    ],
    [
     "За NICE зазвичай починайте через 2–4 тижні після стихання нападу. При частих нападах можна розпочати під час загострення з протизапальним лікуванням. Перший вибір за ACR — алопуринол із низької дози з урахуванням рШКФ.",
     "NICE usually advises starting 2–4 weeks after resolution. With frequent flares, initiation during a treated flare is possible. ACR prefers low-dose allopurinol adjusted for eGFR."
    ],
    [
     "За наявного серцево-судинного захворювання віддайте перевагу алопуринолу. За інструкцією США фебуксостат застосовуйте при неефективності повністю титрованого алопуринолу, непереносності чи протипоказаннях. При новій судинній події перегляньте вибір.",
     "Prefer allopurinol in cardiovascular disease. US labelling reserves febuxostat for failure of fully titrated allopurinol, intolerance or unsuitability. Reconsider febuxostat after a new vascular event."
    ],
    [
     "За ACR передбачте протизапальну профілактику на 3–6 місяців, за повторних нападів довше. Для колхіцину перевірте функцію нирок і печінки та взаємодії. Проривний напад лікуйте окремо.",
     "ACR advises anti-inflammatory prophylaxis for 3–6 months, longer with persistent flares. Check renal and hepatic function and interactions before colchicine. Treat breakthrough attacks separately."
    ],
    [
     "Ціль — урати <360 мкмоль/л (<6 мг/дл). При тофусах, хронічному подагричному артриті чи частих нападах попри досягнуту ціль NICE пропонує розглянути <300 мкмоль/л (<5 мг/дл).",
     "Target serum urate <360 µmol/L (<6 mg/dL). With tophi, chronic gouty arthritis or frequent flares despite target, NICE suggests considering <300 µmol/L (<5 mg/dL)."
    ],
    [
     "За схемою NICE визначайте сироваткові урати щомісяця й титруйте дозу до цілі. При використанні американської інструкції дотримуйтеся наведеного в ній графіка. Після стабілізації розгляньте щорічний контроль уратів. Уратознижувальна терапія зазвичай пожиттєва.",
     "Under NICE guidance measure serum urate monthly and titrate to target. If using a US product label, follow its own titration schedule. Consider annual urate monitoring once stable. Urate-lowering treatment is usually lifelong."
    ]
   ],
   "drugs": [
    "allopurinol",
    "febuxostat",
    "colchicine"
   ],
   "refs": [
    [
     "ACR 2020 · Gout · Tables 1–4",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/"
    ],
    [
     "NICE NG219 · Gout · §§1.1–1.6",
     "https://www.nice.org.uk/guidance/ng219/chapter/Recommendations"
    ],
    [
     "DailyMed · Uloric · Boxed warning, §§1–5, 8.6–8.7",
     "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=54de10ef-fe5f-4930-b91d-6bbb04c664bd&type=display"
    ],
    [
     "DailyMed · Allopurinol §§2.1–2.3, 2.6 Table 1, 5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=005048dd-844f-468c-bf56-1a09727e3477"
    ]
   ]
  },
  {
   "id": "knee-oa",
   "minMonths": 216,
   "title": [
    "Гонартроз · консервативне лікування й показання до ендопротезування",
    "Knee osteoarthritis · non-operative care and indications for arthroplasty"
   ],
   "scope": [
    "Дорослі з болем у коліні під час навантаження. Мета лікування — відновлення ходьби й повсякденної активности.",
    "Adults with activity-related knee pain. Aim to restore walking and daily function."
   ],
   "keywords": "гонартроз артроз остеоартроз коліна колінного суглоба коліно ендопротезування ін’єкції knee OA osteoarthritis gonarthrosis arthroplasty TKA біль у коліні при ходьбі рух скутість knee pain stiffness walking",
   "alert": [
    "Раптово гаряче набрякле коліно потребує термінового виключення інфекції. За підозри на інфекцію не вводьте стероїд. Недавня травма або швидка деформація потребують окремого обстеження.",
    "An acutely hot swollen knee requires urgent assessment for infection. Withhold steroid injection if infection is suspected. Evaluate recent trauma or rapidly progressive deformity separately."
   ],
   "steps": [
    [
     "У віці ≥45 років за наявности болю при навантаженні й відсутности ранкової скутости або її тривалости ≤30 хв типовий діягноз клінічний. Візуалізацію призначайте при нетиповій картині чи підозрі на іншу патологію.",
     "At age ≥45 years with activity-related pain and absent morning stiffness or stiffness lasting ≤30 min, typical disease is a clinical diagnosis. Image atypical presentations or suspected alternative pathology."
    ],
    [
     "Зафіксуйте дистанцію ходьби, здатність підводитися зі стільця й долати сходи. Призначте індивідуальну програму зміцнення чотириголового м’яза, тренування вставання й дозованої ходьби. Підвищуйте навантаження за переносністю, за потреби під наглядом фізичного терапевта.",
     "Record walking distance, sit-to-stand ability and stair function. Prescribe individualised quadriceps strengthening, sit-to-stand training and graded walking. Progress according to tolerance, with physiotherapy supervision as indicated."
    ],
    [
     "При надмірній масі тіла запропонуйте підтримку для її зниження. За потреби доберіть тростину. Для полегшення руху спочатку запропонуйте місцевий НПЗП.",
     "Offer weight management support if overweight and a walking stick when needed. For pain limiting activity, offer a topical NSAID first."
    ],
    [
     "Якщо місцеве лікування неприйнятне або не допомагає, розгляньте короткий курс одного перорального НПЗП з гастропротекцією. До початку оцініть ризики кровотечі, серцево-судинних і ниркових ускладнень. Не призначайте сильних опіоїдів.",
     "If topical treatment is unsuitable or insufficient, consider a short course of one oral NSAID with gastroprotection. Assess bleeding, cardiovascular and renal risks first. Avoid strong opioids."
    ],
    [
     "Повторно оцініть ходьбу, сходи й переносність вправ у погоджений термін. При тривалому прийманні НПЗП усередину розгляньте перевірку креатиніну й показників крові впродовж 2 тижнів, тиску — 4 тижнів від початку або зміни дози.",
     "Reassess walking, stairs and exercise tolerance at an agreed review. For ongoing oral NSAIDs consider creatinine and blood count within 2 weeks and blood pressure within 4 weeks of starting or changing dose."
    ],
    [
     "Якщо інші засоби неприйнятні або біль заважає вправам, після виключення інфекції розгляньте асептичне внутрішньосуглобове введення стероїду. Полегшення зазвичай триває 2–10 тижнів. При діабеті контролюйте глікемію особливо в дні 1–3. Перед ендопротезуванням залиште інтервал ≥3 місяці.",
     "If other options are unsuitable or pain prevents exercise, consider an aseptic intra-articular steroid injection after excluding infection. Relief usually lasts 2–10 weeks. In diabetes monitor glucose particularly on days 1–3. Allow ≥3 months before arthroplasty."
    ],
    [
     "Значне зниження якости життя через біль, втрату функції чи прогресування деформації за неефективности або неприйнятности консервативного лікування — підстава оцінити показання до ендопротезування. Вік та ІМТ окремо не є критеріями виключення. Артроскопічний лаваж при ізольованому гонартрозі не показаний.",
     "Assess for arthroplasty if pain, functional loss or progressive deformity substantially impairs quality of life and non-operative treatment is ineffective or unsuitable. Neither age nor BMI alone should exclude assessment. Arthroscopic lavage is not indicated for isolated knee osteoarthritis."
    ]
   ],
   "drugs": [
    "diclofenac",
    "naproxen",
    "omeprazole",
    "triamcinolone"
   ],
   "refs": [
    [
     "NICE NG226 · Osteoarthritis · §§1.1–1.7",
     "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations"
    ],
    [
     "EULAR · Intra-articular therapies · Table 1",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC8458067/"
    ],
    [
     "NHS Specialist Pharmacy Service · NSAID monitoring",
     "https://sps.nhs.uk/monitorings/nsaids-monitoring/"
    ],
    [
     "EBJIS · SANJO 2023 · Diagnosis and timing of antibiotics",
     "https://jbji.copernicus.org/articles/8/29/2023/"
    ],
    [
     "Royal Berkshire NHS · Knee osteoarthritis exercises",
     "https://www.royalberkshire.nhs.uk/media/xqcleqge/osteoarthritis-of-the-knee_dec23.pdf"
    ]
   ]
  },
  {
   "id": "decolonisation",
   "title": [
    "Носійство S. aureus перед ортопедичною операцією",
    "S. aureus carriage before orthopaedic surgery"
   ],
   "minMonths": 216,
   "keywords": "деколонізація ендопротезування стафілокок MRSA MSSA SSI arthroplasty decolonization decolonisation",
   "scope": [
    "Дорослі з підтвердженим назальним носійством MSSA або MRSA перед плановим втручанням, зокрема ендопротезуванням.",
    "Adults with documented nasal MSSA or MRSA carriage before elective surgery, including arthroplasty."
   ],
   "alert": [
    "Деколонізація не замінює системної антибіотикопрофілактики. За ознак активної інфекції окремо оцініть вогнище й термін планової імплантації.",
    "Decolonisation does not replace systemic prophylaxis. Active infection requires separate evaluation and review of elective implant timing."
   ],
   "steps": [
    [
     "Перевірте результат мазка. З’ясуйте попереднє носійство MRSA, вплив мупіроцину й алергію на антисептики. За невідомого статусу дотримуйтесь місцевої програми скринінгу.",
     "Check the swab result. Review prior MRSA carriage, mupirocin exposure and antiseptic allergy. Follow local screening policy if status is unknown."
    ],
    [
     "Узгодьте дати. Для комбінованої схеми CDC заплануйте назальний мупіроцин протягом 5 днів перед днем операції та щоденне миття хлоргексидином до 5 днів.",
     "Set dates. For the combined CDC regimen schedule nasal mupirocin for the 5 days before the operation and daily chlorhexidine washing for up to 5 days."
    ],
    [
     "У листку призначень розділіть інтраназальне застосування мупіроцину та обробку шкіри мийним засобом із хлоргексидином. За протипоказань до хлоргексидину оберіть схему без нього разом із командою інфекційного контролю.",
     "Specify intranasal mupirocin and chlorhexidine skin cleansing as separate orders. If chlorhexidine is contraindicated select an alternative protocol with infection control."
    ],
    [
     "У день операції перевірте виконання курсу та стан шкіри. Якщо потрібно видалити волосся, використайте машинку з одноразовою головкою. Не голіть лезом.",
     "On the day of surgery check adherence and skin condition. If hair removal is necessary, use clippers with a disposable head. Avoid shaving."
    ],
    [
     "Задокументуйте носійство MRSA, завершені дні деколонізації та пропущені дози в передопераційному переліку перевірок. До розрізу звірте вибір системного антибіотика, алергічний анамнез і час введення.",
     "Document MRSA status, completed decolonisation days and omitted doses on the preoperative checklist. Before incision verify systemic prophylactic agent, allergy history and administration time."
    ],
    [
     "Не повторюйте курси автоматично. При стійкому носійстві перевірте дотримання схеми й обговоріть з мікробіологом резистентність та потребу повторного мазка.",
     "Avoid automatic repeat courses. For persistent carriage check adherence and discuss resistance and repeat sampling with microbiology."
    ]
   ],
   "drugs": [
    "mupirocin",
    "chlorhexidine-wash"
   ],
   "refs": [
    [
     "WHO · SSI prevention in S. aureus carriers",
     "https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/ssi/fact-sheet-staphylococcus-web.pdf"
    ],
    [
     "CDC · S. aureus prevention in acute care, high-risk surgery",
     "https://www.cdc.gov/staphylococcus-aureus/hcp/prevent-in-acute-care-facilities/"
    ],
    [
     "NICE NG125 · Prevention before surgery",
     "https://www.nice.org.uk/guidance/ng125/chapter/Recommendations"
    ],
    [
     "Bactroban Nasal 2% · SmPC §§4.1–4.5",
     "https://www.medicines.org.uk/emc/product/1155/smpc"
    ],
    [
     "Hibiclens 4% · DailyMed, warnings and skin cleansing",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=424b8852-87c2-4b53-abab-838c46034a79"
    ]
   ]
  },
  {
   "id": "ponv",
   "title": [
    "Післяопераційна нудота та блювання",
    "Postoperative nausea and vomiting"
   ],
   "minMonths": 216,
   "keywords": "післяопераційне блювання антиеметики ПОНБ профілактика апфель апфеля PONV Apfel rescue nausea vomiting prophylaxis нудить блювота після наркозу блювання після операції sick after anaesthesia postoperative emesis",
   "scope": [
    "Дорослі. Оцініть ризик перед операцією та перевірте попередні дози перед лікуванням у палаті пробудження.",
    "Adults. Assess risk before surgery and check previous doses before rescue in recovery."
   ],
   "alert": [
    "При порушенні свідомости, гіпоксії, гіпотензії або підозрі на аспірацію спершу забезпечте прохідність дихальних шляхів і терміново залучіть анестезіолога.",
    "With impaired consciousness, hypoxia, hypotension or suspected aspiration, prioritise airway protection and urgent anaesthetic review."
   ],
   "steps": [
    [
     "Оцініть ризик за спрощеною шкалою Apfel. Кожен чинник дає 1 бал — жіноча стать, відсутність куріння, післяопераційна нудота й блювання або кінетоз в анамнезі, очікуване післяопераційне застосування опіоїдів.",
     "Use the simplified Apfel score. Assign 1 point each for female sex, non-smoking status, history of postoperative nausea and vomiting or motion sickness, and anticipated postoperative opioid use."
    ],
    [
     "Зменште потребу в опіоїдах. Розгляньте регіонарне знеболення, мультимодальну аналгезію та за показаннями в/в анестезію пропофолом. Підтримуйте належну гідратацію.",
     "Reduce opioid requirements. Consider regional analgesia, multimodal pain relief and propofol-based IV anaesthesia when appropriate. Maintain adequate hydration."
    ],
    [
     "Узгодьте профілактику з анестезіологом. При помірному або високому ризику оберіть 2–3 препарати різних класів з огляду на протипоказання. Доступний варіант — дексаметазон та ондансетрон. При діабеті контролюйте глікемію.",
     "Plan prophylaxis with anaesthesia. For moderate or high risk choose 2–3 different classes after checking contraindications. Dexamethasone with ondansetron is an accessible option. Monitor glucose in diabetes."
    ],
    [
     "При симптомах перегляньте карту анестезії. Перевірте час введення, опіоїди, оксигенацію, гемодинаміку та біль. Здуття, виражений біль у животі чи затримка газів потребують оцінки кишкової непрохідности.",
     "If symptoms develop review the anaesthetic chart. Check timing, opioids, oxygenation, haemodynamics and pain. Distension, marked abdominal pain or absent flatus warrants evaluation for obstruction."
    ],
    [
     "Для лікування оберіть інший клас. Після ондансетрону не замінюйте його палоносетроном. Перевірте QT, взаємодії та електроліти. Якщо профілактики не було, звірте часові межі в картці ондансетрону.",
     "Use a different class for rescue. Do not switch from ondansetron to palonosetron. Review QT, interactions and electrolytes. Without prophylaxis check the timing limits in the ondansetron card."
    ],
    [
     "До переведення чи виписки повторно оцініть нудоту, частоту блювання та ризик аспірації. При персистенції симптомів перевірте водно-електролітний баланс і перегляньте причину з анестезіологом. Передайте наступній зміні клас препарату, дозу, час введення й ефект.",
     "Before transfer or discharge reassess nausea, vomiting frequency and aspiration risk. For persistent symptoms check fluid and electrolyte balance and reassess the cause with anaesthesia. Hand over drug class, dose, time and response."
    ]
   ],
   "drugs": [
    "dexamethasone",
    "ondansetron",
    "palonosetron",
    "aprepitant",
    "amisulpride-iv"
   ],
   "refs": [
    [
     "PONV guidance 2025 · recommendations 2.1, 12.2, 21.1",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC13001765/"
    ],
    [
     "PONV rescue · Anesth Analg 2022, systematic review",
     "https://pubmed.ncbi.nlm.nih.gov/36048730/"
    ],
    [
     "DailyMed · Ondansetron injection · §2.2, Table 1, §§8.6–8.7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d62cd60b-f87e-4825-bead-1d18bbc4e480"
    ],
    [
     "BARHEMSYS · DailyMed §§1–5, 7, 12.3",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ab23bc6e-b6a8-165f-e053-2a95a90ab144"
    ],
    [
     "Palonosetron injection · DailyMed §§1–5, 7, 12.3",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee6f6f94-1ca7-481e-9909-b19ae64e80c2"
    ],
    [
     "EMEND · DailyMed §§2.2–2.5, 4–5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db16d6b9-3b89-431d-97f9-9b4a8300e913"
    ]
   ]
  },
  {
   "id": "crush-k",
   "title": [
    "Тяжка гіперкаліємія після розчавлення",
    "Severe hyperkalaemia after crush injury"
   ],
   "scope": [
    "Дорослі з K⁺ ≥6,5 ммоль/л після розчавлення чи реперфузії. Потрібні кардіомонітор і контроль глікемії.",
    "Adults with K⁺ ≥6.5 mmol/L after crush or reperfusion. Requires continuous cardiac and serial glucose monitoring."
   ],
   "alert": [
    "Збережена ЕКГ не виключає раптової аритмії. Кальцій стабілізує мембрану без зниження K⁺. Розпочніть корекцію калію паралельно.",
    "A normal ECG does not exclude sudden arrhythmia. Calcium stabilises the membrane without lowering K⁺. Start potassium treatment in parallel."
   ],
   "steps": [
    [
     "Запишіть ЕКГ у 12 відведеннях. Визначте глюкозу, кислотно-лужний стан, креатинін і діурез. За підозри на гемоліз негайно повторіть забір, не затримуючи лікування за токсичних змін ЕКГ.",
     "Obtain a 12-lead ECG. Check glucose, acid–base status, creatinine and urine output. If haemolysis is possible redraw immediately without delaying treatment of toxic ECG changes."
    ],
    [
     "При токсичних змінах ЕКГ поза періарештом введіть 30 мл 10% кальцію глюконату в/в за 10 хв. У періарешті використайте натомість 10 мл 10% кальцію хлориду в/в за 5 хв через надійний доступ. Перевірте ЕКГ, при збереженні змін через 5 хв розгляньте повтор дози.",
     "For toxic ECG changes outside peri-arrest give 30 mL of 10% calcium gluconate IV over 10 min. In peri-arrest use 10 mL of 10% calcium chloride IV over 5 min instead via secure access. Reassess ECG and consider another dose if toxicity persists after 5 min."
    ],
    [
     "Скоригуйте наявну гіпоглікемію. За схемою UKKA наберіть інсуліновим шприцом 10 одиниць розчинного людського інсуліну короткої дії, незалежно перевірте дозу. Змішайте з 25 г глюкози у 50 мл 50% розчину. Введіть суміш в/в одноразово за 15 хв у велику вену під наглядом за місцем інфузії.",
     "Correct existing hypoglycaemia. Per UKKA draw up 10 units of soluble regular human insulin with an insulin syringe and independently double-check. Mix with 25 g glucose in 50 mL of 50% solution. Give the mixture IV once over 15 min into a large vein with site surveillance."
    ],
    [
     "Якщо вихідна глікемія <7 ммоль/л, після суміші додайте 10% глюкозу в/в зі швидкістю 50 мл/год упродовж 5 год. Контролюйте глюкозу на 0, 30, 60, 90, 120, 180, 240, 300 і 360-й хвилинах. Лікуйте гіпоглікемію негайно.",
     "For baseline glucose <7 mmol/L follow the mixture with 10% glucose IV at 50 mL/h for 5 h. Check glucose at 0, 30, 60, 90, 120, 180, 240, 300 and 360 minutes. Treat hypoglycaemia immediately."
    ],
    [
     "Додайте небулізований сальбутамол. Для виведення калію за збереженої моторики й безпечного ковтання розгляньте натрію цирконію циклосилікат. Припиніть надходження калію з ліками.",
     "Add nebulised salbutamol. For removal consider sodium zirconium cyclosilicate with intact transit and safe swallowing. Stop exogenous potassium medications."
    ],
    [
     "Повторіть K⁺ через 1, 2, 4, 6 і 24 год та раніше при погіршенні. Негайно залучіть нефролога й інтенсивіста при анурії, рефрактерній гіперкаліємії або триваючому розпаді м’язів. У пацієнта на гемодіалізі терміново організуйте діаліз.",
     "Repeat K⁺ at 1, 2, 4, 6 and 24 h and earlier if deteriorating. Involve nephrology and critical care immediately for anuria, refractory hyperkalaemia or ongoing myonecrosis. Arrange urgent dialysis for patients on haemodialysis."
    ]
   ],
   "drugs": [
    "salbutamol",
    "szc"
   ],
   "refs": [
    [
     "UK Kidney Association · Hyperkalaemia §§ 14–18, Appendix 4",
     "https://guidelines.ukkidney.org/wp-content/uploads/2026/06/FINAL-VERSION-UKKA-CLINICAL-PRACTICE-GUIDELINE-MANAGEMENT-OF-HYPERKALAEMIA-IN-ADULTS-UPDATED-JULY-2026.pdf"
    ],
    [
     "SmPC · Calcium gluconate 10% §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/medicine/43985/spc"
    ],
    [
     "DailyMed · Lokelma §§ 1–2, 5, 7",
     "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=8833d6e6-33ab-4ea9-b78f-3ec30a904ef8"
    ],
    [
     "SmPC · Salbutamol 2 mg/mL §§ 4.3–4.8",
     "https://www.medicines.org.uk/emc/medicine/36430/spc"
    ]
   ],
   "keywords": "гіперкаліємія краш рабдоміоліз розчавлення калій ECG potassium crush hyperkalemia hyperkalaemia K+ ECG AKI insulin інсулін",
   "minMonths": 216
  },
  {
   "id": "native-spine",
   "title": [
    "Спондилодисцит без імплантатів",
    "Native vertebral osteomyelitis"
   ],
   "scope": [
    "Дорослі з новим локальним болем у хребті та гарячкою, підвищеним СРБ або бактеріємією. Нижче наведено цільові схеми для піогенної інфекції.",
    "Adults with new focal spinal pain plus fever, raised CRP or bacteraemia. Regimens below target pyogenic disease."
   ],
   "alert": [
    "Новий парез, дисфункція сфінктерів, компресія нервових структур або септичний шок потребують термінової оцінки спінальною бригадою. Не чекайте планової біопсії.",
    "New weakness, sphincter dysfunction, neural compression or septic shock requires emergency spine assessment. Do not await elective biopsy."
   ],
   "steps": [
    [
     "Задокументуйте моторний і чутливий рівень, функцію тазових органів та ознаки ендокардиту. Візьміть 2 комплекти гемокультур, СРБ і ШОЕ.",
     "Document motor and sensory level, pelvic organ function and signs of endocarditis. Obtain 2 blood culture sets, CRP and ESR."
    ],
    [
     "Виконайте МРТ ураженого відділу. Оцініть епідуральний простір, паравертебральні колекції й нестабільність. За недоступности МРТ розгляньте КТ для оцінки кістки й біопсії, при дефіциті негайно організуйте переведення.",
     "Obtain MRI of the symptomatic region. Assess epidural extension, paravertebral collections and instability. If MRI is unavailable consider CT for bone assessment and biopsy. Transfer urgently for neurological deficits."
    ],
    [
     "Якщо гемодинаміка й неврологічний статус стабільні, за негативних гемокультур отримайте матеріал диска або замикальної пластинки для посіву й гістології до антибіотиків. При бактеріємії S. aureus із типовою МРТ біопсія переважно зайва.",
     "If haemodynamically and neurologically stable with negative blood cultures, obtain disc or endplate culture and histology before antibiotics. S. aureus bacteraemia with compatible MRI generally obviates biopsy."
    ],
    [
     "При сепсисі чи прогресуванні дефіциту одночасно розпочніть емпіричне покриття MRSA, стрептококів і аеробних грамнегативних бактерій та організуйте забір тканин. За компресії з дефіцитом терміново декомпресуйте.",
     "With sepsis or progressive deficit start empirical MRSA, streptococcal and aerobic Gram-negative coverage while obtaining tissue. Compression with deficit requires urgent decompression."
    ],
    [
     "Після ідентифікації збудника оберіть один активний режим. Для більшости бактеріальних випадків загалом 6 тижнів в/в або з переходом на активний високобіодоступний пероральний препарат. При нестабільності, деформації, персистентній бактеріємії чи наростанні болю перегляньте показання до санації та фіксації.",
     "Select one active regimen after identification. Most bacterial cases need 6 weeks total IV or with a switch to an active highly bioavailable oral agent. Reassess debridement and stabilisation for instability, deformity, persistent bacteraemia or worsening pain."
    ],
    [
     "Через 4 тижні зіставте СРБ або ШОЕ з болем і неврологічною динамікою. При поліпшенні контрольна МРТ рутинно не потрібна. За невдачі повторіть МРТ з оцінкою м’яких тканин і перегляньте посіви.",
     "At 4 weeks interpret CRP or ESR with pain and neurological trends. Omit routine MRI when improving. For poor response repeat MRI focusing on soft tissues and reassess cultures."
    ]
   ],
   "drugs": [
    "oxacillin",
    "cefazolin",
    "penicillin-g",
    "ceftriaxone",
    "cefepime",
    "ceftazidime",
    "ertapenem"
   ],
   "refs": [
    [
     "IDSA · Native vertebral osteomyelitis §§ III–XIII",
     "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/"
    ],
    [
     "IDSA · Native vertebral osteomyelitis, table 2",
     "https://academic.oup.com/cid/article/61/6/e26/452579"
    ],
    [
     "IDSA · Antimicrobial resistance guidance, ESBL-E",
     "https://www.idsociety.org/practice-guideline/amr-guidance"
    ]
   ],
   "keywords": "спондилодисцит остеомієліт хребта дисцит spinal vertebral osteomyelitis discitis NVO epidural abscess",
   "minMonths": 216
  },
  {
   "id": "gas-fasciitis",
   "title": [
    "Стрептококовий некротизуючий фасціїт",
    "Group A streptococcal necrotising fasciitis"
   ],
   "scope": [
    "Дорослі з підтвердженою інвазивною інфекцією S. pyogenes. Перехід від емпіричної терапії до цільової.",
    "Adults with confirmed invasive S. pyogenes. Transition from empirical to directed therapy."
   ],
   "alert": [
    "Антибіотики без висічення нежиттєздатних тканин не зупиняють некроз. При підозрі на змішану флору збережіть широке емпіричне покриття.",
    "Antibiotics alone cannot control necrosis. Maintain broad empirical coverage while polymicrobial infection remains possible."
   ],
   "steps": [
    [
     "Розпочніть стабілізацію одночасно з активацією операційної. За клінічної підозри негайно виконайте ревізію фасції незалежно від LRINEC.",
     "Resuscitate and activate theatre in parallel. Explore fascia immediately on clinical suspicion regardless of LRINEC."
    ],
    [
     "Візьміть гемокультури й глибокі зразки на межі некрозу. Простежте всі уражені фасціяльні простори, висічіть некроз і задокументуйте межі сумнівної життєздатности.",
     "Obtain blood cultures and deep advancing-edge specimens. Explore all involved planes, excise necrosis and map tissue of uncertain viability."
    ],
    [
     "За підтвердженої моноінфекції поєднайте бензилпеніцилін із кліндаміцином. Звірте чутливість до кліндаміцину. За резистентности терміново перегляньте антитоксинову складову з інфекціоністом.",
     "For confirmed monomicrobial disease combine penicillin G with clindamycin. Verify clindamycin susceptibility. For resistance urgently reassess the toxin-suppressive component with infectious diseases."
    ],
    [
     "Заплануйте повторну ревізію в межах 24 год, раніше за поширення некрозу, наростання лактату або потреби у вазопресорах. Повторюйте щодня до повної санації.",
     "Plan a relook within 24 h and earlier for spreading necrosis, rising lactate or escalating vasopressors. Reassess operatively daily until clearance."
    ],
    [
     "Відстежуйте шок, функцію нирок, печінки й коагуляцію. При гіпотензії з поліорганною дисфункцією оцініть стрептококовий токсичний шок.",
     "Trend shock, renal and hepatic function and coagulation. Assess for streptococcal toxic shock with hypotension and multiorgan dysfunction."
    ],
    [
     "Щодня переглядайте потребу в комбінації. Курс завершуйте, коли нове висічення вже не потрібне, є клінічне поліпшення й немає гарячки 48–72 год. Для бактеріємії або остеомієліту встановіть окрему тривалість.",
     "Review combination therapy daily. End treatment when debridement is complete, clinical improvement is evident and fever has resolved for 48–72 h. Set a separate duration for bacteraemia or osteomyelitis."
    ]
   ],
   "drugs": [
    "penicillin-g",
    "clindamycin"
   ],
   "refs": [
    [
     "IDSA · SSTI §§ VIII–IX",
     "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    ],
    [
     "IDSA · SSTI, tables 2 and 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ],
    [
     "CDC · Type II necrotizing fasciitis",
     "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/necrotizing-fasciitis.html"
    ]
   ],
   "keywords": "GAS NSTI фасціїт стрептокок токсичний шок Streptococcus pyogenes necrotizing fasciitis",
   "minMonths": 216
  },
  {
   "id": "gonococcal-joint",
   "title": [
    "Гонококовий артрит",
    "Gonococcal arthritis"
   ],
   "scope": [
    "Невагітні дорослі з дисемінованою гонококовою інфекцією й артритом або синдромом артриту-дерматиту.",
    "Nonpregnant adults with disseminated gonococcal infection and arthritis or arthritis–dermatitis syndrome."
   ],
   "alert": [
    "Одноразової схеми для локальної гонореї недостатньо. Менінгіт і ендокардит потребують окремих доз та тривалости.",
    "Single-dose mucosal treatment is inadequate. Meningitis and endocarditis require separate dosing and duration."
   ],
   "steps": [
    [
     "Шукайте асиметричну поліартралгію, теносиновіт, акральні пустули або олігоартрит. Сечостатеві симптоми можуть бути відсутні.",
     "Look for asymmetric polyarthralgia, tenosynovitis, acral pustules or oligoarthritis. Genitourinary symptoms may be absent."
    ],
    [
     "Госпіталізуйте для початкової терапії. Перевірте менінгеальні ознаки й новий серцевий шум. Візьміть кров і синовіальну рідину на посів, виконайте мікроскопію та цитоз.",
     "Admit for initial therapy. Assess meningism and new cardiac murmur. Culture blood and synovial fluid and request joint fluid microscopy and cell count."
    ],
    [
     "Виконайте ампліфікаційні тести й посіви з усіх ділянок статевого контакту. Дослідіть матеріал із вогнищ дисемінації. Для кожного ізоляту визначте чутливість.",
     "Obtain nucleic acid tests and cultures from all exposed mucosal sites. Sample disseminated lesions. Test every isolate for antimicrobial susceptibility."
    ],
    [
     "При гнійному випоті організуйте евакуацію й повторну оцінку потреби в артроскопічній санації. Поки стафілококова інфекція ймовірна, збережіть відповідне емпіричне покриття.",
     "Arrange drainage of a purulent effusion and reassess need for arthroscopic clearance. Retain empirical staphylococcal coverage while this remains plausible."
    ],
    [
     "Розпочніть цефтріаксон. Якщо хламідійну інфекцію не виключено, додайте доксициклін. За синдрому артриту-дерматиту через 24–48 год після істотного поліпшення можливий пероральний етап лише за даними чутливости.",
     "Start ceftriaxone. Add doxycycline if chlamydia has not been excluded. In arthritis–dermatitis syndrome consider oral step-down only on susceptibility results 24–48 h after substantial improvement."
    ],
    [
     "Перевірте ВІЛ, сифіліс і хламідіоз. Організуйте обстеження й лікування партнерів за попередні 60 днів та повторний тест на гонорею через 3 місяці.",
     "Test for HIV, syphilis and chlamydia. Arrange assessment and treatment of partners from the preceding 60 days and repeat gonorrhoea testing in 3 months."
    ]
   ],
   "drugs": [
    "ceftriaxone",
    "doxycycline"
   ],
   "refs": [
    [
     "CDC · Disseminated gonococcal infection",
     "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm"
    ],
    [
     "CDC · Chlamydial infections",
     "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm"
    ]
   ],
   "keywords": "гонорея теносиновіт гонокок DGI gonorrhea gonorrhoea arthritis dermatitis tenosynovitis",
   "minMonths": 216
  },
  {
   "id": "vibrio-wound",
   "title": [
    "Інфекція рани Vibrio vulnificus",
    "Vibrio vulnificus wound infection"
   ],
   "scope": [
    "Дорослі з інфікованою раною після контакту із солоною або солонуватою водою, сирими морепродуктами чи їхнім соком.",
    "Adults with wound infection after exposure to salt or brackish water, raw seafood or its juices."
   ],
   "alert": [
    "Геморагічні були, швидке поширення болю або шок потребують негайних антибіотиків та операційної ревізії. Особливо високий ризик при цирозі.",
    "Haemorrhagic bullae, rapidly extending pain or shock demand immediate antibiotics and surgical exploration. Cirrhosis confers particularly high risk."
   ],
   "steps": [
    [
     "Уточніть час експозиції, локалізацію рани, захворювання печінки, діабет та імуносупресію. Позначте межі еритеми й час огляду.",
     "Establish timing of exposure, wound location, liver disease, diabetes and immunosuppression. Mark erythema margins and examination time."
    ],
    [
     "Візьміть вміст бул або зразок рани на посів. При гарячці, булах або сепсисі додайте гемокультури. Повідомте лабораторії про морську експозицію.",
     "Culture bullous fluid or the wound. Add blood cultures for fever, bullae or sepsis. Notify the laboratory of marine exposure."
    ],
    [
     "Не очікуйте посівів. Поєднайте доксициклін із цефтазидимом. За можливої змішаної некротизуючої інфекції забезпечте також покриття MRSA та анаеробів без дублювання β-лактамів.",
     "Start doxycycline plus ceftazidime before cultures return. If mixed necrotising infection is possible also cover MRSA and anaerobes without duplicating beta-lactams."
    ],
    [
     "При ревізії видаліть сторонні тіла й нежиттєздатні тканини. Оцініть поширення вздовж фасцій, перфузію та компартменти. При підтвердженому компартмент-синдромі виконайте фасціотомію.",
     "At exploration remove foreign material and nonviable tissue. Assess fascial extension, perfusion and compartments. Perform fasciotomy for established compartment syndrome."
    ],
    [
     "Задокументуйте залишкові сумнівні ділянки та час повторної ревізії. При шоку або поширенні некрозу прискорте повторну санацію. Оцініть потребу в невідкладній ампутації при нежиттєздатній кінцівці.",
     "Document questionable areas and relook timing. Expedite further debridement for shock or spreading necrosis. Assess need for emergency amputation of a nonviable limb."
    ],
    [
     "Щодня переглядайте посіви й функцію нирок. Базовий курс 7–14 діб після початку активної терапії. Бактеріємія, ураження кістки або неповна санація потребують окремого плану.",
     "Review cultures and renal function daily. Initial course 7–14 days from active treatment. Bacteraemia, bone involvement or incomplete clearance requires a separate plan."
    ]
   ],
   "drugs": [
    "ceftazidime",
    "doxycycline"
   ],
   "refs": [
    [
     "CDC · Vibrio wound infections",
     "https://www.cdc.gov/vibrio/hcp/clinical-overview/index.html"
    ],
    [
     "CDC · HAN 00497",
     "https://www.cdc.gov/han/2023/han00497.html"
    ],
    [
     "IDSA · SSTI §§ VIII–IX",
     "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    ]
   ],
   "keywords": "Vibrio vulnificus морська солонувата вода вібріон seawater brackish bullae",
   "minMonths": 216
  },
  {
   "id": "pyomyositis",
   "title": [
    "Піоміозит і внутрішньом’язовий абсцес",
    "Pyomyositis and intramuscular abscess"
   ],
   "scope": [
    "Дорослі з локальним м’язовим болем, набряком та гарячкою після травми або на тлі діабету чи імуносупресії.",
    "Adults with focal muscle pain, swelling and fever after injury or with diabetes or immunosuppression."
   ],
   "alert": [
    "Глибокий абсцес може не флуктуювати. Нормальна креатинкіназа не виключає піоміозиту. При швидкому некрозі, ішемії чи компартмент-синдромі негайно переходьте до хірургічної тактики.",
    "A deep abscess may lack fluctuance. Normal creatine kinase does not exclude pyomyositis. Rapid necrosis, ischaemia or compartment syndrome requires immediate surgical management."
   ],
   "steps": [
    [
     "Картуйте болючий м’яз, порівняйте активні й пасивні рухи в суміжних суглобах, оцініть фасціяльні футляри та дистальну перфузію.",
     "Localise the muscle, compare active and passive adjacent joint motion and assess compartments and distal perfusion."
    ],
    [
     "Візьміть гемокультури. МРТ визначає межі набряку, порожнини й ураження кістки. За браку МРТ виконайте КТ або УЗД доступних поверхневих м’язів.",
     "Obtain blood cultures. MRI delineates oedema, collections and bone involvement. Where unavailable use CT or ultrasound for accessible superficial muscle."
    ],
    [
     "Якнайшвидше дренуйте абсцес. Для доступної однокамерної колекції розгляньте прицільне дренування. Багатокамерність, некроз чи неефективність дренажу вимагають відкритої ревізії. Надішліть гній на посів.",
     "Drain abscesses promptly. Consider image-guided drainage for accessible unilocular collections. Loculation, necrosis or inadequate drainage warrants open exploration. Culture the pus."
    ],
    [
     "Емпірично покрийте MRSA ванкоміцином. При імуносупресії або відкритій травмі м’яза додайте покриття ентеральних грамнегативних бактерій. Після підтвердження MSSA перейдіть на один із наведених β-лактамів. Доза цефазоліну відповідає схемі UCSF для ускладненої грампозитивної інфекції.",
     "Cover MRSA empirically with vancomycin. Add enteric Gram-negative coverage for immunocompromise or open muscle trauma. Once MSSA is confirmed switch to one listed beta-lactam. The cefazolin dose follows the UCSF regimen for complicated Gram-positive infection."
    ],
    [
     "При бактеріємії повторіть гемокультури до елімінації збудника. Персистенція потребує повторної візуалізації для пошуку недренованих вогнищ та оцінки ендокардиту.",
     "Repeat positive blood cultures until clearance. Persistent bacteraemia requires repeat imaging for undrained foci and assessment for endocarditis."
    ],
    [
     "Пероральний етап можливий при клінічному поліпшенні, швидкому очищенні крові та відсутності ендокардиту й метастатичних абсцесів. Неускладнений курс загалом 2–3 тижні. При ураженні кістки перегляньте тривалість.",
     "Oral switch requires clinical improvement, prompt blood culture clearance and exclusion of endocarditis and metastatic abscesses. Treat uncomplicated disease for 2–3 weeks total. Extend assessment for bone involvement."
    ]
   ],
   "drugs": [
    "oxacillin",
    "cefazolin"
   ],
   "refs": [
    [
     "IDSA · SSTI §§ VIII–IX",
     "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    ],
    [
     "IDSA · SSTI, tables 2 and 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ],
    [
     "UCSF · Cefazolin, complicated Gram-positive infection by creatinine clearance",
     "https://idmp.ucsf.edu/content/cefazolin"
    ]
   ],
   "keywords": "абсцес м’яза піоміозит muscle abscess pyomyositis MSSA diabetes гарячка",
   "minMonths": 216
  },
  {
   "id": "cellulitis-limb",
   "title": [
    "Негнійний целюліт кінцівки та бешиха",
    "Nonpurulent limb cellulitis and erysipelas"
   ],
   "scope": [
    "Дорослі зі стабільною гемодинамікою без абсцесу, укусу, водної контамінації, інфекції імплантата чи виразки діабетичної стопи.",
    "Haemodynamically stable adults without abscess, bite, water contamination, implant infection or diabetes-related foot ulcer."
   ],
   "alert": [
    "Непропорційний біль, були, гіпестезія, швидке поширення чи токсичність потребують негайного виключення некротизуючої інфекції.",
    "Disproportionate pain, bullae, sensory loss, rapid spread or toxicity require immediate assessment for necrotising infection."
   ],
   "steps": [
    [
     "Порівняйте обидві кінцівки. При двобічній еритемі й хронічному набряку оцініть венозний дерматит. За однобічного болю й набряку перевірте ймовірність ТГВ.",
     "Compare limbs. Consider stasis dermatitis for bilateral erythema with chronic oedema. Assess DVT probability for unilateral pain and swelling."
    ],
    [
     "Перевірте рухи в суглобах, рани та імплантати. При фокальному розм’якшенні виконайте УЗД. Абсцес потребує дренування, а різкий біль при пасивних рухах — оцінки суглоба чи фасціяльного футляра.",
     "Check joints, wounds and hardware. Use ultrasound for focal softening. Drain an abscess and investigate marked passive pain for joint or compartment disease."
    ],
    [
     "Позначте межі й час огляду. За типового перебігу без порушення цілости шкіри рутинний мазок неінформативний. Підніміть кінцівку та огляньте міжпальцеві проміжки на тріщини й мікоз.",
     "Mark borders and time. Routine swabs add little with intact skin and a typical presentation. Elevate the limb and examine toe webs for fissures and fungal disease."
    ],
    [
     "При збереженому всмоктуванні та низькому ризику MRSA почніть пероральну терапію. Перевірте алергію, попередні ізоляти та локальну чутливість. Системна нестабільність вимагає стаціонарної в/в терапії.",
     "Start oral treatment with reliable absorption and low MRSA risk. Check allergies, prior isolates and local susceptibility. Systemic instability requires inpatient IV treatment."
    ],
    [
     "Якщо поліпшення немає через 48–72 год або стан погіршився раніше, перегляньте діагноз, дотримання режиму, наявність абсцесу, ураження суглоба чи кістки.",
     "If no improvement within 48–72 h or earlier deterioration, reassess diagnosis, adherence, occult abscess and joint or bone infection."
    ],
    [
     "При регресі болю й системних проявів оцініть завершення курсу на 5–7-му добу. Залишкове забарвлення шкіри саме по собі не є показанням до продовження.",
     "As pain and systemic signs resolve assess completion at 5–7 days. Residual discolouration alone does not justify extension."
    ]
   ],
   "drugs": [
    "flucloxacillin"
   ],
   "refs": [
    [
     "NICE NG141 · §§ 1.1–1.4, tables 1 and 3",
     "https://www.nice.org.uk/guidance/ng141/resources/cellulitis-and-erysipelas-antimicrobial-prescribing-pdf-66141774778309"
    ],
    [
     "IDSA · SSTI, tables 2 and 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ]
   ],
   "keywords": "бешиха запалення еритема целюліт cellulitis erysipelas red leg",
   "minMonths": 216
  },
  {
   "id": "cellulitis-prevention",
   "title": [
    "Рецидивний целюліт при лімфедемі",
    "Recurrent cellulitis with lymphoedema"
   ],
   "scope": [
    "Вторинна профілактика у дорослих після завершення терапії загострення за критеріями NICE.",
    "Secondary prevention in adults after completion of acute therapy using NICE criteria."
   ],
   "alert": [
    "Не призначайте антибіотик рутинно після першого епізоду. Профілактична доза непридатна для лікування активної інфекції.",
    "Avoid routine prophylaxis after the first episode. The prevention dose is inadequate for active infection."
   ],
   "steps": [
    [
     "Підтвердьте попередні епізоди за записами огляду та відповіддю на лікування. Виключіть венозну екзему, контактний дерматит, ТГВ та інфекцію імплантата.",
     "Verify previous episodes against examination records and treatment response. Exclude venous eczema, contact dermatitis, DVT and implant infection."
    ],
    [
     "Оцініть лімфедему, венозну недостатність, глікемію, тріщини між пальцями й мікоз. Сплануйте лікування вхідних воріт та контроль набряку з урахуванням артеріальної перфузії.",
     "Assess lymphoedema, venous disease, glycaemia, toe-web fissures and tinea. Treat portals of entry and address swelling with attention to arterial perfusion."
    ],
    [
     "Розгляньте профілактику за наявности ≥2 окремих епізодів за 12 місяців, які потребували стаціонарного або спеціалізованого лікування. Зважте тяжкість, частоту та ризик резистентности.",
     "Consider prophylaxis after ≥2 distinct episodes in 12 months managed in hospital or under specialist care. Weigh severity, frequency and resistance risk."
    ],
    [
     "Врахуйте попередню мікробіологію. По можливості оберіть інший антибіотик, ніж для гострого епізоду. При підтвердженій алергії на пеніцилін перевірте сумісність макроліду з поточними ліками.",
     "Review previous microbiology. Where possible select a different antibiotic from acute treatment. In confirmed penicillin allergy check macrolide interactions."
    ],
    [
     "Зафіксуйте вихідну частоту рецидивів і дату перегляду не пізніше ніж через 6 місяців. Оцініть ефект, побічні реакції та доцільність припинення.",
     "Document baseline recurrence frequency and review no later than 6 months. Assess benefit, adverse effects and withdrawal."
    ],
    [
     "При рецидиві перевірте діагноз і розпочніть лікувальну дозу за гострим протоколом. Після лікування скасуйте або змініть попередню профілактику.",
     "For breakthrough disease verify diagnosis and initiate full acute treatment. After treatment stop or change the previous prophylaxis."
    ]
   ],
   "drugs": [
    "penicillin-v",
    "erythromycin"
   ],
   "refs": [
    [
     "NICE NG141 · §§ 1.1–1.4, tables 1 and 3",
     "https://www.nice.org.uk/guidance/ng141/resources/cellulitis-and-erysipelas-antimicrobial-prescribing-pdf-66141774778309"
    ],
    [
     "SmPC · Phenoxymethylpenicillin 250 mg",
     "https://www.medicines.org.uk/emc/product/10628/smpc"
    ],
    [
     "SmPC · Erythrocin 250 §§ 4.3–4.8",
     "https://www.medicines.org.uk/emc/medicine/20127/spc"
    ]
   ],
   "keywords": "рецидив бешихи лімфедема профілактика recurrent cellulitis erysipelas lymphoedema",
   "minMonths": 216
  },
  {
   "id": "hip-oa",
   "title": [
    "Коксартроз і показання до ендопротезування",
    "Hip osteoarthritis and arthroplasty indications"
   ],
   "scope": [
    "Дорослі з механічним пахвинним болем, обмеженою внутрішньою ротацією та втратою функції.",
    "Adults with mechanical groin pain, restricted internal rotation and functional decline."
   ],
   "alert": [
    "Раптова втрата опороздатности, гарячка, швидкий колапс або прогресування після травми потребують виключення перелому, інфекції й остеонекрозу.",
    "Sudden inability to bear weight, fever, rapid collapse or progression after trauma requires assessment for fracture, infection and osteonecrosis."
   ],
   "steps": [
    [
     "При віці ≥45 років, болю під час навантаження та ранковій скутості ≤30 хв або її відсутності типовий остеоартроз можна діагностувати клінічно. Огляньте поперек і коліно.",
     "At age ≥45 years with activity-related pain and morning stiffness ≤30 min or absent, typical osteoarthritis can be diagnosed clinically. Examine the lumbar spine and knee."
    ],
    [
     "Запишіть дистанцію ходьби, потребу в опорі, нічний біль і здатність взуватися. Порівняйте ротацію, згинальну контрактуру й функцію абдукторів. За нетипової картини чи планування операції отримайте пряму проєкцію таза й бічну суглоба.",
     "Record walking distance, aids, night pain and ability to put on shoes. Compare rotation, flexion contracture and abductor function. For atypical disease or surgical planning obtain AP pelvis and lateral hip views."
    ],
    [
     "Призначте вправи на силу відвідних і розгинальних м’язів, контрольовану ходьбу та тренування вставання. Збільшуйте навантаження при поліпшенні ходи й переносимости. За потреби використайте тростину в протилежній руці.",
     "Prescribe abductor and extensor strengthening, graded walking and sit-to-stand practice. Progress as gait and tolerance improve. Consider a contralateral walking stick."
    ],
    [
     "Якщо місцеві засоби непридатні або недостатні, розгляньте один пероральний НПЗП з гастропротекцією. Перед початком оцініть серцево-судинний, нирковий, печінковий і шлунково-кишковий ризик.",
     "If topical treatment is unsuitable or ineffective consider one oral NSAID with gastroprotection. Assess cardiovascular, renal, hepatic and gastrointestinal risk first."
    ],
    [
     "Для короткого полегшення й відновлення вправ можна розглянути внутрішньосуглобовий кортикостероїд під візуальним контролем після виключення інфекції. Очікуваний ефект 2–10 тижнів. Гіалуронат для коксартрозу не рекомендований.",
     "For temporary relief to enable exercise consider image-guided intra-articular corticosteroid after excluding infection. Expected benefit 2–10 weeks. Hyaluronate is not recommended for hip osteoarthritis."
    ],
    [
     "За істотного порушення якости життя попри лікування або коли консервативні методи непридатні, оцініть показання до тотального ендопротезування. Рішення спирайте на функцію, цілі та ризик, без ізольованого порога за віком чи ІМТ.",
     "Assess for total hip replacement when quality of life is substantially impaired despite treatment or conservative measures are unsuitable. Base decisions on function, goals and risk without isolated age or BMI cutoffs."
    ]
   ],
   "drugs": [
    "aceclofenac",
    "omeprazole"
   ],
   "refs": [
    [
     "NICE NG226 · §§ 1.3–1.6",
     "https://www.nice.org.uk/guidance/ng226/resources/osteoarthritis-in-over-16s-diagnosis-and-management-pdf-66143839026373"
    ],
    [
     "AAOS · Management of osteoarthritis of the hip",
     "https://www.aaos.org/globalassets/quality-and-practice-resources/osteoarthritis-of-the-hip/oah-cpg.pdf"
    ],
    [
     "SmPC · Preservex §§ 4.1–4.8",
     "https://www.medicines.org.uk/emc/medicine/21972/spc"
    ]
   ],
   "keywords": "остеоартроз кульшового суглоба коксартроз пах hip OA groin THA arthroplasty",
   "minMonths": 216
  },
  {
   "id": "acute-soft-pain",
   "title": [
    "Гострий біль після травми м’яких тканин",
    "Acute pain after soft tissue injury"
   ],
   "scope": [
    "Дорослі з ізольованим забоєм або розтягненням кінцівки після виключення перелому, вивиху, повного розриву та судинного ушкодження.",
    "Adults with an isolated limb contusion or sprain after excluding fracture, dislocation, complete rupture and vascular injury."
   ],
   "alert": [
    "Зростання потреби в аналгетиках, біль при пасивному розтягненні або нова парестезія вимагають негайної повторної оцінки компартментів і перфузії.",
    "Escalating analgesic needs, passive stretch pain or new paraesthesia require immediate compartment and perfusion reassessment."
   ],
   "steps": [
    [
     "До знеболення зафіксуйте механізм, локальну кісткову болючість, активну функцію сухожилків, стан шкіри, чутливість і пульс. Визначте показання до візуалізації.",
     "Before analgesia record mechanism, focal bony tenderness, active tendon function, skin, sensation and pulse. Determine imaging indications."
    ],
    [
     "Визначте функціональну мету після першої дози, наприклад переносимість огляду або активного руху. Захистіть ушкоджену структуру від повторного навантаження до перевірки стабільности.",
     "Define a functional goal for the first dose such as tolerating examination or active movement. Protect the injured structure from repeat stress until stability is assessed."
    ],
    [
     "Для локального болю за інтактної шкіри перша лінія ACP/AAFP — місцевий НПЗП. За недостатнього ефекту змініть підхід без дублювання НПЗП. Розгляньте парацетамол при протипоказаннях до НПЗП.",
     "For local pain with intact skin ACP/AAFP favours a topical NSAID first. If insufficient switch strategy without stacking NSAIDs. Consider paracetamol when NSAIDs are contraindicated."
    ],
    [
     "Перед пероральним НПЗП уточніть останній прийом інших засобів, CrCl, гідратацію, кровотечу й антикоагулянти. При вагітності від 20 тижнів уникайте системних НПЗП, в останньому триместрі вони протипоказані.",
     "Before oral NSAIDs check recent medicines, CrCl, hydration, bleeding and anticoagulants. Avoid systemic NSAIDs from 20 weeks of pregnancy. They are contraindicated in the final trimester."
    ],
    [
     "Оберіть одну схему за кліренсом, віком і функцією печінки. Для неускладненого розтягнення рутинне призначення опіоїдів, включно з трамадолом, невиправдане.",
     "Choose one regimen according to clearance, age and liver function. Avoid routine opioids including tramadol in uncomplicated sprains."
    ],
    [
     "Повторіть функціональну пробу після знеболення. Стійкий дефіцит активного руху, неможливість опори або локальна кісткова болючість вимагають перегляду діагнозу до продовження курсу.",
     "Repeat functional testing after analgesia. Persistent loss of active motion, inability to bear weight or focal bony tenderness warrants diagnostic review before extending therapy."
    ]
   ],
   "drugs": [
    "dexketoprofen"
   ],
   "refs": [
    [
     "ACP / AAFP · Acute non-low-back musculoskeletal pain",
     "https://www.acponline.org/acp-newsroom/acp-aafp-release-new-guideline-for-treatment-of-non-low-back-pain-from-musculoskeletal-injuries-in"
    ],
    [
     "SmPC · Keral §§ 4.1–4.8",
     "https://www.medicines.org.uk/emc/product/159/smpc"
    ],
    [
     "MHRA · Systemic NSAIDs and pregnancy",
     "https://www.gov.uk/drug-safety-update/non-steroidal-anti-inflammatory-drugs-nsaids-potential-risks-following-prolonged-use-after-20-weeks-of-pregnancy"
    ]
   ],
   "keywords": "розтягнення забій гострий біль травма зв’язок sprain strain NSAID acute musculoskeletal pain",
   "minMonths": 216
  },
  {
   "id": "distal-radius",
   "title": [
    "Перелом дистального відділу променевої кістки",
    "Distal radius fracture"
   ],
   "scope": [
    "Дорослі з гострим переломом зап’ястка. Репозиція, оцінка стійкости, метод і строки фіксації.",
    "Adults with acute wrist fracture. Reduction, stability and selection and timing of fixation."
   ],
   "alert": [
    "Натяг шкіри, гіпоперфузія чи прогресивна нейропатія серединного нерва потребують термінової репозиції й повторного огляду. Стійка компресія нерва потребує невідкладної хірургічної оцінки.",
    "Skin tenting, hypoperfusion or progressive median neuropathy demands urgent reduction and reassessment. Persistent nerve compression warrants emergency surgical assessment."
   ],
   "steps": [
    [
     "Задокументуйте домінантність кисті, функціональні потреби, цілісність шкіри та функцію серединного, ліктьового й променевого нервів. Огляньте лікоть і дистальний променево-ліктьовий суглоб.",
     "Document hand dominance, functional demands, skin integrity and median, ulnar and radial function. Assess the elbow and distal radioulnar joint."
    ],
    [
     "Виконайте задньопередній і бічний знімки з центруванням на зап’ястку. Оцініть долонний нахил, ліктьову варіантність, сходинку суглоба й підвивих зап’ястка. Після репозиції повторіть знімки й нейроваскулярні проби.",
     "Obtain PA and lateral films centred on the wrist. Assess volar tilt, ulnar variance, articular step and carpal subluxation. Repeat imaging and neurovascular testing after reduction."
    ],
    [
     "При стабільній травмі розгляньте ранні рухи в знімній шині за переносимістю. Для утримання репозиції моделюйте ґіпс триточково з нейтральним положенням кисті без форсованого долонного згинання.",
     "For stable injury consider early movement in a removable splint as tolerated. To hold reduction use three-point cast moulding with a neutral wrist and avoid forced palmar flexion."
    ],
    [
     "Долонне зміщення часто нестабільне й потребує пластини. За дорсального зміщення з показаннями до операції та закрито відновленої суглобової поверхні розгляньте спиці. При невправності показана відкрита репозиція.",
     "Volar displacement is often unstable and may need plating. For operative dorsal patterns with closed restoration of joint congruity consider K-wires. Irreducibility warrants open reduction."
    ],
    [
     "За BOASt огляд у межах 72 год. Якщо показана операція, орієнтир від травми становить 72 год для внутрішньосуглобового й 7 діб для позасуглобового перелому. При повторному зміщенні оперуйте в межах 72 год від рішення.",
     "BOASt targets review within 72 h. If surgery is indicated aim for 72 h from injury for intra-articular and 7 days for extra-articular fractures. Operate within 72 h of deciding to treat redisplacement."
    ],
    [
     "При нестабільній конфігурації повторіть знімки через 1–2 тижні, якщо результат змінить тактику. При консервативному лікуванні розгляньте зняття ґіпсу й активні рухи з 4-го тижня за збереженої стабільности. Оцініть ризик крихкости кісток.",
     "Repeat imaging at 1–2 weeks for unstable patterns if results would change treatment. In stable nonoperative care consider cast removal and active motion at 4 weeks. Assess fragility risk."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "BOASt · Distal radial fractures",
     "https://www.boa.ac.uk/resource/boast-16-pdf.html"
    ],
    [
     "NICE NG38 · Imaging and fracture management",
     "https://www.nice.org.uk/guidance/ng38/chapter/recommendations"
    ]
   ],
   "keywords": "променева кістка Коллеса Сміта Бартон wrist Colles Smith Barton DRF DRUJ fracture radius",
   "minMonths": 216
  },
  {
   "id": "ankle-fracture",
   "title": [
    "Переломи кісточок і нестабільність синдесмозу",
    "Ankle fractures and syndesmotic instability"
   ],
   "scope": [
    "Скелетно зрілі дорослі із закритим ушкодженням кісточок. Відкриті переломи й переломи пілона мають іншу тактику.",
    "Skeletally mature adults with closed malleolar injury. Open and pilon fractures require separate pathways."
   ],
   "alert": [
    "Деформований суглоб із загрозою шкірі або перфузії вправте й зашинуйте негайно. Не затримуйте вправлення заради знімка.",
    "Reduce and splint a deformed ankle immediately if skin or perfusion is threatened. Imaging must not delay reduction."
   ],
   "steps": [
    [
     "До й після вправлення запишіть пульс, капілярне наповнення, чутливість, стан медіальної шкіри. Визначте наявність діабету, нейропатії та артеріальної недостатности.",
     "Record pulses, capillary refill, sensation and medial skin condition before and after reduction. Identify diabetes, neuropathy and arterial disease."
    ],
    [
     "На проєкції вилки й справжньому бічному знімку оцініть центрування надп’яткової кістки й задню кісточку. При проксимальній болючості малогомілкової кістки зніміть усю гомілку для виключення перелому Мезоннева. КТ уточнює складний задній фраґмент.",
     "Assess talar centring and posterior malleolus on mortise and true lateral views. With proximal fibular tenderness image the entire leg for Maisonneuve injury. CT defines a complex posterior fragment."
    ],
    [
     "При доведеній стабільності дозвольте навантаження за переносимістю з підтримкою. За сумнівної стабільности повторіть знімки під навантаженням, якщо можливо, в межах 2 тижнів. Підвивих означає нестабільність.",
     "Allow supported weight bearing as tolerated for proven stability. If stability is uncertain repeat images under load when feasible within 2 weeks. Subluxation indicates instability."
    ],
    [
     "За нестабільної вилки й придатних м’яких тканин плануйте ранню фіксацію в день травми чи наступного дня. Якщо утримати вправлення при загрозі шкірі неможливо, розгляньте тимчасову зовнішню фіксацію.",
     "For unstable mortise and suitable soft tissues plan early fixation on the day of injury or next day. Consider bridging external fixation when reduction cannot be held and skin is compromised."
    ],
    [
     "Відновіть довжину й ротацію малогомілкової кістки та конгруентність вилки. Після кісткової фіксації перевірте стійкість синдесмозу й стабілізуйте за залишкової нестабільности. Збережіть контрольні проєкції.",
     "Restore fibular length, rotation and mortise congruity. Test the syndesmosis after osseous fixation and stabilise residual instability. Save final views."
    ],
    [
     "Після стабільної фіксації більшості доступна опора за переносимістю. При нейропатії, сумнівах у фіксації або проблемах шкіри призначте захищений режим. Оцініть ризик ВТЕ й перевірте репозицію в межах 6 тижнів після операції.",
     "Most can bear weight as tolerated after stable fixation. Protect loading for neuropathy, fixation concerns or compromised soft tissues. Assess VTE risk and verify reduction within 6 weeks postoperatively."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "BOASt · The management of ankle fractures",
     "https://www.boa.ac.uk/resource/boast-12-pdf.html"
    ],
    [
     "NICE NG38 · Imaging and fracture management",
     "https://www.nice.org.uk/guidance/ng38/chapter/recommendations"
    ]
   ],
   "keywords": "кісточки гомілковостопний суглоб синдесмоз Вебер Мезоннев Weber Maisonneuve malleolus ankle syndesmosis",
   "minMonths": 216
  },
  {
   "id": "scaphoid",
   "title": [
    "Підозра на перелом човноподібної кістки",
    "Suspected scaphoid fracture"
   ],
   "scope": [
    "Гостра травма зап’ястка в дорослого з болючістю анатомічної табакерки чи горбка човноподібної кістки.",
    "Acute adult wrist injury with snuffbox or scaphoid tubercle tenderness."
   ],
   "alert": [
    "При порушенні осі променева — півмісяцева — головчаста або прогресивній нейропатії серединного нерва терміново виключіть перилунарний переломовивих.",
    "Abnormal radius–lunate–capitate alignment or progressive median neuropathy requires immediate assessment for perilunate fracture-dislocation."
   ],
   "steps": [
    [
     "Оцініть механізм, болючість обох полюсів і дистального радіуса. Перевірте осьову компресію першого променя. Жодна ізольована негативна проба не виключає перелому.",
     "Assess mechanism and tenderness at both poles and distal radius. Check axial thumb loading. No isolated negative test rules out fracture."
    ],
    [
     "За доступности розгляньте ранню МРТ. Для рентгенографії потрібні щонайменше 4 проєкції, включно з косою та прицільною подовженою проєкцією човноподібної кістки.",
     "Consider early MRI where available. Radiographic assessment requires at least 4 views including oblique and elongated scaphoid views."
    ],
    [
     "При негативних знімках і клінічній підозрі зафіксуйте зап’ясток шиною. Організуйте МРТ або огляд хірургом кисті впродовж 1 тижня, остаточний план з МРТ чи КТ у межах 2 тижнів.",
     "For negative films with persistent suspicion splint the wrist. Arrange MRI or hand review within 1 week and a definitive plan including MRI or CT within 2 weeks."
    ],
    [
     "КТ у площинах довгої осі визначає зміщення й кутову деформацію. При стабільному переломі талії зі зміщенням <2 мм застосуйте коротку ґіпсову пов’язку з вільним великим пальцем. За граничного зміщення оцініть конфігурацію й стабільність.",
     "Long-axis CT defines displacement and angulation. For a stable waist fracture displaced <2 mm use a below-elbow cast with thumb free. Review morphology and stability at borderline displacement."
    ],
    [
     "За зміщення талії >2 мм, зміщеного проксимального полюса або карпальної нестабільности плануйте ранню фіксацію, бажано в межах 2 тижнів. Перилунарний вивих вправляйте негайно.",
     "With waist displacement >2 mm, a displaced proximal pole or carpal instability plan early fixation, preferably within 2 weeks. Reduce perilunate dislocation immediately."
    ],
    [
     "При консервативному лікуванні перевірте зрощення через 6–8 тижнів. За сумнівів виконайте КТ. Часткове зрощення потребує захисту й повторної оцінки на 12-му тижні. Кісткові містки понад 50% площі перерізу на КТ підтримують рішення про завершення нагляду.",
     "In nonoperative care assess union at 6–8 weeks. Use CT if uncertain. Protect partial union and reassess at 12 weeks. CT bridging over 50% of the cross-section supports discharge."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "BSSH · Scaphoid fracture standards",
     "https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/Scaphoid%20standards.pdf"
    ],
    [
     "BSSH / GIRFT · Scaphoid fracture pathway",
     "https://www.bssh.ac.uk/_userfiles/pages/files/professionals/GIRFT/GIRFT-scaphoid.pdf"
    ],
    [
     "NICE NG38 · Imaging and fracture management",
     "https://www.nice.org.uk/guidance/ng38/chapter/recommendations"
    ]
   ],
   "keywords": "човноподібна кістка анатомічна табакерка прихований перелом wrist occult fracture scaphoid snuffbox",
   "minMonths": 216
  },
  {
   "id": "lyme-joint",
   "title": [
    "Лайм-артрит великого суглоба",
    "Lyme arthritis of a large joint"
   ],
   "scope": [
    "Великий випіт, часто в коліні, після перебування в ендемічному регіоні. Супутній кардит чи нейробореліоз змінює вибір схеми.",
    "Large effusion, often at the knee, after exposure in an endemic region. Concurrent carditis or neuroborreliosis changes regimen selection."
   ],
   "alert": [
    "Гарячка, токсикоз або різкий біль при пасивних рухах вимагають невідкладного виключення піогенного артриту. Серологія не повинна затримати пункцію.",
    "Fever, toxicity or severe pain with passive movement demand immediate exclusion of pyogenic arthritis. Do not delay aspiration for serology."
   ],
   "steps": [
    [
     "Визначте ймовірність інфекції. Уточніть географію, давність набряку й перенесену мігруючу еритему. Відсутність відомого укусу кліща не виключає діягнозу.",
     "Estimate infection probability. Establish geography, duration of swelling and past erythema migrans. A known tick bite is not required."
    ],
    [
     "Пунктуйте при сумніві. Дослідіть цитоз і формулу, кристали, забарвлення за Грамом і посів. Діапазони цитозу піогенного й Лайм-артриту перекриваються.",
     "Aspirate if uncertain. Obtain cell count and differential, crystals, Gram stain and culture. Cell counts overlap between Lyme and pyogenic arthritis."
    ],
    [
     "Замовте двоетапну серологію крові. Ізольований IgM без переконливого IgG ставить пізній артрит під сумнів. За позитивної серології й залишкової невизначености можлива ПЛР синовіяльної рідини до лікування.",
     "Request two-tier serum serology. Isolated IgM without convincing IgG casts doubt on late arthritis. With positive serology and residual uncertainty, consider synovial PCR before therapy."
    ],
    [
     "Перший епізод. Оберіть один пероральний препарат на 28 діб. Зафіксуйте обвід, випіт, розгинання й функцію чотириголового м’яза для порівняння після курсу.",
     "First episode. Choose one oral drug for 28 days. Document circumference, effusion, extension and quadriceps function for comparison after treatment."
    ],
    [
     "Оцініть залишковий синовіт. При незначному набряку з поліпшенням перевірте прихильність і альтернативи діягнозу. Спостереження або повторний пероральний курс до 1 місяця можливі, перевагу не встановлено.",
     "Reassess synovitis. With mild residual swelling and improvement, check adherence and alternatives. Observation or a second oral course of up to 1 month may be reasonable. Neither has proven superiority."
    ],
    [
     "Якщо значний випіт майже не зменшився, перейдіть на цефтріаксон. Після адекватних перорального й в/в курсів персистування синовіту потребує ревматологічної тактики, іноді артроскопічної синовектомії. ПЛР не є тестом вилікування.",
     "Switch to ceftriaxone for little change in substantial effusion. Persistent synovitis after adequate oral and IV courses warrants rheumatologic management, sometimes arthroscopic synovectomy. PCR is not a test of cure."
    ]
   ],
   "drugs": [
    "doxycycline",
    "amoxicillin",
    "cefuroxime",
    "ceftriaxone"
   ],
   "refs": [
    [
     "CDC · Lyme arthritis, tables 1 and 2",
     "https://www.cdc.gov/lyme/hcp/clinical-care/lyme-arthritis.html"
    ],
    [
     "AAN / ACR / IDSA · Lyme disease §§ XXI–XXV",
     "https://www.idsociety.org/practice-guideline/lyme-disease/"
    ],
    [
     "SmPC · Cefuroxime axetil, administration and renal function",
     "https://www.medicines.org.uk/emc/medicine/22534/spc"
    ]
   ],
   "keywords": "бореліоз Лайм Borrelia Lyme tick knee коліно synovitis",
   "minMonths": 216
  },
  {
   "id": "dair-acute",
   "title": [
    "Гостра інфекція ендопротеза · відбір на DAIR",
    "Acute hip or knee PJI · selection for DAIR"
   ],
   "scope": [
    "Кульшовий чи колінний суглоб. Відкрита санація зі збереженням стабільно фіксованих компонентів. Дози нижче стосуються стафілококів.",
    "Hip or knee. Open debridement retaining well-fixed components. The regimens below address staphylococci."
   ],
   "alert": [
    "Нестабільність компонентів, нориця, неможливість закрити рану або хронічний перебіг різко знижують шанс ерадикації. Плануйте ревізію із заміною імпланта.",
    "Loose components, a sinus, inability to close the wound or chronic infection sharply reduce eradication prospects. Plan revision with implant exchange."
   ],
   "steps": [
    [
     "Визначте обидва строки. Запишіть дату імплантації та перший день симптомів. Найкращі кандидати мають ранню гостру інфекцію в межах 4 тижнів або гострий гематогенний початок після безсимптомного періоду.",
     "Establish the timeline. Document implantation date and first day of symptoms. Favour early acute infection within 4 weeks or abrupt haematogenous onset after a symptom-free interval."
    ],
    [
     "Оцініть резерв тканин і фіксацію. Для ранньої післяопераційної інфекції на 4–12 тижні ризик невдачі зростає. При пізньому гематогенному епізоді шукайте віддалене джерело й бактеріємію.",
     "Assess soft tissue and fixation. Early postoperative presentations at 4–12 weeks carry higher failure risk. In late haematogenous episodes look for bacteraemia and a distant source."
    ],
    [
     "Дійте вчасно. За EBJIS виконайте втручання бажано у перші 7 діб і до 3 тижнів симптомів. При сепсисі візьміть посіви крові й негайно почніть терапію. Не чекайте результатів посіву для санації.",
     "Act promptly. EBJIS favours surgery in the first 7 days and within 3 weeks of symptoms. In sepsis obtain blood cultures and start therapy immediately. Do not await culture results for source control."
    ],
    [
     "Підготуйте змінні компоненти. У стабільному стані до антибіотиків візьміть 4–6 глибоких зразків окремими інструментами, матеріал на гістологію. Видаліть нежиттєздатні тканини, замініть мобільні компоненти, перевірте фіксацію.",
     "Prepare exchange parts. If stable, take 4–6 deep samples with separate instruments before antibiotics and tissue for histology. Excise nonviable tissue, exchange mobile components and test fixation."
    ],
    [
     "Звузьте покриття за посівами. За EBJIS орієнтир після DAIR становить 12 тижнів загалом, із початковим в/в етапом близько 1 тижня. Перехід залежить від контролю вогнища, бактеріємії, чутливости й абсорбції.",
     "Narrow to culture results. EBJIS proposes 12 weeks total after DAIR, including about 1 week of IV induction. Source control, bacteraemia, susceptibility and absorption govern step-down."
    ],
    [
     "Рифампіцин приєднуйте після санації й припинення виділень лише з активним партнером. Перевірте взаємодії з антикоагулянтами. Персистування виділень, повторна бактеріємія чи розхитування вимагають повторного рішення щодо заміни протеза.",
     "Start rifampicin after source control and wound drying, only with an active companion. Review anticoagulant interactions. Persistent drainage, recurrent bacteraemia or loosening requires renewed consideration of implant exchange."
    ]
   ],
   "drugs": [
    "cefazolin",
    "daptomycin",
    "rifampicin",
    "levofloxacin"
   ],
   "refs": [
    [
     "EBJIS 2025 · DAIR in acute hip and knee PJI",
     "https://jbji.copernicus.org/articles/10/139/2025/"
    ],
    [
     "IDSA · Prosthetic joint infection, table 2",
     "https://academic.oup.com/cid/article/56/1/1/419472"
    ],
    [
     "Nelson et al. · Periprosthetic joint infection, table 2 (CID)",
     "https://doi.org/10.1093/cid/ciad360"
    ]
   ],
   "keywords": "DAIR PJI MRSA MSSA EBJIS санація імплант liner exchange протез",
   "minMonths": 216
  },
  {
   "id": "dfi-mrsa",
   "title": [
    "Діабетична стопа · коли додати покриття MRSA",
    "Diabetic foot · when to add MRSA cover"
   ],
   "scope": [
    "Помірна або тяжка інфекція м’яких тканин. Для остеомієліту, бактеріємії або інфікованого імпланта потрібна окрема схема.",
    "Moderate or severe soft-tissue infection. Osteomyelitis, bacteraemia and infected hardware require separate regimens."
   ],
   "alert": [
    "Глибокий абсцес, некроз, компартмент-синдром або виражена ішемія вимагають негайного хірургічного рішення. Вибір антибіотика не повинен затримувати дренування.",
    "Deep abscess, necrosis, compartment syndrome or severe ischaemia requires immediate surgical assessment. Antibiotic selection must not delay drainage."
   ],
   "steps": [
    [
     "Підтвердіть клінічну інфекцію. Позитивний поверхневий мазок без ознак запалення не є показанням для системної терапії. Класифікуйте тяжкість за IWGDF/IDSA.",
     "Establish clinical infection. A positive superficial swab without inflammation is insufficient for systemic treatment. Assign IWGDF/IDSA severity."
    ],
    [
     "Візьміть тканину після очищення й дебридменту. При системних ознаках додайте посіви крові. Підозра на ураження кістки потребує зондування до кістки, рентгенографії, маркерів запалення та, за потреби, МРТ.",
     "Sample tissue after cleansing and debridement. Add blood cultures for systemic illness. Suspected bone involvement warrants probe-to-bone, radiographs, inflammatory markers and MRI if still uncertain."
    ],
    [
     "Оцініть ризик MRSA. Найвагоміші попередні посіви MRSA та відома колонізація. Врахуйте місцеву резистентність, попередні антибіотики й тяжкість інфекції.",
     "Assess MRSA risk. Prior MRSA isolation and known carriage carry particular weight. Consider local resistance, prior antimicrobials and severity."
    ],
    [
     "Оберіть базову схему за спектром у розділі інфекції стопи. Додайте один засіб проти MRSA. Якщо потрібен ванкоміцин, плануйте контроль експозиції. При неможливості застосувати обидва глікопептиди оцініть лінезолід.",
     "Choose background coverage from the foot infection pathway. Add one anti-MRSA agent. Plan exposure monitoring for vancomycin. Consider linezolid if both glycopeptides are unsuitable."
    ],
    [
     "Поєднайте санацію з оцінкою перфузії. При помірній чи тяжкій інфекції розгляньте раннє видалення некрозу за 24–48 год. За ішемії узгодьте послідовність дренування й реваскуляризації із судинною командою.",
     "Combine source control with perfusion assessment. In moderate or severe infection consider early necrosis excision within 24–48 h. With ischaemia coordinate drainage and revascularisation with vascular surgery."
    ],
    [
     "Перегляньте в/в лікування до 48 год. Звузьте спектр за глибокими посівами. Для м’яких тканин зазвичай достатньо 1–2 тижнів. Прогресування вимагає пошуку недренованої порожнини, ішемії або ураження кістки.",
     "Review IV treatment by 48 h. Narrow by deep cultures. Soft tissue usually requires 1–2 weeks. Progression warrants a search for an undrained collection, ischaemia or bone involvement."
    ]
   ],
   "drugs": [
    "teicoplanin",
    "linezolid"
   ],
   "refs": [
    [
     "NICE NG19 · Diabetic foot infection, table 2",
     "https://www.nice.org.uk/guidance/ng19/chapter/recommendations"
    ],
    [
     "IWGDF / IDSA 2023 · DFI recommendations 10–13, 18–20",
     "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"
    ],
    [
     "SmPC · Targocid 200 mg, complicated SSTI and TDM",
     "https://www.medicines.org.uk/emc/medicine/27319"
    ]
   ],
   "keywords": "MRSA DFI Charcot діабетична стопа метицилін TDM абсцес",
   "minMonths": 216
  },
  {
   "id": "clostridial-muscle",
   "title": [
    "Клостридійний міонекроз",
    "Clostridial myonecrosis"
   ],
   "scope": [
    "Швидке наростання болю, набряку й системної токсичности після забрудненої травми або спонтанно при C. septicum.",
    "Rapidly escalating pain, swelling and systemic toxicity after contaminated trauma or spontaneously with C. septicum."
   ],
   "alert": [
    "Крепітація й газ можуть з’явитися пізно. При високій підозрі негайно до операційної без очікування КТ, МРТ чи результатів посіву.",
    "Crepitus and gas may appear late. High suspicion warrants immediate exploration without waiting for CT, MRI or culture results."
   ],
   "steps": [
    [
     "Реанімацію почніть паралельно з підготовкою операційної. Оцініть шок, діурез, калій, лактат, гемоглобін, коагуляцію та ознаки внутрішньосудинного гемолізу.",
     "Resuscitate while mobilising theatre. Assess shock, urine output, potassium, lactate, haemoglobin, coagulation and intravascular haemolysis."
    ],
    [
     "До ідентифікації збудника дайте широке емпіричне покриття за алгоритмом некротизуючої інфекції. Газ трапляється і при полімікробній інфекції.",
     "Before identification give broad empirical coverage using the necrotising infection pathway. Gas also occurs in polymicrobial infection."
    ],
    [
     "Розкрийте уражені футляри. Візьміть м’яз і глибоку тканину на мікроскопію, аеробний та анаеробний посів. Оцініть колір, консистенцію, скоротливість і кровоточивість м’язів.",
     "Open involved compartments. Send muscle and deep tissue for microscopy and aerobic and anaerobic cultures. Assess colour, consistency, contractility and bleeding."
    ],
    [
     "Висічіть нежиттєздатні тканини до життєздатної межі. При неможливості контролю вогнища зі збереженням кінцівки виконайте ампутацію. Не затримуйте санацію для баротерапії.",
     "Excise nonviable tissue to viable margins. Amputate if source control with limb preservation is impossible. Do not delay debridement for hyperbaric treatment."
    ],
    [
     "При підтвердженій клостридійній етіології перейдіть на пеніцилін G із кліндаміцином за чутливістю. При спонтанній інфекції C. septicum після стабілізації виключіть пухлину товстої кишки й гематологічне захворювання.",
     "For confirmed clostridial disease use penicillin G plus clindamycin according to susceptibility. After stabilisation of spontaneous C. septicum infection investigate colonic malignancy and haematologic disease."
    ],
    [
     "Заплануйте повторну ревізію протягом доби або раніше при погіршенні. За відсутности інших вогнищ перегляньте припинення антибіотиків після завершення санацій, клінічного поліпшення й 48–72 год без гарячки.",
     "Plan a second look within a day or sooner with deterioration. Without another focus, reassess stopping antibiotics after debridement is complete, clinical improvement and 48–72 h without fever."
    ]
   ],
   "drugs": [
    "penicillin-g",
    "clindamycin"
   ],
   "refs": [
    [
     "IDSA · Clostridial myonecrosis §§ 37–39",
     "https://www.idsociety.org/globalassets/idsa/practice-guidelines/practice-guidelines-for-the-diagnosis-and-management-of-skin-and-soft-tissue-infections-2014-update-by-the-infectious-diseases-society-of-america.pdf#page=20"
    ],
    [
     "IDSA · SSTI, table 4",
     "https://academic.oup.com/cid/article/59/2/e10/2895845"
    ]
   ],
   "keywords": "газова гангрена клостридії Clostridium perfringens septicum myonecrosis gas gangrene",
   "minMonths": 216
  },
  {
   "id": "candida-joint",
   "title": [
    "Candida-артрит нативного суглоба",
    "Candida arthritis of a native joint"
   ],
   "scope": [
    "Без протеза й суміжного остеомієліту. ECMM/ISHAM/ASM 2025 орієнтує на 6–12 місяців загалом. IDSA 2016 наводить 6 тижнів для ізольованого артриту. Прямих порівнянь немає. Зафіксуйте обрану настанову й підстави тривалости.",
    "No prosthesis or adjacent osteomyelitis. ECMM/ISHAM/ASM 2025 suggests 6–12 months overall. IDSA 2016 describes 6 weeks for isolated arthritis. No head-to-head evidence. Document the chosen guideline and duration rationale."
   ],
   "alert": [
    "Адекватне дренування потрібне в усіх випадках. Для кульшового суглоба потрібна відкрита санація. Самі протигрибкові препарати не усувають закритого гнійного вогнища.",
    "Drainage is required in all cases. Hip disease requires open surgical drainage. Antifungals alone cannot control an undrained purulent focus."
   ],
   "steps": [
    [
     "Отримайте синовіяльну рідину. Замовте мікроскопію, бактеріальний і грибковий посіви, визначення виду та чутливости. При ревізії додайте тканину синовії на гістологію й посів.",
     "Obtain synovial fluid. Request microscopy, bacterial and fungal cultures, speciation and susceptibility. At surgery add synovial tissue for histology and culture."
    ],
    [
     "Виключіть дисемінацію. Візьміть посіви крові, з’ясуйте наявність катетера, недавньої абдомінальної операції чи імуносупресії. Кандидемія потребує паралельного системного протоколу.",
     "Exclude dissemination. Obtain blood cultures and review catheters, recent abdominal surgery and immunosuppression. Concurrent candidaemia needs a systemic pathway in parallel."
    ],
    [
     "Визначте межі інфекції. При локальному болю в кістці, ерозіях або затяжному перебігу виконайте МРТ для пошуку остеомієліту й позасуглобових колекцій.",
     "Define extent. Focal bone pain, erosions or protracted disease warrants MRI for osteomyelitis and extra-articular collections."
    ],
    [
     "Забезпечте відтік. При збереженні гною, новому випоті, гарячці чи погіршенні рухів повторно оцініть потребу в санації. Імплант змінює тактику на користь його видалення.",
     "Establish drainage. Residual pus, recurrent effusion, fever or worsening motion warrants reassessment for repeat washout. An infected implant favours removal."
    ],
    [
     "За алгоритмом ECMM 2025 після дренування оберіть один препарат для індукції. Перехід на флуконазол можливий за клінічної відповіді, чутливости та надійної абсорбції. За стійкости до азолів перегляньте схему з інфекціоністом.",
     "Under the ECMM 2025 pathway select one induction agent after drainage. Step down to fluconazole with clinical response, susceptibility and reliable absorption. Review azole resistance with infectious diseases."
    ],
    [
     "Після контролю вогнища відновлюйте рухи за переносимістю та станом тканин. Контролюйте випіт, обсяг рухів, СРБ і токсичність. Повторний випіт після курсу потребує нової пункції й посівів.",
     "Once controlled restore motion as tolerated and permitted by tissue status. Track effusion, range, CRP and toxicity. Recurrent effusion after treatment requires repeat aspiration and culture."
    ]
   ],
   "drugs": [
    "fluconazole",
    "micafungin",
    "caspofungin",
    "anidulafungin"
   ],
   "refs": [
    [
     "ECMM / ISHAM / ASM 2025 · Global guideline, appendix, tables 40–41 and figures 29, 32",
     "https://doi.org/10.1016/S1473-3099(24)00749-7"
    ],
    [
     "Cornely et al. 2025 · Supplement, joint and bone algorithms, pp. 127–136",
     "https://www.researchgate.net/profile/Rosanne-Sprute/publication/389051456_Cornely_TLID_2025_Suppl_Global_guideline_for_the_diagnosis_and_management_of_candidiasis_an_initiapdf/data/67b300ef461fb56424dcc17f/Cornely-TLID-2025-Suppl-Global-guideline-for-the-diagnosis-and-management-of-candidiasis-an-initia.pdf#page=127"
    ],
    [
     "IDSA · Candidiasis §§ XI, 74–81",
     "https://www.idsociety.org/practice-guideline/candidiasis/"
    ],
    [
     "SmPC · Fluconazole, renal adjustment and interactions",
     "https://www.medicines.org.uk/emc/product/4719/smpc"
    ],
    [
     "SmPC · Micafungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/11959/smpc"
    ],
    [
     "SmPC · Caspofungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/726/smpc"
    ],
    [
     "SmPC · Anidulafungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/14427/smpc"
    ]
   ],
   "keywords": "Candida грибковий артрит Candida arthritis native knee hip дріжджі",
   "minMonths": 216
  },
  {
   "id": "candida-bone",
   "title": [
    "Candida-остеомієліт",
    "Candida osteomyelitis"
   ],
   "scope": [
    "Підгострий осередковий біль після кандидемії, інокуляції чи операції. У дорослих часто уражений хребет. Доказовість схем низька.",
    "Subacute focal pain after candidaemia, inoculation or surgery. Spinal disease is common in adults. Evidence for regimens is low quality."
   ],
   "alert": [
    "Новий неврологічний дефіцит, нестабільність або значний епідуральний абсцес потребують термінового рішення щодо декомпресії й стабілізації.",
    "New neurological deficit, instability or a substantial epidural abscess requires urgent consideration of decompression and stabilisation."
   ],
   "steps": [
    [
     "Локалізуйте вогнище. МРТ визначає межі, абсцеси й компресію. При множинних больових точках шукайте інші вогнища. Візуалізація не визначає вид гриба.",
     "Localise disease. MRI defines extent, abscesses and compression. Evaluate other symptomatic sites. Imaging cannot establish fungal species."
    ],
    [
     "Отримайте кісткову тканину. Скеруйте окремі зразки на гістологію, грибкові та бактеріальні посіви. Можлива коінфекція S. aureus. Мазок із нориці недостатній.",
     "Obtain bone tissue. Send separate samples for histology and fungal and bacterial cultures. S. aureus coinfection is possible. A sinus swab is insufficient."
    ],
    [
     "Уточніть вид і чутливість до азолів. Врахуйте минулі ехінокандини, персистентну кандидемію та сторонній матеріал. Резистентний ізолят виключає автоматичний перехід на флуконазол.",
     "Define species and azole susceptibility. Review prior echinocandins, persistent candidaemia and foreign material. Resistance precludes routine fluconazole step-down."
    ],
    [
     "Визначте потребу в операції. Секвестр, великий абсцес, механічна нестабільність або погіршення попри активний препарат є підставами для хірургічної санації.",
     "Assess operative need. Sequestrum, large abscess, mechanical instability or deterioration despite active treatment favours surgical clearance."
    ],
    [
     "За ECMM 2025 оберіть один варіант індукції або флуконазол при стабільному стані та доведеній чутливості. На азол переходьте після відповіді й контролю вогнища. Сумарну тривалість визначайте за перебігом і повнотою санації.",
     "Under ECMM 2025 select one induction option or fluconazole for stable disease with proven susceptibility. Step down after response and source control. Tailor total duration to clinical course and adequacy of debridement."
    ],
    [
     "Визначте безпечну опору за стабільністю кістки. На контролі оцініть біль, функцію, СРБ, печінкові проби й взаємодії. Погіршення потребує повторної візуалізації, перегляду посівів та оцінки санації.",
     "Set loading limits by structural stability. Follow pain, function, CRP, liver tests and interactions. With deterioration repeat imaging, review cultures and reassess source control."
    ]
   ],
   "drugs": [
    "fluconazole",
    "micafungin",
    "caspofungin",
    "anidulafungin",
    "liposomal-amb"
   ],
   "refs": [
    [
     "ECMM / ISHAM / ASM 2025 · Global guideline, appendix, tables 40–41 and figures 29, 32",
     "https://doi.org/10.1016/S1473-3099(24)00749-7"
    ],
    [
     "Cornely et al. 2025 · Supplement, joint and bone algorithms, pp. 127–136",
     "https://www.researchgate.net/profile/Rosanne-Sprute/publication/389051456_Cornely_TLID_2025_Suppl_Global_guideline_for_the_diagnosis_and_management_of_candidiasis_an_initiapdf/data/67b300ef461fb56424dcc17f/Cornely-TLID-2025-Suppl-Global-guideline-for-the-diagnosis-and-management-of-candidiasis-an-initia.pdf#page=127"
    ],
    [
     "IDSA · Candidiasis §§ XI, 74–81",
     "https://www.idsociety.org/practice-guideline/candidiasis/"
    ],
    [
     "SmPC · Fluconazole, renal adjustment and interactions",
     "https://www.medicines.org.uk/emc/product/4719/smpc"
    ],
    [
     "SmPC · Micafungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/11959/smpc"
    ],
    [
     "SmPC · Caspofungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/726/smpc"
    ],
    [
     "SmPC · Anidulafungin §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/14427/smpc"
    ]
   ],
   "keywords": "Candida osteomyelitis fungal vertebral грибковий остеомієліт спондилодисцит",
   "minMonths": 216
  },
  {
   "id": "spine-fragility",
   "title": [
    "Перелом хребця після менопаузи · вибір лікування",
    "Postmenopausal vertebral fracture · treatment selection"
   ],
   "scope": [
    "Вторинна профілактика після низькоенергетичного перелому. Порівняйте ризик наступного перелому хребця й стегна, мобільність та можливість завершити курс.",
    "Secondary prevention after low-energy fracture. Weigh subsequent vertebral and hip risk, mobility and ability to complete treatment."
   ],
   "alert": [
    "Новий парез, тазові розлади, підозра на інфекцію або пухлину вимагають термінової візуалізації та окремої тактики щодо компресії.",
    "New paresis, sphincter disturbance, suspected infection or tumour requires urgent imaging and a separate compression pathway."
   ],
   "steps": [
    [
     "Встановіть механізм і давність. Зіставте біль із рівнем перелому, попередні знімки з поточними. За невизначеної давности й впливу на тактику виконайте МРТ із рідиночутливими послідовностями.",
     "Establish mechanism and timing. Correlate pain with level and compare prior imaging. When acuity is uncertain and affects management obtain MRI with fluid-sensitive sequences."
    ],
    [
     "Шукайте вторинні причини. Перевірте гемограму, кальцій з альбуміном, фосфат, лужну фосфатазу, функцію нирок, 25(OH)D. Анемія, гіперкальціємія або атипова деструкція потребують виключення мієломи.",
     "Seek secondary causes. Check blood count, calcium with albumin, phosphate, alkaline phosphatase, renal function and 25(OH)D. Anaemia, hypercalcaemia or atypical destruction warrants myeloma evaluation."
    ],
    [
     "Оцініть наступний ризик. Недавній перелом хребця в межах 2 років, ≥2 переломи хребців або T-критерій ≤−3,5 за NOGG спонукають до розгляду анаболічної терапії. Уточніть ризик за локальним FRAX і DXA, коли доступні.",
     "Stratify future risk. A vertebral fracture in the last 2 years, ≥2 vertebral fractures or T-score ≤−3.5 prompts consideration of an anabolic strategy under NOGG. Refine with local FRAX and DXA where available."
    ],
    [
     "За дуже високого ризику плануйте анаболічний курс і наступний антирезорбтивний препарат без перерви. При значному ризику перелому стегна оберіть засіб із доведеним захистом стегна за протоколом вторинної профілактики.",
     "At very high risk plan an anabolic course followed immediately by an antiresorptive. At substantial hip risk choose an agent with proven hip benefit from the secondary prevention pathway."
    ],
    [
     "При переважному ризику перелому хребців і непридатності стандартних засобів оцініть ібандронат. Ралоксифен залиште для мобільних хворих із низьким ризиком ВТЕ. Заздалегідь перевірте план операцій.",
     "For predominant vertebral risk with unsuitable standard options consider ibandronate. Reserve raloxifene for mobile patients at low VTE risk. Review planned surgery first."
    ],
    [
     "Організуйте ранню мобілізацію після контролю болю. Додайте поступове тренування розгиначів спини й рівноваги. На контролі перевірте ходьбу, падіння, переносимість і дату наступного введення.",
     "Arrange early mobilisation once pain permits. Add graded back extensor and balance training. Review walking, falls, tolerance and the next administration date."
    ]
   ],
   "drugs": [
    "abaloparatide",
    "ibandronate",
    "raloxifene"
   ],
   "refs": [
    [
     "NOGG · Treatment options § 6",
     "https://www.nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options"
    ],
    [
     "NOGG · Clinical guideline for osteoporosis",
     "https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf"
    ],
    [
     "SmPC · Eladynos 80 µg §§ 4.1–4.5",
     "https://www.medicines.org.uk/emc/product/100022/smpc"
    ],
    [
     "SmPC · Bonviva 150 mg §§ 4.1–4.5",
     "https://www.medicines.org.uk/emc/product/9383/smpc"
    ],
    [
     "SmPC · Bonviva 3 mg IV §§ 4.1–4.5",
     "https://www.medicines.org.uk/emc/product/9384/smpc"
    ],
    [
     "SmPC · Raloxifene 60 mg §§ 4.2–4.5",
     "https://www.medicines.org.uk/emc/product/10406/smpc"
    ]
   ],
   "keywords": "NOGG DXA FRAX SERM vertebral fragility menopause хребець остеопороз",
   "minMonths": 216
  },
  {
   "id": "denosumab-exit",
   "title": [
    "Деносумаб · планове завершення терапії",
    "Denosumab · planned discontinuation"
   ],
   "scope": [
    "Остеопороз, остання ін’єкція Prolia відома. Окремо з’ясуйте, чи йдеться про пропущене введення з продовженням, чи про завершення лікування.",
    "Osteoporosis with known last Prolia injection. Distinguish a missed dose with planned continuation from treatment cessation."
   ],
   "alert": [
    "Перерва без подальшого антирезорбтивного лікування підвищує ризик множинних переломів хребців. Онкологічні режими до цієї схеми не належать.",
    "An interruption without follow-on antiresorptive therapy raises multiple vertebral fracture risk. Oncology schedules are excluded."
   ],
   "steps": [
    [
     "Перевірте дату фактичної ін’єкції. Врахуйте тривалість лікування, попередні переломи хребців, інші бісфосфонати та причину відміни.",
     "Confirm actual injection date. Review treatment duration, prior vertebral fractures, previous bisphosphonates and reason for stopping."
    ],
    [
     "Якщо планується продовження, введіть пропущену дозу після перевірки безпеки якнайшвидше. Наступні 6 місяців відраховуйте від фактичної дати. Не подвоюйте дозу.",
     "If continuing, give the missed dose as soon as safety checks allow. Count the next 6 months from the actual injection. Do not double."
    ],
    [
     "Якщо лікування завершують, розгляньте золедронат через 6 місяців після останньої ін’єкції за NOGG. При вже простроченому переході терміново перегляньте ризик і план, не починайте нове відлічування.",
     "If stopping, consider zoledronate 6 months after the last injection under NOGG. When already overdue review risk and the plan urgently rather than starting a new waiting interval."
    ],
    [
     "До інфузії виключіть гостре ураження нирок, розрахуйте CrCl за Cockcroft–Gault, перевірте кальцій і забезпеченість вітаміном D. При CrCl <35 мл/хв розробіть інший план з урахуванням ХХН і мінерального обміну.",
     "Before infusion exclude acute kidney injury, calculate Cockcroft–Gault CrCl, check calcium and vitamin D status. At CrCl <35 mL/min plan an alternative considering CKD and mineral metabolism."
    ],
    [
     "Далі контролюйте сироватковий CTX для рішення про наступне введення. Коли CTX недоступний, повторна інфузія через 6 місяців після першої є умовною рекомендацією NOGG після повторної перевірки безпеки.",
     "Follow serum CTX to guide further dosing. Where CTX is unavailable a repeat infusion 6 months after the first is a conditional NOGG option after renewed safety checks."
    ],
    [
     "Новий локальний біль у спині або зменшення зросту потребують пошуку перелому хребця. Запишіть відповідального за інфузію, контрольні аналізи й дати до виписки.",
     "New local back pain or height loss warrants evaluation for vertebral fracture. Before discharge document who will coordinate infusion, laboratory follow-up and due dates."
    ]
   ],
   "drugs": [
    "zoledronic-acid"
   ],
   "refs": [
    [
     "NOGG · Treatment options § 6",
     "https://www.nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options"
    ],
    [
     "DailyMed · Prolia, discontinuation",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=49e5afe9-a0c7-40c4-af9f-f287a80c5c88"
    ],
    [
     "DailyMed · Reclast, safety and infusion",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9b3737-9ce6-4a89-b76e-6aab79eba9cf"
    ]
   ],
   "keywords": "Prolia деносумаб rebound CTX β-CTX zoledronate пропуск доза",
   "minMonths": 216
  },
  {
   "id": "paget-bone",
   "title": [
    "Хвороба Педжета · симптоматичне ураження кістки",
    "Paget disease · symptomatic bone involvement"
   ],
   "scope": [
    "Фокальний кістковий біль, деформація й характерна перебудова трабекул. Відмежуйте активний процес від механічного болю суміжного суглоба.",
    "Focal bone pain, deformity and characteristic trabecular remodelling. Separate active disease from mechanical pain at an adjacent joint."
   ],
   "alert": [
    "Раптовий біль, набряк, деструкція кори або м’якотканинна маса вимагають виключення патологічного перелому й саркоми до антирезорбтивної терапії.",
    "Abrupt pain, swelling, cortical destruction or a soft-tissue mass warrants exclusion of pathological fracture and sarcoma before antiresorptive therapy."
   ],
   "steps": [
    [
     "Виконайте прицільну рентгенографію та визначте загальну лужну фосфатазу разом із печінковими пробами. При локальному процесі нормальний загальний показник не виключає активність.",
     "Obtain targeted radiographs and total alkaline phosphatase with liver tests. A normal total value does not exclude active focal disease."
    ],
    [
     "Уточніть поширення. За доступности додайте сцинтиграфію кісток. При суперечливих даних визначте кісткову лужну фосфатазу або PINP. КТ чи МРТ потрібні для оцінки ускладнень.",
     "Map extent. Add bone scintigraphy where available. For discordant findings check bone-specific alkaline phosphatase or PINP. Use CT or MRI for complications."
    ],
    [
     "Лікуйте біль активного процесу. Перевагу має разова інфузія золедронату, якщо дозволяє ниркова функція. Пероральні курси є альтернативами. Не застосовуйте бісфосфонат лише для зменшення операційної крововтрати.",
     "Treat pain from active disease. Prefer one zoledronate infusion if renal function permits. Oral courses are alternatives. Do not give bisphosphonate solely to reduce operative blood loss."
    ],
    [
     "Підготуйте інфузію. Виключіть гіпокальціємію, дефіцит вітаміну D, дегідратацію й ниркові протипоказання. Перевірте доступність добавок після введення.",
     "Prepare for infusion. Exclude hypocalcaemia, vitamin D deficiency, dehydration and renal contraindications. Ensure supplements are available afterwards."
    ],
    [
     "Перевірте відповідь. Оцініть біль і вихідний маркер обміну через 6–12 тижнів, за потреби ще раз через 6 місяців. Ізольоване підвищення маркера не є автоматичною підставою для повторення курсу.",
     "Check response. Reassess pain and the baseline turnover marker at 6–12 weeks and if needed at 6 months. Marker elevation alone does not automatically justify retreatment."
    ],
    [
     "При вторинному тяжкому артрозі з функціональним дефіцитом попри консервативне лікування розгляньте ендопротезування. Сплануйте вісь, фіксацію й гемостаз з урахуванням деформації та гіперваскулярности.",
     "For severe secondary arthritis with persistent disability despite conservative care consider arthroplasty. Plan alignment, fixation and haemostasis around deformity and hypervascularity."
    ]
   ],
   "drugs": [
    "zoledronic-acid",
    "risedronate",
    "alendronate"
   ],
   "refs": [
    [
     "Ralston et al. · Paget disease, JBMR 2019",
     "https://academic.oup.com/jbmr/article/34/4/579/7606010"
    ],
    [
     "Endocrine Society · Paget disease, biochemical follow-up",
     "https://academic.oup.com/jcem/article/99/12/4408/2833929"
    ],
    [
     "DailyMed · Reclast §§ 2.3, 2.6 and 5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9b3737-9ce6-4a89-b76e-6aab79eba9cf"
    ],
    [
     "DailyMed · Risedronate sodium § 2.5",
     "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f715718a-407d-4e2a-9834-74a8f1361d03"
    ],
    [
     "DailyMed · Alendronate § 2.5",
     "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=14e931fd-2c5f-4d90-b7db-5980706f4a56"
    ]
   ],
   "keywords": "Paget Педжет деформівний остеїт ALP bone turnover",
   "minMonths": 216
  },
  {
   "id": "hip-reduction",
   "title": [
    "Задній вивих стегна · нативний суглоб",
    "Posterior hip dislocation · native joint"
   ],
   "scope": [
    "Високоенергетична травма дорослого. Первинний огляд, термінове вправлення та контроль конгруентности.",
    "High-energy injury in an adult. Initial assessment, urgent reduction and verification of congruity."
   ],
   "alert": [
    "Супутній перелом шийки стегнової кістки є протипоказанням до силового закритого вправлення. Потрібна невідкладна операційна тактика.",
    "A concomitant femoral neck fracture precludes forceful closed reduction. Proceed to urgent operative management."
   ],
   "steps": [
    [
     "Стабілізуйте життєві функції. Встановіть час травми. Оцініть тазове кільце, стегно й іпсилатеральне коліно. Документуйте пульс, тильне й підошовне згинання стопи, розгинання великого пальця та чутливість тилу й підошви.",
     "Stabilise vital functions. Record injury time. Assess the pelvic ring, femur and ipsilateral knee. Document pulses, ankle dorsiflexion and plantar flexion, hallux extension and dorsal and plantar sensation."
    ],
    [
     "Отримайте пряму проєкцію таза. Простежте шийку, контур головки й задню стінку западини. При очевидному простому вивиху не відкладайте вправлення заради планової КТ.",
     "Obtain an AP pelvic view. Trace the neck, head contour and posterior acetabular wall. For a clear simple dislocation do not defer reduction for routine CT."
    ],
    [
     "Вправте якомога раніше, бажано до 6 год після травми. Потрібні адекватна анестезія, релаксація, стабілізація таза й контрольована тракція. При механічному блоці припиніть повторні силові спроби, переходьте до відкритого вправлення.",
     "Reduce as soon as possible, preferably within 6 h of injury. Ensure adequate anaesthesia, relaxation, pelvic stabilisation and controlled traction. For mechanical block stop forceful attempts and proceed to open reduction."
    ],
    [
     "Негайно повторіть невросудинне обстеження. Новий дефіцит сідничного нерва, відсутність пульсу чи повторний вивих потребують термінового з’ясування причини.",
     "Repeat neurovascular examination immediately. New sciatic deficit, absent pulse or redislocation requires urgent investigation of the cause."
    ],
    [
     "Перевірте репозицію. Виконайте контрольну рентгенографію й КТ без контрасту для оцінки уламків, головки й задньої стінки. Асиметрична щілина або неконцентрична репозиція вказує на можливу інтерпозицію. Без КТ організуйте переведення до навантаження.",
     "Verify reduction. Obtain radiographs and noncontrast CT for loose bodies, head and posterior wall injury. Asymmetric joint space or nonconcentric reduction suggests interposition. Without CT arrange transfer before loading."
    ],
    [
     "За стабільної концентричної репозиції без перелому почніть захищену мобілізацію. Нестабільність, інтерпозиція чи перелом опорної поверхні потребують реконструктивного плану. Контролюйте пізній біль у пахвині, кульгавість і ознаки остеонекрозу.",
     "For a stable concentric reduction without fracture begin protected mobilisation. Instability, interposition or weight-bearing surface fracture needs a reconstructive plan. Monitor for delayed groin pain, limp and osteonecrosis."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "EFORT Open Reviews · Femoral head fractures, emergency treatment",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC8631236/"
    ],
    [
     "EFORT Open Reviews · Femoral head fracture-dislocation",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC9257734/"
    ],
    [
     "ACR · Acute hip pain, variant 4",
     "https://acsearch.acr.org/list/TopicNarrativePdf?topicId=189#page=9"
    ],
    [
     "MSD Manual Professional · Posterior hip dislocation",
     "https://www.msdmanuals.com/professional/injuries-poisoning/how-to-reduce-dislocations-and-subluxations/how-to-reduce-a-posterior-hip-dislocation"
    ],
    [
     "AO Surgery Reference · Femoral head fractures with dislocation",
     "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/femoral-head-fracture-split/orif-mini-fragment-or-headless-screws"
    ]
   ],
   "keywords": "вивих стегна кульшовий posterior hip dislocation Pipkin sciatic AVN сідничний",
   "minMonths": 216
  },
  {
   "id": "cast-vte",
   "title": [
    "Іммобілізація нижньої кінцівки · профілактика ВТЕ",
    "Lower limb immobilisation · VTE prevention"
   ],
   "scope": [
    "Амбулаторна травма, гіпс чи ортез із неможливістю звичайної опори. Після операції окремо врахуйте тип втручання та анестезії.",
    "Outpatient injury, cast or brace preventing usual weight bearing. After surgery consider procedure and anaesthesia separately."
   ],
   "alert": [
    "Новий набряк гомілки, задишка, синкопе чи біль у грудях вимагають оцінки ТГВ або ТЕЛА. Профілактичне дозування не лікує сформований тромбоз.",
    "New calf swelling, dyspnoea, syncope or chest pain warrants DVT or PE assessment. Prophylactic dosing does not treat established thrombosis."
   ],
   "steps": [
    [
     "Опишіть реальну мобільність. Запишіть тип травми, рівень фіксації, можливість опори, користування милицями та очікуваний строк обмеження.",
     "Document actual mobility. Record injury type, level of immobilisation, ability to bear weight, crutch use and expected restriction."
    ],
    [
     "Оцініть ризики. Врахуйте попередню ВТЕ, тромбофілію, онкологічну хворобу, естрогени, вік і супутню нерухомість. Перевірте кровотечу, тромбоцити, CrCl, інші антикоагулянти та заплановані процедури.",
     "Balance risks. Review prior VTE, thrombophilia, malignancy, oestrogens, age and concurrent immobility. Check bleeding, platelets, CrCl, other anticoagulants and planned procedures."
    ],
    [
     "Для ізольованої травми без операції за наявности повної шкали TRiP(cast) результат <7 підтримує відмову від рутинної антикоагуляції в популяції CASTING. Не прирівнюйте невідомі відповіді до нуля і не переносьте поріг на політравму.",
     "For isolated nonoperative injury with a complete TRiP(cast) score, a result <7 supports withholding routine anticoagulation in the CASTING population. Do not score unknown responses as zero or extrapolate to polytrauma."
    ],
    [
     "При переважанні тромботичного ризику над ризиком кровотечі розгляньте НМГ або фондапаринукс за місцевим протоколом іммобілізації. Не копіюйте дозу й тривалість після ендопротезування.",
     "If thrombosis risk outweighs bleeding risk consider LMWH or fondaparinux under the local immobilisation protocol. Do not copy arthroplasty doses or duration."
    ],
    [
     "Після операції на стопі чи гомілковостопному суглобі окремими підставами розглянути профілактику є іммобілізація, анестезія понад 90 хв або переважання ризику ВТЕ. Узгодьте час введення з нейроаксіальними маніпуляціями.",
     "After foot or ankle surgery consider prophylaxis for immobilisation, anaesthetic time exceeding 90 min or excess VTE risk. Coordinate dosing with neuraxial procedures."
    ],
    [
     "Повторно оцініть ризик при зміні ортеза, режиму опори, кровотечі чи операції. За NICE при іммобілізації понад 42 доби розгляньте припинення профілактики. Це не обов’язкова тривалість для кожного.",
     "Reassess at brace or loading changes, bleeding or surgery. NICE advises considering cessation if immobilisation extends beyond 42 days. This is not a fixed duration for all."
    ]
   ],
   "drugs": [],
   "refs": [
    [
     "NICE NG89 §§ 1.11.1 and 1.11.14",
     "https://www.nice.org.uk/guidance/ng89/resources/venous-thromboembolism-in-over16s-reducing-the-risk-of-hospitalacquired-deep-vein-thrombosis-or-pulmonary-embolism-pdf-1837703092165#page=20"
    ],
    [
     "CASTING · Lancet 2024, TRiP(cast) implementation trial",
     "https://pubmed.ncbi.nlm.nih.gov/38368901/"
    ],
    [
     "BOASt · Management of ankle fractures",
     "https://www.boa.ac.uk/resource/boast-12-pdf.html"
    ]
   ],
   "keywords": "гіпс ортез TRiP cast immobilisation LMWH НМГ ВТЕ ankle Achilles",
   "minMonths": 216
  }
 ],
 "figures": {
  "open-fracture": [
   {
    "id": "guide_open",
    "title": {
     "uk": "Як рана сполучається з переломом",
     "en": "How the wound reaches the fracture"
    },
    "alt": {
     "uk": "Поздовжній зріз. Від невеликої рани шкіри косий канал проходить крізь м’які тканини до щілини перелому.",
     "en": "Longitudinal view. An oblique tract connects a small skin wound to the fracture through soft tissue."
    },
    "legend": [
     {
      "uk": "Невелика рана шкіри",
      "en": "Small skin wound"
     },
     {
      "uk": "Рановий канал у м’яких тканинах",
      "en": "Wound tract through soft tissue"
     },
     {
      "uk": "Щілина перелому",
      "en": "Fracture gap"
     }
    ],
    "markers": [
     [
      0.177778,
      0.092784
     ],
     [
      0.663889,
      0.175258
     ],
     [
      0.727778,
      0.871134
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 194\" width=\"360\" height=\"194\"><path d=\"M0 0H360V194H0Z\" fill=\"#F2F7F6\" /><path d=\"M16 47H344V167Q344 179 332 179H28Q16 179 16 167Z\" fill=\"#DD9187\" stroke=\"#955B56\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16 86Q91 60 173 85T344 83V161Q252 181 169 162T16 162Z\" fill=\"#C26B67\" /><path d=\"M22 68Q92 56 163 69M200 68Q260 79 337 65\" fill=\"none\" stroke=\"#F5B6A4\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M25 150Q98 142 176 152T337 147\" fill=\"none\" stroke=\"#EBA393\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 75Q92 63 163 76M200 75Q260 86 337 72\" fill=\"none\" stroke=\"#F5B6A4\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M25 157Q98 149 176 159T337 154\" fill=\"none\" stroke=\"#EBA393\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 82Q92 70 163 83M200 82Q260 93 337 79\" fill=\"none\" stroke=\"#F5B6A4\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M25 164Q98 156 176 166T337 161\" fill=\"none\" stroke=\"#EBA393\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 89Q92 77 163 90M200 89Q260 100 337 86\" fill=\"none\" stroke=\"#F5B6A4\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M25 171Q98 163 176 173T337 168\" fill=\"none\" stroke=\"#EBA393\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16 42H344V67Q285 75 217 66T106 67Q63 72 16 66Z\" fill=\"#F9DDA6\" stroke=\"#BB8269\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M20 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M43 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M66 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M89 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M158 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M181 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M204 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M227 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M250 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M273 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M296 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M319 53q7 -5 16 0q8 9 -5 10q-13 1 -11 -10Z\" fill=\"#F6C580\" /><path d=\"M16 46Q16 36 24 36H113L119 44L129 36H336Q344 36 344 44V50H16Z\" fill=\"#F3B095\" stroke=\"#965B50\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M113 36L121 58L142 69L157 89L179 105L188 99L167 82L153 60L133 51L129 36Z\" fill=\"#9A3840\" /><path d=\"M121 37L128 54L148 65L163 85L182 101\" fill=\"none\" stroke=\"#FFD4B8\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M117 109Q144 89 161 95L192 90Q221 92 228 113L224 143Q192 167 147 148Z\" fill=\"#A34546\" /><path d=\"M16 99L170 99L151 115L175 127L151 145H16Z\" fill=\"#FFF6DF\" stroke=\"#785B47\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M344 91L194 95L171 113L194 127L176 144L344 138Z\" fill=\"#FFF6DF\" stroke=\"#785B47\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M16 111H155L151 115L175 127L166 134H16Z\" fill=\"#DDA272\" /><path d=\"M344 103L180 106L171 113L194 127L187 134L344 126Z\" fill=\"#DDA272\" /><path d=\"M24 125l15 -8 14 10 15 -4 16 7 12 -17 11 10 14 -6 12 13 17 -12M36 113l-5 8 3 11M53 127l1 -12M67 132l2 -10 6 -9M89 123l-7 -8M103 133l4 -10 6 8 15 -8 8 -10M193 125l21 -16 16 12 6 -8 10 11 16 -14 12 6 14 -7 16 12 11 -9 16 7M209 130l1 -18M224 116l-1 13M250 120l-3 -12M274 116l-8 10M284 124l4 -15M302 106l3 15M316 112l-1 13M334 106l-6 11 9 4\" fill=\"none\" stroke=\"#BD8256\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19 103H151M211 99L340 95M19 141H149M194 140L340 134\" fill=\"none\" stroke=\"#FAF3D4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M77 18H98L119 37\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M77 18H98L119 37\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M51 18a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M64 18m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M226 34H205L158 77\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M226 34H205L158 77\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M226 34a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M239 34m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M249 169H221L183 133\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M249 169H221L183 133\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M249 169a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M262 169m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "fri": [
   {
    "id": "guide_fri",
    "title": {
     "uk": "Чи сполучається рана з фіксатором?",
     "en": "Does the wound reach the implant?"
    },
    "alt": {
     "uk": "Два умовні варіанти на одному рисунку. За виглядом шкірного отвору глибини ходу визначити не можна.",
     "en": "Two possible findings are shown together. The skin opening alone does not reveal tract depth."
    },
    "legend": [
     {
      "uk": "Поверхневий дефект сам собою не підтверджує FRI.",
      "en": "A superficial defect alone does not establish FRI."
     },
     {
      "uk": "Норицевий хід до пластини підтверджує FRI.",
      "en": "A sinus communicating with the plate confirms FRI."
     },
     {
      "uk": "Пластина утримує фраґменти. Перед видаленням оцініть стабільність.",
      "en": "The plate holds the fragments. Assess stability before removal."
     },
     {
      "uk": "Ділянка перелому. Перевірте динаміку зрощення на попередніх знімках.",
      "en": "Fracture site. Review previous films for progression of union."
     }
    ],
    "markers": [
     [
      0.127778,
      0.09633
     ],
     [
      0.858333,
      0.105505
     ],
     [
      0.469444,
      0.105505
     ],
     [
      0.591667,
      0.912844
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 218\" width=\"360\" height=\"218\"><path d=\"M0 0H360V218H0Z\" fill=\"#F2F7F6\" /><path d=\"M17 56H343V112H17Z\" fill=\"#F8E4B2\" /><path d=\"M17 90Q50 80 110 89Q178 104 240 87Q290 78 343 90V118H17Z\" fill=\"#E8AAA0\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 95q29 -7 78 -1M246 91q50 -8 90 1\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 102q29 -7 78 -1M246 99q50 -8 90 1\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 109q29 -7 78 -1M246 107q50 -8 90 1\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17 58V43H76L83 51L90 43H249L255 54L265 43H343V58Z\" fill=\"#E7B692\" stroke=\"#895044\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17 134H160L174 146L166 162L173 180H17M343 134H177L188 146L181 161L187 180H343\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17 149H164L158 161L162 167H17ZM343 149H194L190 164H343Z\" fill=\"#F2DFB7\" /><path d=\"M37 116H322Q329 125 322 134H37Q30 125 37 116Z\" fill=\"#C5D6DC\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M58 132v48l4 6l4 -6v-48\" fill=\"#C5D6DC\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M56 142l12 -3M56 150l12 -3M56 158l12 -3M56 166l12 -3M56 174l12 -3M56 182l12 -3\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M55 120v9h14v-9M58 122h8\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M122 132v48l4 6l4 -6v-48\" fill=\"#C5D6DC\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 142l12 -3M120 150l12 -3M120 158l12 -3M120 166l12 -3M120 174l12 -3M120 182l12 -3\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M119 120v9h14v-9M122 122h8\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M224 132v48l4 6l4 -6v-48\" fill=\"#C5D6DC\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M222 142l12 -3M222 150l12 -3M222 158l12 -3M222 166l12 -3M222 174l12 -3M222 182l12 -3\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M221 120v9h14v-9M224 122h8\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M292 132v48l4 6l4 -6v-48\" fill=\"#C5D6DC\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M290 142l12 -3M290 150l12 -3M290 158l12 -3M290 166l12 -3M290 174l12 -3M290 182l12 -3\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M289 120v9h14v-9M292 122h8\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M76 43L81 59Q77 67 90 71Q108 72 94 60L90 43\" fill=\"#FFCFB5\" stroke=\"#AF3F2B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M249 43Q253 58 233 66Q208 75 212 93L191 115H209L225 99Q219 80 244 75Q266 67 265 43\" fill=\"#FFCFB5\" stroke=\"#AF3F2B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M256 48Q258 64 239 70Q215 77 219 95L201 112\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M56 28L86 61\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M56 28L86 61\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M33 21a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 21m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M297 29L237 70\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M297 29L237 70\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M296 23a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M309 23m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M169 36L168 124\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M169 36L168 124\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M156 23a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M169 23m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M201 194L175 159\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M201 194L175 159\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M200 199a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M213 199m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "nsti": [
   {
    "id": "guide_fascia",
    "title": {
     "uk": "Поверхня й глибина ураження",
     "en": "Surface and deep extent"
    },
    "alt": {
     "uk": "Верхня дужка позначає видимі зміни, нижня — можливу протяжність глибшого ураження. Хірург визначає межі санації під час ревізії.",
     "en": "The upper bracket marks visible changes. The lower bracket illustrates possible deep extension. Debridement margins are determined at exploration."
    },
    "legend": [
     {
      "uk": "Обмежене почервоніння шкіри.",
      "en": "Localised skin erythema."
     },
     {
      "uk": "Набряк і запальні зміни підшкірної клітковини.",
      "en": "Oedema and inflammation in subcutaneous fat."
     },
     {
      "uk": "Поширення вздовж фасціяльної площини.",
      "en": "Spread along a fascial plane."
     },
     {
      "uk": "М’яз. Його життєздатність оцінюють окремо.",
      "en": "Underlying muscle requires separate viability assessment."
     }
    ],
    "markers": [
     [
      0.236111,
      0.104762
     ],
     [
      0.875,
      0.352381
     ],
     [
      0.111111,
      0.780952
     ],
     [
      0.813889,
      0.861905
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" width=\"360\" height=\"210\"><path d=\"M0 0H360V210H0Z\" fill=\"#F2F7F6\" /><path d=\"M18 138H342V181Q175 201 18 181Z\" fill=\"#E8AAA0\" stroke=\"#895044\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M23 144Q169 155 335 144\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M23 152Q169 163 335 152\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M23 160Q169 171 335 160\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M23 168Q169 179 335 168\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M23 176Q169 187 335 176\" fill=\"none\" stroke=\"#895044\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18 57H342V126H18Z\" fill=\"#F8E4B2\" /><path d=\"M24 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M56 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M88 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M152 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M184 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M216 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M248 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M280 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M312 62q23 16 9 34t5 28\" fill=\"none\" stroke=\"#D3AD6A\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18 44Q100 46 132 38Q169 29 215 38Q257 46 342 44V61Q274 65 212 55Q171 49 133 55Q55 64 18 61Z\" fill=\"#E7B692\" stroke=\"#895044\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M128 38Q184 26 226 40L217 56Q174 50 138 55Z\" fill=\"#BE5443\" stroke=\"#AF3F2B\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18 126H342V138H18Z\" fill=\"#ADDFD8\" stroke=\"#08776F\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M56 127Q94 113 109 104Q125 84 153 87Q178 64 202 85Q233 88 252 110L302 125L269 138Q195 146 116 137Z\" fill=\"#F6B4A4\" stroke=\"#AF3F2B\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M74 128Q154 112 284 129M90 130Q156 120 255 133\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M132 25V17H221V25M57 103V95M57 95H100M260 95H302V103\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M101 95h4M110 95h4M119 95h4M128 95h4M137 95h4M146 95h4M155 95h4M164 95h4M173 95h4M182 95h4M191 95h4M200 95h4M209 95h4M218 95h4M227 95h4M236 95h4M245 95h4M254 95h4\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M97 24L148 39\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M97 24L148 39\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M72 22a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M85 22m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M304 81L225 101\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M304 81L225 101\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M302 74a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M315 74m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M51 156L106 130\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M51 156L106 130\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M27 164a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M40 164m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M280 177L212 163\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M280 177L212 163\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M280 181a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M293 181m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "crush": [
   {
    "id": "guide_crush",
    "title": {
     "uk": "Контроль після інсуліну з глюкозою",
     "en": "Monitoring after insulin and glucose"
    },
    "alt": {
     "uk": "Шкала в годинах. Нуль позначає початок лікування. Між 6 і 24 годинами шкалу скорочено.",
     "en": "Scale in hours. Zero marks treatment initiation. The interval between 6 and 24 hours is compressed."
    },
    "legend": [
     {
      "uk": "Ромби — повторні вимірювання калію. Початковий показник уже відомий.",
      "en": "Diamonds mark potassium rechecks. The initial value is already known."
     },
     {
      "uk": "Кружки — глікемія. Перші дві години контролюйте кожні 30 хвилин, далі щогодини до шостої години.",
      "en": "Circles mark glucose checks. Monitor every 30 minutes for two hours, then hourly through hour six."
     }
    ],
    "markers": [
     [
      0.058333,
      0.322034
     ],
     [
      0.058333,
      0.677966
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 177\" width=\"360\" height=\"177\"><path d=\"M0 0H360V177H0Z\" fill=\"#F2F7F6\" /><path d=\"M50 31V155\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M50 17m0 -6q-4 0 -4 6q0 6 4 6q4 0 4 -6q0 -6 -4 -6\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M86 31V155\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M86 17m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M122 31V155\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M122 17m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M158 31V155\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M158 17m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M194 31V155\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M194 17m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M230 31V155\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M230 17m4 -6h-7v5q7 -2 7 3q0 6 -8 3\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M266 31V155\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M266 17m3 -6q-8 0 -7 9c0 5 8 4 8 -1q0 -5 -8 -1\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M322 17m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M334 17m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M328 31V82\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M50 57H284M304 57H334\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M294 47l-8 20M302 47l-8 20\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M86 48l9 9l-9 9l-9 -9Z\" fill=\"#AF3F2B\" stroke=\"#FFFFFF\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M122 48l9 9l-9 9l-9 -9Z\" fill=\"#AF3F2B\" stroke=\"#FFFFFF\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M194 48l9 9l-9 9l-9 -9Z\" fill=\"#AF3F2B\" stroke=\"#FFFFFF\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M266 48l9 9l-9 9l-9 -9Z\" fill=\"#AF3F2B\" stroke=\"#FFFFFF\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M328 48l9 9l-9 9l-9 -9Z\" fill=\"#AF3F2B\" stroke=\"#FFFFFF\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M50 120H266\" fill=\"none\" stroke=\"#08776F\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M43.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M61.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M79.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M97.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M115.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M151.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M187.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M223.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M259.5 120a6.5 6.5 0 1 0 13.0 0a6.5 6.5 0 1 0 -13.0 0Z\" fill=\"#08776F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M8 57a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M21 57m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M8 120a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M21 120m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "septic-joint": [
   {
    "id": "guide_knee_sample",
    "title": {
     "uk": "Випіт над надколінком",
     "en": "Suprapatellar effusion"
    },
    "alt": {
     "uk": "Вигляд спереду, бічний бік ліворуч. Блакитним показано розтягнуту порожнину. Це схема цілі пункції, глибину визначають за анатомією пацієнта.",
     "en": "Anterior view with lateral on the left. Blue outlines the distended space. The target is schematic and depth is patient-specific."
    },
    "legend": [
     {
      "uk": "Голка в верхньому завороті над надколінком.",
      "en": "Needle in the suprapatellar pouch."
     },
     {
      "uk": "Рідина в завороті.",
      "en": "Fluid distending the pouch."
     },
     {
      "uk": "Надколінок.",
      "en": "Patella."
     },
     {
      "uk": "Присередній виросток стегнової кістки.",
      "en": "Medial femoral condyle."
     }
    ],
    "markers": [
     [
      0.25,
      0.081545
     ],
     [
      0.680556,
      0.090129
     ],
     [
      0.905556,
      0.454936
     ],
     [
      0.841667,
      0.875536
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 233\" width=\"360\" height=\"233\"><path d=\"M0 0H360V233H0Z\" fill=\"#F2F7F6\" /><path d=\"M149 11Q155 89 112 123Q81 169 114 189Q138 204 156 185Q180 157 203 185Q235 207 255 176Q268 131 228 108Q207 91 211 11\" fill=\"#FFF6DF\" stroke=\"#906040\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M160 11Q170 107 121 134C91 184 123 199 154 167Q178 143 205 169Q243 199 247 157Q247 134 224 121Q192 84 200 11Z\" fill=\"#EED4A4\" /><path d=\"M104 152Q94 189 130 191Q150 191 160 173Q178 155 204 183Q232 205 251 178\" fill=\"none\" stroke=\"#286D72\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M104 152Q94 189 130 191Q150 191 160 173Q178 155 204 183Q232 205 251 178\" fill=\"none\" stroke=\"#A4D9D6\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M135 117Q178 152 221 117\" fill=\"none\" stroke=\"#906040\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M139 42Q176 17 221 41Q234 84 249 100C293 125 283 194 256 194Q244 198 251 167Q251 136 212 122Q175 104 133 135Q107 149 109 181Q96 212 83 172Q67 130 107 100Q121 91 139 42Z\" fill=\"#A9DCDB\" stroke=\"#286D72\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M148 55Q180 33 215 53M149 66Q174 54 209 62M116 113Q90 127 93 151M235 111Q268 131 265 152\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M138 106C138 87 214 87 221 105C227 125 203 161 180 173Q142 145 138 106Z\" fill=\"#FFF6DF\" stroke=\"#906040\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M148 110Q181 94 211 110Q210 136 181 160Q154 145 148 110Z\" fill=\"#EED4A4\" /><path d=\"M163 112l3 -3\" fill=\"none\" stroke=\"#CFAC7A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M180 125l3 -2\" fill=\"none\" stroke=\"#CFAC7A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M163 115l3 -1\" fill=\"none\" stroke=\"#CFAC7A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M180 128l3 0\" fill=\"none\" stroke=\"#CFAC7A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M163 118l3 1\" fill=\"none\" stroke=\"#CFAC7A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M180 131l3 2\" fill=\"none\" stroke=\"#CFAC7A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M163 121l3 -3\" fill=\"none\" stroke=\"#CFAC7A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M42 47L163 72\" fill=\"none\" stroke=\"#33556D\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M42 47L163 72\" fill=\"none\" stroke=\"#8FB2C3\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M26 28L80 41L75 66L20 53Z\" fill=\"#FFFFFF\" stroke=\"#33556D\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M43 37L77 45L72 62L39 54Z\" fill=\"#E7B958\" /><path d=\"M43 36l-2 6\" fill=\"none\" stroke=\"#33556D\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M51 38l-2 6\" fill=\"none\" stroke=\"#33556D\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M59 40l-2 6\" fill=\"none\" stroke=\"#33556D\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M67 42l-2 6\" fill=\"none\" stroke=\"#33556D\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 24L14 57\" fill=\"none\" stroke=\"#33556D\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M90 19L147 69\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M90 19L147 69\" fill=\"none\" stroke=\"#153D4C\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M144.5 69A2.5 2.5 0 1 1 149.5 69A2.5 2.5 0 1 1 144.5 69Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M77 19A13 13 0 1 1 103 19A13 13 0 1 1 77 19Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M87 15L90 13V25M87 25H93\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M245 21L198 47\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M245 21L198 47\" fill=\"none\" stroke=\"#153D4C\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M195.5 47A2.5 2.5 0 1 1 200.5 47A2.5 2.5 0 1 1 195.5 47Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M232 21A13 13 0 1 1 258 21A13 13 0 1 1 232 21Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M241 18C241 13 250 13 249 18Q249 20 241 27H249\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M326 106L205 109\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M326 106L205 109\" fill=\"none\" stroke=\"#153D4C\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M202.5 109A2.5 2.5 0 1 1 207.5 109A2.5 2.5 0 1 1 202.5 109Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M313 106A13 13 0 1 1 339 106A13 13 0 1 1 313 106Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M322 101C328 97 334 103 327 106C334 108 329 115 322 111\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M303 204L239 179\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M303 204L239 179\" fill=\"none\" stroke=\"#153D4C\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M236.5 179A2.5 2.5 0 1 1 241.5 179A2.5 2.5 0 1 1 236.5 179Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M290 204A13 13 0 1 1 316 204A13 13 0 1 1 290 204Z\" fill=\"#153D4C\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M305 210L305 198L298 206L308 206\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "haemorrhage": [
   {
    "id": "guide_bleed",
    "title": {
     "uk": "Чотири зони прихованої крововтрати",
     "en": "Four regions to check for concealed bleeding"
    },
    "alt": {
     "uk": "Оглядайте обидва боки. Послідовність цифр не визначає пріоритет втручань.",
     "en": "Examine both sides. Numbers identify regions, not treatment order."
    },
    "legend": [
     {
      "uk": "Грудна клітка. Чи є гемоторакс?",
      "en": "Chest. Is there a haemothorax?"
     },
     {
      "uk": "Живіт. Чи є вільна рідина або травма органів?",
      "en": "Abdomen. Is there free fluid or organ injury?"
     },
     {
      "uk": "Таз і заочеревинний простір. Чи можливе ушкодження тазового кільця?",
      "en": "Pelvis and retroperitoneum. Could the pelvic ring be disrupted?"
     },
     {
      "uk": "Стегна. Порівняйте об’єм, вісь і напруження тканин.",
      "en": "Thighs. Compare size, alignment and soft tissue tension."
     }
    ],
    "markers": [
     [
      0.713889,
      0.167939
     ],
     [
      0.15,
      0.374046
     ],
     [
      0.802778,
      0.59542
     ],
     [
      0.233333,
      0.835878
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 262\" width=\"360\" height=\"262\"><path d=\"M0 0H360V262H0Z\" fill=\"#F2F7F6\" /><path d=\"M163 10C162 25 134 21 119 34Q111 41 106 70L95 102L87 133L96 137L113 107L126 76L133 62Q144 96 138 120Q127 150 131 188L143 250L166 250L178 176L180 175\" fill=\"#E1EEEA\" stroke=\"#153D48\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M197 10C198 25 226 21 241 34Q249 41 254 70L265 102L273 133L264 137L247 107L234 76L227 62Q216 96 222 120Q233 150 229 188L217 250L194 250L182 176L180 175\" fill=\"#E1EEEA\" stroke=\"#153D48\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M164 10H196V172H164Z\" fill=\"#E1EEEA\" /><path d=\"M173 33C155 31 137 47 140 69L145 91Q158 82 171 85Q174 64 173 33Z\" fill=\"#B4DCD7\" stroke=\"#266B70\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M187 33C205 31 223 47 220 69L215 91Q202 82 189 85Q186 64 187 33Z\" fill=\"#B4DCD7\" stroke=\"#266B70\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M178 42 Q150 33 139 51\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 42 Q210 33 221 51\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M178 53 Q150 44 139 62\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 53 Q210 44 221 62\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M178 64 Q150 55 139 73\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 64 Q210 55 221 73\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M178 75 Q150 66 139 84\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 75 Q210 66 221 84\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M180 35V75\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M176 32Q153 23 130 34\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M184 32Q207 23 230 34\" fill=\"none\" stroke=\"#266B70\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M145 97Q150 84 181 90Q204 85 215 97L216 127Q202 143 180 139Q159 143 144 127Z\" fill=\"#FBD8B7\" stroke=\"#A86229\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M178 147Q144 116 138 135Q133 149 153 152L162 162L175 169L178 163Q161 152 178 147Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 147Q216 116 222 135Q227 149 207 152L198 162L185 169L182 163Q199 152 182 147Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M165 146Q180 140 195 146L186 161H174Z\" fill=\"#ECA995\" stroke=\"#AF3F2B\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M162 159Q168 157 167 152C165 145 157 147 156 154L147 159Q140 152 139 161L153 240L159 240L150 169Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M198 159Q192 157 193 152C195 145 203 147 204 154L213 159Q220 152 221 161L207 240L201 240L210 169Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M145 193L151 196L146 200L153 203\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M244 44L203 62\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M244 44L203 62\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M244 44a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M257 44m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M68 98L160 112\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M68 98L160 112\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M41 98a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M54 98m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M276 156L181 151\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M276 156L181 151\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M276 156a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M289 156m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M97 219L148 199\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M97 219L148 199\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M71 219a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M84 219m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "paediatric-analgesia": [
   {
    "id": "guide_elbow",
    "title": {
     "uk": "Передня плечова лінія",
     "en": "Anterior humeral line"
    },
    "alt": {
     "uk": "Спереду — ліворуч на обох схемах. Смугою виділено середню третину головочки в дитини шкільного віку.",
     "en": "Anterior is to the left in both panels. The shaded band marks the middle third of the capitellum in a school-aged child."
    },
    "legend": [
     {
      "uk": "Продовження переднього кортикального контуру.",
      "en": "Extension of the anterior cortex."
     },
     {
      "uk": "Ліворуч лінія проходить крізь середню третину головочки.",
      "en": "Left panel. The line crosses the middle third of the capitellum."
     },
     {
      "uk": "Праворуч лінія проходить попереду головочки. Дистальний фраґмент зміщений назад.",
      "en": "Right panel. The line misses the capitellum anteriorly. The distal fragment is displaced posteriorly."
     }
    ],
    "markers": [
     [
      0.086111,
      0.25
     ],
     [
      0.4,
      0.817708
     ],
     [
      0.611111,
      0.713542
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 192\" width=\"360\" height=\"192\"><path d=\"M0 0H360V192H0Z\" fill=\"#F2F7F6\" /><path d=\"M180 16V176\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M78 12V77C78 91 62 104 55 118Q39 152 67 159C96 166 126 144 121 118C119 101 110 94 110 75V12\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M85 12V78Q85 93 72 109Q98 95 108 108Q103 89 103 76V12Z\" fill=\"#F2DFB7\" /><path d=\"M258 12V75L275 88L290 81V12\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M265 12V74L275 81L283 76V12Z\" fill=\"#F2DFB7\" /><path d=\"M291 88L306 99L318 95C318 111 335 117 335 137C335 156 314 168 291 163C268 158 271 135 285 116Q293 101 291 88Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M258 75L275 88L290 81M291 88L306 99L318 95\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M59 135a19 19 0 1 0 38 0a19 19 0 1 0 -38 0Z\" fill=\"#ADDFD8\" stroke=\"#08776F\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M72 118q6 -2 12 0v34q-6 2 -12 0Z\" fill=\"#64C2B5\" /><path d=\"M72 118v34M84 118v34\" fill=\"none\" stroke=\"#08776F\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M279 140a19 19 0 1 0 38 0a19 19 0 1 0 -38 0Z\" fill=\"#FFCFB5\" stroke=\"#AF3F2B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M292 123q6 -2 12 0v34q-6 2 -12 0Z\" fill=\"#FFA887\" /><path d=\"M292 123v34M304 123v34\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M78 14V75\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M78 80v6M78 91v6M78 102v6M78 113v6M78 124v6M78 135v6M78 146v6M78 157v6M78 168v6\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M258 14V75\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M258 80v6M258 91v6M258 102v6M258 113v6M258 124v6M258 135v6M258 146v6M258 157v6M258 168v6\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M43 48H76\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M43 48H76\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M18 48a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M31 48m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M132 157L97 140\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M132 157L97 140\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M131 157a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M144 157m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M233 137H256\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M233 137H256\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M207 137a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M220 137m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "secondary-prevention": [
   {
    "id": "guide_hip_neck",
    "title": {
     "uk": "Де переривається контур шийки",
     "en": "Where the neck contour breaks"
    },
    "alt": {
     "uk": "Пряма проєкція лівої стегнової кістки. Червона лінія під головкою перетинає обидва контури шийки. Зеленим виділено краї, уздовж яких слід шукати зміщення.",
     "en": "AP view of the left femur. The red subcapital line crosses both neck cortices. The green contours guide assessment of displacement."
    },
    "legend": [
     {
      "uk": "Головка стегнової кістки",
      "en": "Femoral head"
     },
     {
      "uk": "Підголовкова лінія перелому",
      "en": "Subcapital fracture line"
     },
     {
      "uk": "Нижній контур шийки",
      "en": "Inferior neck cortex"
     },
     {
      "uk": "Великий вертлюг",
      "en": "Greater trochanter"
     }
    ],
    "markers": [
     [
      0.12778,
      0.24464
     ],
     [
      0.50556,
      0.07725
     ],
     [
      0.18056,
      0.71674
     ],
     [
      0.85278,
      0.38197
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 233\" width=\"360\" height=\"233\"><path d=\"M0 0H360V233H0Z\" fill=\"#F2F7F6\" /><path d=\"M192.3 224.1L190.95 220.05Q190.95 202.5 181.5 198.45C172.05 194.4 165.3 189 168 179.55L173.4 166.05C178.8 151.2 166.65 129.6 147.75 110.7Q143.7 106.65 135.6 108C111.3 112.05 89.7 97.2 84.3 75.6C77.55 49.95 92.4 25.65 116.7 20.25C139.65 14.85 165.3 28.35 169.35 54Q170.7 66.15 182.85 75.6L195 83.7Q205.8 90.45 211.2 82.35C216.6 71.55 217.95 59.4 228.75 59.4C242.25 58.05 243.6 72.9 250.35 79.65C262.5 89.1 259.8 109.35 254.4 122.85C246.3 141.75 243.6 160.65 243.6 179.55L242.25 224.1Z\" fill=\"#FFF6DF\" stroke=\"#906B4E\" stroke-width=\"2.23\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M193.65 224.1L192.3 206.55Q190.95 195.75 177.45 193.05L185.55 179.55C193.65 160.65 182.85 133.65 155.85 113.4Q184.2 124.2 199.05 153.9C208.5 175.5 200.4 211.95 203.1 224.1Z\" fill=\"#ECD4A8\" /><path d=\"M228.75 224.1L230.1 202.5C230.1 160.65 230.1 153.9 240.9 130.95C249 113.4 258.45 97.2 249 86.4Q262.5 95.85 251.7 125.55Q240.9 151.2 240.9 184.95L240.9 224.1Z\" fill=\"#ECD4A8\" /><path d=\"M84.3 60.75C88.35 32.4 115.35 14.85 136.95 22.95Q153.15 27 162.6 44.55C136.95 29.7 105.9 35.1 84.3 60.75Z\" fill=\"#FFFCED\" /><path d=\"M85.65 71.55Q97.8 101.25 135.6 95.85Q142.35 97.2 154.5 87.75L146.4 102.6Q139.65 108 128.85 106.65C104.55 106.65 91.05 91.8 85.65 71.55Z\" fill=\"#ECD4A8\" /><path d=\"M222 64.8Q231.45 52.65 242.25 74.25L251.7 85.05Q234.15 76.95 228.75 99.9Q219.3 91.8 215.25 85.05Z\" fill=\"#ECD4A8\" /><path d=\"M174.75 168.75Q181.5 151.2 189.6 175.5L181.5 194.4Q174.75 195.75 170.7 187.65Q166.65 180.9 174.75 168.75Z\" fill=\"#F0DBB4\" stroke=\"#C29765\" stroke-width=\"1.49\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M88.35 58.05C95.1 31.05 120.75 21.6 138.3 27M177.45 182.25Q181.5 174.15 178.8 170.1M209.85 91.8Q224.7 103.95 219.3 126.9M236.85 71.55Q224.7 74.25 220.65 83.7\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.84\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M185.55 82.35Q209.85 102.6 204.45 122.85M238.2 76.95Q226.05 86.4 231.45 108M168 64.8Q157.2 87.75 142.35 105.3\" fill=\"none\" stroke=\"#D3B486\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M192.3 190.35Q201.75 114.75 101.85 48.6M190.95 179.55Q184.2 99.9 118.05 43.2M186.9 159.3Q181.5 82.35 128.85 41.85M234.15 172.8Q217.95 116.1 109.95 85.05M236.85 157.95Q211.2 99.9 111.3 76.95M231.45 140.4Q199.05 87.75 112.65 70.2\" fill=\"none\" stroke=\"#DDC49A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M201.75 170.1Q203.1 160.65 235.5 97.2M200.4 156.6Q207.15 124.2 243.6 95.85M130.2 97.2Q155.85 68.85 157.2 48.6M115.35 89.1Q143.7 67.5 143.7 33.75M100.5 85.05Q124.8 71.55 134.25 33.75\" fill=\"none\" stroke=\"#E5CCA0\" stroke-width=\"1.08\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M196.35 218.7L196.35 213.3M236.85 218.7L236.85 201.15\" fill=\"none\" stroke=\"#C29D70\" stroke-width=\"1.89\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M147.75 109.35Q174.75 136.35 174.75 163.35\" fill=\"none\" stroke=\"#06786F\" stroke-width=\"4.19\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M174.75 68.85Q178.8 75.6 196.35 85.05\" fill=\"none\" stroke=\"#06786F\" stroke-width=\"4.19\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M170.7 63.45L163.95 71.55L165.3 76.95L155.85 82.35L157.2 87.75L147.75 97.2L143.7 108\" fill=\"none\" stroke=\"#FFF2DF\" stroke-width=\"6.34\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M170.7 63.45L163.95 71.55L165.3 76.95L155.85 82.35L157.2 87.75L147.75 97.2L143.7 108\" fill=\"none\" stroke=\"#B7332C\" stroke-width=\"3.24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 57L77 57L116 63\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 57L77 57L116 63\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M113.4 63a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M33 57a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 57m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 18L160 18L157 82\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 18L160 18L157 82\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M154.4 82a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#B7332C\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M169 18a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 18m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M65 167L116 167L170 142\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M65 167L116 167L170 142\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M167.4 142a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#06786F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M52 167a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M65 167m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M307 89L279 89L238 98\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M307 89L279 89L238 98\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M235.4 98a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M294 89a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M307 89m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "sedation": [
   {
    "id": "guide_shoulder",
    "title": {
     "uk": "Задній вивих плеча в аксіальній площині",
     "en": "Posterior shoulder dislocation in the axial plane"
    },
    "alt": {
     "uk": "Спереду — вгорі, ззаду — внизу. Штрихова лінія проходить через середину суглобової западини лопатки.",
     "en": "Anterior is up, posterior is down. The dashed line passes through the centre of the glenoid."
    },
    "legend": [
     {
      "uk": "Суглобова поверхня лопатки.",
      "en": "Glenoid articular surface."
     },
     {
      "uk": "Ліворуч головка центрована відносно западини.",
      "en": "Left panel. The humeral head is centred on the glenoid."
     },
     {
      "uk": "Праворуч центр головки зміщений за задній край западини.",
      "en": "Right panel. The centre of the head lies beyond the posterior glenoid rim."
     }
    ],
    "markers": [
     [
      0.088889,
      0.131068
     ],
     [
      0.336111,
      0.791262
     ],
     [
      0.65,
      0.873786
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 206\" width=\"360\" height=\"206\"><path d=\"M0 0H360V206H0Z\" fill=\"#F2F7F6\" /><path d=\"M180 16V190\" fill=\"none\" stroke=\"#A0BDBB\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12 119l37 -30q7 -11 3 -27q-1 -16 17 -16q-8 27 0 54q-10 1 -16 -3l-41 30Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M69 46q-8 27 0 54\" fill=\"none\" stroke=\"#08776F\" stroke-width=\"3.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M79 53c15 -24 48 -19 57 1q16 -1 18 17q0 22 -10 27q-9 4 -18 3c-31 20 -69 -14 -47 -48Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M87 57q19 -24 43 3q18 -2 14 28q-3 7 -20 6q-13 10 -30 1q-20 -16 -7 -38Z\" fill=\"#F2DFB7\" /><path d=\"M79 53q-16 23 4 42\" fill=\"none\" stroke=\"#08776F\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M24 73h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8\" fill=\"none\" stroke=\"#456772\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M102 73a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z\" fill=\"#08776F\" /><path d=\"M192 119l37 -30q7 -11 3 -27q-1 -16 17 -16q-8 27 0 54q-10 1 -16 -3l-41 30Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M249 46q-8 27 0 54\" fill=\"none\" stroke=\"#08776F\" stroke-width=\"3.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M259 113c15 -24 48 -19 57 1q16 -1 18 17q0 22 -10 27q-9 4 -18 3c-31 20 -69 -14 -47 -48Z\" fill=\"#FFF6DF\" stroke=\"#153D48\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M267 117q19 -24 43 3q18 -2 14 28q-3 7 -20 6q-13 10 -30 1q-20 -16 -7 -38Z\" fill=\"#F2DFB7\" /><path d=\"M259 113q-16 23 4 42\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M204 73h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8m6 0h8\" fill=\"none\" stroke=\"#456772\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M282 133a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z\" fill=\"#AF3F2B\" /><path d=\"M286 76V118L279 111M286 118L293 111\" fill=\"none\" stroke=\"#AF3F2B\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M43 34L68 55\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M43 34L68 55\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M19 27a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M32 27m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 150L106 80\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 150L106 80\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M108 163a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M121 163m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M245 173L282 138\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M245 173L282 138\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M221 180a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M234 180m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "compartment": [
   {
    "id": "guide_leg",
    "title": {
     "uk": "Поперечний зріз гомілки",
     "en": "Cross-section of the leg"
    },
    "alt": {
     "uk": "Спереду — вгорі. Великогомілкова кістка ліворуч на схемі, малогомілкова праворуч. Глибоке заднє ложе лежить між кістками та поверхневим заднім ложем.",
     "en": "Anterior is up. The tibia is on the left of the diagram and the fibula on the right. The deep posterior compartment lies between the bones and the superficial posterior compartment."
    },
    "legend": [
     {
      "uk": "Переднє ложе",
      "en": "Anterior compartment"
     },
     {
      "uk": "Бічне ложе",
      "en": "Lateral compartment"
     },
     {
      "uk": "Глибоке заднє ложе",
      "en": "Deep posterior compartment"
     },
     {
      "uk": "Поверхневе заднє ложе",
      "en": "Superficial posterior compartment"
     }
    ],
    "markers": [
     [
      0.513889,
      0.232759
     ],
     [
      0.877778,
      0.362069
     ],
     [
      0.508333,
      0.525862
     ],
     [
      0.369444,
      0.771552
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 232\" width=\"360\" height=\"232\"><path d=\"M0 0H360V232H0Z\" fill=\"#F2F7F6\" /><path d=\"M78 65Q103 11 165 9Q248 7 282 70Q313 128 274 183Q237 228 168 224Q102 221 73 169Q50 116 78 65Z\" fill=\"#F1C09D\" stroke=\"#955744\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M85 68Q109 20 163 18Q240 15 274 74Q302 128 266 177Q232 218 168 214Q105 213 81 163Q60 123 85 68Z\" fill=\"#D3DBD1\" stroke=\"#153D48\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M79 106Q112 111 153 136Q219 158 277 124Q280 203 195 213Q126 225 86 168Q70 140 79 106Z\" fill=\"#83BDAB\" stroke=\"#153D48\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M87 154Q117 128 168 180Q210 146 267 159Q240 206 186 208Q116 213 87 154Z\" fill=\"#5B9E91\" /><path d=\"M83 139Q115 115 164 160Q209 132 270 145M87 153Q120 128 168 180Q210 146 267 159M168 180Q165 193 171 211M98 160Q130 166 157 196M186 196Q218 165 252 166\" fill=\"none\" stroke=\"#D2EEE4\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M134 23Q212 3 254 49L237 95L218 100L155 79Z\" fill=\"#6FC3D6\" stroke=\"#153D48\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M151 30Q164 60 154 74M208 25Q226 58 212 91M221 34Q237 55 223 83M163 26L170 46\" fill=\"none\" stroke=\"#3C889B\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M254 49Q286 77 283 115L276 129L239 119L235 96Z\" fill=\"#EBA360\" stroke=\"#153D48\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M261 66Q253 88 251 113M269 78L265 115\" fill=\"none\" stroke=\"#B46B39\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M78 105L130 77L155 79L226 100L239 118L276 129Q235 158 169 148Q108 128 78 111Z\" fill=\"#AF9ACB\" stroke=\"#153D48\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M110 106L124 122M127 99L149 136M149 96L168 125M195 99L215 146M207 104L229 140\" fill=\"none\" stroke=\"#8067A5\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M123 29Q131 21 138 27L161 77Q166 86 154 90L91 99Q75 98 82 83Z\" fill=\"#FFF6DF\" stroke=\"#695848\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M128 42Q132 35 136 42L151 75Q153 80 144 80L101 89Q94 89 98 82Z\" fill=\"#D6AC80\" stroke=\"#BB906C\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M108 82L132 49L141 73Z M117 68L143 74L127 60L119 81\" fill=\"none\" stroke=\"#FBE0B4\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M229 91Q246 90 247 106Q246 121 232 123Q212 116 217 100Z\" fill=\"#FFF6DF\" stroke=\"#695848\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M225 107a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z\" fill=\"#D6AC80\" /><path d=\"M172 54a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M185 54m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M303 84H289L267 97\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M303 84H289L267 97\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M303 84a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M316 84m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M170 122a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M183 122m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M120 179a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M133 179m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "arterial-injury": [
   {
    "id": "guide_shunt",
    "title": {
     "uk": "Тимчасове відновлення кровоплину",
     "en": "Temporary restoration of flow"
    },
    "alt": {
     "uk": "Стрілки показують, як кров проходить через шунт з проксимального відрізка артерії в дистальний. Схема пояснює принцип, без деталей фіксації шунта.",
     "en": "Arrows show blood flowing through the shunt from the proximal arterial segment to the distal one. This schematic omits shunt fixation details."
    },
    "legend": [
     {
      "uk": "Проксимальний відрізок артерії",
      "en": "Proximal arterial segment"
     },
     {
      "uk": "Тимчасовий шунт",
      "en": "Temporary shunt"
     },
     {
      "uk": "Дистальний відрізок артерії",
      "en": "Distal arterial segment"
     }
    ],
    "markers": [
     [
      0.127778,
      0.83908
     ],
     [
      0.5,
      0.12069
     ],
     [
      0.869444,
      0.83908
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 174\" width=\"360\" height=\"174\"><path d=\"M0 0H360V174H0Z\" fill=\"#F2F7F6\" /><path d=\"M17 75q55 4 99 0v44q-47 -4 -99 0Z\" fill=\"#BB5655\" stroke=\"#833940\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M17 80q50 3 99 0v34q-49 -3 -99 0Z\" fill=\"#F39282\" /><path d=\"M17 86q50 3 99 0v22q-48 -3 -99 0Z\" fill=\"#FFF2DC\" /><path d=\"M17 86q50 3 99 0M17 108q50 -3 99 0\" fill=\"none\" stroke=\"#953D42\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M244 75q55 4 99 0v44q-47 -4 -99 0Z\" fill=\"#BB5655\" stroke=\"#833940\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M244 80q50 3 99 0v34q-49 -3 -99 0Z\" fill=\"#F39282\" /><path d=\"M244 86q50 3 99 0v22q-48 -3 -99 0Z\" fill=\"#FFF2DC\" /><path d=\"M244 86q50 3 99 0M244 108q50 -3 99 0\" fill=\"none\" stroke=\"#953D42\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M76 97H110C141 97 144 55 180 55S219 97 250 97H284\" fill=\"none\" stroke=\"#134E61\" stroke-width=\"24\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" /><path d=\"M76 97H110C141 97 144 55 180 55S219 97 250 97H284\" fill=\"none\" stroke=\"#54ABAF\" stroke-width=\"20\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" /><path d=\"M76 97H110C141 97 144 55 180 55S219 97 250 97H284\" fill=\"none\" stroke=\"#E7F9F6\" stroke-width=\"13\" stroke-linecap=\"butt\" stroke-linejoin=\"round\" /><path d=\"M26 97h22m-5 -4l5 4l-5 4\" fill=\"none\" stroke=\"#A62B30\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M85 97h22m-5 -4l5 4l-5 4\" fill=\"none\" stroke=\"#A62B30\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M168 55h22m-5 -4l5 4l-5 4\" fill=\"none\" stroke=\"#A62B30\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M250 97h22m-5 -4l5 4l-5 4\" fill=\"none\" stroke=\"#A62B30\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M308 97h22m-5 -4l5 4l-5 4\" fill=\"none\" stroke=\"#A62B30\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 133V113\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 133V113\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M33 146a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 146m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M180 34V44\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M180 34V44\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M167 21a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M180 21m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M313 133V113\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M313 133V113\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M300 146a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M313 146m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ],
  "hip-fracture": [
   {
    "id": "guide_hip_neck",
    "title": {
     "uk": "Де переривається контур шийки",
     "en": "Where the neck contour breaks"
    },
    "alt": {
     "uk": "Пряма проєкція лівої стегнової кістки. Червона лінія під головкою перетинає обидва контури шийки. Зеленим виділено краї, уздовж яких слід шукати зміщення.",
     "en": "AP view of the left femur. The red subcapital line crosses both neck cortices. The green contours guide assessment of displacement."
    },
    "legend": [
     {
      "uk": "Головка стегнової кістки",
      "en": "Femoral head"
     },
     {
      "uk": "Підголовкова лінія перелому",
      "en": "Subcapital fracture line"
     },
     {
      "uk": "Нижній контур шийки",
      "en": "Inferior neck cortex"
     },
     {
      "uk": "Великий вертлюг",
      "en": "Greater trochanter"
     }
    ],
    "markers": [
     [
      0.12778,
      0.24464
     ],
     [
      0.50556,
      0.07725
     ],
     [
      0.18056,
      0.71674
     ],
     [
      0.85278,
      0.38197
     ]
    ]
   },
   "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 233\" width=\"360\" height=\"233\"><path d=\"M0 0H360V233H0Z\" fill=\"#F2F7F6\" /><path d=\"M192.3 224.1L190.95 220.05Q190.95 202.5 181.5 198.45C172.05 194.4 165.3 189 168 179.55L173.4 166.05C178.8 151.2 166.65 129.6 147.75 110.7Q143.7 106.65 135.6 108C111.3 112.05 89.7 97.2 84.3 75.6C77.55 49.95 92.4 25.65 116.7 20.25C139.65 14.85 165.3 28.35 169.35 54Q170.7 66.15 182.85 75.6L195 83.7Q205.8 90.45 211.2 82.35C216.6 71.55 217.95 59.4 228.75 59.4C242.25 58.05 243.6 72.9 250.35 79.65C262.5 89.1 259.8 109.35 254.4 122.85C246.3 141.75 243.6 160.65 243.6 179.55L242.25 224.1Z\" fill=\"#FFF6DF\" stroke=\"#906B4E\" stroke-width=\"2.23\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M193.65 224.1L192.3 206.55Q190.95 195.75 177.45 193.05L185.55 179.55C193.65 160.65 182.85 133.65 155.85 113.4Q184.2 124.2 199.05 153.9C208.5 175.5 200.4 211.95 203.1 224.1Z\" fill=\"#ECD4A8\" /><path d=\"M228.75 224.1L230.1 202.5C230.1 160.65 230.1 153.9 240.9 130.95C249 113.4 258.45 97.2 249 86.4Q262.5 95.85 251.7 125.55Q240.9 151.2 240.9 184.95L240.9 224.1Z\" fill=\"#ECD4A8\" /><path d=\"M84.3 60.75C88.35 32.4 115.35 14.85 136.95 22.95Q153.15 27 162.6 44.55C136.95 29.7 105.9 35.1 84.3 60.75Z\" fill=\"#FFFCED\" /><path d=\"M85.65 71.55Q97.8 101.25 135.6 95.85Q142.35 97.2 154.5 87.75L146.4 102.6Q139.65 108 128.85 106.65C104.55 106.65 91.05 91.8 85.65 71.55Z\" fill=\"#ECD4A8\" /><path d=\"M222 64.8Q231.45 52.65 242.25 74.25L251.7 85.05Q234.15 76.95 228.75 99.9Q219.3 91.8 215.25 85.05Z\" fill=\"#ECD4A8\" /><path d=\"M174.75 168.75Q181.5 151.2 189.6 175.5L181.5 194.4Q174.75 195.75 170.7 187.65Q166.65 180.9 174.75 168.75Z\" fill=\"#F0DBB4\" stroke=\"#C29765\" stroke-width=\"1.49\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M88.35 58.05C95.1 31.05 120.75 21.6 138.3 27M177.45 182.25Q181.5 174.15 178.8 170.1M209.85 91.8Q224.7 103.95 219.3 126.9M236.85 71.55Q224.7 74.25 220.65 83.7\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.84\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M185.55 82.35Q209.85 102.6 204.45 122.85M238.2 76.95Q226.05 86.4 231.45 108M168 64.8Q157.2 87.75 142.35 105.3\" fill=\"none\" stroke=\"#D3B486\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M192.3 190.35Q201.75 114.75 101.85 48.6M190.95 179.55Q184.2 99.9 118.05 43.2M186.9 159.3Q181.5 82.35 128.85 41.85M234.15 172.8Q217.95 116.1 109.95 85.05M236.85 157.95Q211.2 99.9 111.3 76.95M231.45 140.4Q199.05 87.75 112.65 70.2\" fill=\"none\" stroke=\"#DDC49A\" stroke-width=\"1.15\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M201.75 170.1Q203.1 160.65 235.5 97.2M200.4 156.6Q207.15 124.2 243.6 95.85M130.2 97.2Q155.85 68.85 157.2 48.6M115.35 89.1Q143.7 67.5 143.7 33.75M100.5 85.05Q124.8 71.55 134.25 33.75\" fill=\"none\" stroke=\"#E5CCA0\" stroke-width=\"1.08\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M196.35 218.7L196.35 213.3M236.85 218.7L236.85 201.15\" fill=\"none\" stroke=\"#C29D70\" stroke-width=\"1.89\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M147.75 109.35Q174.75 136.35 174.75 163.35\" fill=\"none\" stroke=\"#06786F\" stroke-width=\"4.19\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M174.75 68.85Q178.8 75.6 196.35 85.05\" fill=\"none\" stroke=\"#06786F\" stroke-width=\"4.19\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M170.7 63.45L163.95 71.55L165.3 76.95L155.85 82.35L157.2 87.75L147.75 97.2L143.7 108\" fill=\"none\" stroke=\"#FFF2DF\" stroke-width=\"6.34\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M170.7 63.45L163.95 71.55L165.3 76.95L155.85 82.35L157.2 87.75L147.75 97.2L143.7 108\" fill=\"none\" stroke=\"#B7332C\" stroke-width=\"3.24\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 57L77 57L116 63\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 57L77 57L116 63\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M113.4 63a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M33 57a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M46 57m-3 -3l3 -3v12m-3 0h6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 18L160 18L157 82\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 18L160 18L157 82\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M154.4 82a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#B7332C\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M169 18a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M182 18m-4 -3c1 -5 8 -4 8 0c0 3 -6 6 -8 9h8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M65 167L116 167L170 142\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M65 167L116 167L170 142\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M167.4 142a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#06786F\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M52 167a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M65 167m-4 -5q8 -3 7 2q0 3 -4 3q5 0 5 3q0 5 -8 2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M307 89L279 89L238 98\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M307 89L279 89L238 98\" fill=\"none\" stroke=\"#153D48\" stroke-width=\"1.72\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M235.4 98a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M294 89a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z\" fill=\"#153D48\" stroke=\"#FFFFFF\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M307 89m2 6v-12l-7 8h10\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg>"
  ]
 },
 "articleLinks": {
  "open-fracture": "open-fracture",
  "fri": "fri",
  "nsti": "nsti",
  "septic-joint": "septic-joint",
  "crush": "crush",
  "polytrauma": "haemorrhage",
  "pelvis": "haemorrhage",
  "child-supracondylar-fracture": "paediatric-analgesia",
  "dislocations": "multimodal-analgesia",
  "ankle-fracture": "ankle-fracture",
  "femoral-neck": "hip-fracture",
  "trochanteric-fracture": "hip-fracture",
  "acute-compartment-syndrome": "compartment",
  "limb-arterial-injury": "arterial-injury",
  "distal-radius": "distal-radius",
  "tibial-rust": "multimodal-analgesia",
  "amputation": "multimodal-analgesia",
  "spine": "multimodal-analgesia",
  "clavicle-shaft": "multimodal-analgesia",
  "scaphoid-fracture": "scaphoid",
  "patella-transverse": "multimodal-analgesia",
  "distal-humeral-shaft": "multimodal-analgesia",
  "proximal-humerus": "multimodal-analgesia",
  "lateral-tibial-plateau": "multimodal-analgesia",
  "olecranon": "multimodal-analgesia",
  "calcaneus": "multimodal-analgesia",
  "bennett": "multimodal-analgesia"
 }
};
