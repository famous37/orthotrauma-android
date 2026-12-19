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
