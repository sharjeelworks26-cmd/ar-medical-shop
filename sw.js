const V='shop-v15',F=['./','index.html','app.js','manifest.json','icon-192.png','icon-512.png','logo.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))).then(()=>self.skipWaiting()))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n))).then(()=>self.clients.claim()))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
// Send waiting entries when the network returns, even if the app is closed
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('shop',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=no});
async function send(){const db=await idb();const o=await new Promise(ok=>{const r=db.transaction('s').objectStore('s').get('outbox');r.onsuccess=()=>ok(r.result)});
if(!o||!o.url||!o.entries.length)return;const r=await fetch(o.url,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({key:o.key,entries:o.entries})});if(!(await r.json()).ok)throw new Error('send')}
self.addEventListener('sync',e=>{if(e.tag==='send')e.waitUntil(send())});
