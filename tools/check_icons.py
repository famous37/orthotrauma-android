import pathlib
import xml.etree.ElementTree as ET

root = pathlib.Path("app/src/main/res/drawable")
ns = "{http://schemas.android.com/apk/res/android}"
files = sorted(p for p in root.glob("*.xml") if p.name.startswith(("ic_", "nav_")) and p.name != "ic_launcher.xml")
assert len(files) == 48, f"Expected 48 functional icons, found {len(files)}"
for file in files:
    tree = ET.parse(file).getroot()
    assert tree.tag == "vector", file
    for key, value in {"width":"24dp","height":"24dp","viewportWidth":"24","viewportHeight":"24"}.items():
        assert tree.get(ns + key) == value, (file, key)
    assert len(tree) > 0, file
    for path in tree:
        assert path.tag == "path", file
        for key, value in {"fillColor":"#00000000","strokeColor":"#FFFFFFFF","strokeWidth":"1.8","strokeLineCap":"round","strokeLineJoin":"round"}.items():
            assert path.get(ns + key) == value, (file, key)
        assert path.get(ns + "pathData"), file
print(f"Verified {len(files)} uniform outline icons.")
