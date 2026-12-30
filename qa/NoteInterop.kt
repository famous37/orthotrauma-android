package com.drshlemko.orthotrauma
import java.io.File
import java.util.Base64
fun main() {
    val home = File("app/src/main/assets/notes")
    val entry = NoteExport.entry("uk","dark",100)
    val files = home.listFiles()!!.filter{it.isFile}
    check(files.size==8)
    for(asset in files){
        val main = asset.name == "index.html"
        val url = if (main) entry else NoteExport.ORIGIN+"/assets/notes/"+asset.name
        check(NoteExport.resource(entry,url,"GET",main)?.first == asset.name)
    }
    var filesChecked=0
    generateSequence(::readLine).forEach {
        val (format,content) = it.split(':',limit=2)
        val expected = Base64.getDecoder().decode(content)
        val type = NoteFormat.entries.single { it.suffix == format }
        check(NoteExport.decode(type,content,false)?.contentEquals(expected)==true)
        if(type==NoteFormat.TEXT)check(NoteExport.decode(type,content,true)?.contentEquals(expected)==true)
        filesChecked++
    }
    check(filesChecked==48)
    println("PASS: all 8 bundled Android resources, 48 original exports, 16 clipboard payloads")
}
