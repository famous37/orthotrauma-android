// Each installed copy owns its cache. An upgrade waits for open tabs to close
// so that a new HTML shell never runs with the previous clinical engine.
const prefix = 'orthotrauma:' + self.registration.scope + ':';
const cacheName = prefix + '7207512018945e20';
const resources = ['./','style.css','voice.js','app.js','clinical.js','library.js',
 'manifest.webmanifest','brand.png','icon-192.png','icon-512.png','privacy.txt','about/','info/','about/home-uk.png','about/home-en.png','about/digit-uk.png','about/digit-en.png'];
const assets = new Set(resources.map(p => new URL(p, self.registration.scope).href));
self.addEventListener('install', event => {
 event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
  [...assets].map(url => new Request(url, {cache:'reload'}))
 )).then(async () => {
  // 1.3 has no update UI. Activate only after the complete shell is cached.
  // Do not navigate existing tabs or discard any in-progress assessment.
  if (await caches.has(prefix + 'a63bbad54c8c178b') || await caches.has(prefix + 'f411bfd810d703a1-migration') || await caches.has(prefix + 'f411bfd810d703a1') || await caches.has(prefix + 'ee4ba7038ffe49a0e11be154f1599117dd91fa3f')) {
   await self.skipWaiting();
  }
 }));
});
self.addEventListener('activate', event => {
 event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheName).map(k => caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch', event => {
 const r = event.request;
 if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
 const url = new URL(r.url);
 // A reload at /#home or /#article/... must resolve to the same cached document.
 url.search = '';
 url.hash = '';
 // Cache the final directory URLs, not the hosting provider's redirects.
 const key = url.href.replace(/\/index\.html$/, '/');
 if (!assets.has(key)) return;
 event.respondWith((async () => {
  const cached = await (await caches.open(cacheName)).match(key);
  if (!cached) return fetch(r);
  // A redirected response cannot satisfy a navigation in manual redirect mode.
  if (r.mode === 'navigate' && cached.redirected) {
   return new Response(cached.body, {status:cached.status,statusText:cached.statusText,headers:cached.headers});
  }
  return cached;
 })());
});
