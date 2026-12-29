// Erst Netz, dann Speicher: Updates kommen an, ohne Internet läuft die letzte Version.
const C='backstube';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','lader.js','inhalt.bin','gabarito.woff2','icon.svg','manifest.webmanifest'])).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
