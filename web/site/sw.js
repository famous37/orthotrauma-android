// Each installed copy owns its cache. An upgrade waits for open tabs to close
// so that a new HTML shell never runs with the previous clinical engine.
const prefix = 'orthotrauma:' + self.registration.scope + ':';
const cacheName = prefix + '__BUILD__';
const resources = ['index.html','style.css','app.js','clinical.js','library.js',
 'manifest.webmanifest','brand.png','icon-192.png','icon-512.png','privacy.txt','about/index.html','about/home-uk.png','about/home-en.png','about/digit-uk.png','about/digit-en.png'];
const assets = new Set(resources.map(p => new URL(p, self.registration.scope).href));
self.addEventListener('install', event => {
 event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
  [...assets].map(url => new Request(url, {cache:'reload'}))
 )));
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
 // Only the application root is the single-page reader. Keep project pages independent.
 if(url.pathname===new URL('about/',self.registration.scope).pathname)url.pathname=new URL('about/index.html',self.registration.scope).pathname;
 const key = url.href === self.registration.scope ? new URL('index.html',self.registration.scope).href : url.href;
 if (!assets.has(key)) return;
 event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(key)) || fetch(r)));
});
