// Service Worker: guarda os arquivos no aparelho para o app abrir sem internet.
// Ao mudar qualquer arquivo, aumente o número da versão (V) para atualizar o cache.
const V='krogym-v2',F=['./','index.html','style.css','app.js','extra.js','cloud.js','config.js','vendor/supabase.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/logo.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(caches.match(e.request).then(r=>{const n=fetch(e.request).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res}).catch(()=>r||caches.match('index.html'));return r||n}))});
