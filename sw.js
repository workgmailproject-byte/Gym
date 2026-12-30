const V='g10',F=['./','index.html','manifest.json','i192.png','i512.png'];
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))};
// delete old versions so offline never shows them
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{const q=e.request;if(q.method!='GET')return;const nav=q.mode=='navigate',key=nav?'index.html':q;
e.respondWith(fetch(q).then(r=>{if(r.ok||r.type=='opaque'){const x=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(key,x)))}return r}).catch(()=>caches.open(V).then(c=>c.match(key,{ignoreSearch:true}))))};
