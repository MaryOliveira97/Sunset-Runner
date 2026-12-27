const CACHE = 'sunset-runner-v2';
const ARQUIVOS = ['./index.html', './manifest.json', './mary.jpg', './vini.jpg', './icon-512.jpg'];
self.addEventListener('install', (evento) => {
  self.skipWaiting();
  evento.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS)));
});
self.addEventListener('activate', (evento) => {
  evento.waitUntil(caches.keys().then((chaves) => Promise.all(chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (evento) => {
  evento.respondWith(fetch(evento.request).catch(() => caches.match(evento.request)));
});

