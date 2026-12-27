/* Service worker BaganKita (GitHub Pages).
 * Menyimpan halaman pembungkus & ikon agar aplikasi bisa dipasang dan tetap terbuka cepat.
 * Data turnamen tetap selalu diambil langsung dari Google Apps Script (tidak di-cache). */
const CACHE='bagankita-v2.16.0';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/favicon.svg', './icons/badge-96.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE && x !== 'bk-app').map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('config.json')) return;   // config & Apps Script selalu langsung
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});

// Notifikasi skor live: ketuk = buka aplikasi; tombol "Lepas pin" = tutup notifikasi
self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'lepas') return;
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
