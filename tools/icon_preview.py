"""Generate a contact sheet of actual Android vector paths; run from repo root."""
from pathlib import Path
import xml.etree.ElementTree as ET
from html import escape
ns = "{http://schemas.android.com/apk/res/android}"
files = sorted(p for p in Path("app/src/main/res/drawable").glob("*.xml") if p.name.startswith(("ic_", "nav_")) and p.name != "ic_launcher.xml")
cols, cell_w, cell_h = 6, 152, 96
width, height = cols*cell_w, ((len(files)+cols-1)//cols)*cell_h
out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">', f'<rect width="{width}" height="{height}" fill="#f5f9f8"/>']
for i, f in enumerate(files):
    x,y = (i % cols)*cell_w, (i // cols)*cell_h
    out.append(f'<g transform="translate({x+46},{y+10}) scale(2.5)" fill="none" stroke="#125b53" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">')
    for path in ET.parse(f).getroot():
        out.append(f'<path d="{escape(path.get(ns+"pathData"), quote=True)}"/>')
    out.append('</g>')
    out.append(f'<text x="{x+cell_w/2}" y="{y+84}" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#142b29">{escape(f.stem)}</text>')
out.append('</svg>')
Path("icon-preview.svg").write_text("\n".join(out), encoding="utf-8")
print("Wrote icon-preview.svg")
