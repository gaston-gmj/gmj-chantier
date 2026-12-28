/* page de lancement : disponible même si le réseau est lent ; rien d'autre n'est gardé */
const C="gmjg-1",F=["./","manifest.json","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(F))); self.skipWaiting() });
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{ if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin) return; e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(C).then(x=>x.put(e.request,c)) } return r }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./")))) });
