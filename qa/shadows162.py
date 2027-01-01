"""Check unmixed pixels in both edge strips in the 432 dpi emulator fixture."""
import re
import sys
from pathlib import Path
from xml.etree import ElementTree
from PIL import Image
from panels161 import verify


def edges(folder):
    for stem in ("scrolled", "reading"):
        root = ElementTree.parse(folder / (stem + ".xml"))
        bitmap = Image.open(folder / (stem + ".png")).convert("RGB")

        def bounds(label):
            node = root.find(f'.//node[@text="{label}"]')
            return list(map(int, re.findall(r"-?\d+", node.get("bounds"))))

        # The sticky elements extend 10 CSS px (27 physical px) beyond their
        # buttons. Probe inside the outermost 8 dp affected by the old scrim.
        rows = [bounds("Search books")[1] - 20, bounds("Chart")[3] + 20]
        samples = [bitmap.getpixel((5, y)) for y in rows]
        print(folder, stem, rows, samples)
        assert samples == [(181, 225, 224)] * 2, "Edge tint is still present"


if __name__ == "__main__":
    for path in sys.argv[1:]:
        edges(Path(path))
        verify(Path(path))
