"""Standalone, script-free editorial proof. No app build, site bundle or patient data."""
from html import escape
from pathlib import Path
import json,sys
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'web'))
from guide_art import guide_art, study_art
studies=study_art(root/"app/src/main/res/drawable-nodpi")
data=json.loads((root/'app/src/main/assets/library.json').read_text())
art=guide_art(root/'app/src/main/res/drawable')
articles = {a['id']: a for a in data['articles'] if 'case' in a}
stages = [
    ('Травма кінцівки', 'Limb trauma',
     ['open-fracture','acute-compartment-syndrome','limb-arterial-injury']),
    ('Переломи й вивихи', 'Fractures and dislocations',
     ['child-supracondylar-fracture','distal-radius','ankle-fracture','dislocations']),
    ('Тяжка травма', 'Major trauma',
     ['polytrauma','pelvis','spine','crush','amputation']),
    ('Інфекції та зрощення переломів', 'Infection and fracture healing',
     ['fri','septic-joint','nsti','tibial-rust']),
    ('Переломи на клінічних знімках', 'Fractures on clinical images',
     ['femoral-neck','trochanteric-fracture','clavicle-shaft','scaphoid-fracture']),
    ('Остеосинтез на клінічних прикладах', 'Fracture fixation in clinical cases',
     ['patella-transverse', 'distal-humeral-shaft', 'proximal-humerus', 'lateral-tibial-plateau']),
    ('Лікоть, п’ята і кисть', 'Elbow, heel and hand',
     ['olecranon', 'calcaneus', 'bennett']),
]
ids = [key for _,_,group in stages for key in group]
assert sorted(ids) == sorted(articles)

def render(uk_title,en_title,guides,groups=None,*,focused=False,technique=False):
    out=['''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>OrthoTrauma · '''+escape(uk_title)+' / '+escape(en_title)+'''</title>
<style>
*{box-sizing:border-box}html{--ink:#12283b;--pine:#006c67;--bg:#f4f7fa;--rule:#d9e4eb;--well:#dcf3ee;--sub:#476174;color:var(--ink);background:var(--bg);font:100%/1.55 system-ui,sans-serif;scroll-padding-top:16px}
body{max-width:44rem;margin:auto;padding:18px clamp(14px,4vw,36px);overflow-wrap:anywhere}
.quick{padding:14px 16px;margin:12px 0 20px;background:var(--well);border-radius:16px}.quick h3{margin:0}.quick p{margin:10px 0 0}.quick p+p{border-top:1px solid var(--rule);padding-top:10px}
.paths{margin:15px 0 20px;padding:0 16px;background:var(--well);border-radius:16px}
.paths details+details{border-top:1px solid var(--rule)}
.paths summary{min-height:48px;display:list-item;padding:12px 0;color:var(--ink)}
.paths a,.refset a{display:block;min-height:44px;padding:8px 0}
.paths p{margin:0 0 6px}
.refset{margin:6px 0;font-size:.92rem}
b,a,summary,h3,li::marker{color:var(--pine)}a{text-underline-offset:3px}
header{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;font-size:1.1rem;padding-bottom:14px;border-bottom:1px solid var(--rule)}
h1{font-size:clamp(1.7rem,5vw,2.25rem);letter-spacing:-.035em;line-height:1.15;margin:.65em 0 .4em}
h2{font-size:1.55rem;line-height:1.25;margin:.3em 0 .7em}
h3{font-size:1.12rem;line-height:1.32;margin:1.4em 0 .5em}
p{margin:.6em 0 1em}small,.muted,figcaption{font-size:.91rem;color:var(--sub)}
nav a{display:flex;align-items:center;gap:12px;min-height:48px;text-decoration:none;border-top:1px solid var(--rule);padding:10px 2px;font-weight:600}
nav span{flex:0 0 2.4ch;white-space:nowrap;overflow-wrap:normal;font-variant-numeric:tabular-nums;color:var(--sub);font-size:.86rem}
article{border-top:2px solid var(--pine);margin-top:25px;padding-top:14px}
article>.jumps{justify-content:flex-start;gap:0 18px}
.jumps a{display:inline-flex;min-height:44px;align-items:center}
article>div{display:flex;gap:12px;flex-wrap:wrap;justify-content:space-between;align-items:center}
.study{margin:1.6em 0;overflow-wrap:anywhere}
.study img{display:block;width:100%;height:auto;max-height:75vh;object-fit:contain;background:#090b0f}
.study p{margin:.6em 0}.study small a{padding-block:.25em}
figure{margin:1em 0 1.6em;break-inside:avoid}
svg{display:block;width:100%;height:auto;max-width:470px;margin:10px auto;border-radius:14px}
li{padding:2px 0 2px 4px}li::marker{font-weight:700}ol,ul{padding-left:1.35em;margin:10px 0}ul{font-size:.92rem}
dl{padding:0 16px;border:1px solid var(--rule);border-radius:14px;break-inside:avoid}
dl>div{padding:12px 0}dl>div+div{border-top:1px solid var(--rule)}
dt{color:var(--pine);font-weight:650;font-size:.94em}dd{margin:2px 0 0}
aside{background:var(--well);padding:16px;border-radius:14px;margin:22px 0;break-inside:avoid}
aside h3,aside p{margin:0 0 8px}summary{padding:10px 0;font-weight:650;cursor:pointer}
:focus-visible{outline:3px solid var(--pine);outline-offset:3px}
@media(prefers-color-scheme:dark){html{--ink:#eef5fa;--pine:#72dcce;--bg:#0c1721;--well:#142531;--rule:#2e4655;--sub:#b3c8d7}}
@media print{nav,header a,article>div a{display:none}h3{break-after:avoid}article{break-before:page}details>p{display:block!important}}
</style><body>''']
    for lang,other in [('uk','en'),('en','uk')]:
        def tr(uk,en):return uk if lang=='uk' else en
        def l(pair):return escape(pair[lang])
        out.append(f"""<section lang="{lang}" id="{lang}"><header><b>OrthoTrauma</b><a href="#{other}">{tr('English','Українська')}</a></header>
    <h1>{tr(uk_title,en_title)}</h1>
    <nav>""")
        for i,a in enumerate(guides,1):
            if groups and a['id'] in groups:
                out.append('<h2>'+escape(tr(*groups[a['id']]))+'</h2>')
            out.append(f'<a href="#{lang}-{i}"><span>{i:02d}</span>{l(a["title"])}</a>')
        out.append('</nav>')
        for i,a in enumerate(guides,1):
            out.append(f'<article id="{lang}-{i}"><div><a href="#{lang}">{tr("↑ Зміст","↑ Contents")}</a><a href="#{other}-{i}">{tr("English","Українська")}</a></div><h2>{l(a["title"])}</h2>')
            out.append(f'<div class="jumps"><a href="#{lang}-{i}-operative">{tr("Операційна тактика","Operative planning")}</a><a href="#{lang}-{i}-rehab">{tr("Реабілітація","Rehabilitation")}</a></div>')
            if not focused:
                out.append('<section class="quick"><h3>'+tr('Швидкі дії','Quick actions')+'</h3>')
                labels=[('Не пропустіть','Do not miss'),('Перші дії','First steps'),('Вибір тактики','Decision'),('Контроль','Reassessment')]
                for label,point in zip(labels,a['onCall']):
                    idx=point['source']
                    source=a['sources'][idx]
                    target=a['sections'][point['section']]
                    dest=target.get('target','part-'+str(point['section']))
                    out.append(f'<p><a href="#{lang}-{i}-{dest}"><b>{tr(*label)} ›</b></a> {l(point)} <a href="{escape(source["url"])}" title="{escape(source["label"])}">[{idx+1}]</a></p>')
                out.append('</section>')
                out.append('<dl>')
                for label,pair in zip([('Первинна оцінка','Initial assessment'),('Тактика','Management'),('Контроль','Reassessment')],a['decision']):
                    out.append('<div><dt>'+tr(*label)+'</dt><dd>'+l(pair)+'</dd></div>')
                out.append('</dl>')
                out.append('<h3>'+tr('Що змінює тактику','What changes management')+'</h3><section class="paths">')
                for p in a['pivot']:
                    target=a['sections'][p['section']]
                    dest=target.get('target','part-'+str(p['section']))
                    out.append(f'<details><summary>{l(p["trigger"])}</summary><p>{l(p["action"])}</p><a href="#{lang}-{i}-{dest}">{l(target["title"])}</a>')
                    for idx in p['evidence']:
                        ref=a['sources'][idx]
                        out.append(f'<small><a href="{escape(ref["url"])}">{idx+1} · {escape(ref["label"])}</a></small>')
                    out.append('</details>')
                out.append('</section>')
            if technique:
                out.append('<nav>')
                for item in a['sections']:
                    if 'step' not in item: continue
                    key='operative' if item['step']==1 else 'step-'+str(item['step'])
                    out.append(f'<a href="#{lang}-{i}-{key}">{l(item["title"])}</a>')
                out.append('</nav>')
            studies_for_guide=a.get('studies',[a['imaging']] if a.get('imaging') else [])
            def show_study(im):
                out.append('<section class="study"><h3>'+l(im["title"])+'</h3>')
                out.append('<img alt="'+l(im["technique"])+'" src="'+studies[im["id"]]+'">')
                labels=(('Етап','Stage'),('Орієнтири','Landmarks'),('Контроль втручання','Intraoperative checks')) if im.get('kind')=='operative' else (('Техніка','Technique'),('Знахідки','Findings'),('Висновок','Impression'))
                for key,pair in zip(('technique','findings','impression'),labels):
                    label=tr(*pair)
                    out.append('<p><b>'+label+'</b> '+l(im[key])+'</p>')
                out.append('<details class="image-credit"><summary>'+tr('Джерело ілюстрації','Image source')+'</summary>')
                out.append(f'<small><a href="{escape(im["url"])}">{escape(im["author"])}</a> · <a href="{escape(im["licenseUrl"])}">{escape(im["license"])}</a> · {l(im["changes"])}</small></details></section>')
            for n,s in enumerate(a['sections']):
                if focused and 'target' not in s and 'step' not in s: continue
                anchor=f' id="{lang}-{i}-{s["target"]}"' if s.get('target') else ''
                if not focused and not anchor:
                    anchor=f' id="{lang}-{i}-part-{n}"'
                if technique and 'step' in s:
                    num=s['step']
                    key='operative' if num==1 else f'step-{num}'
                    if num>1: anchor=f' id="{lang}-{i}-{key}"'
                    out.append(f'<div class="step"><a href="#{lang}-{i}">{tr("↑ До переліку етапів","↑ Steps")}</a><a href="#{other}-{i}-{key}">{tr("English","Українська")}</a></div>')
                out.append('<h3'+anchor+'>'+l(s['title'])+'</h3>')
                body=l(s['body'])
                for mark in s.get('emphasis',[]):
                    term=l(mark)
                    body=body.replace(term,'<strong>'+term+'</strong>')
                for part in body.split('\n\n'):
                    if '\n' in part:
                        out.append('<ul>'+''.join('<li>'+v+'</li>' for v in part.splitlines())+'</ul>')
                    else:out.append('<p>'+part+'</p>')
                if s.get('evidence'):
                    out.append('<section class="refset"><details><summary>'+tr('Джерела','Sources')+' · '+str(len(s['evidence']))+'</summary>')
                    for idx in s['evidence']:
                        ref=a['sources'][idx]
                        out.append(f'<a href="{escape(ref["url"])}">{idx+1} · {escape(ref["label"])}</a>')
                    out.append('</details></section>')
                if (f:=s.get('figure')):
                    out.append('<figure><b>'+l(f['title'])+'</b>'+art[f['id']].replace('<svg ','<svg aria-hidden="true" ')+'<figcaption><ol>')
                    out.extend('<li>'+l(v)+'</li>' for v in f['legend'])
                    out.append('</ol>'+l(f['alt'])+'</figcaption></figure>')
                if s.get('step'):
                    for im in studies_for_guide:
                        if im.get('afterStep')==s['step']: show_study(im)
            if not focused:
                for im in studies_for_guide:
                    if not im.get('afterStep'): show_study(im)
            if not focused:
                case=a['case']
                out.append('<aside><h3>'+tr('Клінічний випадок','Clinical case')+'</h3><p>'+l(case['question'])+'</p><details><summary>'+tr('Тактика й обґрунтування','Management and rationale')+'</summary><p>'+l(case['answer'])+'</p><div class="refset">')
                for idx in a['caseEvidence']:
                    ref=a['sources'][idx]
                    out.append(f'<a href="{escape(ref["url"])}">{idx+1} · {escape(ref["label"])}</a>')
                out.append('</div></details></aside>')
            out.append('<details><summary>'+tr('Першоджерела','References')+'</summary><ul>')
            for ordinal,ref in enumerate(a['sources'],1):
                out.append(f'<li><a href="{escape(ref["url"])}">{ordinal} · {escape(ref["label"])}</a></li>')
            out.append('</ul></details></article>')
        out.append(f'<p><a href="#{lang}">{tr("↑ Зміст","↑ Contents")}</a></p></section>')
    out.append('</body></html>')
    if technique:
        out[0]=out[0].replace('</style>', 'article>.step{border-top:1px solid var(--rule);font-size:.92rem}.step a{padding:10px 0}.step+h3{margin-top:0} @media print{.step{display:none}}</style>')
    return '\n'.join(out)+'\n'

for stage,(uk,en,group) in enumerate(stages,1):
    (root/f'docs/OrthoTrauma-guides-{stage:02}.html').write_text(
        render(uk,en,[articles[key] for key in group]),encoding='utf-8')

# A single offline reference with grouped contents and same-topic language links.
groups={group[0]:(uk,en) for uk,en,group in stages}
collection=render('Ортопедія і травматологія','Orthopaedics and trauma',
                  [articles[key] for key in ids],groups)
collection=collection.replace('</style>', '''
nav h2{font-size:1.08rem;margin:1.5em 0 .6em;letter-spacing:-.01em}
nav a{min-height:44px;padding:9px 0;line-height:1.35}
article>div a,header a{display:inline-flex;align-items:center;min-height:44px}
header{padding-bottom:6px}
article{padding-top:6px}
section+section{margin-top:2.5rem}
article>h2{margin-top:.5em}
@media print{section+section{break-before:page}}
</style>''')
(root/'docs/OrthoTrauma-guides-all.html').write_text(collection,encoding='utf-8')

# A compact review of the new operative and rehabilitation sections only.
focus=render('Операційна тактика й реабілітація','Operative planning and rehabilitation',
             [articles[key] for key in ids],groups,focused=True)
(root/'docs/OrthoTrauma-guides-operative.html').write_text(focus,encoding='utf-8')

# Standalone step-by-step review with paired language anchors.
technical=[]
for key,uk,en in [
    ('acute-compartment-syndrome','Фасціотомія чотирьох лож гомілки','Four-compartment fasciotomy of the leg'),
    ('child-supracondylar-fracture','Надвиростковий перелом у дитини. Закрита репозиція та фіксація спицями','Paediatric supracondylar fracture. Closed reduction and pinning'),
    ('distal-radius','Дистальний відділ променевої кістки. Долонна пластина','Distal radius. Volar plating'),
    ('tibial-rust','Перелом діяфіза великогомілкової кістки. Блокований стрижень','Tibial shaft fracture. Locked intramedullary nailing'),
    ('ankle-fracture','Задня кісточка. Репозиція та фіксація через задньобічний доступ','Posterior malleolus. Posterolateral reduction and fixation'),
    ('septic-joint','Септичний артрит нативного коліна. Артроскопічна санація','Native septic knee. Arthroscopic debridement'),
    ('dislocations','Заблокований задній вивих плеча. Модифікована операція Мак-Лафліна','Locked posterior shoulder dislocation. Modified McLaughlin procedure'),
    ('spine','Травма C5–C6 типу B3. Передня шийна дискектомія та спондилодез','C5–C6 B3 injury. Anterior cervical discectomy and fusion')]:
    technical.append(dict(articles[key],title=dict(uk=uk,en=en)))
technical.extend(articles[key] for _,_,group in stages[5:] for key in group)
assert {a['id'] for a in technical} == {k for k,a in articles.items() if any('step' in s for s in a['sections'])}
(root/'docs/OrthoTrauma-techniques.html').write_text(
    render('Техніка операцій','Operative techniques',technical,focused=True,technique=True),encoding='utf-8')
