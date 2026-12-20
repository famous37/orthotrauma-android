plugins { kotlin("js") version "2.1.21" }
kotlin {
    js(IR) {
        browser { commonWebpackConfig { outputFileName = "clinical.js" } }
        binaries.executable()
    }
    sourceSets { main { kotlin.srcDir("build/generated/clinical") } }
}
val prepareClinical by tasks.registering(Exec::class) {
    workingDir(rootProject.projectDir)
    commandLine("python3", "prepare.py")
    inputs.dir("../app/src/main/java/com/drshlemko/orthotrauma")
    inputs.file("prepare.py")
    inputs.file("bridge.kt.txt")
    inputs.file("procedures.kt.txt")
    outputs.dir("build/generated/clinical")
}
tasks.named("compileKotlinJs") { dependsOn(prepareClinical) }
