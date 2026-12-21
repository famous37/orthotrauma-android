"""Replace the Android downloads in v1.3.0 after validating signed build 158."""
from hashlib import sha256
import json
from pathlib import Path
from subprocess import check_output
import sys
from zipfile import ZipFile, ZIP_DEFLATED

TAG = "v1.3.0"
REPO = "famous37/orthotrauma-android"
BASE = f"repos/{REPO}/releases"
OLD = Path("previous")
NEW = Path("replacement")
SUMS = "SHA256SUMS.txt"
APK = "OrthoTrauma-158.apk"
PLAY = "OrthoTrauma-Play-158.aab"
SOURCE = Path("release/1.3.0/release.md")
EXPECTED = {
    "OrthoTrauma-157.apk": 912749141,
    "OrthoTrauma-157.zip": 912749143,
    "OrthoTrauma-Play-157.aab": 912749147,
    "OrthoTrauma-Play-157.zip": 912749148,
    "OrthoTrauma-Play-screenshots.zip": 912749146,
    "OrthoTrauma-Web-1.3.0.zip": 912749234,
    SUMS: 912749247,
}
REPLACE = {name for name in EXPECTED if "157" in name}


def gh(*args):
    return check_output(["gh", *map(str, args)], text=True)


def state():
    data = json.loads(gh("api", f"{BASE}/tags/{TAG}"))
    assert data["id"] == 490447411 and data["tag_name"] == TAG
    assert not (data["draft"] or data["prerelease"] or data.get("immutable"))
    return data["body"].strip(), {a["name"]: a for a in data["assets"]}


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def check_original():
    body, items = state()
    assert body == SOURCE.read_text().strip()
    assert {k: v["id"] for k, v in items.items()} == EXPECTED
    for name, asset in items.items():
        assert asset["digest"] == "sha256:" + digest(OLD / name), name
    return body


def prepare():
    body = check_original()
    NEW.mkdir()
    for name in (APK, PLAY):
        suffix = Path(name).suffix
        src = Path("candidate") / ("OrthoTrauma-1.3.0" + suffix)
        with ZipFile(src) as z:
            assert z.testzip() is None
        (NEW / name).write_bytes(src.read_bytes())
        archive = NEW / Path(name).with_suffix(".zip")
        with ZipFile(archive, "w", ZIP_DEFLATED, compresslevel=9) as z:
            if name == PLAY:
                with ZipFile(OLD / "OrthoTrauma-Play-157.zip") as original:
                    assert original.testzip() is None
                    for item in original.infolist():
                        if not item.filename.endswith(".aab"):
                            z.writestr(item, original.read(item))
            z.write(NEW / name, name)
        with ZipFile(archive) as z:
            assert z.testzip() is None and z.read(name) == src.read_bytes()
            assert [i for i in z.namelist() if i.endswith((".apk", ".aab"))] == [name]
    names = {k.replace("157", "158") for k in EXPECTED} - {SUMS}
    checks = "".join(digest((NEW if (NEW / k).exists() else OLD) / k) + "  " + k + "\n" for k in sorted(names))
    (NEW / SUMS).write_text(checks)
    print(checks)
    body = body.replace("157", "158")
    for heading, line in [
        ("### Що нового", "Виправлено збій, через який застосунок міг закритися під час швидкого прокручування статей."),
        ("### What’s new", "Fixed a crash that could occur when scrolling quickly through articles."),
    ]:
        assert body.count(heading) == 1
        body = body.replace(heading + "\n\n", heading + "\n\n- " + line + "\n", 1)
    source = f"https://github.com/{REPO}/tree/f0c90f22da8b4c5ed8fe10e06c147b0545431c4d"
    body = body.replace("[Усі випуски / All releases]", f"[Код збірки 158 / Build 158 source]({source}) · [Усі випуски / All releases]")
    assert "157" not in body and "Fixed a crash" in body and "Виправлено збій" in body
    assert all("/" + name + ")" in body for name in names | {SUMS})
    Path("notes158.md").write_text(body + "\n")


def rename(asset, name):
    gh("api", "--method", "PATCH", f"{BASE}/assets/{asset}", "-f", "name=" + name)


def publish():
    original = check_original()
    files = [NEW / name.replace("157", "158") for name in sorted(REPLACE)]
    pending = "SHA256SUMS-158.txt"
    (NEW / pending).write_bytes((NEW / SUMS).read_bytes())
    gh("release", "upload", TAG, *files, NEW / pending)
    old_body, assets = state()
    assert old_body == original
    for file in files + [NEW / pending]:
        assert assets[file.name]["digest"] == "sha256:" + digest(file)
    for key, value in EXPECTED.items():
        assert assets[key]["id"] == value
    # Both manifests are retained until the replacement and release notes are verified.
    rename(EXPECTED[SUMS], "SHA256SUMS-157.txt")
    try:
        rename(assets[pending]["id"], SUMS)
    except Exception:
        rename(EXPECTED[SUMS], SUMS)
        raise
    gh("release", "edit", TAG, "--notes-file", "notes158.md")
    body, assets = state()
    assert body == Path("notes158.md").read_text().strip()
    for file in files + [NEW / SUMS]:
        assert assets[file.name]["digest"] == "sha256:" + digest(file)
    for key in sorted(REPLACE | {SUMS}):
        old_name = "SHA256SUMS-157.txt" if key == SUMS else key
        assert assets[old_name]["id"] == EXPECTED[key]
        gh("api", "--method", "DELETE", f"{BASE}/assets/{EXPECTED[key]}")
    body, assets = state()
    assert set(assets) == {k.replace("157", "158") for k in EXPECTED}
    assert body == Path("notes158.md").read_text().strip()
    for name, asset in assets.items():
        if name in EXPECTED and name != SUMS:
            assert asset["id"] == EXPECTED[name]
        print(name, asset["id"], asset["digest"])


if __name__ == "__main__":
    {"prepare": prepare, "publish": publish}[sys.argv[1]]()
