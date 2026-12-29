/* Legt die App vollständig auf dem Gerät ab. Es werden keine Daten übertragen. */
const C = 'sitzungstool-11', FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
/* Einstellung „Automatische Updates“: Ist sie aus, bricht die Installation einer neuen Version ab und die alte läuft weiter.
   Die erste Installation gelingt immer. Diese Prüfung muss in jeder künftigen Version stehen. */
const erlaubt = async () => { if (!self.registration.active) return; const r = await (await caches.open('st-einstellungen')).match('./auto-update'); if (r && await r.text() === 'aus') throw new Error('Automatische Updates sind ausgeschaltet'); };
self.addEventListener('install', e => e.waitUntil(erlaubt().then(() => caches.open(C)).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sitzungstool-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : null)).then(r => r || fetch(e.request))); });
