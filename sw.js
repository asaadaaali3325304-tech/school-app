// عمل بدون إنترنت: يحفظ الصفحة في الجهاز بعد أول فتح، ويحدّثها بصمت عند وجود إنترنت
const CACHE = 'idara-manager-v1';
const FILES = ['./', './index.html', './manifest.json', './first-run.js', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;          // Supabase وغيره: مباشرة من الشبكة

  if (req.mode === 'navigate') {                        // فتح الصفحة: من الذاكرة أولاً ثم تحديثها
    e.respondWith(
      caches.match('./index.html').then(cached => {
        const net = fetch(req).then(r => {
          if (r && r.ok) caches.open(CACHE).then(c => c.put('./index.html', r.clone()));
          return r;
        }).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(r => {
      if (r && r.ok) caches.open(CACHE).then(c => c.put(req, r.clone()));
      return r;
    }))
  );
});
