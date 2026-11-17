// Student Manager service worker: opens the app screen instantly and keeps it working with a weak connection.
// Bump VERSION when you add or rename files below.
const VERSION='sm-v1';
const CORE=['./','./index.html','./manifest.json','./lib/jspdf.umd.min.js','./lib/jspdf.plugin.autotable.min.js','./lib/read-excel-file.min.js',
 './fonts/inter-latin-400-normal.woff2','./fonts/inter-latin-500-normal.woff2','./fonts/inter-latin-600-normal.woff2','./fonts/inter-latin-700-normal.woff2',
 './icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 // never touch the server API or other websites: only this app's own files
 if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put('./',c));return res}).catch(()=>caches.match('./').then(m=>m||caches.match('./index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})))});
