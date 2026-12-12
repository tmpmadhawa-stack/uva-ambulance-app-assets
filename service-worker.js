
const CACHE_NAME = 'uva-ambulance-app-v1';

const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './ambulance-service-icon-192.png',
  './ambulance-service-icon-512.png',
  './ambulance-service-apple-touch-icon-180.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(APP_FILES);
    })
  );

  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      );
    })
  );

  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  // Apps Script Search සහ වෙනත් බාහිර සේවා
  // Cache නොකර සෘජුවම ලබාගන්න.
  if (url.origin !== self.location.origin) {
    return;
  }

  if (request.method !== 'GET') {
    return;
  }

  event.respondWith(
    fetch(request).catch(() => caches.match(request))
  );
});
