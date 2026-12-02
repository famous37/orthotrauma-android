package com.drshlemko.orthotrauma

import java.util.Locale

internal fun systemLanguage(code:String)=if(code.lowercase(Locale.ROOT) in setOf("uk","en")) "uk" else "en"
