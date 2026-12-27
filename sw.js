const files = ['./', 'index.html', 'privacy.html', 'style.css', 'app.js', 'letter.js', 'scene.js', 'i18n.js', 'countdown.js', 'crypto.js', 'qrcode.js', 'three.module.js', 'manifest.json', 'assets/postal.svg',
  ...['great-vibes', 'eb-garamond'].map(f => `assets/fonts/${f}-latin-400-normal.woff2`),
  ...['logo-new-year', 'balloons-3d', 'glasses-3d', 'gifts-3d', 'champagne-3d', 'bow-3d', 'clock-3d', 'hats-3d', 'candles-3d', 'streamers-3d'].map(f => `assets/3d/${f}.png`)];
self.addEventListener('install', e => e.waitUntil(caches.open('capsule-v3').then(c => Promise.allSettled(files.map(f => c.add(f))))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('capsule-v3').then(async c => {
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch { return (await c.match(e.request, { ignoreSearch: true })) || Response.error(); }
  }));
});
