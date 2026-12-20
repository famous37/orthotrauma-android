package com.drshlemko.orthotrauma

import kotlin.math.roundToInt

// Compiled unchanged for JVM and Kotlin/JS. Each form is bound to one
// indication. The UI must discard every answer on edit or change of route.
internal data class ArticleField(
    val label: String, val low: Double, val high: Double, val whole: Boolean = false,
    val options: List<Int> = emptyList()
)
internal data class ArticleForm(
    val title: String, val note: String, val fields: List<ArticleField>,
    val confirm: String = "", val source: String = "", val url: String = ""
)
internal data class OutputBand(val low:Double, val high:Double, val observed:Double) {
    val scale = maxOf(high,observed)*1.08
}
internal data class ArticleAnswer(
    val value: String, val detail: String, val valid: Boolean = true, val band:OutputBand?=null
)

internal fun articleForm(id: String, uk: Boolean): ArticleForm {
    fun t(a: String,b: String) = if (uk) a else b
    fun years(min: Int,max: Int) = ArticleField(t("Вік, повних років","Age, completed years"),min.toDouble(),max.toDouble(),true)
    fun kg(a: Double,b: Double) = ArticleField(t("Розрахункова маса, кг","Dosing weight, kg"),a,b)
    fun choices(label: String, vararg values: Int) = ArticleField(label,values.first().toDouble(),values.last().toDouble(),true,values.toList())
    val iv = t("в/в","IV")
    val im = t("в/м","IM")
    val local = t("Підтверджую показання, концентрацію та відсутність інших місцевих анестетиків. Моніторинг і набір для лікування LAST готові.",
        "I verified indication and concentration, with no other local anaesthetics given. Monitoring and LAST rescue equipment are ready.")
    return when (id) {
        "adult-iv","adult-im","child-iv","child-im","pain" -> {
            val child = id.startsWith("child")
            val muscle = id.endsWith("-im")
            val route = if (muscle) im else iv
            val pain = id=="pain"
            val label = if (pain) t("Аналгезія · дорослі","Analgesia · adults")
                else if (child) t("Седація · діти","Sedation · children") else t("Седація · дорослі","Sedation · adults")
            val scope = if (child) t("13–215 міс., 7–50 кг. За надлишкової маси узгодьте розрахункову масу за протоколом.",
                "13–215 months, 7–50 kg. In overweight children confirm the protocol dosing weight.")
                else t("18–64 роки, 40–120 кг. За крихкости або ожиріння потрібен індивідуальний план.",
                    "18–64 years, 40–120 kg. Frailty or obesity requires individual planning.")
            val indication = if (pain) t("Лише гострий біль. Вводити інфузійно за 15 хв. Для репозиції такої аналгезії недостатньо.",
                "Acute pain only. Infuse over 15 min. This does not provide reliable dissociation for reduction.")
                else if (muscle) t("Лише в/м, 4 мг/кг. Не вводьте цю дозу в/в. Перевірте допустимий об’єм на одне місце.",
                    "IM only, 4 mg/kg. Never give this dose IV. Check the volume limit per injection site.")
                else if (child) t("В/в за 1–2 хв. Для 100 мг/мл потрібне розведення.",
                    "IV over 1–2 min. A 100 mg/mL preparation requires dilution.")
                else t("1 мг/кг в/в за ≥60 с. Для 100 мг/мл потрібне розведення.",
                    "1 mg/kg IV over ≥60 s. A 100 mg/mL preparation requires dilution.")
            val fields = buildList {
                if (child) add(ArticleField(t("Вік, повних місяців","Age, completed months"),13.0,215.0,true))
                else add(years(18,64))
                add(if (child) kg(7.0,50.0) else kg(40.0,120.0))
                if (pain || child && !muscle) add(ArticleField(t("Призначено, мг/кг","Prescribed, mg/kg"),
                    if (pain) 0.1 else 1.0, if (pain) 0.3 else 1.5))
                val strength = t("Концентрація в шприці, мг/мл","Syringe concentration, mg/mL")
                add(if (muscle) choices(strength,50,100) else choices(strength,10,50))
            }
            ArticleForm("$label · $route",t("Кетамін · лише перша доза. ","Ketamine · initial dose only. ")+indication+"\n"+
                t("Межі калькулятора. ","Calculator limits. ")+scope,fields,
                t("Першу дозу ще не вводили. Перевірено ризики, шлях, масу й концентрацію. Команда, моніторинг та вентиляція готові.",
                  "No previous dose. Risks, route, weight and concentration checked. Team, monitoring and ventilation ready."))
        }
        "hip-adult" -> ArticleForm(t("Fascia iliaca · дорослі","Fascia iliaca · adults"),
            t("Бупівакаїн 0,25% без адреналіну. Одноразово 0,5 мл/кг ідеальної маси, до 40 мл за цією схемою. Перевірка межі 2 мг/кг за меншою масою.",
              "Plain bupivacaine 0.25%. Single block, 0.5 mL/kg ideal weight with a 40 mL pathway cap. Check 2 mg/kg against the lower weight."),
            listOf(years(18,120),ArticleField(t("Фактична маса, кг","Actual weight, kg"),30.0,250.0),
                ArticleField(t("Ідеальна маса, кг","Ideal weight, kg"),30.0,120.0)),local)
        "hip-child" -> ArticleForm(t("Fascia iliaca · діти","Fascia iliaca · children"),
            t("UCSF · ізольований перелом стегнової кістки. Ропівакаїн 0,2% одноразово. ASA I–II, GCS ≥14, без нейроваскулярного дефіциту. За надлишкової маси використайте ідеальну.",
              "UCSF · isolated femur fracture. Single dose of ropivacaine 0.2%. ASA I–II, GCS ≥14, no neurovascular deficit. Use ideal weight if overweight."),
            listOf(years(2,17),kg(15.0,100.0)),local)
        "last" -> ArticleForm(t("LAST · ліпідна емульсія 20%","LAST · lipid emulsion 20%"),
            t("Негайно припиніть введення анестетика, викличте допомогу, забезпечте вентиляцію. Розрахунок для початку лікування, від 1 міс. До 70 кг включно застосовано вагову схему.",
              "Stop local anaesthetic, call for help and support ventilation immediately. Initial treatment from 1 month. Weight-based regimen through 70 kg inclusive."),
            listOf(kg(2.5,200.0)),t("Звірено 20% емульсію та масу. Початковий болюс ще не введено.",
              "20% emulsion and weight verified. Initial bolus not yet given."))
        "glucose" -> ArticleForm(t("Глюкоза · об’єм для 25 г","Glucose · volume for 25 g"),
            t("Гіперкаліємія в дорослих. Лише початкові 25 г глюкози за призначеною схемою з інсуліном. Оберіть одну концентрацію з етикетки. Цей розрахунок не охоплює подальшу профілактику гіпоглікемії.",
              "Adult hyperkalaemia. Initial 25 g of glucose in a prescribed insulin–glucose regimen only. Choose one concentration from the label. Excludes the subsequent infusion to prevent hypoglycaemia."),
            listOf(choices(t("Концентрація глюкози, % (г/100 мл)","Glucose concentration, % (g/100 mL)"),10,20,50)),
            t("Перевірено глікемію, призначення та етикетку. Гіпоглікемії немає. Початкову інфузію ще не розпочато.",
              "Blood glucose, prescription and label checked. No hypoglycaemia. Initial infusion not yet started."),
            "UK Kidney Association · 16.3","https://guidelines.ukkidney.org/hyperkalaemia/11-1-ii-hyperkalaemia-in-hospital/11-1-4-ii-hyperkalaemia-in-hospital-16-1-16-6/")
        "crush" -> ArticleForm(t("Діурез при рабдоміолізі","Urine output in rhabdomyolysis"),
            t("Дорослі після контролю кровотечі. Введіть об’єм сечі за точно виміряний інтервал. Перевірте прохідність катетера.",
              "Adults after haemorrhage control. Use the urine collected during a timed interval. Check catheter patency."),
            listOf(ArticleField(t("Маса тіла, кг","Body weight, kg"),30.0,250.0),
                ArticleField(t("Об’єм сечі, мл","Urine collected, mL"),0.0,10000.0),
                ArticleField(t("Тривалість, хв","Collection time, min"),1.0,1440.0,true)),
            source="AAST · Rhabdomyolysis",url="https://tsaco.bmj.com/content/7/1/e000836")
        "spine" -> ArticleForm(t("Середній артеріяльний тиск · MAP","Mean arterial pressure · MAP"),
            t("Оцінка за одним вимірюванням АТ. При шоку, аритмії або вираженій тахікардії звірте з монітором та інвазивним вимірюванням.",
              "Estimate from a single BP reading. In shock, arrhythmia or marked tachycardia check the monitor and invasive measurement."),
            listOf(ArticleField(t("Систолічний АТ, мм рт. ст.","Systolic BP, mmHg"),30.0,300.0,true),
                ArticleField(t("Діастолічний АТ, мм рт. ст.","Diastolic BP, mmHg"),10.0,200.0,true)),
            source="StatPearls · Mean arterial pressure",url="https://www.ncbi.nlm.nih.gov/books/NBK538226/")
        "polytrauma" -> ArticleForm(t("Транексамова кислота · інфузомат","Tranexamic acid · infusion pump"),
            t("Дорослі з великою кровотечею або високим ризиком. Для підтримувальної інфузії введіть кінцевий об’єм разом із препаратом. Не застосовуйте при зміненій дозі чи для залишку інфузії.",
              "Adults with major bleeding or high bleeding risk. Enter the final maintenance infusion volume including drug. Excludes adjusted doses and partially infused bags."),
            listOf(ArticleField(t("Кінцевий об’єм з 1 г, мл","Final volume containing 1 g, mL"),10.0,1000.0,true)),
            t("Перевірено протипоказання й функцію нирок. Першу дозу 1 г розпочато в межах 3 год від травми і завершено. Друга інфузія ще не розпочата.",
              "Contraindications and renal function checked. Loading dose of 1 g started within 3 h of injury and completed. Maintenance infusion not yet started."),
            "European trauma guideline · 23","https://doi.org/10.1186/s13054-023-04327-7")
        else -> error("Unknown article form")
    }
}

private val measured = Regex("[0-9]{1,5}([.,][0-9]{1,2})?")
private val integer = Regex("[0-9]{1,5}")
internal fun articleNumber(x: Double, uk: Boolean, precision: Int = 2): String {
    val scale = listOf(1,10,100,1000,10000,100000)[precision]
    val n=(x*scale).roundToInt()
    val tail=(n%scale).toString().padStart(precision,'0').trimEnd('0')
    return (n/scale).toString() + if(tail.isEmpty()) "" else (if(uk) "," else ".")+tail
}
internal fun articleResult(id: String,uk: Boolean,raw: List<String>,confirmed: Boolean): ArticleAnswer {
    val form=articleForm(id,uk)
    fun t(a:String,b:String)=if(uk) a else b
    fun f(n:Double,d:Int=2)=articleNumber(n,uk,d)
    fun stop(msg:String)=ArticleAnswer("",msg,false)
    if (raw.size!=form.fields.size) return stop(t("Заповніть усі поля.","Complete all fields."))
    val values=form.fields.mapIndexed { i,field ->
        val value=raw[i].takeIf { (if(field.whole) integer else measured).matches(it) }
            ?.replace(',','.')?.toDoubleOrNull()
        if(value==null || value !in field.low..field.high || field.options.isNotEmpty() && raw[i] !in field.options.map{it.toString()})
            return stop(field.label+" · "+if(field.options.isEmpty()) f(field.low)+"–"+f(field.high) else field.options.joinToString(" / "))
        value
    }
    if(form.confirm.isNotEmpty()&&!confirmed) return stop(t("Підтвердьте клінічні умови.","Confirm the clinical checks."))
    val ml=t("мл","mL")
    val mg=t("мг","mg")
    val kg=t("кг","kg")
    val hour=t("год","h")
    val min=t("хв","min")
    val a=values[0]
    return when(id){
        "spine" -> {
            val b=values[1]
            if(b>=a) return stop(t("Систолічний АТ має перевищувати діастолічний. Повторіть вимірювання.",
                "Systolic BP must exceed diastolic BP. Repeat the measurement."))
            ArticleAnswer("MAP ≈ "+f((a+2*b)/3,1)+" "+t("мм рт. ст.","mmHg"),
                "("+f(a)+" + 2 × "+f(b)+") ÷ 3\n"+t("За гострої травми спинного мозку узгодьте мету з реаніматологом. Саме число не визначає дозу вазопресора.",
                "Agree the goal for acute cord injury with critical care. MAP alone cannot determine vasopressor dose."))
        }
        "glucose" -> {
            val g=t("г","g")
            val volume=25*100/a
            val warning=when(a.toInt()){
                10 -> t("Врахуйте весь об’єм у балансі рідини.","Include this entire volume in the fluid balance.")
                20 -> t("У 100 мл цього розчину лише 20 г.","A 100 mL bottle provides only 20 g.")
                else -> t("Високий ризик ушкодження при екстравазації.","High risk of tissue injury with extravasation.")
            }
            ArticleAnswer(t("Глюкоза ","Glucose ")+f(a)+"% · "+f(volume)+" $ml\n"+f(a)+" $g / 100 $ml × "+f(volume)+" $ml = 25 $g",
                warning+" "+t("Звірте венозний доступ і швидкість за місцевим протоколом. Дозу інсуліну перевірте вдвох. Контролюйте глікемію й калій за окремими графіками.",
                "Verify access and infusion rate against the local protocol. Double-check the insulin dose independently. Monitor glucose and potassium on separate schedules."))
        }
        "crush" -> {
            val rate=values[1]*60/values[2]
            val high=minOf(3*a,300.0)
            val feedback=when {
                rate==0.0 -> t("Сечі немає. Негайно перевірте катетер, перфузію й перевантаження рідиною. Не нарощуйте інфузію наосліп.",
                  "No urine collected. Immediately check the catheter, perfusion and fluid overload. Avoid blind fluid escalation.")
                rate<a -> t("Нижче орієнтира. Переоцініть перфузію та баланс рідини.","Below target. Reassess perfusion and fluid balance.")
                rate>high -> t("Вище орієнтира. Перевірте баланс і втрати електролітів.","Above target. Review fluid balance and electrolyte losses.")
                else -> t("У цільовому діапазоні. Продовжуйте серійний контроль.","Within target. Continue serial assessment.")
            }
            ArticleAnswer("≈ "+f(rate)+" $ml/$hour · "+f(rate/a)+" $ml/$kg/$hour",
                t("Цільовий діурез ","Urine target ")+f(a)+"–"+f(high)+" $ml/$hour. "+
                t("Швидкість інфузії визначайте окремо.","Set the IV fluid rate separately.")+"\n"+feedback,
                band=OutputBand(a,high,rate))
        }
        "polytrauma" -> ArticleAnswer(f(a/8,3)+" $ml/$hour · 125 $mg/$hour",
            f(a)+" $ml ÷ 8 $hour\n"+t("Лише в/в. Не повторюйте навантажувальну дозу. Перевірте налаштування помпи вдвох.",
              "IV only. Do not repeat the loading dose. Cross-check pump settings with a colleague."))
        "last" -> {
            val bolus=if(a<=70) f(1.5*a,3) else "≈100"
            val infusion=if(a<=70) f(a*0.25,4)+" $ml/$min · "+f(a*15)+" $ml/$hour" else "≈250 $ml / 15–20 $min"
            ArticleAnswer(t("Болюс в/в ","IV bolus ")+bolus+" $ml / 2–3 $min\n"+t("Далі ","Then ")+infusion,
                t("Загальна межа для всіх болюсів та інфузії ","Total limit for all boluses and infusion ")+f(12*a)+" $ml (12 $ml/$kg).\n"+
                t("За стійкої нестабільности дійте за алгоритмом ASRA. Ведіть облік введеного об’єму.",
                  "For persistent instability follow the ASRA algorithm. Track every volume given."))
        }
        "hip-adult","hip-child" -> {
            val adult=id=="hip-adult"
            val weight=values[1]
            val volume=if(adult) minOf(40.0,values[2]*0.5) else when {
                weight<20 -> 12.0
                weight<25 -> 14.0
                weight<30 -> 16.0
                weight<40 -> 19.0
                weight<50 -> 22.0
                weight<60 -> 25.0
                else -> 30.0
            }
            val strength=if(adult) 2.5 else 2.0
            if(adult && volume*strength>minOf(weight,values[2])*2) return stop(t(
                "Схема перевищує 2 мг/кг за меншою масою. Зупиніться й узгодьте інший план.",
                "The regimen exceeds 2 mg/kg at the lower weight. Stop and agree an alternative plan."))
            val label=if(adult) t("Бупівакаїн 0,25%","Bupivacaine 0.25%") else t("Ропівакаїн 0,2%","Ropivacaine 0.2%")
            ArticleAnswer("$label\n"+f(volume,3)+" $ml × "+f(strength)+" $mg/$ml = "+f(volume*strength,4)+" $mg",
                if(adult)t("Одноразово під fascia iliaca. Оцініть ефект через 30 хв. Моніторинг ≥1 год. Не повторюйте.",
                  "Single fascia iliaca block. Assess at 30 min. Monitor ≥1 h. Do not repeat.")
                else t("Об’єм препарату до додавання 1–3 мл 0,9% NaCl. Кардіомоніторинг ≥30 хв. Повторно перевірте нейроваскулярний статус.",
                  "Drug volume before adding 1–3 mL of 0.9% saline. Cardiac monitoring ≥30 min. Reassess neurovascular status."))
        }
        else -> {
            val muscle=id.endsWith("-im")
            val per=when(id) {
                "adult-im","child-im" -> 4.0
                "adult-iv" -> 1.0
                "child-iv","pain" -> values[2]
                else -> error("Unknown indication")
            }
            val dose=values[1]*per
            val strength=values.last()
            val volume=dose/strength
            val time=when(id) {
                "pain" -> t("Об’єм для приготування інфузії за 15 хв. Не вводьте болюсно.","Volume to draw up for infusion over 15 min. No IV push.")
                "adult-iv" -> t("Вводити за ≥60 с.","Administer over ≥60 s.")
                "child-iv" -> t("Вводити за 1–2 хв.","Administer over 1–2 min.")
                else -> t("Перевірте об’єм на одне місце. Не додавайте в/в дозу.","Check volume per site. Do not add an IV dose.")
            }
            val result=f(values[1])+" $kg × "+f(per)+" $mg/$kg = "+f(dose,4)+" $mg"
            val micro=(volume*100).roundToInt()
            val display=if(micro<10 || kotlin.math.abs(volume*100-micro)>0.000001)
                t("Об’єм не можна надійно відобразити з точністю до 0,01 мл. Звірте розведення та шприц за протоколом.",
                  "Volume requires greater precision or dilution. Verify preparation and syringe against protocol.")
            else f(dose,4)+" $mg ÷ "+f(strength)+" $mg/$ml = "+f(volume)+" $ml"
            ArticleAnswer(t("Кетамін","Ketamine")+" · "+form.title+"\n"+result+"\n"+display,
                time+" "+t("Звірте дозу й час. Не використовуйте цей розрахунок для повторного введення.",
                  "Cross-check dose and time. Do not use this calculation to redose."))
        }
    }
}

internal data class TimeBand(val route:String,val low:Int,val high:Int,val label:String)
internal data class TimeChart(val title:String,val limit:Int,val rows:List<TimeBand>)

internal fun sedationCharts(uk:Boolean): List<TimeChart> {
    val iv=if(uk)"в/в" else "IV"
    val im=if(uk)"в/м" else "IM"
    val min=if(uk)"хв" else "min"
    return listOf(
        TimeChart(if(uk)"Початок дії · 0–5 хв" else "Onset · 0–5 min",5,
            listOf(TimeBand(iv,1,1,"≈1 $min"),TimeBand(im,3,4,"3–4 $min"))),
        TimeChart(if(uk)"Тривалість седації · 0–35 хв" else "Effective sedation · 0–35 min",35,
            listOf(TimeBand(iv,10,20,"10–20 $min"),TimeBand(im,15,30,"15–30 $min")))
    )
}

// Match the English section key in both locales. A mismatched heading must
// never silently place a medication calculator on a different section.
internal fun guideCalculation(article:String,section:String):String? = when(article.removePrefix("article:") to section) {
    "spine" to "Mean arterial pressure targets" -> "spine"
    "crush" to "Intracellular potassium shift and hypoglycaemia prevention" -> "glucose"
    "crush" to "Urine output targets and fluid titration" -> "crush"
    "polytrauma" to "Tranexamic acid in major trauma" -> "polytrauma"
    else -> null
}

internal fun txaPhases(uk:Boolean) = if(uk) listOf(
    "Навантаження · 1 г в/в за 10 хв",
    "Підтримувальна інфузія · 1 г в/в за 8 год"
) else listOf(
    "Loading · 1 g IV over 10 min",
    "Maintenance · 1 g IV over 8 h"
)
