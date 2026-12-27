/* Najprej omrežje, da posodobitve pridejo same; brez interneta zadnja shranjena različica. */
const C='organizator-1',F=['./','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('organizator-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate',key=nav?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C);try{const r=await Promise.race([fetch(e.request,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(()=>n(new Error('t')),4000))]);if(r.ok)c.put(key,r.clone());return r}catch(x){return(await c.match(key))||(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)}})())});
