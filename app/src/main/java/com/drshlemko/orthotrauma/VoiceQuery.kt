package com.drshlemko.orthotrauma

/** A single dictation attempt. A stale result cannot overwrite a more recent search. */
internal class VoiceQuery(private val language: String, private val original: String) {
    val localeTag = if (language == "uk") "uk-UA" else "en-GB"

    fun preview(transcript: String?, currentLanguage: String, currentText: String): String? {
        if (currentLanguage != language || currentText != original) return null
        if (transcript.isNullOrBlank() || transcript.length > 256) return null
        if (transcript.any { !it.isWhitespace() && (it.isISOControl() || it.category == CharCategory.FORMAT) })
            return null
        return transcript.trim().replace(Regex("[\\s\\p{Z}]+"), " ")
    }
}
