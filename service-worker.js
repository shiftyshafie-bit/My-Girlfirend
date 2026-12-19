const CACHE_NAME = "our-little-universe-v5";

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

  "./18.mp3",

  "./Anthurium.png",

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

// Install new version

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

// Activate and remove old caches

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

// Always check the network first

self.addEventListener("fetch", event => {

  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(

    fetch(event.request, { cache: "no-store" })

      .then(response => {

        if (response.ok) {

          const copy = response.clone();

          caches.open(CACHE_NAME).then(cache => {

            cache.put(event.request, copy);

          });

        }

        return response;

      })

      .catch(() => caches.match(event.request))

  );

});
