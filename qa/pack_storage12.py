"""Exercise the real dictionary transition with simulated disk failures on the JVM.

Uses the same local compiler directory as jvm12.py. This does not test Android I/O.
"""
from pathlib import Path
import os
import subprocess
import tempfile

code = Path(__file__).resolve().parents[1] / 'app/src/main/java/com/drshlemko/orthotrauma'
screen = (code / 'ConnectionsScreen.kt').read_text(encoding='utf-8')
start = screen.index('internal data class DictionaryPack(')
pack = screen[start:screen.index('internal data class ConnectionData(', start)]
start = screen.index('private fun changePack(')
end = '}.getOrNull()'
change = screen[start:screen.index(end, start) + len(end)]
compiler = Path(os.environ['KOTLIN_COMPILER_DIR'])
classpath = os.pathsep.join(str(p.resolve()) for p in sorted(compiler.glob('*.jar')))
if not classpath:
    raise SystemExit('Set KOTLIN_COMPILER_DIR as described in qa/ANDROID-STAGE-12.md')

fixture = """
package com.drshlemko.orthotrauma

private typealias ConnectionData = String
internal typealias LibraryText = String
private class Store(var stamp: String?, val success: Boolean) {
    var commits = 0
    var rollbacks = 0
    fun getString(key: String, fallback: String?): String? {
        check(key == "trauma")
        return stamp ?: fallback
    }
    fun edit() = this
    fun edit(action: Store.() -> Unit) { rollbacks++; action() }
    // Simulate a change to the in-memory value even if commit later fails.
    fun putString(key: String, value: String?) = apply { check(key == "trauma"); stamp = value }
    fun remove(key: String) = putString(key, null)
    fun commit(): Boolean { commits++; return success }
}
private class Context(val store: Store, val valid: Boolean = true) {
    fun packPrefs() = store
    fun readTerms(spec: DictionaryVersion, name: String) { require(valid) }
}
private fun loadConnections(context: Context): ConnectionData = context.store.stamp ?: "empty"
"""

tests = """
fun main() {
    val spec = DictionaryVersion("trauma", 2, 20, "a".repeat(64), 1)
    for (value in listOf(null, spec.stamp, "old")) for (success in listOf(true, false)) {
        val store = Store(value, success)
        val outcome = changePack(Context(store), DictionaryPack(spec, "sample", value, true))
        val next = if (value == spec.stamp) null else spec.stamp
        check(store.stamp == if (success) next else value)
        check(outcome == if (success) next ?: "empty" else null)
        check(store.commits == 1 && store.rollbacks == if (success) 0 else 1)
    }
    val store = Store("old", true)
    check(changePack(Context(store), DictionaryPack(spec, "sample", "stale", true)) == null)
    check(changePack(Context(store, false), DictionaryPack(spec, "sample", "old", false)) == null)
    check(store.commits == 0 && store.stamp == "old")
    println("PASS 8 dictionary state transitions (simulated preferences)")
}
"""

with tempfile.TemporaryDirectory() as tmp:
    source = Path(tmp) / 'Transitions.kt'
    source.write_text('\n'.join([fixture, pack, change, tests]), encoding='utf-8')
    output = Path(tmp) / 'transitions.jar'
    subprocess.run(['java', '-Xmx384m', '-cp', classpath, 'org.jetbrains.kotlin.cli.jvm.K2JVMCompiler',
                    '-no-stdlib', '-no-reflect', '-classpath', classpath, str(source),
                    str(code / 'ConnectionModel.kt'), '-d', str(output)], check=True)
    subprocess.run(['java', '-cp', str(output) + os.pathsep + classpath,
                    'com.drshlemko.orthotrauma.TransitionsKt'], check=True)
