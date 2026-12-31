const V='tusach-f97603090a',F=['./','manifest.json','icon.png','config.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tusach-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
const p=e.request.mode==='navigate'?'./':e.request,hit=()=>caches.open(V).then(c=>c.match(p,{ignoreSearch:true}));
if(u.pathname.endsWith('config.js'))e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)(await caches.open(V)).put('config.js',r.clone());return r}).catch(hit));
else e.respondWith(hit().then(r=>r||fetch(e.request)))});
