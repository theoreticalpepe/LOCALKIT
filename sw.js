const CACHE="localkit-v3";
const SHELL=["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./icon.svg"];
const QR_LIB="https://cdn.jsdelivr.net/npm/qrcode@1.5.4/build/qrcode.min.js";
const PDF_LIB="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(SHELL);
    try{await cache.add(QR_LIB)}catch(error){/* QR can load online on demand */}
    try{await cache.add(PDF_LIB)}catch(error){/* PDF tools can load online on demand */}
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith("localkit-")&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(url.origin===location.origin||(url.href===QR_LIB||url.href===PDF_LIB)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const cached=await cache.match(event.request);
      if(cached)return cached;
      try{
        const response=await fetch(event.request);
        if(response.ok)await cache.put(event.request,response.clone());
        return response;
      }catch(error){
        if(cached)return cached;
        if(event.request.mode==="navigate")return cache.match("./index.html");
        throw error;
      }
    })());
  }
});
