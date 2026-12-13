const C='ravito-v1',L='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const F=['./','index.html','manifest.json',L+'leaflet.min.js',L+'leaflet.min.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
