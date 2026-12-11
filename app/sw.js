const CACHE='lauden-omare-app-1';
const base=new URL('./',self.location.href);
const url=n=>new URL(n,base).href;
const files=['./','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lauden-omare-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
 if(e.request.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===new URL('index.html',base).pathname)) {
   e.respondWith(fetch(e.request).catch(()=>caches.match(url('./'))));
 }else if(files.slice(1).some(n=>u.href===url(n))) e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
