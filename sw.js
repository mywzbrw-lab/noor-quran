const V='nq-shell-v10';
const SHELL=['./','index.html','style.css','app.js','manifest.webmanifest','fonts/AmiriQuran.ttf','fonts/Tajawal.ttf','data/meta.json','data/pages.json','data/adhkar.json','data/tafsir.json','data/words.json','data/timing.json','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nq-shell')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin&&u.pathname.includes('/audio/')){
    e.respondWith((async()=>{const c=await caches.open('nq-audio-v1');const hit=await c.match(u.href);if(!hit)return fetch(e.request);
      const range=e.request.headers.get('range');if(!range)return hit;const b=await hit.blob();const m=/bytes=(\d+)-(\d*)/.exec(range);const st=+m[1],en=m[2]?+m[2]:b.size-1;
      return new Response(b.slice(st,en+1),{status:206,headers:{'content-type':'audio/mpeg','content-range':`bytes ${st}-${en}/${b.size}`,'content-length':en-st+1}})})());
    return;
  }
  if(u.origin===location.origin){
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match('index.html'))));
    return;
  }
  if(u.hostname.endsWith('mp3quran.net')){ // audio: serve from the audio cache when present, honour Range
    e.respondWith((async()=>{const c=await caches.open('nq-audio-v1');const hit=await c.match(e.request.url);if(!hit)return fetch(e.request);
      const range=e.request.headers.get('range');if(!range)return hit;const b=await hit.blob();const m=/bytes=(\d+)-(\d*)/.exec(range);const s=+m[1],en=m[2]?+m[2]:b.size-1;
      return new Response(b.slice(s,en+1),{status:206,headers:{'content-type':'audio/mpeg','content-range':`bytes ${s}-${en}/${b.size}`,'content-length':en-s+1}})})());
  }
});
