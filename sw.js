
const CACHE_NAME = 'bha-mic-platinum-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/metadata.json',
  // Local assets would normally go here
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[BHA-MIC] Cache de segurança activado');
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', (event) => {
  console.log('[BHA-MIC] Motor Online e Offline pronto');
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
