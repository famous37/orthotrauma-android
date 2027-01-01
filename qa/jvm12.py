"""Run portable JVM unit tests using local Kotlin compiler and JUnit jars. No Gradle or APK."""
import os
from pathlib import Path
import re
import subprocess
import tempfile

project = Path(__file__).resolve().parents[1]
package = 'com.drshlemko.orthotrauma'
base = Path('java', *package.split('.'))
main = project/'app/src/main'/base
tests = project/'app/src/test'/base
libs = Path(os.environ['KOTLIN_COMPILER_DIR']).resolve()
classpath = os.pathsep.join(str(p) for p in sorted(libs.glob('*.jar')))
if not classpath:
    raise SystemExit('KOTLIN_COMPILER_DIR must contain kotlin-compiler-embeddable, its dependencies, JUnit and Hamcrest.')

def read(p):
    return p.read_text(encoding='utf-8')

def portable(folder, skip):
    for file in sorted(folder.glob('*.kt')):
        if file.stem not in skip and not re.search(r'^import androidx?\.',read(file),re.M):
            yield str(file)

def section(file, start, end):
    text = read(main/(file+'.kt'))
    first = text.index(start)
    return text[first:text.index(end,first)]

# Include unmodified declarations from mixed UI / model files. Missing anchors
# must fail the run instead of silently dropping a test or using a copied formula.
segments = [
    ('BrowserClearance','private val ownHosts','/** One document-start'),
    ('QuickAccess','internal const val RecentLimit','// Only catalogue IDs'),
    ('QuickAccess','internal fun scoreText','@Composable'),
    ('LibraryScreen','internal data class LibraryText','internal data class GuidePlate'),
    ('AtlasScreen','internal data class AtlasStep','internal fun parseAtlas'),
    ('ClinicalCalculators','private data class L(', 'private fun groupIcon('),
    ('ClinicalCalculators','internal fun clinicalToolList','@OptIn'),
    ('ClinicalCalculators','private val aisLabels=', '@Composable private fun CalculatorIntro('),
    ('Updates','internal fun assetVersion','internal suspend fun findUpdate'),
]
sources = list(portable(main, {'CatalogSearch','Groups','GuideDirectory','Ketamine','Updates'}))
excluded = {'CatalogSearch','Clinical11','DutySession','GuideDirectory','ProcedureSafety','ReferenceData','SavedDirectory'}
suites = list(portable(tests,{name+'Test' for name in excluded}))
print('Portable JVM suites:', len(suites), 'of', len(list(tests.glob('*.kt'))), flush=True)
with tempfile.TemporaryDirectory() as temp:
    model, fold, output = [Path(temp)/name for name in ('Portable.kt','Fold.kt','tests.jar')]
    model.write_text('package '+package+'\nimport java.util.Locale\n' +
                     '\n'.join(section(*s) for s in segments),encoding='utf-8')
    fold.write_text(section('CatalogSearch','package '+package,'internal class CatalogSearch'),encoding='utf-8')
    subprocess.run(['java','-Xmx1700m','-cp',classpath,'org.jetbrains.kotlin.cli.jvm.K2JVMCompiler',
                    '-no-stdlib','-no-reflect','-classpath',classpath,str(model),str(fold),
                    *sources,*suites,'-d',str(output)],check=True)
    subprocess.run(['java','-cp',str(output)+os.pathsep+classpath,'org.junit.runner.JUnitCore',
                    *(package+'.'+Path(p).stem for p in suites)],check=True)
