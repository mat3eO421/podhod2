const CACHE='podhod-shell-v15';
const FILES=['./','./index.html','./app.js?v=15','./muscles.js','./style.css?v=15','./manifest.webmanifest','./barbell.svg','./icon.svg','./icon-192.png','./icon-512.png'];
const shell=new Set(FILES.map(path=>new URL(path,self.registration.scope).href));

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(FILES.map(path=>new Request(path,{cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('podhod-shell-')&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  url.hash='';
  if(request.mode==='navigate')url.search='';
  if(request.method!=='GET'||!shell.has(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(request,{cache:'no-cache'});
      if(response.ok&&!response.redirected){
        await cache.put(url.href,response.clone()).catch(()=>{});
      }
      return response;
    }catch{
      return await cache.match(url.href)||Response.error();
    }
  })());
});
