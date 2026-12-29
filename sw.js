// Math Ninja offline (owner, Dec 2026: "a way to use it offline, on an airplane, that is robust and won't break").
// The game is one page plus a few files, so this keeps a copy of them on the device:
// - The page (index.html): network first, so every release still arrives as before (the build-stamp check keeps
//   working); after 4 s without an answer, or with no internet, the saved copy is used. Every good answer refreshes it.
// - Fonts, icons and other files of this site: the saved copy first, the network if it isn't saved yet.
// - Anything on another site (the family database, team play) is left alone: the game already copes when it's offline.
// If this ever misbehaves: open the game with ?nosw at the end of the link; that removes the helper and its copies.
const CACHE = 'mathninja-offline-v1';
const CORE = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'favicon-32.png', 'fonts/fonts.css',
  'fonts/LilitaOne-latin-1.woff2', 'fonts/LilitaOne-latin-ext-0.woff2', 'fonts/Nunito-latin-3.woff2', 'fonts/Nunito-latin-ext-2.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => fetch(u, { cache: 'reload' }).then(r => (r.ok ? c.put(u, r) : null)).catch(() => null)))).then(() => self.skipWaiting()));
});
// The Settings button (owner, Dec 2026: "make a button for it") asks: 'mn-status' (is everything saved?) and 'mn-save'
// (save everything now). The answer goes back on the message's port: { ready, have, need }.
async function offlineStatus() { const c = await caches.open(CACHE); let have = 0; for (const u of CORE) if (await c.match(u)) have++; return { ready: have === CORE.length, have, need: CORE.length }; }
self.addEventListener('message', e => {
  const port = e.ports && e.ports[0]; if (!port || !e.data) return;
  if (e.data.type === 'mn-status') offlineStatus().then(r => port.postMessage(r)).catch(() => port.postMessage({ ready: false }));
  if (e.data.type === 'mn-save') caches.open(CACHE).then(c => Promise.all(CORE.map(u => fetch(u, { cache: 'reload' }).then(r => (r.ok ? c.put(u, r) : null)).catch(() => null)))).then(offlineStatus).then(r => port.postMessage(r)).catch(() => port.postMessage({ ready: false }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mathninja-offline') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const isPage = url => url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== self.location.origin) return;   // other sites: straight to the network
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;
  if (isPage(url)) {   // the game itself: network first, the saved copy when offline or slow
    const key = new URL('index.html', scope).href;
    const net = fetch(req).then(r => {
      if (r.ok && r.status === 200 && !req.headers.has('range')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
      return r;
    });
    const saved = () => caches.match(key).then(r => r || caches.match(new URL('./', scope).href));
    e.respondWith(new Promise(resolve => {
      let done = false; const use = r => { if (!done && r) { done = true; resolve(r); } };
      const t = setTimeout(() => saved().then(use), 4000);
      net.then(r => { clearTimeout(t); use(r); }).catch(() => { clearTimeout(t); saved().then(r => (r ? use(r) : use(Response.error()))); });
    }));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {   // other files: saved copy first
    if (r.ok && r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
    return r;
  })));
});
