"""Check the case-to-evidence links and bilingual clinical values in both readers' data."""
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
articles = json.loads((ROOT / "app/src/main/assets/library.json").read_text(encoding="utf-8"))["articles"]
cases = set()
citations = 0


def values(text):
    return re.findall(r"(?:[<>≤≥]\s*)?\d+(?:[.:]\d+)?(?:°|%)?", text.replace(",", "."))


for article in articles:
    key = article["id"]
    case = article["case"]
    indices = article["caseEvidence"]
    assert indices and len(indices) == len(set(indices)), key
    for index in indices:
        assert type(index) is int and 0 <= index < len(article["sources"]), (key, index)
        source = article["sources"][index]
        url = urlsplit(source["url"])
        assert url.scheme == "https" and url.hostname and not url.username, (key, source)
        assert source["label"].strip() and source["url"] == source["url"].strip(), (key, source)
        citations += 1
    for lang in ("uk", "en"):
        question = case["question"][lang]
        answer = case["answer"][lang]
        assert question.endswith("?") and answer.strip() and answer != question, (key, lang)
        for text in (question, answer):
            assert bool(re.search("[А-Яа-яІіЇїЄєҐґ]", text)) == (lang == "uk"), (key, lang)
            assert text not in cases, (key, lang, text)
            cases.add(text)
    assert values(case["answer"]["uk"]) == values(case["answer"]["en"]), key
    # The two translations of the distal radius question state the tilt values
    # in the opposite order. Exact order matters for the other case questions.
    left, right = (values(case["question"][lang]) for lang in ("uk", "en"))
    if key == "distal-radius":
        assert left == ["48", "24°", "8°", "2", "3"], left
        assert right == ["48", "8°", "24°", "2", "3"], right
    else:
        assert left == right, (key, left, right)
assert len(cases) == len(articles) * 4
print(f"PASS {len(articles)} bilingual cases, {citations} in-range source links, clinical values and times")
