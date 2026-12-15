const CACHE_NAME = "our-little-universe-v2";

const FILES_TO_CACHE = [

  "./",

  "./index.html",

  "./memories.html",

  "./vlog.html",

  "./letters.html",

  "./playlist.html",

  "./manifest.json",

  // App icons

  "./icon-192.png",

  "./icon-512.png",

  // Music

  "./18.mp3",

  // Anthurium

  "./Anthurium.png",

  // Photos

  "./photo1.png",

  "./photo2.png",

  "./photo3.png",

  "./photo4.png",

  "./photo5.png",

  "./photo6.png",

  "./photo7.png",

  "./photo8.png",

  "./photo9.png",

  "./photo10.png",

  "./photo11.png",

  "./photo12.png",

  "./photo13.png"

];

// Install and cache available files

self.addEventListener("install", event => {

  event.waitUntil(

    caches.open(CACHE_NAME).then(async cache => {

      for (const file of FILES_TO_CACHE) {

        try {

          await cache.add(file);

        } catch (error) {

          console.log("Could not cache:", file);

        }

      }

    })

  );

  self.skipWaiting();

});

// Activate new version

self.addEventListener("activate", event => {

  event.waitUntil(

    caches.keys().then(keys =>

      Promise.all(

        keys

          .filter(key => key !== CACHE_NAME)

          .map(key => caches.delete(key))

      )

    )

  );

  self.clients.claim();

});

// Load cached files offline

self.addEventListener("fetch", event => {

  event.respondWith(

    caches.match(event.request).then(cachedResponse => {

      return cachedResponse || fetch(event.request);

    })

  );

});