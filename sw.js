const CACHE_NAME = 'brettspiel-tracker-v2';

// Dateien, die sofort beim ersten Laden offline gespeichert werden
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/bg-table.jpg',
  './assets/bg-table-mobile.jpg',
  './assets/avatars/ap_deer.jpg',
  './assets/avatars/ap_hedgehog.jpg',
  './assets/avatars/ap_raccoon.jpg',
  './assets/avatars/ap_owl.jpg',
  './assets/avatars/ap_bear.jpg',
  './assets/avatars/ap_rabbit.jpg',
  './assets/avatars/ap_skunk.jpg',
  './assets/avatars/ap_beaver.jpg',
  './assets/avatars/ap_fox.jpg',
  './assets/avatars/ap_cat.jpg',
  './assets/avatars/ap_dog.jpg',
  './assets/avatars/ap_wolf.jpg',
  './assets/avatars/ap_penguin.jpg',
  './assets/avatars/ap_tiger.jpg',
  './assets/avatars/ap_turtle.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200) return response;
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
