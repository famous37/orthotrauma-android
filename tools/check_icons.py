import pathlib
import xml.etree.ElementTree as ET

root = pathlib.Path("app/src/main/res/drawable")
ns = "{http://schemas.android.com/apk/res/android}"
files = sorted(p for p in root.glob("*.xml") if p.name.startswith(("ic_", "nav_")) and p.name != "ic_launcher.xml")
selected = {f"nav_selected_{name}" for name in ("home","web","saved","calc","meds")}
assert {p.stem for p in files if p.stem.startswith("nav_selected_")} == selected
assert len(files) == 73 + len(selected), f"Expected 73 outlines and five selected icons, found {len(files)}"
assert {"ic_sun", "ic_moon", "ic_top", "ic_pin", "ic_copy", "ic_compare"} <= {p.stem for p in files}
assert len([p for p in files if p.name.startswith("nav_bottom_")]) == 6
for file in files:
    tree = ET.parse(file).getroot()
    assert tree.tag == "vector", file
    for key, value in {"width":"24dp","height":"24dp","viewportWidth":"24","viewportHeight":"24"}.items():
        assert tree.get(ns + key) == value, (file, key)
    assert len(tree) > 0, file
    for path in tree:
        assert path.tag == "path", file
        if file.stem in selected:
            assert path.get(ns+"strokeColor") is None, file
            paint = {"fillColor":"#FFFFFFFF"}
        else:
            paint = {"fillColor":"#00000000","strokeColor":"#FFFFFFFF","strokeWidth":"1.8","strokeLineCap":"round","strokeLineJoin":"round"}
        for key, value in paint.items():
            assert path.get(ns + key) == value, (file, key)
        assert path.get(ns + "pathData"), file
for key in ["home","web","saved","settings","calc"]:
    assert (root/f"nav_bottom_{key}.xml").read_bytes() == (root/f"nav_{key}.xml").read_bytes()
print(f"Verified {len(files)} shared icons including five solid tab states.")
