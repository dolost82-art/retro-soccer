// Always tries the internet first, so updates arrive straight away. The saved copy is only used offline
const C='toe-punt-1',CORE=['./','app.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('toe-punt-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname),own=u.origin==location.origin&&u.href.startsWith(self.registration.scope);if(e.request.method!='GET'||!font&&!own)return;
 const page=e.request.mode=='navigate',key=page?self.registration.scope:e.request,save=r=>{if(r.ok||r.type=='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return r};
 e.respondWith(font?caches.match(key).then(r=>r||fetch(e.request).then(save)):fetch(e.request).then(save).catch(()=>caches.match(key).then(r=>r||Response.error())))});
