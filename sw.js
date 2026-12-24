// The newest version comes from the network, the saved one opens offline.
const store='rubezh'
const files=['./','manifest.webmanifest','icon-180.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(store).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 if(e.request.url.includes('version.json'))return
 e.respondWith((async()=>{
  const cache=await caches.open(store),key=e.request.mode==='navigate'?'./':e.request
  try{
   const r=await fetch(e.request,{cache:'no-cache'})
   if(r.ok)e.waitUntil(cache.put(key,r.clone()))
   return r
  }catch(error){
   const saved=await cache.match(key)
   if(saved)return saved
   throw error
  }
 })())
})
