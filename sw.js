/* Formbook offline copy, version 2.54.261226 (written by build/deploy/make_site.py from sw_template.js).
   Keeps the app on the phone so it opens instantly and with no signal. A new version waits until the app's
   "New version ready" bar sends 'skip' (never in the middle of a workout). Saved workouts live in localStorage, not here. */
const V='formbook-2.54.261226';
const FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "packs/frames-2.54.261226.json", "packs/food-2.54.261226.json", "packs/spin-2.54.261226.json", "packs/zxing-2.54.261226.js", "packs/pics-2.54.261226.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('formbook-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){
  /* the app page: the saved copy first (instant, works offline), the network only if nothing is saved yet */
  e.respondWith(caches.open(V).then(c=>c.match('./')).then(res=>res||fetch(r)));
  return;
 }
 e.respondWith(caches.match(r).then(res=>res||fetch(r)));
});
