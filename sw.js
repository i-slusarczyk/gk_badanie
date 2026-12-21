const key='przejscie:'+self.registration.scope+'v4';
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 if(e.request.mode==='navigate' && [self.registration.scope,self.registration.scope+'index.html'].includes(e.request.url)){
 e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match('./index.html'))))
 }
};
