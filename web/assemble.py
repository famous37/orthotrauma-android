from pathlib import Path
import shutil, json, xml.etree.ElementTree as ET, hashlib
from PIL import Image
from guide_art import guide_art, study_art
root=Path("..")
src=root/"app/src/main/res"
out=Path("dist")
if out.exists(): shutil.rmtree(out)
shutil.copytree("site",out)
# The webpack task emits a separate copied distribution in some Gradle versions.
bundles=list(Path("build").rglob("clinical.js"))
bundle=[p for p in bundles if p.parent.name == "productionExecutable"] or bundles
if len(bundle)>1 and len({p.read_bytes() for p in bundle})==1:
    bundle=bundle[:1]
assert len(bundle)==1, f"Expected one production bundle, found: {bundle}; JS outputs: {list(Path('build').rglob('*.js'))[:25]}"
print(f"Using webpack bundle: {bundle[0]}")
shutil.copyfile(bundle[0],out/"clinical.js")
brand=src/"drawable-nodpi/brand_tree.png"
shutil.copyfile(brand,out/"brand.png")
im=Image.open(brand).convert("RGBA")
for size in (192,512):
    canvas=Image.new("RGBA",(size,size),(245,249,248,255))
    icon=im.copy();icon.thumbnail((int(size*.76),int(size*.76)),Image.Resampling.LANCZOS)
    canvas.alpha_composite(icon,((size-icon.width)//2,(size-icon.height)//2))
    canvas.save(out/f"icon-{size}.png")
ns="{http://schemas.android.com/apk/res/android}"
icons={}
for p in (src/"drawable").glob("*.xml"):
    tree=ET.parse(p).getroot()
    if tree.tag!="vector" or p.stem.startswith("guide_"): continue
    import html
    w=tree.attrib.get(ns+"viewportWidth","24");h=tree.attrib.get(ns+"viewportHeight","24")
    paths=[]
    for x in tree.findall("path"):
        attrs={"d":x.get(ns+"pathData",""),"fill":"none","stroke":"#142b29","stroke-width":x.get(ns+"strokeWidth","1.8"),"stroke-linecap":x.get(ns+"strokeLineCap","round"),"stroke-linejoin":x.get(ns+"strokeLineJoin","round")}
        if not x.get(ns+"strokeColor"): attrs["fill"]="#142b29";attrs["stroke"]="none"
        paths.append("<path "+" ".join(k+'="'+html.escape(v,quote=True)+'"' for k,v in attrs.items())+"/>")
    icons[p.stem]='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+"".join(paths)+"</svg>"
library=json.loads((root/"app/src/main/assets/library.json").read_text(encoding="utf-8"))
atlas=json.loads((root/"app/src/main/assets/atlas.json").read_text(encoding="utf-8"))
def compact(value):
    return json.dumps(value,ensure_ascii=False,separators=(",",":"))
(out/"library.js").write_text(
    "globalThis.orthoLibrary="+compact(library)+";\n"+
    "globalThis.orthoAtlas="+compact(atlas)+";\n"+
    "globalThis.orthoIcons="+compact(icons)+";\n"+
    "globalThis.orthoStudies="+compact(study_art(src/"drawable-nodpi"))+";\n"+
    "globalThis.orthoFigures="+compact(guide_art(src/"drawable"))+";\n", encoding="utf-8"
)
shutil.copyfile(root/"PRIVACY_POLICY.md",out/"privacy.txt")
h=hashlib.sha256()
for p in sorted(out.iterdir()):
    if p.is_file():h.update(p.read_bytes())
p=out/"sw.js";p.write_text(p.read_text().replace("__BUILD__",h.hexdigest()[:16]))
(out/".nojekyll").touch()

# A portable browser build for clinicians who cannot install a web server.
# Keep all scripts in their original execution order after the document body.
import base64, re
page=(out/"index.html").read_text(encoding="utf-8")
page=re.sub(r'<link[^>]+rel="(?:manifest|icon|apple-touch-icon)"[^>]*>', '', page)
page=page.replace('<link rel="stylesheet" href="style.css">', '<style>'+(out/"style.css").read_text()+'</style>')
page=page.replace('src="brand.png"', 'src="data:image/png;base64,'+base64.b64encode(brand.read_bytes()).decode('ascii')+'"')
scripts=re.findall(r'<script defer src="([^"]+)"></script>',page)
assert scripts==["clinical.js","library.js","app.js"], scripts
inline=[]
for file in scripts:
    page=page.replace(f'<script defer src="{file}"></script>','')
    code=(out/file).read_text(encoding="utf-8")
    code=re.sub(r'</script',lambda m: '<'+chr(92)+'/script',code,flags=re.I)
    inline.append('<script>'+code+'</script>')
page=page.replace('</body>', '\n'.join(inline)+'</body>')
Path("OrthoTrauma-1.3.0-offline.html").write_text(page, encoding='utf-8')
