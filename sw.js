// Çevrimdışı çalışma: oyun dosyaları ve yazı tipleri ilk açılışta saklanır.
// Sayfa önce ağdan istenir (güncellemeler hemen gelsin), ağ yoksa saklanan kopya açılır.
const V='ek-ustasi-v2';
const FILES=['./','./index.html','./manifest.webmanifest','./ikon-192.png','./ikon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(r,res)=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>keep(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));return}
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>keep(r,res))))});
