"""Generate the browser clinical engine from the Android source, not a second formula library."""
from pathlib import Path
import re
src = Path("../app/src/main/java/com/drshlemko/orthotrauma")
out = Path("build/generated/clinical")
out.mkdir(parents=True, exist_ok=True)
for name in ("ClinicalMath", "InfantGrowth", "PediatricBmi", "WhoInfantAge", "WhoInfantLength"):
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
(out/"Catalog.kt").write_text(s + "\n" + Path("bridge.kt.txt").read_text())
