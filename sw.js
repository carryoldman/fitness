const V='muscu-1e071fb7fe',F=["./", "schemas.json", "b400.woff2", "b600.woff2", "c700.woff2", "icon-180.png", "icon-512.png", "manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('muscu-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  /* Page : réseau d'abord (3 s au plus), sinon la copie gardée ; le reste : copie gardée d'abord */
  if(e.request.mode==='navigate')return e.respondWith(caches.open(V).then(c=>Promise.race([fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok)c.put('./',r.clone());return r}),new Promise(z=>setTimeout(z,3000))]).catch(()=>null).then(r=>r||c.match('./'))));
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
