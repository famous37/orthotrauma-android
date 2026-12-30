"""Local bilingual field, threshold and URL audit. No site access or app packaging."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urlsplit

ASSETS = Path(__file__).resolve().parents[1] / 'app/src/main/assets'
NUM = r'[0-9]+(?:[.,][0-9]+)?'
SYMBOL = r'[<>≤≥]'
HOST = r'(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}'
EXPECTED = {
    'atlas.json':528, 'changes.json':8, 'connections/catalog.json':68, 'connections/manifest.json':3,
    'connections/packs/lower.json':55, 'connections/packs/trauma.json':55,
    'connections/packs/upper.json':55, 'duty_checklists.json':72,
    'learning/topics.json':60, 'library.json':1988, 'radiology/normal.json':48,
    'meds/catalog.js':2601, 'notes/templates.js':285,
    'radiology/measurement-data.js':77, 'radiology/registry.js':124,
}


def check(condition, problem):
    if not condition:
        raise ValueError(problem)


def unique(pairs):
    result = {}
    for key, value in pairs:
        check(key not in result, 'Duplicate JSON key '+key)
        result[key] = value
    return result


def url(value, key):
    check(isinstance(value,str) and value.startswith('https://'), f'{key}: expected HTTPS')
    parts = urlsplit(value)
    check(parts.hostname and re.fullmatch(HOST,parts.netloc) and len(parts.netloc)<=253 and
          parts.path.startswith('/') and not parts.path.startswith('//'), f'{key}: invalid host/path')
    check(not re.search(r'[\s\x00-\x1f\x7f<>\\"]|%(?![\da-fA-F]{2})',value) and
          not re.search(r'[\x00-\x1f\x7f\\]',unquote(value,errors='strict')), f'{key}: invalid URL characters')


def numbers(text):
    return [m.replace(',','.') for m in re.findall(NUM,text)]


def thresholds(text):
    # Retain both the direction and the number to which the symbol applies.
    return re.findall(SYMBOL+r'\s*'+NUM+'|'+SYMBOL,text.replace(',','.').replace('≤ ','≤')
                      .replace('≥ ','≥').replace('> ','>').replace('< ','<'))


def spelled(uk,en):
    # Only exact, reviewed expressions in the catalogue. Never discard the operator.
    uk = re.sub(r'(?i)\bвід (?=(?:1|2|12|18|50) (?:міс|р[оі]|кг))','≥',uk)
    uk = uk.replace('До 29 тиж. включно','≤29 тиж.').replace('до 3000 мг/добу','≤3000 мг/добу')
    uk = uk.replace('до 500 мг елементарного','≤500 мг елементарного').replace('щонайменше за 6 год','≥6 год')
    uk = uk.replace('від народження до 2 років','від народження <2 років')
    uk = uk.replace('від народження до досягнення 2 років','від народження <2 років')
    uk = uk.replace('Понад 51 кг','>51 кг').replace('Понад 60 кг','>60 кг')
    uk = uk.replace('до 1 року звірте','<1 року звірте').replace('До 6 місяців автоматичний','<6 місяців автоматичний')
    en = en.replace('Major surgery, 1 month to 17 years','Major surgery, ≥1 month to 17 years')
    en = re.sub(r'(?i)\b(?:above|exceeds) (?=\d)','>',en)
    en = re.sub(r'(?i)\b(?:below|under) (?=\d)','<',en)
    en = en.replace('At least 2 incorrect','≥2 incorrect')
    en = re.sub(r'Cumulative limit (0\.1) mg/kg in ([24]–[46]) h and (0\.6|1\.2) mg/kg/day',
                r'Cumulative limit ≤\1 mg/kg in \2 h and ≤\3 mg/kg/day',en)
    return thresholds(uk),thresholds(en)


def bilingual(key,uk,en):
    check(all(isinstance(s,str) and s.strip() and not re.search(r'[\x00-\x08\x0b-\x1f\ufffd]',s)
              for s in [uk,en]), f'{key}: empty or broken text')
    check(re.search('[а-яіїєґ]',uk,re.I) and re.search('[a-z]',en,re.I) and not re.search('[а-яіїєґ]',en,re.I),
          f'{key}: check language')
    left,right = numbers(uk),numbers(en)
    if key=='library.json.articles.6.case.question':
        # This case states initial tilt first in Ukrainian and final tilt first in English.
        check(left==['48','24','8','2','3'] and right==['48','8','24','2','3'] and
              'з 24° до 8°' in uk and '8° of dorsal tilt after reduction, down from 24°' in en,
              f'{key}: distal radius tilt')
    else:
        check(left==right,f'{key}: numeric mismatch {left} / {right}')
    for mark in ('%','°','±','²'):
        check(uk.count(mark)==en.count(mark), f'{key}: {mark} mismatch')
    signs = thresholds(uk),thresholds(en)
    lexical = signs[0]!=signs[1]
    if lexical:
        a,b = spelled(uk,en)
        check(key.startswith('meds/catalog.js.') and a==b, f'{key}: thresholds {signs} -> {a} / {b}')
    return bool(left),lexical


def collect():
    pairs,links = {},defaultdict(list)

    def visit(value,key):
        if isinstance(value,dict):
            if key.endswith('.urls'):
                check(set(value) in ({'uk'},{'uk','en'}),key)
                for lang,link in value.items():
                    url(link,key+'.'+lang)
            elif 'uk' in value or 'en' in value:
                check('uk' in value and 'en' in value,key+': missing language')
                pairs[key] = [value['uk'],value['en']]
            for name, child in value.items():
                if name in ('url','download','licenseUrl','reading'):
                    url(child,key+'.'+name)
                visit(child,key+'.'+name)
        elif isinstance(value,list):
            if key.endswith('.refs'):
                for i,ref in enumerate(value):
                    check(isinstance(ref,list) and len(ref)==2 and isinstance(ref[0],str) and ref[0].strip(),key)
                    url(ref[1],key+'.'+str(i))
            if key.startswith(('meds/catalog.js.','notes/templates.js.','radiology/measurement-data.js.')) and \
               len(value)==2 and all(isinstance(s,str) for s in value) and '.refs.' not in key and \
               not key.endswith(('.drugs','.protocols','.keywords')):
                pairs[key]=value
            for i,child in enumerate(value):
                visit(child,key+'.'+str(i))
        elif isinstance(value,str) and re.match(r'(?i)^\s*https?:',value):
            url(value,key)
            links[value].append(key)

    for path in sorted(ASSETS.rglob('*.json')):
        file = path.relative_to(ASSETS).as_posix()
        if file!='review.json':  # Source annotations are checked separately against article references.
            visit(json.loads(path.read_text(encoding='utf8'),object_pairs_hook=unique),file)
    source=(ASSETS/'meds/catalog.js').read_text(encoding='utf8')
    check(source.startswith('globalThis.medCatalog='),'Unknown medication export')
    visit(json.loads(source.split('=',1)[1].strip().removesuffix(';'),object_pairs_hook=unique),'meds/catalog.js')
    # Load only the repository's offline data modules. No browser or user state.
    modules = json.loads(subprocess.check_output(['node','-e',"""
        require('./notes/templates.js');
        require('./radiology/measurement-data.js');
        require('./radiology/registry.js');
        console.log(JSON.stringify([OrthoTemplates,OrthoMeasurementData,orthoRadCases,orthoRadFrames]));
    """],cwd=ASSETS),object_pairs_hook=unique)
    templates,measures,groups,frames = modules
    visit(templates,'notes/templates.js')
    visit(measures,'radiology/measurement-data.js')
    for region,uk,en,items in groups:
        key='radiology/registry.js.region.'+region
        pairs[key]=[uk,en]
        for i,item in enumerate(items):
            pairs[key+'.'+str(i)]=item[:2]
    for name,frame in frames.items():
        key='radiology/registry.js.frame.'+name
        pairs[key]=frame[1:3]
        for i,point in enumerate(frame[3:]):
            pairs[key+'.'+str(i)]=point[2:]
    return pairs,links


def self_test():
    def reject(fn,*args):
        try:
            fn(*args)
        except ValueError:
            return
        raise AssertionError(f'Invalid input accepted: {args[0]}')
    key='meds/catalog.js.test'
    for uk,en in [
        ('Поріг <10','Threshold above 10'),('Вік ≥2 роки','Age >2 years'),
        ('Від 2 років','Age ≤2 years'),('До 10 мг','Up to 100 mg'),
        ('Доза 0,1 мг','Dose 1 mg'),('Від 2 до 3','From 3 to 2'),
        ('Пороги <2 і ≥3','Thresholds ≥2 and <3'),('Розчин 5%','Solution 5'),
        ('Зразок',''),('Sample','Sample'),('Зразок','Sample зразок'),
    ]:
        reject(bilingual,key,uk,en)
    for bad in ('http://example.org/x','https://user@example.org/x','https:///file','https://example.org/a b',
                'https://example.org/%zz','https://example.org/%0D','https://example.org/a\\b'):
        reject(url,bad,key)
    reject(unique,[('uk','one'),('uk','two')])
    check(bilingual(key,'Вік від 1 року','Age ≥1 year')==(True,True),'Verbal limit')
    check(bilingual(key,'Поріг <0,5','Threshold <0.5')==(True,False),'Decimal comma')


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--urls',action='store_true',help='Print the validated URL-to-field index as JSON')
    args=parser.parse_args()
    self_test()
    pairs,links=collect()
    counts=Counter(re.split(r'(?<=\.json)\.|(?<=\.js)\.',name,1)[0] for name in pairs)
    check(counts==EXPECTED,f'Review bilingual field inventory: {counts}')
    numeric,lexical=0,[]
    for key,(uk,en) in pairs.items():
        has_digits,worded=bilingual(key,uk,en)
        numeric+=has_digits
        if worded:
            lexical.append(key)
    check(numeric==1627,f'Review number-bearing field count: {numeric}')
    check(len(lexical)==39,f'Review new verbal thresholds: {lexical}')
    hosts={urlsplit(site).hostname for site in links}
    occurrences=sum(map(len,links.values()))
    check((len(links),occurrences,len(hosts))==(856,1450,94),
          f'Review URL inventory: {len(links)} distinct, {occurrences} occurrences, {len(hosts)} hosts')
    if args.urls:
        print(json.dumps(links,ensure_ascii=False,sort_keys=True,indent=2))
    else:
        print('PASS',len(pairs),'bilingual fields,',numeric,'with numbers,',len(lexical),'reviewed verbal inequalities')
        print('PASS',occurrences,'URL occurrences,',len(links),'distinct HTTPS URLs,',len(hosts),'hosts (structural only)')
        print('PASS negative tests for invalid language, changed numbers, threshold direction, symbols and malformed links')


if __name__=='__main__':
    main()
