package com.drshlemko.orthotrauma

/** Clinician worksheets for pre-scored forms, without reproducing patient questionnaires. */
internal object JointScores {
    private val side = AssessmentField("Бік", "Side", listOf(
        AssessmentOption("l", "Лівий", "Left"), AssessmentOption("r", "Правий", "Right")
    ))
    private fun points(uk:String, en:String, vararg codes:Int) =
        AssessmentField(uk,en,codes.map { n -> AssessmentOption("$n","$n","$n") })
    private fun number(uk:String, en:String, range:IntRange) = AssessmentField(uk,en,emptyList(),range)
    private fun format(value:Int, uk:Boolean):String {
        val raw = (value / 100).toString()
        val tail = (value % 100).toString().padStart(2,'0').trimEnd('0')
        return if (tail.isEmpty()) raw else raw + (if (uk) "," else ".") + tail
    }
    private fun answer(id:String,v:List<String>,value:Int,uk:String,en:String):AssessmentReport {
        require(value in 0..10000)
        val left=v.first()=="l"
        return AssessmentReport("scored",
            "$id = "+format(value,true)+" / 100","$id = "+format(value,false)+" / 100",
            (if (left) "Лівий бік" else "Правий бік")+"\n"+uk,
            (if (left) "Left side" else "Right side")+"\n"+en,hundredths=value)
    }
    private const val transferUk="Перенесіть бали із заповненої форми. Потрібні всі вісім оцінок. Не підставляйте нулі замість пропусків."
    private const val transferEn="Transfer all eight assigned scores from the completed form. Do not replace missing responses with zero."
    private const val cautionUk="Вищий бал означає кращу функцію. Порівнюйте ту саму редакцію форми. Зміна бала сама по собі не визначає клінічної значущости."
    private const val cautionEn="Higher scores reflect better function. Compare the same form version. A numerical change alone does not establish clinical significance."

    val knee = Assessment("lysholm","Lysholm","Функція коліна · редакція 1985","Knee function · 1985 revision",
        listOf(side,
            points("Кульгавість","Limp",0,3,5), points("Опора","Support",0,2,5),
            points("Блокування","Locking",0,2,6,10,15), points("Нестабільність","Instability",0,5,10,15,20,25),
            points("Біль","Pain",0,5,10,15,20,25), points("Набряк","Swelling",0,2,6,10),
            points("Сходи","Stairs",0,2,6,10), points("Присідання","Squatting",0,2,4,5)
        ), transferUk,transferEn,
        "5 + 5 + 10 + 20 + 15 + 6 + 6 + 4 = 71 бал зі 100.",
        "5 + 5 + 10 + 20 + 15 + 6 + 6 + 4 = 71 out of 100.",
        cautionUk+" Шкалу розроблено для оцінки наслідків ушкодження зв’язок коліна.",
        cautionEn+" Developed for outcomes after knee ligament injury.",
        listOf("Lysholm · scoring form" to "https://www.bostonsportsmed.com/wp-content/uploads/2022/05/Lysholm1.pdf",
            "Collins et al. · 2011" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC4336550/")
    ) { v ->
        val n=v.drop(1).map { it.toInt() }
        val text=n.joinToString(" + ")+" = "+n.sum()
        answer("Lysholm",v,n.sum()*100,text,text)
    }

    val hip = Assessment("mhhs","mHHS","Модифікована шкала Гарріса · кульша","Modified Harris Hip Score",
        listOf(side,
            points("Біль","Pain",0,10,20,30,40,44), points("Кульгавість","Limp",0,5,8,11),
            points("Опора","Support",0,2,4,5,7,11), points("Відстань ходьби","Walking distance",0,2,5,8,11),
            points("Сходи","Stairs",0,1,2,4), points("Шкарпетки й взуття","Socks and shoes",0,2,4),
            points("Сидіння","Sitting",0,3,5), points("Громадський транспорт","Public transport",0,1)
        ),transferUk+" Не додавайте бали за деформацію й обсяг рухів із повної HHS.",
        transferEn+" Exclude deformity and range of motion from the original HHS.",
        "Біль 40, хода 25, побутова активність 10. Сума 75 із 91, після множення на 1,1 та округлення — 83 зі 100.",
        "Pain 40, gait 25, daily activities 10. Raw 75 of 91. Multiply by 1.1 and round to 83 of 100.",
        cautionUk+" За Byrd і Jones суму множимо на 1,1. Показуємо цілий бал зі 100 і вихідну суму з 91.",
        cautionEn+" Byrd and Jones multiplier 1.1. The score is rounded to a whole point out of 100 with the raw total out of 91.",
        listOf("Byrd & Jones · Table 1" to "https://www.rehabeducation.com/wp-content/uploads/2015/02/Modified-harris-hip.pdf#page=2",
            "Hip preservation · review" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC4718480/")
    ) { v ->
        val n=v.drop(1).map { it.toInt() }
        val gait=n.slice(1..3).sum()
        val activities=n.drop(4).sum()
        val raw=n.sum()
        val rounded=(11*raw+5)/10
        answer("mHHS",v,rounded*100,
            "Біль ${n[0]}/44 · хода $gait/33 · побут $activities/14\n$raw / 91 · $raw × 1,1 ≈ $rounded",
            "Pain ${n[0]}/44 · gait $gait/33 · daily activities $activities/14\n$raw / 91 · $raw × 1.1 ≈ $rounded")
    }

    val elbow = Assessment("meps","MEPS","Функція ліктя · шкала Мейо","Mayo Elbow Performance Score",
        listOf(side,
            points("Біль · бали за MEPS","Pain · MEPS points",0,15,30,45),
            number("Дуга згинання й розгинання, °","Flexion–extension arc, °",0..210),
            points("Стабільність · бали за MEPS","Stability · MEPS points",0,5,10),
            points("Скільки із п’яти дій MEPS пацієнт виконує самостійно?","Number of independent MEPS activities out of five",0,1,2,3,4,5)
        ),"Перенесіть бали за біль і стабільність. Введіть виміряну дугу рухів та кількість доступних дій за формою MEPS. За контрактури відніміть дефіцит розгинання від максимального згинання.",
        "Transfer pain and stability points. Enter the measured motion arc and the number of possible MEPS activities. With a contracture, subtract the extension deficit from maximum flexion.",
        "Згинання до 120°, дефіцит розгинання 20°. Дуга 100° дає 15 балів. За болю 30, стабільности 10 і чотирьох дій сума 75.",
        "Flexion 120°, extension deficit 20°. A 100° arc scores 15. Pain 30, stability 10 and four activities give 75.",
        cautionUk+" Градації описові. Використано межу понад 100° для 20 балів.",
        cautionEn+" Grades are descriptive. This version requires an arc over 100° for 20 points.",
        listOf("MEPS · supplementary table 1" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC12237175/",
            "Upper extremity measures · review" to "https://pmc.ncbi.nlm.nih.gov/articles/PMC5822425/")
    ) { v ->
        val arc=v[2].toInt()
        val motion=when { arc>100 -> 20; arc>=50 -> 15; else -> 5 }
        val sum=v[1].toInt()+motion+v[3].toInt()+5*v[4].toInt()
        val grade=when { sum>=90 -> "Відмінно" to "Excellent"; sum>=75 -> "Добре" to "Good"
            sum>=60 -> "Задовільно" to "Fair"; else -> "Незадовільно" to "Poor" }
        val terms="${v[1]} + $motion + ${v[3]} + 5 × ${v[4]} = $sum"
        answer("MEPS",v,sum*100,"${grade.first} · дуга $arc°\n$terms","${grade.second} · arc $arc°\n$terms")
    }

    val shoulder = Assessment("spadi","SPADI","Біль і функція плеча · NRS","Shoulder pain and disability · NRS",
        listOf(side,
            points("Біль · відповідей із 5","Pain · answers out of 5",4,5),
            number("Біль · сума балів","Pain · sum of ratings",0..50),
            points("Обмеження функції · відповідей із 8","Disability · answers out of 8",7,8),
            number("Обмеження функції · сума балів","Disability · sum of ratings",0..80)
        ),"Перенесіть кількість відповідей і суми з числової форми SPADI за останній тиждень. Кожна відповідь 0–10. У кожному розділі допускається щонайбільше один пункт «не стосується».",
        "Use the past week's SPADI numeric form. Transfer counts and sums of 0–10 ratings. At most one item per section may be marked not applicable.",
        "Біль 40 із 50, обмеження функції 16 із 80. Середнє двох відсотків (80 + 20) / 2 = 50.",
        "Pain 40 of 50, disability 16 of 80. Average the percentages (80 + 20) / 2 = 50.",
        "Вищий бал означає сильніший біль чи більше обмеження. Порівнюйте ту саму версію. Зміна бала може відбивати похибку вимірювання.",
        "Higher scores mean greater pain or disability. Compare the same version. A change may reflect measurement error.",
        listOf("Breckenridge & McAuley · 2011" to "https://pubmed.ncbi.nlm.nih.gov/21843839/",
            "Roach et al. · 1991" to "https://doi.org/10.1002/art.1790040403")
    ) { v ->
        val a=v[1].toInt(); val p=v[2].toInt(); val b=v[3].toInt(); val d=v[4].toInt()
        if (p>10*a || d>10*b) {
            val pain=p>10*a
            val max=if(pain) 10*a else 10*b
            AssessmentReport("sum","Перевірте суму","Check the sum",
                (if(pain) "Біль" else "Обмеження функції")+" · за цієї кількости відповідей щонайбільше $max.",
                (if(pain) "Pain" else "Disability")+" · maximum for this response count is $max.",true)
        } else {
            val score=(500*(p*b+d*a)+a*b/2)/(a*b)
            fun term(sum:Int,count:Int,uk:Boolean) =
                "$sum/${10*count} = "+format((1000*sum+count/2)/count,uk)+"%"
            answer("SPADI",v,score,
                "Біль ${term(p,a,true)}\nОбмеження функції ${term(d,b,true)}\nСереднє двох відсотків без проміжного округлення.",
                "Pain ${term(p,a,false)}\nDisability ${term(d,b,false)}\nMean of both percentages without intermediate rounding.")
        }
    }

    val all=listOf(shoulder,elbow,hip,knee).associateBy { it.id }
    fun change(id:String,before:List<String>,now:List<String>,uk:Boolean):String? {
        val model=all[id] ?: return null
        if (before.firstOrNull()!=now.firstOrNull()) return null
        val start=model.assess(before).hundredths ?: return null
        val end=model.assess(now).hundredths ?: return null
        val diff=end-start
        val delta=when { diff>0 -> "+"; diff<0 -> "−"; else -> "" } + format(kotlin.math.abs(diff),uk)
        val text=format(start,uk)+" → "+format(end,uk)+"  (Δ "+delta+")"
        val changedCounts=id=="spadi" && (before[1]!=now[1] || before[3]!=now[3])
        return if (!changedCounts) text else text + if (uk) "\nКількість відповідей змінилася. Звірте обидві форми."
            else "\nResponse counts differ. Check both forms."
    }
}
