'use strict';
const version='phuket-trip-2026-v4';
const root=self.registration.scope;
const assets=['','manifest.webmanifest','wave-192.png','wave-512.png'].map(f=>new URL(f,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(version);
 await store.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('phuket-trip-2026-')&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||!url.href.startsWith(root))return;
 // All calendar, map and reservation links use the same offline document.
 url.hash='';
 if(req.mode==='navigate')url.search='';
 if(url.search)return;
 const key=url.href===root+'index.html'?root:url.href;
 if(!assets.includes(key))return;
 const fresh=(async()=>{
  const res=await fetch(req,{cache:'no-cache'});
  if(!res.ok)throw Error('Network response '+res.status);
  const copy=res.clone();
  try{await (await caches.open(version)).put(key,copy)}catch{}
  return res;
 })();
 event.waitUntil(fresh.then(()=>{},()=>{}));
 event.respondWith((async()=>{
  const cached=await (await caches.open(version)).match(key);
  if(!cached)return fresh;
  if(key!==root)return cached;
  return Promise.race([fresh.catch(()=>cached),new Promise(resolve=>setTimeout(()=>resolve(cached),2000))]);
 })());
});