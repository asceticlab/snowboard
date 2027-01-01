// Replaced at build time. Each installation owns only its own scope's files.
const prefix='fall-line:'+self.registration.scope+':'
const cacheName=prefix+'7a50da7c2067cceb'
const files=["index.html","manifest.webmanifest","apple-touch-icon.png","favicon-16x16.png","favicon-32x32.png","favicon-48x48.png","favicon-96x96.png","favicon.ico","icon-192x192.png","icon-512x512.png"]
const urls=new Set(files.map(file=>new URL(file,self.registration.scope).href))
const index=new URL('index.html',self.registration.scope).href
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const old=await caches.keys()
  await Promise.all(old.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 url.search=''
 if(url.href===self.registration.scope)url.href=index
 if(!urls.has(url.href))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  return await cache.match(url.href) || fetch(event.request)
 })())
})
