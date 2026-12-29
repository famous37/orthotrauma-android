'use strict';

// Run offline with node tools/check_radiology.cjs. Exercise the same catalogue
// builder used by Android and the web viewer, without a DOM or dependencies.
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {readFileSync, readdirSync} = require('node:fs');
const {join} = require('node:path');
const main = join(__dirname, '../app/src/main');
const radiology = join(main, 'assets/radiology');
require(join(radiology, 'registry.js'));
require(join(radiology, 'atlas.js'));
const {articles} = require(join(main, 'assets/library.json'));
const normal = require(join(radiology, 'normal.json'));
const {cases, images} = globalThis.OrthoRad.catalogue(articles, normal);

// Keep these independent of registry.js. Each string is one reviewed case,
// in acquisition order. A shared article or diagnosis does not imply a pair.
const reviewed = {
  shoulder: ['normal_shoulder_ap', 'shoulder', 'ph_ct', 'ph_fix', 'ph_avn',
    'clav_left', 'clav_fixed', 'shaft_in shaft_out'],
  elbow: ['normal_elbow_ap normal_elbow_lat', 'ole_fracture ole_wire ole_follow', 'ole_plate', 'elbow'],
  wrist: ['normal_wrist_pa normal_wrist_lat', 'radius', 'scaph_ap scaph_late',
    'scaph_arrow', 'ben_base', 'ben_pins ben_check'],
  hip: ['neck_ap neck_ct neck_fix', 'troch_ap troch_body troch_ct', 'pelvis'],
  knee: ['plat_ct plat_fix', 'plat_map', 'popliteal'],
  ankle: ['normal_ankle_mortise', 'ankle', 'calc_in calc_out'],
  spine: ['cervical']
};
const licenses = new Map([
  ['CC0 1.0', 'publicdomain/zero/1.0/'],
  ['CC BY 3.0', 'licenses/by/3.0/'],
  ['CC BY 4.0', 'licenses/by/4.0/'],
  ['CC BY-SA 3.0', 'licenses/by-sa/3.0/'],
  ['CC BY-SA 4.0', 'licenses/by-sa/4.0/']
]);

function bilingual(pair, label) {
  for (const lang of ['uk', 'en']) {
    const value = pair?.[lang];
    assert(typeof value === 'string' && value.trim() && !/<script/i.test(value), label + '.' + lang);
  }
  assert.match(pair.uk, /[а-яієїґ]/iu, label + '.uk');
  assert.match(pair.en, /[a-z]/i, label + '.en');
  assert.doesNotMatch(pair.en, /\p{Script=Cyrillic}/u, label + '.en');
}

function checkCredit(f) {
  for (const key of ['author', 'original']) assert(typeof f[key] === 'string' && f[key].trim(), f.id + '.' + key);
  assert(licenses.has(f.license), f.id + ' license');
  assert.equal(f.licenseUrl, 'https://creativecommons.org/' + licenses.get(f.license), f.id);
  const url = new URL(f.url);
  assert(url.protocol === 'https:' && !url.username && !url.password && !url.port, f.id);
  if (url.hostname === 'commons.wikimedia.org') {
    const filename = f.original.replaceAll(' ', '_');
    assert.equal(decodeURIComponent(url.pathname), '/wiki/File:' + filename, f.id);
    if (f.file) {
      const download = new URL(f.download);
      assert.equal(download.origin, 'https://upload.wikimedia.org', f.id);
      assert(!download.username && !download.password && download.pathname.startsWith('/wikipedia/commons/'), f.id);
      assert.equal(decodeURIComponent(download.pathname.split('/').pop()), filename, f.id);
    }
  } else {
    assert(!f.file && ['link.springer.com', 'www.frontiersin.org'].includes(url.hostname), f.id);
    const citation = f.original.match(/^(10\.\d+\/[^ ]+) · Fig\. (\d+)\b/);
    assert(citation && url.pathname.includes('/' + citation[1]), f.id + ' DOI');
    assert.equal(url.hash, (url.hostname === 'link.springer.com' ? '#Fig' : '#F') + citation[2], f.id);
  }
}

function checkImage(f) {
  const path = f.file ? join(radiology, 'normal', f.file) : join(main, 'res/drawable-nodpi', f.id + '.webp');
  const bytes = readFileSync(path);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), f.sha256, path);
  if (!f.file) {
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', path);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path);
    return;
  }
  // Reference marks are in pixels. Check the actual baseline/progressive
  // JPEG frame dimensions before trusting the conversion to percentages.
  assert.equal(bytes.readUInt16BE(0), 0xffd8, path);
  for (let i = 2; i + 9 <= bytes.length; i += 2 + bytes.readUInt16BE(i + 2)) {
    const marker = bytes.readUInt16BE(i);
    if (marker === 0xffda) break;
    if (marker === 0xffc0 || marker === 0xffc2) {
      assert.equal(bytes.readUInt16BE(i + 7), f.width, path);
      assert.equal(bytes.readUInt16BE(i + 5), f.height, path);
      return;
    }
  }
  assert.fail('Missing JPEG frame header in ' + path);
}

const ids = articles.flatMap(a => a.studies || (a.imaging ? [a.imaging] : [])).map(s => s.id);
assert.equal(new Set(ids).size, ids.length, 'Duplicate study ID in library');
assert.deepEqual(readdirSync(join(radiology, 'normal')).sort(), normal.map(f => f.file).sort());
for (const f of normal) {
  assert.match(f.file, /^[a-z_]+\.jpg$/);
  assert.equal(f.id, 'normal_' + f.file.slice(0, -4));
  assert.equal(images.get(f.id)?.c.region, f.region, f.id);
  for (const {x, y} of f.marks) assert(Number.isFinite(x) && Number.isFinite(y), f.id);
}
assert.deepEqual(Object.keys(globalThis.orthoRadFrames).sort(),
  [...images.keys()].filter(id => id.startsWith('study_')).map(id => id.slice(6)).sort());
assert.equal(cases.length, 28);
assert.equal(images.size, 41);
assert.equal(normal.length, 6);
for (const [region, groups] of Object.entries(reviewed)) {
  const actual = cases.filter(c => c.region === region)
    .map(c => c.frames.map(f => f.id.replace(/^study_/, '')).join(' '));
  assert.deepEqual(actual.sort(), groups.sort(), region + ' case membership or sequence changed');
}

let count = 0;
for (const c of cases) {
  bilingual(c.area, c.region);
  bilingual(c.title, c.region);
  for (const f of c.frames) {
    assert.equal(images.get(f.id), f, f.id + ' duplicate frame');
    assert.equal(f.c, c, f.id);
    assert.equal(Boolean(f.file), c.reference, f.id);
    assert.equal(f.guide, c.frames[0].guide, f.id);
    if (!c.reference) bilingual(f.guideName, f.id + '.guide');
    assert(['XR', 'CT', 'FL', 'CTA', 'XR + CT'].includes(f.mode), f.id);
    for (const key of ['title', 'short', 'technique', 'findings', 'impression', 'changes'])
      bilingual(f[key], f.id + '.' + key);
    checkCredit(f);
    checkImage(f);
    assert(f.marks.length > 0, f.id + ' has no annotations');
    const points = new Set();
    for (const m of f.marks) {
      bilingual(m, f.id + '.mark');
      for (const v of [m.x, m.y]) assert(Number.isFinite(v) && v >= 0 && v <= 100, f.id + ' coordinates');
      points.add(m.x + ',' + m.y);
    }
    assert.equal(points.size, f.marks.length, f.id + ' overlapping annotations');
    count += f.marks.length;
  }
}
assert.equal(count, 72);
console.log(`Validated ${cases.length} bilingual cases, ${images.size} images (${normal.length} references), ${count} annotations, source links, licenses and SHA-256 hashes.`);
