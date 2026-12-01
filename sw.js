const C="scheda-v8";
const FILES=["./index.html","./dieta.js"];
// reload: salta la cache HTTP, così la versione nuova è davvero nuova
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Serve dalla cache subito (pagina e dati della dieta), intanto aggiorna in background se c'è rete
self.addEventListener("fetch",e=>{
  const nav=e.request.mode=="navigate";
  if(!nav&&!new URL(e.request.url).pathname.endsWith("/dieta.js"))return;
  const key=nav?FILES[0]:FILES[1];
  e.respondWith(caches.open(C).then(async c=>{
    const net=fetch(key,{cache:"no-cache"}).then(r=>{if(r.ok)c.put(key,r.clone());return r}).catch(()=>null);
    return (await c.match(key))||(await net)||Response.error();
  }));
});
// Notifiche push: il Worker manda {title, body, tab, tag}
self.addEventListener("push",e=>{
  let d={};try{d=e.data.json()}catch(_){d={body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Eat. Train. Repeat",{body:d.body||"",tag:d.tag,data:{tab:d.tab||"D"}}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const tab=e.notification.data?.tab||"D";
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    if(cs.length){cs[0].postMessage({tab});return cs[0].focus()}
    return clients.openWindow("./?tab="+tab);
  }));
});
