from pathlib import Path
import shutil, json, hashlib
from PIL import Image
from radiology import offline_atlas
from connections import catalogue
from dictionaries import dictionaries
from guide_art import guide_art, study_art, ui_icons, procedure_art
root=Path("..")
src=root/"app/src/main/res"
out=Path("dist")
if out.exists(): shutil.rmtree(out)
shutil.copytree("site",out)
# A fresh route remains reachable on devices still running the 1.3.0 worker.
(out/"info").mkdir()
shutil.copyfile(out/"about/index.html",out/"info/index.html")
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
icons=ui_icons(src/"drawable")
library=json.loads((root/"app/src/main/assets/library.json").read_text(encoding="utf-8"))
atlas=json.loads((root/"app/src/main/assets/atlas.json").read_text(encoding="utf-8"))
shortcuts=json.loads((root/"app/src/main/assets/shortcuts.json").read_text(encoding="utf-8"))
assert set(shortcuts)=={a["id"] for a in library["articles"]}
destinations={"exam",*library["tools"],*("atlas:"+a["id"] for a in atlas["systems"])}
assert all(ids and set(ids)<=destinations and len(ids)==len(set(ids)) for ids in shortcuts.values())
def study_sizes():
    sizes = {}
    for path in (src/"drawable-nodpi").glob("study_*.webp"):
        with Image.open(path) as study:
            sizes[path.stem] = study.size
    return sizes

def compact(value):
    return json.dumps(value,ensure_ascii=False,separators=(",",":"))
(out/"library.js").write_text(
    "globalThis.orthoDutyLists="+compact(json.loads((root/"app/src/main/assets/duty_checklists.json").read_text(encoding="utf-8")))+";\n"+
    Path("duty.js").read_text(encoding="utf-8")+"\n"+
    "globalThis.orthoLibrary="+compact(library)+";\n"+
    "globalThis.orthoReviews="+compact(json.loads((root/"app/src/main/assets/review.json").read_text(encoding="utf-8")))+";\n"+
    "globalThis.orthoChanges="+compact(json.loads((root/"app/src/main/assets/changes.json").read_text(encoding="utf-8")))+";\n"+
    "globalThis.orthoConnections="+compact(catalogue())+";\n"+
    "globalThis.orthoDictionaries="+compact(dictionaries())+";\n"+
    "globalThis.orthoSearchTerms="+compact(json.loads((root/"app/src/main/assets/search_terms.json").read_text(encoding="utf-8")))+";\n"+
    Path("search_assist.js").read_text(encoding="utf-8")+"\n"+
    "globalThis.orthoShortcuts="+compact(shortcuts)+";\n"+
    "globalThis.orthoAtlas="+compact(atlas)+";\n"+
    "globalThis.orthoIcons="+compact(icons)+";\n"+
    "globalThis.orthoStudySizes="+compact(study_sizes())+";\n"+
    "globalThis.orthoStudies="+compact(study_art(src/"drawable-nodpi"))+";\n"+
    "globalThis.orthoProcedures="+compact(procedure_art(src/"drawable"))+";\n"+
    "globalThis.orthoFigures="+compact(guide_art(src/"drawable"))+";\n", encoding="utf-8"
)
shutil.copyfile(root/"PRIVACY_POLICY.md",out/"privacy.txt")
# The clinical reader is shared with the sandboxed Android asset origin.
meds=root/'app/src/main/assets/meds'
with (out/'library.js').open('a',encoding='utf-8') as js:
    js.write(offline_atlas(root/"app/src/main/assets/radiology"))
    for f in ['catalog.js','math.js','tools.js','review.js','case.js','reader.js']:
        js.write('\n'+(meds/f).read_text(encoding='utf-8')+'\n')
with (out/'style.css').open('a',encoding='utf-8') as css:
    css.write('\n'+(meds/'rx.css').read_text(encoding='utf-8'))
notes=root/'app/src/main/assets/notes'
with (out/'library.js').open('a',encoding='utf-8') as js:
    for f in ['templates.js','docx.js','font.js','pdf.js','notes.js']:
        js.write('\n'+(notes/f).read_text(encoding='utf-8')+'\n')
with (out/'style.css').open('a',encoding='utf-8') as css:
    css.write('\n'+(notes/'notes.css').read_text(encoding='utf-8'))
learning=root/'app/src/main/assets/learning'
with (out/'library.js').open('a',encoding='utf-8') as js:
    js.write('\nglobalThis.orthoTopics='+compact(json.loads((learning/'topics.json').read_text(encoding='utf-8')))+';\n')
    for f in ('model.js','view.js'):
        js.write((learning/f).read_text(encoding='utf-8')+'\n')
with (out/'style.css').open('a',encoding='utf-8') as css:
    css.write('\n'+(learning/'style.css').read_text(encoding='utf-8'))
h=hashlib.sha256()
for p in sorted(out.rglob("*")):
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
assert scripts==["clinical.js","library.js","voice.js","app.js"], scripts
inline=[]
for file in scripts:
    page=page.replace(f'<script defer src="{file}"></script>','')
    code=(out/file).read_text(encoding="utf-8")
    code=re.sub(r'</script',lambda m: '<'+chr(92)+'/script',code,flags=re.I)
    inline.append('<script>'+code+'</script>')
page=page.replace('</body>', '\n'.join(inline)+'</body>')
Path("OrthoTrauma-1.4.0-offline.html").write_text(page, encoding='utf-8')
