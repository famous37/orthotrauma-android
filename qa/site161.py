"""Check the actual site menu in Android UI Automator and PNG captures. Needs Pillow."""
from pathlib import Path
import re
import sys
from xml.etree import ElementTree
from PIL import Image


def verify(folder, stem):
    source = ElementTree.parse(folder / (stem + ".xml"))
    bitmap = Image.open(folder / (stem + ".png")).convert("RGB")
    overlays = []
    if stem == "reversed":
        # Reversing direction can finish partway down the page. The returned
        # controls float over moving content. Exclude native icon pixels only.
        for node in source.iter("node"):
            if node.get("content-desc") in {"Back", "OrthoTrauma", "Перемкнути українською",
                                             "Reload", "Full screen", "Add bookmark", "Actions"}:
                overlays.append(tuple(map(int, re.findall(r"-?\d+", node.attrib["bounds"]))))
    for name in ("Home", "Library", "Clinical Topics", "About"):
        link = source.find(f'.//node[@class="android.view.View"][@content-desc="{name}"]')
        assert link is not None, (folder, stem, name, "expected the English home page")
        left, top, right, bottom = map(int, re.findall(r"-?\d+", link.attrib["bounds"]))
        assert 0 < top < bottom < bitmap.height / 2
        # A valid accessibility link can still be painted over by the page.
        # Sample both edges inside its bounds, avoiding corners and the active underline.
        margin = (right - left) // 5
        for y in (top + 3, bottom - 3):
            line = [bitmap.getpixel((x, y)) for x in range(left + margin, right - margin)
                    if not any(x1 <= x < x2 and y1 <= y < y2 for x1, y1, x2, y2 in overlays)]
            assert len(line) > 10, (name, y, "insufficient exposed pixels")
            visible = sum(r < 85 and b > r + 30 and g > r for r, g, b in line)
            assert visible >= len(line) * .85, (folder, stem, name, y, visible, len(line))
    print("PASS", folder, stem, "verified exposed edges of all four links")


if __name__ == "__main__":
    for path in sys.argv[1:]:
        for screen in ("home", "full", "restored", "reversed"):
            verify(Path(path), screen)
