'use strict';
// Run from the repository root after web/assemble.py. An optional path selects a CI copy.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const url = pathToFileURL(process.argv[2] || 'web/OrthoTrauma-1.3.0-offline.html').href;
const guides = require('../app/src/main/assets/library.json').articles
  .filter(a => a.studies?.some(im => im.afterStep));
const screens = [
  [320,680,130,'light'], [390,844,100,'dark'], [412,915,115,'amoled'],
  [844,390,130,'dark'], [768,1024,130,'light'], [1280,820,85,'dark']
];

async function verifyArticle(page, guide, lang) {
  await page.evaluate(id => location.hash = '#article/' + id, guide.id);
  await page.waitForSelector('article[data-guide="' + guide.id + '"]');
  const issues = await page.evaluate(async ({guide, lang}) => {
    const article = document.querySelector('article');
    const panels = [...article.querySelectorAll('.study')];
    const issues = [];
    function compare(name, actual, expected) {
      if (JSON.stringify(actual) !== JSON.stringify(expected)) issues.push({name, actual, expected});
    }
    await document.fonts.ready;
    compare('language', document.documentElement.lang, lang);
    compare('title', article.querySelector('h1').textContent, guide.title[lang]);
    compare('panel count', panels.length, guide.studies.length);
    const expected = guide.sections.flatMap(s => [s.title[lang],
      ...guide.studies.filter(im => im.afterStep === s.step).map(im => im.title[lang])]);
    const headings = [...article.querySelectorAll('h2')].slice(0, expected.length);
    compare('reading order', headings.map(el => el.textContent), expected);
    for (const [i, panel] of panels.entries()) {
      const im = panel.querySelector('img'), study = guide.studies[i];
      // Let lazy images enter the viewport before waiting for their decoders.
      im.scrollIntoView({block:'center', behavior:'instant'});
      await im.decode();
      compare('dimensions', im.naturalWidth > 0 && im.naturalHeight > 0, true);
      compare('alt', im.alt, study.technique[lang]);
      const credit = panel.querySelector('details.image-credit');
      compare('source hidden', credit.open, false);
      compare('licence collapsed', credit.querySelector('a').getClientRects().length, 0);
      credit.querySelector('summary').click();
      compare('disclosed credit', credit.open && credit.innerText.includes(study.license), true);
      credit.open = false;
      compare('image ' + study.id, im.src === orthoStudies[study.id], true);
      compare('attribution', [...panel.querySelectorAll('a')].map(el => el.href),
        [study.url, study.licenseUrl]);
      const labels = study.kind === 'operative'
        ? (lang === 'uk' ? ['Етап','Орієнтири','Контроль втручання'] : ['Stage','Landmarks','Intraoperative checks'])
        : (lang === 'uk' ? ['Техніка','Знахідки','Висновок'] : ['Technique','Findings','Impression']);
      compare('labels', [...panel.querySelectorAll('strong')].map(el => el.textContent.trim()), labels);
    }
    const blocks = [...article.querySelectorAll('p,h1,h2,.study,.study-open')];
    compare('overflow', blocks.filter(el => el.scrollWidth > el.clientWidth + 1)
      .map(el => el.textContent.slice(0, 40)), []);
    compare('page width', document.documentElement.scrollWidth <= innerWidth + 1, true);
    return issues;
  }, {guide, lang});
  assert.deepEqual(issues, [], guide.id + ' ' + lang + ' ' + JSON.stringify(issues));
}

(async () => {
  assert.equal(guides.length, 7);
  assert.equal(guides.flatMap(a => a.studies).length, 34);
  const browser = await chromium.launch({executablePath:process.env.CHROME_BIN || '/usr/bin/google-chrome'});
  try {
    for (const [width,height,font,theme] of screens) for (const lang of ['uk','en']) {
      const page = await browser.newPage({viewport:{width,height}, isMobile:width < 900,
        hasTouch:width < 900, locale:lang === 'uk' ? 'uk-UA' : 'en-GB', offline:true});
      const errors = [];
      page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
      page.on('pageerror', e => errors.push(e.message));
      await page.addInitScript(prefs => {
        for (const [k,v] of Object.entries(prefs)) localStorage.setItem('ortho.' + k, JSON.stringify(v));
      }, {font,theme,lang});
      await page.goto(url);
      for (const guide of guides) await verifyArticle(page, guide, lang);
      assert.deepEqual(errors, []);
      console.log('PASS', lang, width, height, font, theme, '7 guides, 34 images');
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(e => {console.error(e); process.exitCode=1;});
