"""Cross-check an internal Gradle run against the test sources and both lint reports."""
from collections import Counter
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / 'app'
BUILD = APP / 'build'


def check(condition, message):
    if not condition:
        raise ValueError(message)


def unit_tests():
    # Current suite uses unparameterized JUnit 4 tests, one class per Kotlin file.
    expected = Counter()
    for path in (APP / 'src/test').rglob('*.kt'):
        source = path.read_text(encoding='utf-8')
        markers = re.findall(r'@(?:org\.junit\.)?Test\b', source)
        if not markers:
            continue
        methods = re.findall(r'@(?:org\.junit\.)?Test\b(?:\([^)]*\))?\s+(?:public )?fun\s+(\w+|`[^`]+`)\s*\(', source)
        check(len(methods) == len(markers), f'Check JUnit annotations in {path}')
        package = re.search(r'^package\s+([\w.]+)', source, re.M).group(1)
        expected.update((package + '.' + path.stem, name.strip('`')) for name in methods)
    check(expected, 'No tests found in app/src/test')
    executed = Counter()
    reports = BUILD / 'test-results/testDebugUnitTest'
    for path in reports.glob('TEST-*.xml'):
        suite = ET.parse(path).getroot()
        for key in ('skipped', 'failures', 'errors'):
            check(suite.get(key) == '0', f'{key} in {path}')
        cases = suite.findall('testcase')
        check(len(cases) == int(suite.get('tests')), f'Incomplete results in {path}')
        executed.update((case.get('classname'), case.get('name')) for case in cases)
    check(executed == expected, f'Missing {list(expected - executed)[:8]}, unexpected {list(executed - expected)[:8]}')
    print(f'PASS {sum(executed.values())} tests in {len({cls for cls, _ in executed})} classes, no skips')


def manifest_flags():
    ns = '{http://schemas.android.com/apk/res/android}'
    for variant in ('debug', 'release'):
        path = BUILD / 'intermediates/merged_manifest' / variant / f'process{variant.title()}MainManifest/AndroidManifest.xml'
        root = ET.parse(path).getroot()
        sdk = root.find('uses-sdk')
        check((sdk.get(ns+'minSdkVersion'), sdk.get(ns+'targetSdkVersion')) == ('26', '37'), f'Check SDK in {path}')
        debug = root.find('application').get(ns+'debuggable', 'false')
        check(debug == ('true' if variant == 'debug' else 'false'), f'Unexpected debuggable in {path}')
    print('PASS debug/release flags, minSdk 26, targetSdk 37')


def lint():
    for variant in ('debug', 'release'):
        report = BUILD / f'reports/lint-results-{variant}.txt'
        result = report.read_text(encoding='utf-8').strip()
        check(result == 'No issues found.', f'Lint {variant}: {result[:800]}')
        xml = report.with_suffix('.xml')
        if xml.exists():
            findings = ET.parse(xml).getroot()
            check(findings.tag == 'issues' and not findings.findall('issue'), f'Review {xml}')
        print(f'PASS lint {variant}, no issues')


if __name__ == '__main__':
    unit_tests()
    manifest_flags()
    lint()
    packages = [p for p in BUILD.rglob('*') if p.suffix in ('.apk', '.aab') and p.is_file()]
    check(not packages, f'Unexpected packages in app/build: {packages}')
    print('PASS no APK or AAB in app/build')
