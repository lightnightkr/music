/* 악보 작업실 offline cache: page network-first, libraries/sounds cache-first.
   Every answer also carries the cross-origin isolation headers, which lets the separation model use several processor cores. */
const V='akbo-ddb106a2b6',CORE=["./", "index.html", "manifest.webmanifest", "lib/abcjs-basic-min.js", "lib/Tone.js", "icons/icon-192.png"];
const iso=res=>{if(!res||res.status===0||res.type==='opaque')return res;const h=new Headers(res.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');h.set('Cross-Origin-Resource-Policy','cross-origin');return new Response(res.status===204||res.status===304?null:res.body,{status:res.status,statusText:res.statusText,headers:h});};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('akbo-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
 if(page){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))).then(iso));return;}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})).then(iso));});
