const F=['./','index.html','manifest.json','i192.png','i512.png'];
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open('g6').then(c=>c.addAll(F)))};
self.onactivate=e=>e.waitUntil(clients.claim());
// network first, cache when offline (also keeps the fonts)
self.onfetch=e=>e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open('g6').then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
