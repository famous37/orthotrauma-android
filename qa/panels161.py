"""Check archived Android fixture PNGs against their UI Automator bounds. Needs Pillow."""
from pathlib import Path
import re
import sys
from xml.etree import ElementTree
from PIL import Image


def verify(folder):
    def read(stem):
        source = ElementTree.parse(folder / (stem + ".xml"))
        bitmap = Image.open(folder / (stem + ".png")).convert("RGB")
        bounds = {}
        for element in source.iter("node"):
            box = tuple(map(int, re.findall(r"-?\d+", element.get("bounds", ""))))
            if len(box) < 4 or box[2] <= box[0] or box[3] <= box[1]:
                continue
            key = element.get("content-desc") or element.get("text") or element.get("class")
            bounds.setdefault(key, box)
        assert bounds["android.webkit.WebView"] == (0, 0, *bitmap.size)
        return bitmap, bounds

    first, start = read("home")
    hidden, reading = read("scrolled")
    restored, reverse = read("reversed")
    assert first.size == hidden.size == restored.size
    for action in ("Reload", "Full screen", "Actions"):
        assert action not in reading and start[action] == reverse[action], action
    assert "Chapter 1" in start and "Chapter 1" not in reverse
    # A single swipe may leave a sliver of the first card beneath the sticky
    # header. The second swipe must fully advance past it.
    if "Chapter 1" in reading:
        _, further = read("reading")
        assert "Chapter 1" not in further
    assert "Back to top" in reverse
    # On narrow screens Back to top shares the dock and shifts its icons horizontally.
    assert "Browser" not in reading and start["Browser"][1::2] == reverse["Browser"][1::2]
    for shown in (start, reverse):
        assert shown["Перемкнути українською"][3] < shown["Search books"][1]
        assert shown["Chart"][3] < shown["Browser"][1]
        assert reading["Search books"][1] < shown["Search books"][1]
        assert reading["Chart"][3] > shown["Chart"][3]

    # The exposed strip outside the capsule must show the exact HTML background.
    # Between the two icons the underlying page contributes to the surface colour.
    x = (start["Reload"][2] + start["Full screen"][0]) // 2
    y = (start["Reload"][1] + start["Reload"][3]) // 2
    background = first.getpixel((5, y))
    assert background == (224, 245, 244), background
    sample = first.getpixel((x, y))
    dark = sample[0] < 128
    surface, alpha = ((20, 37, 49), .81) if dark else ((255, 255, 255), .84)
    for actual, front, back in zip(sample, surface, background):
        assert abs(actual - (front * alpha + back * (1 - alpha))) <= 2, sample
    # The main document scrolls beneath the dock, including at its left margin.
    y = (start["Browser"][1] + start["Browser"][3]) // 2
    assert first.getpixel((5, y)) != restored.getpixel((5, y))
    assert hidden.getpixel((5, y)) == (181, 225, 224)
    print("PASS", folder, first.size, "dark" if dark else "light", "toolbar", sample,
          "edge-to-edge, exposed margins, safe site buttons and reverse scroll")


if __name__ == "__main__":
    for path in sys.argv[1:]:
        verify(Path(path))
