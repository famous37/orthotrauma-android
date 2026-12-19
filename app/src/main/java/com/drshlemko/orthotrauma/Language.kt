package com.drshlemko.orthotrauma

import java.util.Locale

internal fun systemLanguage(code:String)=if(code.substringBefore("-").substringBefore("_").lowercase(Locale.ROOT) == "uk") "uk" else "en"
