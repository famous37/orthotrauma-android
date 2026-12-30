"""Run python qa/note_docx.py [--render] to verify the shared offline Word writer.

The optional pagination check uses LibreOffice (soffice) and PyMuPDF. Only
synthetic records are passed to the renderer, in a disposable directory.
"""
import argparse
from io import BytesIO
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from xml.etree import ElementTree as ET
from zipfile import ZIP_STORED, ZipFile

from docx import Document


ROOT = Path(__file__).resolve().parents[1]
WRITER = ROOT / 'app/src/main/assets/notes/docx.js'
NODE = """
const assert=require('node:assert/strict');
require(process.argv[1]);
const report=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
const before=JSON.stringify(report);
const data=OrthoDocx.create(report);
assert.ok(data instanceof Uint8Array);
assert.deepEqual(data,OrthoDocx.create(report));
assert.equal(JSON.stringify(report),before);
assert.throws(()=>OrthoDocx.create({...report,lang:'unsupported'}),TypeError);
assert.throws(()=>OrthoDocx.create({...report,title:null}),TypeError);
process.stdout.write(data);
"""
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
EXPECTED = {'[Content_Types].xml', '_rels/.rels', 'word/_rels/document.xml.rels',
            'word/document.xml', 'word/styles.xml', 'word/header1.xml', 'word/footer1.xml'}


def encode(report):
    raw = json.dumps(report, ensure_ascii=False).encode('utf-8')
    return subprocess.check_output(['node', '-e', NODE, str(WRITER)], input=raw, timeout=20)


def sample(lang):
    # Deliberately include a missing status and a pair of repeated labels.
    uk = lang == 'uk'
    return {
        'lang': lang, 'title': 'Опис знимків' if uk else 'Imaging report',
        'sections': [
            {'title': 'Методика' if uk else 'Technique', 'fields': [
                {'label': 'Ділянка' if uk else 'Site', 'value': 'Ґґ Іі Єє Її ’ → ≤ ± ° µ Я 🎯'},
                {'label': 'Порівняння' if uk else 'Comparison',
                 'value': 'Не оцінено' if uk else 'Not assessed'},
            ]},
            {'title': 'Опис' if uk else 'Findings', 'fields': [
                {'label': 'A & B < " >', 'value': '  Before\tAfter  \r\n\nLine 3\rLine 4\n'},
                {'label': 'A & B < " >', 'value': 'X </w:t><w:instrText>HYPERLINK</w:instrText>'},
                {'label': 'XML 1.0', 'value': '5\x007 & < > ]]> 3\uffff4'},
            ]},
        ],
        'ignored': 'NOT-IN-PREVIEW',
    }


def validate(report):
    data = encode(report)
    with ZipFile(BytesIO(data)) as package:
        assert len(package.namelist()) == len(EXPECTED)
        assert set(package.namelist()) == EXPECTED and package.testzip() is None
        for item in package.infolist():
            assert item.compress_type == ZIP_STORED and item.date_time == (1980, 1, 1, 0, 0, 0)
            raw = package.read(item)
            assert b'NOT-IN-PREVIEW' not in raw
            root = ET.fromstring(raw)
            if item.filename.endswith('.rels'):
                for link in root:
                    assert link.get('TargetMode') is None
                    base = '' if item.filename == '_rels/.rels' else 'word/'
                    assert base + link.get('Target') in EXPECTED
            if item.filename == 'word/document.xml':
                assert not root.findall('.//w:instrText', NS)
            if item.filename == 'word/footer1.xml':
                assert [x.text.strip() for x in root.findall('.//w:instrText', NS)] == ['PAGE', 'NUMPAGES']
    doc = Document(BytesIO(data))
    section = doc.sections[0]
    assert len(doc.sections) == 1
    assert abs(section.page_width.mm - 210) < .1 and abs(section.page_height.mm - 297) < .1
    assert 'OrthoTrauma' in section.header.paragraphs[0].text
    assert doc.styles['Normal'].paragraph_format.widow_control
    for name in ('Title', 'Heading 1', 'Field label'):
        assert doc.styles[name].paragraph_format.keep_with_next
    expected = [('Title', report['title'])]
    for group in report['sections']:
        expected.append(('Heading 1', group['title']))
        for field in group['fields']:
            value = field['value'].replace('\r\n', '\n').replace('\r', '\n')
            value = value.replace('\x00', '\ufffd').replace('\uffff', '\ufffd')
            expected.extend([('Field label', field['label']), ('Normal', value)])
    assert [(p.style.name, p.text) for p in doc.paragraphs] == expected
    # A real paragraph remains editable with ordinary Word authoring tools.
    doc.paragraphs[-1].add_run(' revised')
    edited = BytesIO()
    doc.save(edited)
    assert Document(edited).paragraphs[-1].text == expected[-1][1] + ' revised'
    return data


def render(by_language):
    import fitz
    with TemporaryDirectory() as directory:
        folder = Path(directory)
        sources = []
        for lang, data in by_language.items():
            path = folder / (lang + '.docx')
            path.write_bytes(data)
            sources.append(str(path))
        subprocess.run(['soffice', '-env:UserInstallation=' + (folder/'profile').as_uri(),
                        '--headless', '--convert-to', 'pdf', '--outdir', directory, *sources],
                       check=True, timeout=90, capture_output=True)
        for lang in by_language:
            with fitz.open(folder / (lang + '.pdf')) as pdf:
                assert len(pdf) > 2
                label = 'Сторінка' if lang == 'uk' else 'Page'
                pages = []
                for number, page in enumerate(pdf, 1):
                    text = page.get_text()
                    pages.append(text)
                    assert 'OrthoTrauma' in text and f'{label} {number} / {len(pdf)}' in text
                    for left, top, right, bottom, *_ in page.get_text('words'):
                        assert 40 < left < right < page.rect.width - 40
                        assert 15 < top < bottom < page.rect.height - 15
                    if 'LONG-SECTION' in text:
                        assert 'LONG-LABEL' in text and 'MARK-000' in text
                body = '\n'.join(pages)
                for i in range(180):
                    assert body.count(f'MARK-{i:03}') == 1
                assert body.count('Z') == 2500 and 'END-VALUE' in pages[-1]
                print('PASS', lang, len(pdf), 'A4 pages, running header, numbers, wrapping and pagination')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--render', action='store_true')
    args = parser.parse_args()
    long_docs = {}
    for lang in ('uk', 'en'):
        note = sample(lang)
        validate(note)
        note['sections'].append({'title': 'LONG-SECTION', 'fields': [
            {'label': 'LONG-LABEL', 'value': '\n'.join(f'MARK-{i:03}' for i in range(180))},
            {'label': 'No spaces', 'value': 'Z' * 2500 + 'END-VALUE'},
        ]})
        long_docs[lang] = validate(note)
        print('PASS', lang, 'ZIP integrity, OOXML parts, Unicode, literal text and editable paragraphs')
    if args.render:
        render(long_docs)


if __name__ == '__main__':
    main()
