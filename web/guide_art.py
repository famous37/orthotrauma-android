"""Use Android's flat, opaque vector paths for the inline article plates."""
from xml.etree import ElementTree as ET
from pathlib import Path
import re

def guide_art(directory):
    art={}
    for p in sorted(Path(directory).glob('guide_*.xml')):
        v=ET.parse(p).getroot()
        ns='{http://schemas.android.com/apk/res/android}'
        w,h=(int(v.attrib[ns+k]) for k in ('viewportWidth','viewportHeight'))
        svg=ET.Element('svg',xmlns='http://www.w3.org/2000/svg',viewBox=f'0 0 {w} {h}',width=str(w),height=str(h))
        for path in v:
            assert path.tag=='path'
            d=path.attrib[ns+'pathData']
            assert re.fullmatch(r'[MmHhVvLlZzQqCcTtSsAa0-9., -]+',d)
            fill=path.attrib[ns+'fillColor']
            attrs={'d':d,'fill':'none' if fill=='#00000000' else fill}
            for a,k in [('strokeColor','stroke'),('strokeWidth','stroke-width'),('strokeLineCap','stroke-linecap'),('strokeLineJoin','stroke-linejoin')]:
                if ns+a in path.attrib:attrs[k]=path.attrib[ns+a]
            ET.SubElement(svg,'path',attrs)
        art[p.stem]=ET.tostring(svg,encoding='unicode')
    return art


def study_art(directory):
    """Keep the selected teaching copies inside the existing offline library."""
    from base64 import b64encode
    return {p.stem: "data:image/webp;base64," + b64encode(p.read_bytes()).decode("ascii")
            for p in sorted(Path(directory).glob("study_*.webp"))}


def ui_icons(directory):
    """Convert the shared Android vectors into monochrome masks."""
    ns="{http://schemas.android.com/apk/res/android}"
    icons={}
    for p in Path(directory).glob("*.xml"):
        tree=ET.parse(p).getroot()
        if tree.tag!="vector" or p.stem.startswith(("guide_","block_","tq_")): continue
        import html
        w=tree.attrib.get(ns+"viewportWidth","24");h=tree.attrib.get(ns+"viewportHeight","24")
        paths=[]
        for x in tree.findall("path"):
            attrs={"d":x.get(ns+"pathData",""),"fill":"none","stroke":"#142b29","stroke-width":x.get(ns+"strokeWidth","1.8"),"stroke-linecap":x.get(ns+"strokeLineCap","round"),"stroke-linejoin":x.get(ns+"strokeLineJoin","round")}
            if not x.get(ns+"strokeColor"): attrs["fill"]="#142b29";attrs["stroke"]="none"
            paths.append("<path "+" ".join(k+'="'+html.escape(v,quote=True)+'"' for k,v in attrs.items())+"/>")
        icons[p.stem]='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+"".join(paths)+"</svg>"
    return icons


def procedure_art(directory):
    """Transcribe the procedural plates, including the reflected ulnar group."""
    ns = '{http://schemas.android.com/apk/res/android}'
    attrs = {'pathData':'d', 'fillColor':'fill', 'strokeColor':'stroke',
             'strokeWidth':'stroke-width','strokeLineCap':'stroke-linecap',
             'strokeLineJoin':'stroke-linejoin'}
    def draw(parent, target):
        for node in parent:
            raw = {k.removeprefix(ns):v for k,v in node.attrib.items()}
            if node.tag == 'group':
                assert set(raw) == {'scaleX','pivotX'} and raw['scaleX'] == '-1'
                offset = 2 * int(raw['pivotX'])
                draw(node, ET.SubElement(target, 'g', transform=f'translate({offset} 0) scale(-1 1)'))
                continue
            assert node.tag=='path' and raw.keys() <= attrs.keys()
            shape = {attrs[k]: 'none' if v=='#00000000' else v for k,v in raw.items()}
            shape.setdefault('fill','none')
            ET.SubElement(target,'path',shape)
    art = {}
    for name in ('block_*.xml','tq_*.xml'):
        for file in sorted(Path(directory).glob(name)):
            vector = ET.parse(file).getroot()
            w,h = (int(vector.get(ns+k)) for k in ('viewportWidth','viewportHeight'))
            svg = ET.Element('svg',xmlns='http://www.w3.org/2000/svg',viewBox=f'0 0 {w} {h}',width=str(w),height=str(h))
            draw(vector,svg)
            art[file.stem] = ET.tostring(svg,encoding='unicode')
    assert len(art)==15
    return art
