// Suối chữ Bahnar – phiên bản 2026-12-08d
// Có mạng: luôn lấy bản mới nhất rồi lưu lại. Mất mạng: mở bản đã lưu (tải sẵn cả tranh).
const CACHE='suoi-chu-2026-12-08d';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-180.png", "./img/s1.jpg?v=2026-12-08d", "./img/s10.jpg?v=2026-12-08d", "./img/s11.jpg?v=2026-12-08d", "./img/s12.jpg?v=2026-12-08d", "./img/s13.jpg?v=2026-12-08d", "./img/s14.jpg?v=2026-12-08d", "./img/s15.jpg?v=2026-12-08d", "./img/s16.jpg?v=2026-12-08d", "./img/s17.jpg?v=2026-12-08d", "./img/s17c.jpg?v=2026-12-08d", "./img/s18.jpg?v=2026-12-08d", "./img/s19.jpg?v=2026-12-08d", "./img/s20.jpg?v=2026-12-08d", "./img/s21a.jpg?v=2026-12-08d", "./img/s21b.jpg?v=2026-12-08d", "./img/s22.jpg?v=2026-12-08d", "./img/s25.jpg?v=2026-12-08d", "./img/s26a.jpg?v=2026-12-08d", "./img/s26b.jpg?v=2026-12-08d", "./img/s27.jpg?v=2026-12-08d", "./img/s28.jpg?v=2026-12-08d", "./img/s3.jpg?v=2026-12-08d", "./img/s31.jpg?v=2026-12-08d", "./img/s4.jpg?v=2026-12-08d", "./img/s5.jpg?v=2026-12-08d", "./img/s6.jpg?v=2026-12-08d", "./img/s7.jpg?v=2026-12-08d", "./img/s8.jpg?v=2026-12-08d", "./img/s9.jpg?v=2026-12-08d"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url); if(req.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/img/')){ // tranh: lấy trong máy trước cho nhanh
  e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res})));return;}
 e.respondWith(fetch(req,{cache:'no-cache'}).then(res=>{
   if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}
   return res;
 }).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
