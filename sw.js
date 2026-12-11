/* Expense Tracker service worker v1.5 - network first, so a newly uploaded page always reaches the phone.
   Falls back to the cached copy only when offline. */
const CACHE='expenses-v1.5';
self.addEventListener('install',()=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    try{const res=await fetch(r,{cache:'no-store'});if(res&&res.ok){const c=await caches.open(CACHE);c.put(r,res.clone())}return res}
    catch(err){const m=await caches.match(r);if(m)return m;throw err}})())});
