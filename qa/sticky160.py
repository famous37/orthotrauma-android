"""Verify the fixed controls in archived Android fixture captures. Requires Pillow."""
from pathlib import Path
from xml.etree import ElementTree as ET
import re
import sys
from PIL import Image


def verify(folder):
    def read(name):
        tree = ET.parse(folder / (name + ".xml"))
        node = tree.find(".//node[@class='android.webkit.WebView']")
        box = tuple(map(int, re.findall(r"-?\d+", node.get("bounds"))))
        return box, Image.open(folder / (name + ".png")).convert("RGB")

    box, before = read("site-library")
    after_box, after = read("site-scrolled")
    assert box == after_box
    left, top, right, bottom = box
    # Sample inside the fixture header/footer, avoiding the edge shadow.
    for y in (top+48, bottom-48):
        x = left+5
        assert before.getpixel((x,y)) == after.getpixel((x,y)) == (218,239,239)
    # Text/gradient in the middle should move while the controls stay put.
    assert any(before.getpixel((left+5,y)) != after.getpixel((left+5,y))
               for y in range(top+250,bottom-250,30))
    print("PASS sticky header, fixed footer and scrolling body", box)


if __name__ == "__main__":
    verify(Path(sys.argv[1]))
