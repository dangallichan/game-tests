// code generated for D. Gallichan by Claude, date: 23/12/26
// Lets StoryWriter.html open without internet. Always tries for the newest version first.
// Registered with a scope of StoryWriter.html only, so it does not touch the other pages.
const CACHE = 'storywriter-v1';
const FILES = ['StoryWriter.html', 'icons/StoryWriter-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
