from pathlib import Path
import shutil, json, xml.etree.ElementTree as ET, hashlib
from PIL import Image
root=Path("..")
src=root/"app/src/main/res"
out=Path("dist")
if out.exists(): shutil.rmtree(out)
shutil.copytree("site",out)
bundle=list(Path("build").rglob("clinical.js"))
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
    if tree.tag!="vector": continue
    import html
    w=tree.attrib.get(ns+"viewportWidth","24");h=tree.attrib.get(ns+"viewportHeight","24")
    paths=[]
    for x in tree.findall("path"):
        attrs={"d":x.get(ns+"pathData",""),"fill":"none","stroke":"#142b29","stroke-width":x.get(ns+"strokeWidth","1.8"),"stroke-linecap":x.get(ns+"strokeLineCap","round"),"stroke-linejoin":x.get(ns+"strokeLineJoin","round")}
        if not x.get(ns+"strokeColor"): attrs["fill"]="#142b29";attrs["stroke"]="none"
        paths.append("<path "+" ".join(k+'="'+html.escape(v,quote=True)+'"' for k,v in attrs.items())+"/>")
    icons[p.stem]='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+"".join(paths)+"</svg>"
(out/"icons.json").write_text(json.dumps(icons))
shutil.copyfile(root/"PRIVACY_POLICY.md",out/"privacy.txt")
h=hashlib.sha256()
for p in sorted(out.iterdir()):
    if p.is_file():h.update(p.read_bytes())
p=out/"sw.js";p.write_text(p.read_text().replace("__BUILD__",h.hexdigest()[:16]))
(out/".nojekyll").touch()
