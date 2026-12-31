/* GMJ Chantier : l'application reste ouvrable sans réseau (la page est servie depuis le cache si le réseau manque) */
const C="gmj-chantier-v46", F=["./","index.html","manifest.json","icon-192.png","icon-512.png","polices/barlow-latin-500-normal.woff2","polices/barlow-latin-600-normal.woff2","polices/barlow-latin-700-normal.woff2","polices/barlow-latin-ext-500-normal.woff2","polices/barlow-latin-ext-600-normal.woff2","polices/barlow-latin-ext-700-normal.woff2"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(F))); self.skipWaiting() });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==C).map(k=>caches.delete(k))))); self.clients.claim() });
self.addEventListener("fetch",e=>{ const u=new URL(e.request.url); if(e.request.method!=="GET"||u.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{ const c=r.clone(); caches.open(C).then(x=>x.put(e.request,c)); return r }).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html")))) });
