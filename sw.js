// Keeps the whole app on the device so it works with no internet.
// Change VERSION whenever any file changes, so devices pick up the update.
// Also change the ?v= number on the file links in index.html and record.html to match, so browsers never mix old and new files.
const VERSION = 'playroom-56';
const FILES = ['./', 'index.html', 'style.css', 'view.js', 'draw.js', 'icons.js', 'pages.js', 'sounds.js', 'music.js', 'gate.js', 'color.js', 'pets.js', 'balloons.js', 'voices.js', 'pics.js', 'trace.js', 'letters.js', 'numbers.js', 'count.js', 'math.js', 'match.js', 'notes.js', 'words.js', 'spelling.js', 'stories.js', 'reading.js', 'time.js', 'main.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
// The recorded voices are big, so they get their own box and are only downloaded again when the file name changes.
const VOICE = 'voices-4.mp3', BOX = VOICE.replace('.mp3', '');
const voices = () => caches.open(BOX).then(c => c.match(VOICE).then(hit => hit || fetch(VOICE).then(r => { if (!r.ok) throw 0; return c.put(VOICE, r.clone()).then(() => r); })));
self.addEventListener('install', e => e.waitUntil(voices().catch(() => {}).then(() => caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('playroom-') && x !== VERSION || x.startsWith('voices-') && x !== BOX).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.endsWith('/' + VOICE)) return e.respondWith(voices().catch(() => Response.error()));
  const v = new URL(e.request.url).searchParams.get('v'), other = v && /\.(js|css)$/.test(new URL(e.request.url).pathname) && 'playroom-' + v !== VERSION;
  // a page from a different version asks for its own files: get those from the internet, and use the saved ones only if offline
  if (other) return e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
