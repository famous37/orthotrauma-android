"""Audit paired UIAutomator / PNG captures from the Android CI workflows.

Run with extracted artifact directories. Distinguish the five dock tabs from
icons in the content and the separate Back to top shortcut. The selected tab
can be marked selected but not clickable by Compose accessibility.
"""
from collections import Counter
from pathlib import Path
import re
from xml.etree import ElementTree as ET

TABS = (
    ("Home", "Browser", "Saved", "Medications", "Scores and calculators"),
    ("Головна", "Браузер", "Обране", "Медикаменти", "Шкали й калькулятори"),
)
PACKAGE = "com.drshlemko.orthotrauma.internal"


def bounds(node):
    return tuple(map(int, re.findall(r"-?\d+", node.attrib["bounds"])))


def audit(path, density):
    tree = ET.parse(path)
    parents = {child: parent for parent in tree.iter() for child in parent}
    nodes = [n for n in tree.iter("node") if n.get("package") == PACKAGE]
    assert nodes, f"{path}: missing app"
    height = max(bounds(n)[3] for n in nodes)
    tabs = []
    for node in nodes:
        label = node.get("content-desc")
        if not any(label in labels for labels in TABS) or bounds(node)[1] < height * .8:
            continue
        target = parents[node]
        # A list entry can share a dock label. Only inspect the tab group.
        group = parents.get(target)
        if group is None or not any(
            item.get("content-desc") in ("Home", "Головна") for item in group.iter("node")
        ):
            continue
        left, top, right, bottom = bounds(target)
        selected = target.get("selected") == "true"
        assert target.get("enabled") == "true", (path, label)
        assert selected or target.get("clickable") == "true", (path, label)
        assert min(right-left, bottom-top) >= 48*density-1, (path, label, bounds(target))
        tabs.append((left, right, label, selected))
    if not tabs:
        # Gesture captures name each state. Generic device captures also
        # include full-screen dialogs, which intentionally suppress the dock.
        if path.name.startswith(("light-", "dark-")):
            assert path.stem.endswith(("-reading", "-next", "-second-collapse")), path
        return "absent"
    if path.name.startswith(("light-", "dark-")):
        assert not path.stem.endswith(("-reading", "-next", "-second-collapse")), path
    tabs.sort()
    labels = tuple(tab[2] for tab in tabs)
    assert labels in TABS or labels[::-1] in TABS, (path, labels)
    assert all(a[1] <= b[0] for a,b in zip(tabs,tabs[1:])), (path, tabs)
    settings = any(n.get("text") in ("Плавність інтерфейсу","Interface smoothness",
                                      "Налаштування","Settings") for n in nodes)
    selected = sum(tab[3] for tab in tabs)
    assert selected == 1 or (settings and selected == 0), (path, tabs)
    return "selected" if selected else "settings"


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("captures", nargs="+", type=Path)
    parser.add_argument("--density", type=float, default=432/160,
                        help="Pixels per dp in the captured AVD")
    args = parser.parse_args()
    for folder in args.captures:
        captures = sorted(folder.glob("*.png"))
        counts = Counter(audit(p.with_suffix(".xml"), args.density) for p in captures)
        assert counts["selected"], f"{folder}: no selected dock found"
        print(folder, len(captures), dict(counts))
