const CACHE_NAME = “our-little-universe-v4”;

const FILES_TO_CACHE = [
“./”,
“./index.html”,
“./memories.html”,
“./vlog.html”,
“./letters.html”,
“./playlist.html”,
“./manifest.json”,
“./icon-192.png”,
“./icon-512.png”,
“./18.mp3”,
“./Anthurium.png”,
“./photo1.png”,
“./photo2.png”,
“./photo3.png”,
“./photo4.png”,
“./photo5.png”,
“./photo6.png”,
“./photo7.png”,
“./photo8.png”,
“./photo9.png”,
“./photo10.png”,
“./photo11.png”,
“./photo12.png”,
“./photo13.png”
];

// Install new cache
self.addEventListener(“install”, event => {
event.waitUntil(
caches.open(CACHE_NAME).then(async cache => {
for (const file of FILES_TO_CACHE) {
try {
await cache.add(file);
} catch (error) {
console.log(“Could not cache:”, file);
}
}
})
);

self.skipWaiting();
});

// Activate new version and delete old caches
self.addEventListener(“activate”, event => {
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

// Fetch latest HTML pages
self.addEventListener(“fetch”, event => {
if (event.request.method !== “GET”) return;

const url = new URL(event.request.url);

if (url.origin !== self.location.origin) return;

if (
event.request.mode === “navigate” ||
url.pathname.endsWith(”.html”) ||
url.pathname.endsWith(”/”)
) {
event.respondWith(
fetch(event.request)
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
return;

}

// Cache other files for offline use
event.respondWith(
caches.match(event.request).then(cachedResponse => {
return cachedResponse || fetch(event.request);
})
);
});
