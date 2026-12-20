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

# Translation checks also cover the media captions. Numeric agreement alone cannot
# detect two translations that both contain the same wrong dose.
media_pairs = 0
for article in articles:
    labels = []
    for section in article["sections"]:
        if figure := section.get("figure"):
            labels.extend([figure["title"], figure["alt"], *figure["legend"]])
    for study in article.get("studies", []) + ([article["imaging"]] if "imaging" in article else []):
        labels.extend(study[name] for name in ("title", "technique", "findings", "impression", "changes"))
    for pair in labels:
        assert values(pair["uk"]) == values(pair["en"]), (article["id"], pair)
        media_pairs += 1
print(f"PASS clinical values across {media_pairs} bilingual figure and study labels")

# The two columns are independent expected fragments. Test units and adjacent
# dose, route or interval together, including warnings that affect administration.
by_id = {a["id"]: a for a in articles}
regimens = {
    ("open-fracture", 6): [
        ("250 МО внутрішньом’язово одноразово", "250 IU of TIG intramuscularly once"),
        ("окремими шприцами в різні кінцівки", "separate syringes in different limbs"),
    ],
    ("polytrauma", 3): [
        ("≤ 1,5 г/л", "≤ 1.5 g/L"),
        ("3–4 г фібриногену внутрішньовенно", "3–4 g of fibrinogen IV"),
    ],
    ("polytrauma", 4): [
        ("у межах 3 годин від травми", "within 3 hours of injury"),
        ("1 г внутрішньовенно за 10 хвилин", "1 g IV over 10 minutes"),
        ("1 г внутрішньовенно впродовж 8 годин", "1 g IV over 8 hours"),
        ("Інтратекальне й епідуральне введення протипоказані",
         "Intrathecal and epidural administration are contraindicated"),
    ],
    ("crush", 3): [
        ("K⁺ ≥ 6,5 ммоль/л", "K⁺ ≥ 6.5 mmol/L"),
        ("30 мл 10% кальцію глюконату внутрішньовенно за 10 хвилин",
         "30 mL of 10% calcium gluconate IV over 10 minutes"),
        ("Не замінюйте його таким самим об’ємом кальцію хлориду",
         "Never substitute an equal volume of calcium chloride"),
    ],
    ("crush", 4): [
        ("10 одиниць розчинного людського інсуліну", "10 units of soluble regular human insulin"),
        ("25 г глюкози (50 мл 50% розчину)", "25 g of glucose (50 mL of 50% solution)"),
        ("в/в за 15 хвилин у велику вену", "IV over 15 minutes into a large vein"),
        ("сальбутамол 10–20 мг через небулайзер", "nebulised salbutamol 10–20 mg"),
        ("нижча за 7,0 ммоль/л", "below 7.0 mmol/L"),
        ("10% глюкозу по 50 мл/год упродовж 5 годин", "10% glucose at 50 mL/hour for 5 hours"),
    ],
    ("crush", 5): [
        ("1, 2, 4, 6 і 24 години", "1, 2, 4, 6 and 24 hours"),
        ("30, 60, 90, 120, 180, 240, 300 і 360 хвилин", "30, 60, 90, 120, 180, 240, 300 and 360 minutes"),
    ],
    ("septic-joint", 5): [
        ("≥ 40 кг", "≥ 40 kg"),
        ("1000 мг/200 мг внутрішньовенно кожні 8 годин", "1000 mg/200 mg IV every 8 hours"),
        ("≤ 30 мл/хв", "≤ 30 mL/min"),
    ],
    ("nsti", 3): [
        ("4,5 г внутрішньовенно кожні 6 годин", "4.5 g IV every 6 hours"),
        ("600 мг внутрішньовенно кожні 12 годин", "600 mg IV every 12 hours"),
        ("≤ 40 мл/хв", "≤ 40 mL/min"),
        ("лише під контролем артеріального тиску", "only with blood pressure monitoring"),
    ],
    ("nsti", 6): [
        ("4 млн одиниць внутрішньовенно кожні 4 години", "4 million units IV every 4 hours"),
        ("900 мг кожні 8 годин внутрішньовенно", "900 mg IV every 8 hours"),
        ("щонайменше 30 хвилин", "at least 30 minutes"),
    ],
}
for (key, number), checks in regimens.items():
    body = by_id[key]["sections"][number - 1]["body"]
    for check in checks:
        for lang, expected in zip(("uk", "en"), check):
            assert expected in body[lang], (key, number, lang, expected)
print(f"PASS {sum(map(len, regimens.values()))} paired regimen and administration checks in {len(regimens)} sections")

# Risk signs trigger assessment independently, including in the on-call summary.
plateau = by_id["lateral-tibial-plateau"]
for pair in (plateau["onCall"][0], plateau["sections"][0]["body"]):
    assert "біль при пасивному розтягненні або" in pair["uk"]
    assert "pain on passive stretch or" in pair["en"]
primary = by_id["acute-compartment-syndrome"]["decision"][0]
assert "або біль при пасивному розтягненні" in primary["uk"]
assert "or pain on passive stretch" in primary["en"]
print("PASS independent compartment escalation criteria in both guides")
