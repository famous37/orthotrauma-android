package com.drshlemko.orthotrauma

import java.io.File

/** Run with qa/connection_assets.py as stdin, no Android runtime or network. */
fun main(args: Array<String>) {
    val folder = File(args.single(), "app/src/main/assets/connections/packs")
    var links = 0
    var packs = 0
    System.`in`.bufferedReader(Charsets.UTF_8).forEachLine { line ->
        val values = line.split('\t')
        when (values.first()) {
            "pack" -> {
                val (id, version, size, digest, count) = values.drop(1)
                val spec = DictionaryVersion(id, version.toInt(), size.toInt(), digest, count.toInt())
                val bytes = File(folder, "$id.json").readBytes()
                check(spec.accepts(bytes)) { id }
                bytes[bytes.lastIndex / 2] = (bytes[bytes.lastIndex / 2].toInt() xor 1).toByte()
                check(!spec.accepts(bytes))
                packs++
            }
            "route" -> {
                val (source, address, lang, anchor, expected) = values.drop(1)
                val target = ConnectionRoutes.resolve(source, address, lang, anchor.ifEmpty { null })
                check(target == expected) { "Expected $expected, got $target" }
                check(BrowserPolicy.embedded(expected) == (source == "site"))
                check(BrowserPolicy.external(expected))
                links++
            }
            else -> error("Unknown asset test")
        }
    }
    check(links == 216 && packs == 3)
    println("PASS JVM · $links bilingual routes, $packs actual packs and $packs corrupted copies")
}
