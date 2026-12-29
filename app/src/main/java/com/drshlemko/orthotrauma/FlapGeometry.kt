package com.drshlemko.orthotrauma

/**
 * Prosthetics Research Study / University of Washington teaching methods only.
 * Integer half-millimetres preserve D/2 for odd millimetre measurements.
 * The guard on input is a data-entry safeguard, not a clinical eligibility threshold.
 */
internal object FlapGeometry {
    const val ID = "flap"
    val input = 30..500

    data class Dimension(val uk:String, val en:String, val halfMm:Int, val approximate:Boolean=false) {
        fun name(isUk:Boolean)=if(isUk) uk else en
        fun value(isUk:Boolean):String {
            val mm = (halfMm/2).toString()+if(halfMm%2==1) ".5" else ""
            val cm = (halfMm/20).toString()+if(halfMm%20==0) "" else "."+((halfMm%20)*5).toString().padStart(2,'0').trimEnd('0')
            val prefix = if(approximate) "≈ " else ""
            return prefix + if(isUk) "$mm мм · $cm см".replace('.',',') else "$mm mm · $cm cm"
        }
    }

    fun dimensions(method:String,d:Int):List<Dimension> {
        require(d in input)
        val diameter = Dimension("Діяметр D","Diameter D",2*d)
        return when(method){
            "tt" -> listOf(diameter,
                Dimension("Передній розріз · D/2","Anterior incision · D/2",d,true),
                Dimension("Бічні продовження · D + 1 см","Side extensions · D + 1 cm",2*d+20))
            "tf" -> listOf(diameter,
                Dimension("Передній клапоть · D/2 + 1 см","Anterior flap · D/2 + 1 cm",d+20),
                Dimension("Задній клапоть · D/2 + 1 см","Posterior flap · D/2 + 1 cm",d+20))
            else -> error("Unknown UW flap design")
        }
    }

    // Changing the design invalidates the old level and all measurements.
    // Editing the diameter always requires a new confirmation of its origin.
    fun edit(v:List<String>,index:Int,value:String):List<String> {
        require(v.size==3 && index in v.indices)
        return v.mapIndexed { i,old ->
            when {
                i==index -> value
                v[index]!=value && i>index -> ""
                else -> old
            }
        }
    }

    val form = Assessment(ID,"TT / TF","Розмітка клаптів · ампутація","Amputation flap measurements",
        listOf(
            AssessmentField("Рівень і методика UW","Level and UW technique",listOf(
                AssessmentOption("tt","Гомілка · довгий задній клапоть","Transtibial · long posterior flap"),
                AssessmentOption("tf","Стегно · рівні передній і задній клапті","Transfemoral · equal anterior and posterior flaps")
            )),
            AssessmentField("Діяметр кінцівки D, мм","Limb diameter D, mm", emptyList(),input),
            AssessmentField("У дорослого обрано рівень остеотомії та безпосередньо виміряно діяметр кінцівки на цьому рівні? Для гомілки потрібен передньозадній розмір.",
                "Adult with a selected osteotomy level and a direct limb diameter measurement at that level? Use the anteroposterior dimension for the lower leg.",listOf(
                    AssessmentOption("y","Так, перевірено рівень, діяметр та одиниці","Yes, level, diameter and units verified"),
                    AssessmentOption("n","Маю лише обвід або інший вимір","Only circumference or a different measurement available"),
                    AssessmentOption("u","Потрібно уточнити","Needs verification")
                ))
        ),
        "Дві методики Університету Вашинґтону (UW). Виміряйте всю кінцівку на рівні заплянованого перепилу кістки. Обвід, діяметр самої кістки й розмір на іншому рівні непридатні.",
        "Two University of Washington (UW) techniques. Measure across the whole limb at the planned bone cut. Do not substitute circumference, bone diameter or a measurement at another level.",
        "Гомілка, D = 12 см. Передній розріз приблизно на 6 см дистальніше перепилу. Кожне бічне продовження 13 см від свого повороту. Стегно, D = 16 см. Кожен із двох рівних клаптів має довжину 9 см.",
        "Leg, D = 12 cm. Anterior incision about 6 cm distal to the cut. Each side extension runs 13 cm from its own turn. Thigh, D = 16 cm. Each equal flap measures 9 cm.",
        "Розміри орієнтовні. Рівень ампутації й придатність клаптя залежать від кровопостачання та життєздатности тканин. Після формування кукси перевірте вкриття кістки й зведення країв без натягу.",
        "Estimates only. Level and flap suitability depend on perfusion and tissue viability. Check bone coverage and tension-free closure after shaping the residual limb.",
        listOf(
            "UW · TT · Skin and flaps" to "https://orthop.washington.edu/sites/default/files/files/tprintSkinFlapsText.pdf",
            "UW · TF · Equal flaps" to "https://orthop.washington.edu/sites/default/files/files/AK1printskifl.pdf",
            "UW · TF · Level selection" to "https://orthop.washington.edu/sites/default/files/files/Transfemoral%20Above%20Knee%20Amputation.pdf"
        )
    ) { v ->
        if(v[2]!="y") AssessmentReport("scope","Уточніть вимір","Verify the measurement",
            "Потрібен прямий вимір на рівні остеотомії. Не виводьте діяметр з обводу кінцівки.",
            "Measure directly at the osteotomy level. Do not infer diameter from circumference.",true)
        else {
            val tt=v[0]=="tt"
            val rows=dimensions(v[0],v[1].toInt())
            val d=rows[0]
            val a=rows[1]
            val b=rows[2]
            AssessmentReport(v[0],
                (if(tt) "TT · бічні продовження по " else "TF · кожен клапоть ")+b.value(true),
                (if(tt) "TT · each side extension " else "TF · each flap ")+b.value(false),
                if(tt) "Гомілка · UW · D = ${d.value(true)}.\nПередній розріз від рівня остеотомії D/2 ${a.value(true)}. Від обох поворотів розрізу окремо відкладіть дистально D + 1 см. Не додавайте ці два виміри."
                else "Стегно · UW · D = ${d.value(true)}.\nВід рівня остеотомії до верхівки кожного переднього й заднього клаптя D/2 + 1 см. Для нерівних клаптів ця формула непридатна.",
                if(tt) "Transtibial · UW · D = ${d.value(false)}.\nAnterior incision D/2 ${a.value(false)} distal to the osteotomy. Measure D + 1 cm distally from each turn of the incision. Do not add these lengths."
                else "Transfemoral · UW · D = ${d.value(false)}.\nMeasure D/2 + 1 cm from the osteotomy to each anterior and posterior apex. This formula does not apply to unequal flaps.")
        }
    }
}
