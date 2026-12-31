// Bump VERSION after every change. Network first, so updates arrive; cache is the offline fallback.
const VERSION='paisaorbit-v6';
const FILES=['./','./index.html','./config.js','./web.js','./auth.js','./term.js','./dash.js','./extra.js','./manifest.json','./icon-192.png','./r.woff2','./b.woff2','./ocr-core.js','./ocr-eng.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('paisaorbit')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(/ocr-|woff2|png/.test(r.url))return e.respondWith(caches.match(r).then(h=>h||fetch(r)));
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
