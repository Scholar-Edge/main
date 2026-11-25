/* ScholarEdge service worker: keeps the app shell available and fast. Network first, so updates always arrive; cache only as a fallback.
   It never touches other sites, so logins, results and payments always go straight to Supabase and Stripe. */
const V='scholaredge-v3';
const CORE=['./','index.html','app.html','app.js','site.js','styles.css','demo.js','pricing-diff.js','install.js','manifest.webmanifest','logo.svg','icon-192.png','icon-512.png','apple-touch-icon.png','guide.html','coverage.html','pricing.html','parents.html','faq.html','victoria.html','prepare.html','tips.html','install.html','books.svg','chart.svg','clock.svg','hero.svg','pic1.svg','pic2.svg','pic3.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
