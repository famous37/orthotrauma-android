"""Generate the browser clinical engine from the Android source, not a second formula library."""
from pathlib import Path
import re
src = Path("../app/src/main/java/com/drshlemko/orthotrauma")
out = Path("build/generated/clinical")
out.mkdir(parents=True, exist_ok=True)
for name in ("ArticleMath", "ClinicalMath", "Triss", "NonunionScore", "Assessment", "FlapGeometry", "JointScores", "SpineTrauma", "RepeatFracture", "InfectionForm", "FractureInfection", "PeriprostheticInfection", "Ebjis", "InfantGrowth", "PediatricBmi", "WhoInfantAge", "WhoInfantLength"):
    s = (src / (name+".kt")).read_text()
    s = s.replace("import java.time.LocalDate", "")
    (out / (name+".kt")).write_text(s)
s = (src/"ClinicalCalculators.kt").read_text()
def section(a,b):
    return s[s.index(a):s.index(b,s.index(a))]
s = ("package com.drshlemko.orthotrauma\n" +
     section("private data class L(", "private fun groupIcon(") +
     section("private val aisLabels=", "@Composable private fun CalculatorIntro("))
s = s.replace("java.time.LocalDate", "LocalDate")
s = s.replace('String.format(Locale.ROOT,"%.2f",n)', 'fixed(n,2)')
s = s.replace('String.format(Locale.ROOT,"%+.2f",n)', 'signed(n)')
assert "Locale." not in s and "@Composable" not in s
(out/"Catalog.kt").write_text(s + "\n" + Path("bridge.kt.txt").read_text().replace("global.orthoClinical=api", "attachProcedures(api)\n    global.orthoClinical=api"))

# Reuse the same clinical definitions and dose calculation on both targets.
# Images have Android resource IDs on device and vector keys in the browser.
blocks = (src / "Blocks.kt").read_text()
anatomy = (src / "Anatomy.kt").read_text()
tq = (src / "Tourniquet.kt").read_text()
shared = "\n".join((
    "package com.drshlemko.orthotrauma\nimport kotlin.math.floor",
    blocks[blocks.index("internal fun lidocaineLeft"):blocks.index("@Composable\nprivate fun DoseCheck")],
    blocks[blocks.index("internal data class Topic"):blocks.index("@OptIn", blocks.index("internal data class Topic"))],
    anatomy[anatomy.index("internal data class BlockPlate"):anatomy.index("@Composable")],
    tq[tq.index("internal data class TourniquetStep"):],
    Path("procedures.kt.txt").read_text(),
))
shared = shared.replace('val image: Int = 0', 'val image: String = ""').replace("val image: Int,", "val image: String,")
shared = re.sub(r"R\.drawable\.((?:block|tq)_\w+)",r'"\1"',shared)
assert 'R.drawable.' not in shared and '@Composable' not in shared
(out / 'Procedures.kt').write_text(shared)
(out / 'Ketamine.kt').write_text((src / 'Ketamine.kt').read_text())
