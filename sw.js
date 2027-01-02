// Guarda la demo en el dispositivo: abre aunque no haya señal y siempre busca primero lo más nuevo
importScripts('js/avisos-sw.js');
const V='demo-93f8970d96';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{const h=await(await fetch('./',{cache:'reload'})).text(),l=[...h.matchAll(/(?:src|href)="((?:js\/|app\.|portada\.|logo|icono|manifest)[^"]*)"/g)].map(m=>m[1]);await c.addAll(['./',...new Set(l)].map(u=>new Request(u,{cache:'reload'})))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('demo-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,k))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
