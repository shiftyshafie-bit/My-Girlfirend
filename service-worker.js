const CACHE_NAME = "our-little-universe-v1";

const FILES_TO_CACHE = [

  "./",

  "./index.html",

  "./memories.html",

  "./vlog.html",

  "./letters.html",

  "./playlist.html",

  "./manifest.json",

  "./icon-192.png",

  "./icon-512.png",

  "./18.mp3"

];

// Install service worker and cache files

self.addEventListener("install", event => {

  event.waitUntil(

    caches.open(CACHE_NAME).then(cache => {

      return cache.addAll(FILES_TO_CACHE);

    })

  );

  self.skipWaiting();

});

// Activate service worker

self.addEventListener("activate", event => {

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

// Load cached pages when offline

self.addEventListener("fetch", event => {

  event.respondWith(

    caches.match(event.request).then(cachedResponse => {

      return cachedResponse || fetch(event.request);

    })

  );

});