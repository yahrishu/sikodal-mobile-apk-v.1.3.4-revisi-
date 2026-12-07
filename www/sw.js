/* Service worker SIKODAL Mobile
 * - Menyimpan tampilan aplikasi (app shell) supaya cepat dibuka & tetap tampil saat sinyal hilang.
 * - Data dari server (API) TIDAK pernah disimpan di HP.
 * Naikkan VERSI setiap kali file aplikasi diperbarui.
 */
const VERSI = 'sikodal-m-1.3.4';
const SHELL = ['./', 'index.html', 'app.css?v=1.3.4', 'app.js?v=1.3.4', 'manifest.webmanifest',
  'icons/logo.png', 'icons/icon-96.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSI).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('.php')) return;                 // API & data: selalu langsung ke server
  if (url.origin !== location.origin && !url.hostname.includes('fonts.')) return;

  // Tampilan aplikasi: ambil dari cache dulu, sambil memperbarui di belakang layar
  e.respondWith(caches.open(VERSI).then(async cache => {
    const tersimpan = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
    const baru = fetch(req).then(res => {
      if (res && res.ok && (res.type === 'basic' || res.type === 'cors')) cache.put(req, res.clone());
      return res;
    }).catch(() => tersimpan || (req.mode === 'navigate' ? cache.match('index.html') : undefined));
    return tersimpan || baru;
  }));
});
