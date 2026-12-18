// 인터넷이 없어도 열리게: 화면만 저장한다 (사진과 영상은 여기 들어오지 않는다)
const C='ijun-album-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ijun-album-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  const mine=u.origin==location.origin&&F.some(f=>new URL(f,registration.scope).href==u.origin+u.pathname),font=/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!mine&&!font)return;
  const net=()=>fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
  e.respondWith(font?caches.match(r).then(x=>x||net()):net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())));
});
