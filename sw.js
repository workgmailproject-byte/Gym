const F=['./','index.html','manifest.json','i192.png','i512.png'];
self.oninstall=e=>e.waitUntil(caches.open('g2').then(c=>c.addAll(F)));
self.onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
