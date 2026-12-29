package com.drshlemko.orthotrauma

import kotlin.math.exp

/**
 * Historical MTOS 1995 (AIS-90) equations for trauma outcome audit.
 * The adult-only entry range is an application policy. The age index in
 * the published regression changes at 55 completed years.
 */
internal object Triss {
    val sources = listOf(
        "Boyd et al. · TRISS (1987)" to "https://pubmed.ncbi.nlm.nih.gov/3106646/",
        "Champion et al. · RTS (1989)" to "https://pubmed.ncbi.nlm.nih.gov/2657085/",
        "Champion et al. · MTOS (1995)" to "https://pubmed.ncbi.nlm.nih.gov/7745669/",
        "Madni et al. · Table 1, MTOS 1995" to
            "https://www.aast.org/static/journal_pdf_6ace68a0-9673-43c9-9f4e-6f107694b119/6ace68a0-9673-43c9-9f4e-6f107694b119.pdf#page=3",
        "Schluter et al. · TRISS revision (2010)" to "https://pubmed.ncbi.nlm.nih.gov/20386271/"
    )

    data class Report(
        val mechanism: String,
        val ageIndex: Int,
        val weightedUnits: Int,
        val linearPredictor: Double,
        val probability: Double // Survival as a fraction, before rounding for display.
    ) {
        val weightedRts: Double get() = weightedUnits / 10000.0
    }

    // Distinct regions contribute their three highest AIS severities.
    // AIS 6 forces 75, which is also possible with three AIS 5 injuries.
    private val possibleIss = buildSet {
        for (a in 1..5) for (b in 0..a) for (c in 0..b) {
            add(ClinicalMath.injury(listOf(a, b, c)))
        }
    }

    fun validIss(iss: Int?): Boolean = iss != null && iss in possibleIss

    /** Inputs are observed on ED arrival. Missing data must remain null. */
    fun calculate(
        age: Int?, mechanism: String?, iss: Int?,
        gcs: Int?, sbp: Int?, rr: Int?
    ): Report? {
        if (age == null || age !in 18..120 || iss == null || !validIss(iss)) return null
        if (gcs == null || gcs !in 3..15 || sbp == null || sbp !in 0..400 ||
            rr == null || rr !in 0..150) return null

        val units = ClinicalMath.revisedTrauma(gcs, sbp, rr).weightedUnits
        val rts = units / 10000.0
        val ageIndex = if (age >= 55) 1 else 0
        val b = when (mechanism) {
            "blunt" -> -0.4499 + 0.8085 * rts - 0.0835 * iss - 1.7430 * ageIndex
            "penetrating" -> -2.5355 + 0.9934 * rts - 0.0651 * iss - 1.1360 * ageIndex
            else -> return null
        }
        return Report(mechanism, ageIndex, units, b, 1.0 / (1.0 + exp(-b)))
    }
}
