// Offline copy. Network first so updates arrive; cache when there is no signal.
const C='store-order-2',F=['./','products.js','pricebook.js','zxing.js','zxing-wasm.js','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r})
    .catch(async()=>await caches.match(e.request,{ignoreSearch:true})||Response.error()));
});
