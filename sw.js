// Keeps the whole app on the device so it works with no internet.
// Change VERSION whenever any file changes, so devices pick up the update.
const VERSION = 'playroom-36';
const FILES = ['./', 'index.html', 'style.css', 'view.js', 'draw.js', 'icons.js', 'pages.js', 'sounds.js', 'music.js', 'gate.js', 'color.js', 'pets.js', 'balloons.js', 'pics.js', 'trace.js', 'letters.js', 'numbers.js', 'math.js', 'match.js', 'words.js', 'spelling.js', 'stories.js', 'reading.js', 'time.js', 'main.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('playroom-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
