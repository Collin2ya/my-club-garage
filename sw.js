const CACHE_NAME = 'mcg-pwa-v16';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./README.md",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/bag-classic.jpg",
  "./images/bag-main.jpg",
  "./images/bag-orange-jester.jpg",
  "./images/bag-palm.jpg",
  "./images/bag-red-tour.jpg",
  "./images/bag-serape.jpg",
  "./images/bag-slasher.jpg",
  "./images/driver-header.jpg",
  "./images/logos/baldo.jpg",
  "./images/logos/baldo.png",
  "./images/logos/bettinardi.jpg",
  "./images/logos/bridgestone.png",
  "./images/logos/callaway.svg",
  "./images/logos/cobra.svg",
  "./images/logos/fujikura.jpg",
  "./images/logos/honma.jpg",
  "./images/logos/kakaovx.jpg",
  "./images/logos/labgolf.jpg",
  "./images/logos/makino.jpg",
  "./images/logos/mirai.jpg",
  "./images/logos/mitsubishi.svg",
  "./images/logos/miura.jpg",
  "./images/logos/miura.png",
  "./images/logos/miuragiken.jpg",
  "./images/logos/mizuno.jpg",
  "./images/logos/nike.svg",
  "./images/logos/odyssey.jpg",
  "./images/logos/onoff.jpg",
  "./images/logos/ping.jpg",
  "./images/logos/prgr.jpg",
  "./images/logos/pxg.svg",
  "./images/logos/scottycameron.jpg",
  "./images/logos/shinagawa.jpg",
  "./images/logos/srixon.svg",
  "./images/logos/taylormade.svg",
  "./images/logos/titleist.svg",
  "./images/logos/toulon.jpg",
  "./images/logos/touredge.jpg",
  "./images/logos/ustmamiya.jpg",
  "./images/logos/vice.jpg",
  "./images/logos/vokey.jpg",
  "./images/logos/xxio.jpg",
  "./images/logos/yamaha.jpg",
  "./images/logos/zodia.jpg",
  "./images/mcg-logo.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('index.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
