"""Validate both readers' shared index before shipping any online directions."""
from collections import Counter
from datetime import date
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "app/src/main/assets"
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
BLOG = re.compile(r"https://www\.drshlemko\.com/20[0-9]{2}/(?:0[1-9]|1[0-2])/[a-z0-9_-]+\.html")
READERS = "https://famous37.github.io/"


def require(check, message):
    if not check:
        raise ValueError(message)


def validate(index, guide_ids):
    require(index["schema"] == 1, "Unknown library format")
    date.fromisoformat(index["reviewed"])
    sources = index["sources"]
    require(set(sources) == {item["source"] for item in index["items"]}, "Missing source")
    seen = set()
    urls = set()
    covered = {"website": set(), "book": set()}
    for row in index["items"]:
        key = row["id"]
        require(SLUG.fullmatch(key) and key not in seen, "Duplicate or invalid key " + key)
        seen.add(key)
        source = row["source"]
        for obj in (row, sources[source]):
            for lang in ("uk", "en"):
                require(obj[lang].strip() and obj[lang] == obj[lang].strip(), key + " label")
        groups = row["guides"]
        require(groups and len(groups) == len(set(groups)) and set(groups) <= guide_ids, key + " guide")
        covered["website" if source == "site" else "book"].update(groups)
        targets = row["urls"]
        require("uk" in targets and set(targets) <= {"uk", "en"}, key + " language")
        if source == "site":
            stem = targets["uk"].split("?")[0]
            require(BLOG.fullmatch(stem), key + " post")
            require(set(targets) == {"uk", "en"}, key + " bilingual")
            for lang, url in targets.items():
                require(url == stem + "?lang=" + lang, key + " language")
            for guide, suffix in row.get("anchors", {}).items():
                require(guide in groups and SLUG.fullmatch(suffix), key + " fragment")
        elif source == "pediatric":
            topic = {"paediatric-13m-ii": "61b62fb3f359806c2961",
                     "paediatric-13m-iii-iv": "5f8ea6cba84b43018914", "paediatric-elbow": None}[key]
            for lang in ("uk", "en"):
                path = ("supplement/" + topic + (".uk.html" if lang == "uk" else ".html")
                        if topic else "navigation/" + lang + "/distal-humerus.html#meta")
                require(targets.get(lang) == READERS + "ao-pediatric-reader/" + path, key + " AO Pediatric")
        elif source == "campbell":
            folio = row["printed"]
            require(row.get("page") is None and folio.isdigit() and 1 <= int(folio) <= 5304, key + " folio")
            require(row["chapter"].isdigit() and targets == {
                "uk": READERS + "campbell-ua-reader/ao/#s=" + folio}, key + " Campbell reader")
        elif source == "ao":
            page = row["page"]
            require(type(page) is int and 1 <= page <= 1076, key + " sheet")
            require(row["printed"].isdigit() and 0 < int(row["printed"]) <= page, key + " page")
            require(re.fullmatch(r"[1-9][0-9]*(?:\.[0-9]+)+", row["chapter"]), key + " chapter")
            require(targets == {"uk": READERS + "ao-fracture-reader/#p=" + str(page) + "&r=3"},
                    key + " exact sheet and resume override")
        else:
            raise ValueError("Unknown reader " + source)
        require(source == "site" or "anchors" not in row, key + " unexpected anchors")
        for url in targets.values():
            require(url not in urls, "Duplicate URL " + url)
            urls.add(url)
    for kind, found in covered.items():
        require(found == guide_ids, kind + " coverage " + str(sorted(guide_ids - found)))
    return index


def catalogue(assets=ROOT):
    library = json.loads((assets / "library.json").read_text(encoding="utf-8"))
    data = json.loads((assets / "connections/catalog.json").read_text(encoding="utf-8"))
    return validate(data, {g["id"] for g in library["articles"]})


if __name__ == "__main__":
    print(Counter(row["source"] for row in catalogue()["items"]))
