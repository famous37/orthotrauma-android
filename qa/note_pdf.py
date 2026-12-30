"""Run python qa/note_pdf.py with Node and PyMuPDF. All reports stay in memory."""
import json
from pathlib import Path
import subprocess

import fitz


NOTES = Path(__file__).resolve().parents[1] / 'app/src/main/assets/notes'
NODE = r"""
const assert=require('node:assert/strict');
require('./font.js');
require('./pdf.js');
const report=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
const original=JSON.stringify(report);
const pdf=OrthoPdf.create(report);
assert.ok(pdf instanceof Uint8Array);
assert.deepEqual(pdf,OrthoPdf.create(report));
assert.equal(JSON.stringify(report),original);
assert.throws(()=>OrthoPdf.create({...report,lang:'invalid'}),TypeError);
assert.throws(()=>OrthoPdf.create({...report,title:null}),TypeError);
for(const char of ['🎯','漢','\u0000','\ud800','\u202e']){
 const section={title:'S',fields:[{label:'L',value:'a'.repeat(500)+char}]};
 assert.throws(()=>OrthoPdf.create({...report,sections:[section]}),{code:'unsupportedGlyph'});
}
process.stdout.write(pdf);
"""
TEMPLATES = """
require('./templates.js');
require('./notes.js');
const reports=[];
for(const template of OrthoTemplates){
 const draft=OrthoNotes.model(template);
 template.sections.forEach((section,i)=>{
  if(section.repeatable)draft.repeat(i);
  section.fields.forEach((field,j)=>{
   if(field.kind==='choice')draft.change(i,0,field.id,'value',field.options[0].id);
   else if(!field.important||j%2)draft.change(i,0,field.id,'value','Example '+j);
   if(section.repeatable)draft.change(i,1,field.id,'unchecked');
  });
 });
 for(const lang of ['uk','en'])reports.push(draft.snapshot(lang).report);
}
process.stdout.write(JSON.stringify(reports));
"""


def node(script, data=None):
    return subprocess.check_output(['node', '-e', script], cwd=NOTES, input=data, timeout=20)


def sample(lang):
    uk = lang == 'uk'
    return {
        'lang': lang, 'title': 'Опис знимків' if uk else 'Imaging report',
        'sections': [
            {'title': 'Методика' if uk else 'Technique', 'fields': [
                {'label': 'Ділянка' if uk else 'Site', 'value': 'Ґґ Іі Єє Її ’ ʼ № ≤ ≥ × ± ° µ α β γ Δ → ⌀'},
                {'label': 'Порівняння' if uk else 'Comparison',
                 'value': 'Не оцінено' if uk else 'Not assessed'},
            ]},
            {'title': 'Опис' if uk else 'Findings', 'fields': [
                {'label': 'A & B', 'value': 'Before\tAfter\r\n\nLine 3\rLine 4\u2028Line 5\u2029Line 6'},
                {'label': 'A & B', 'value': r') Tj ET < > \ /URI /JS %endstream ( [ ]'},
            ]},
        ],
        'ignored': 'OUTSIDE-PREVIEW',
    }


def compact(s):
    return ''.join(s.split())


def verify(report):
    raw = node(NODE, json.dumps(report).encode())
    assert raw.startswith(b'%PDF-1.7') and raw.endswith(b'%%EOF\n')
    assert b'OUTSIDE-PREVIEW' not in raw and b'/JavaScript' not in raw
    uk = report['lang'] == 'uk'
    label = 'Сторінка' if uk else 'Page'
    legend = 'Клінічна документація' if uk else 'Clinical documentation'
    expected = [report['title']]
    for section in report['sections']:
        expected.append(section['title'])
        for field in section['fields']:
            expected.extend([field['label'], field['value']])
    pages = []
    with fitz.open(stream=raw, filetype='pdf') as doc:
        assert not doc.is_repaired and not doc.embfile_count()
        assert not any(doc.metadata[k] for k in ('author', 'title', 'creationDate', 'modDate'))
        assert doc.xref_get_key(doc.pdf_catalog(), 'Lang')[1] == ('uk-UA' if uk else 'en-GB')
        fonts = doc[0].get_fonts()
        assert len(fonts) == 2
        for xref, ext, kind, _, _, encoding in fonts:
            assert (ext, kind, encoding) == ('ttf', 'Type0', 'Identity-H')
            assert doc.extract_font(xref)[3] and doc.xref_get_key(xref, 'ToUnicode')[0] == 'xref'
        assert doc[0].search_for(report['title'])
        for number, page in enumerate(doc, 1):
            assert abs(page.rect.width - 595.28) < .1 and abs(page.rect.height - 841.89) < .1
            assert not page.get_links() and not page.get_images() and not list(page.widgets())
            lines = page.get_text().splitlines()
            assert lines[:2] == ['OrthoTrauma', legend]
            assert lines[-1] == f'{label} {number} / {len(doc)}'
            pages.append('\n'.join(lines[2:-1]))
            last = 48
            for block in page.get_text('dict')['blocks']:
                for line in block['lines']:
                    left, top, right, bottom = line['bbox']
                    assert 50 < left < right < page.rect.width - 50
                    assert 20 < top < bottom < page.rect.height - 20
                    if 48 < top < 793:
                        assert last <= top and bottom < 793, (last, line)
                        last = bottom
            # Ask a PDF renderer to actually draw the embedded glyphs.
            assert page.get_pixmap(matrix=fitz.Matrix(.5, .5)).width > 290
        assert not fitz.TOOLS.mupdf_warnings()
    assert compact(''.join(pages)) == compact(''.join(expected))
    return pages


def main():
    reports = json.loads(node(TEMPLATES))
    assert reports
    for report in reports:
        verify(report)
    for lang in ('uk', 'en'):
        report = sample(lang)
        page, = verify(report)
        assert 'Before    After\nLine 3\nLine 4\nLine 5\nLine 6' in page
        assert r') Tj ET < > \ /URI /JS %endstream ( [ ]' in page
        report['sections'].append({'title': 'Rows', 'fields': [
            {'label': 'Repeated', 'value': '\n'.join(f'LINE{i:03}' for i in range(180))},
            {'label': 'Unbroken', 'value': 'Ж' * 3400 + 'ENDVALUE'},
        ]})
        report['sections'] += [
            {'title': 'Section ' + str(i), 'fields': [
                {'label': f'Field {i}', 'value': f'Value {i}\nSecond line {i}'},
            ]} for i in range(20)
        ]
        pages = verify(report)
        assert len(pages) >= 7 and 'Rows\nRepeated\nLINE000\nLINE001' in '\n\n'.join(pages)
        for i in range(20):
            assert any(f'Section {i}\nField {i}\nValue {i}\nSecond line {i}' in p for p in pages)
    print(f'PDF: {len(reports)} localised templates, Unicode, text search, safety and A4 pagination OK')


if __name__ == '__main__':
    main()
