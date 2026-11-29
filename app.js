'use strict';
const ICONS={"home": "<path d=\"M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z\"/>", "mushaf": "<path d=\"M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z\"/><path d=\"M12 6v13\"/>", "listen": "<path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/>", "adhkar": "<path d=\"M12 21c-5-3-8-6-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-3 7-8 10z\"/>", "more": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "prayer": "<path d=\"M12 3c1 2 1 4 0 5-1-1-1-3 0-5zM5 21V11a7 7 0 0 1 14 0v10M3 21h18M9 21v-5a3 3 0 0 1 6 0v5\"/>", "qibla": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5z\"/>", "tasbih": "<circle cx=\"12\" cy=\"5\" r=\"2\"/><circle cx=\"18\" cy=\"9\" r=\"2\"/><circle cx=\"18\" cy=\"16\" r=\"2\"/><circle cx=\"12\" cy=\"20\" r=\"2\"/><circle cx=\"6\" cy=\"16\" r=\"2\"/><circle cx=\"6\" cy=\"9\" r=\"2\"/>", "bm": "<path d=\"M6 3h12v18l-6-4-6 4z\"/>", "wird": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2\"/>", "share": "<circle cx=\"6\" cy=\"12\" r=\"2\"/><circle cx=\"18\" cy=\"6\" r=\"2\"/><circle cx=\"18\" cy=\"18\" r=\"2\"/><path d=\"M8 11l8-4M8 13l8 4\"/>", "play": "<path d=\"M7 4l13 8-13 8z\" fill=\"currentColor\"/>", "pause": "<path d=\"M8 5v14M16 5v14\"/>", "download": "<path d=\"M12 4v11M7 11l5 5 5-5M5 20h14\"/>", "check": "<path d=\"M5 12l5 5 9-10\"/>", "close": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "prev": "<path d=\"M18 5v14M16 5L7 12l9 7z\" fill=\"currentColor\"/>", "next": "<path d=\"M6 5v14M8 5l9 7-9 7z\" fill=\"currentColor\"/>", "back": "<path d=\"M4 12a8 8 0 1 0 3-6M4 4v5h5\"/>", "fwd": "<path d=\"M20 12a8 8 0 1 1-3-6M20 4v5h-5\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>", "moon": "<path d=\"M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z\"/>", "repeat": "<path d=\"M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3\"/>", "book": "<path d=\"M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z\"/><path d=\"M12 6v13M7 9h2M15 9h2\"/>", "palette": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3v18\"/><path d=\"M12 3a9 9 0 0 1 0 18z\" fill=\"currentColor\"/>", "hadith": "<path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M14 3v5h5M9 13h7M9 17h7\"/>"};
const ico=(n,sz=26)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;
const plain=s=>s.replace(/ا\u0653/g,'آ').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/ٱ/g,'ا').replace(/ءا/g,'آ');
const ayahsWord=n=>n===1?'آية':n===2?'آيتان':n<=10?'آيات':'آية';
document.querySelectorAll('[data-ic]').forEach(b=>b.innerHTML=ico(b.dataset.ic,b.id==='pl-play'?28:22));document.querySelectorAll('#tabs i').forEach(i=>i.innerHTML=ico(i.dataset.i,24));
const $=(s,r=document)=>r.querySelector(s);
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const store={get(k,d){try{const v=localStorage.getItem('nq.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){localStorage.setItem('nq.'+k,JSON.stringify(v))}};
let META,PAGES,ADHKAR,TAFSIR;
const view=$('#view'),audio=$('#audio');
const S={tmode:store.get('tmode',false),tab:'home',page:store.get('page',1),dark:store.get('dark',false),fs:store.get('fs',26),rec:store.get('rec',123),cur:null,queueDl:false};
S.theme=store.get('theme',S.dark?'dark':'cream');const applyTheme=()=>{document.body.classList.remove('dark','white');if(S.theme==='dark')document.body.classList.add('dark');if(S.theme==='white')document.body.classList.add('white');S.dark=S.theme==='dark';store.set('theme',S.theme)};applyTheme();document.documentElement.style.setProperty('--fs',S.fs+'px');
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2200)}
function sheet(html,onopen){const s=$('#sheet');S.sheetOpen=true;s.innerHTML='<div><div class="szb"><button id="sz-m">أ−</button><button id="sz-p">أ+</button></div>'+html+'</div>';s.hidden=false;const z=d=>{const v=Math.max(.8,Math.min(1.8,+(store.get('sfs',1)+d).toFixed(2)));store.set('sfs',v);s.firstChild.style.fontSize=v+'em'};s.firstChild.style.fontSize=store.get('sfs',1)+'em';s.firstChild.querySelector('#sz-m').onclick=()=>z(-.1);s.firstChild.querySelector('#sz-p').onclick=()=>z(.1);s.onclick=e=>{if(e.target===s)closeSheet()};onopen&&onopen(s.firstChild)}
function closeSheet(){S.sheetOpen=false;$('#sheet').hidden=true}
async function j(u){const r=await fetch(u);return r.json()}
const surah=n=>META.surahs[n-1];
const recOf=id=>META.reciters.find(r=>r.id==id)||META.reciters[0];
const pad3=n=>String(n).padStart(3,'0');
const audioUrl=(rid,n)=>recOf(rid).server+pad3(n)+'.mp3';
const fmtMB=b=>AR((b/1048576).toFixed(0))+' م.ب';

/* ---------- storage / audio cache ---------- */
const AC='nq-audio-v1';
async function cachedSet(rid){const c=await caches.open(AC);const ks=await c.keys();const set=new Set();const base=recOf(rid).server;ks.forEach(k=>{if(k.url.startsWith(base))set.add(parseInt(k.url.slice(base.length)))});return set}
async function downloadSurah(rid,n,onp){
  const url=audioUrl(rid,n),c=await caches.open(AC);
  if(await c.match(url))return;
  const r=await fetch(url,{mode:'cors'});if(!r.ok)throw new Error('http '+r.status);
  const total=+r.headers.get('content-length')||0;const rd=r.body.getReader();const parts=[];let got=0;
  for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;onp&&onp(total?got/total:0)}
  await c.put(url,new Response(new Blob(parts),{headers:{'content-type':'audio/mpeg','content-length':got}}));
}
async function removeSurah(rid,n){(await caches.open(AC)).delete(audioUrl(rid,n))}
let dl={run:false,stop:false,done:0,total:0,cur:0,pct:0,rid:0};
async function downloadAll(rid,list,rerender){
  if(dl.run)return;dl={run:true,stop:false,done:0,total:list.length,cur:0,pct:0,rid};
  try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist()}catch(e){}
  for(const n of list){
    if(dl.stop)break;dl.cur=n;
    for(let t=0;t<3&&!dl.stop;t++){try{await downloadSurah(rid,n,p=>{dl.pct=p;rerender&&rerender(true)});break}catch(e){if(t==2){toast('تعذر تحميل سورة '+surah(n).name+'، تأكد من الإنترنت');dl.stop=true}}}
    dl.done++;rerender&&rerender()
  }
  dl.run=false;rerender&&rerender();
}

/* ---------- player ---------- */
let blobUrl=null;
const fmtT=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return AR((h?h+':':'')+(h?String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0'))};
const posKey=(rid,n)=>rid+':'+n;
function savePos(){if(!S.cur)return;const t=audio.currentTime||0;if(!t||!isFinite(t))return;const pm=store.get('posmap',{});pm[posKey(S.cur.rid,S.cur.n)]=Math.round(t);store.set('posmap',pm);store.set('poslast',{rid:S.cur.rid,n:S.cur.n})}
function savedPos(rid,n){return (store.get('posmap',{})[posKey(rid,n)])||0}
async function play(rid,n){
  S.cur={rid,n};S.recov=0;store.set('rec',rid);S.rec=rid;if(!TIMING)j('data/timing.json').then(t=>TIMING=t).catch(()=>{});
  const url=audioUrl(rid,n);let src=url;
  try{const c=await caches.open(AC);const m=await c.match(url);if(m){if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=URL.createObjectURL(await m.blob());src=blobUrl}}catch(e){}
  audio.src=src;audio.playbackRate=store.get('speed',1);
  const t0=savedPos(rid,n);
  const seek0=()=>{if(t0>10&&(!isFinite(audio.duration)||!audio.duration||t0<audio.duration-20)){try{audio.currentTime=t0;toast('استئناف من '+fmtT(t0))}catch(e){}}};
  if(audio.readyState>=1)seek0();else audio.addEventListener('loadedmetadata',seek0,{once:true});
  try{await audio.play()}catch(e){toast('تعذر التشغيل. تحقق من الإنترنت أو حمّل السورة.')}
  $('#player').hidden=false;$('#pl-name').textContent='سورة '+plain(surah(n).name);$('#pl-rec').textContent=recOf(rid).name;$('#pl-speed').textContent=AR(audio.playbackRate)+'×';
  if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:'سورة '+plain(surah(n).name),artist:recOf(rid).name,album:'نور القرآن',artwork:[{src:'icons/icon-512.png',sizes:'512x512',type:'image/png'}]});
    navigator.mediaSession.setActionHandler('play',()=>audio.play());navigator.mediaSession.setActionHandler('pause',()=>audio.pause());
    navigator.mediaSession.setActionHandler('nexttrack',()=>step(1));navigator.mediaSession.setActionHandler('previoustrack',()=>step(-1))}
}
function step(d){if(!S.cur)return;const n=S.cur.n+d;if(n>=1&&n<=114)play(S.cur.rid,n)}
audio.addEventListener('timeupdate',()=>{if(audio.duration)$('#pl-seek').value=audio.currentTime/audio.duration*1000;try{followTick()}catch(e){}});
audio.addEventListener('play',()=>$('#pl-play').innerHTML=ico('pause',26));audio.addEventListener('pause',()=>$('#pl-play').innerHTML=ico('play',26));
audio.addEventListener('ended',()=>{if(S.cur){const pm=store.get('posmap',{});delete pm[posKey(S.cur.rid,S.cur.n)];store.set('posmap',pm)}if(S.loop&&S.cur)play(S.cur.rid,S.cur.n);else step(1)});
$('#pl-seek').oninput=e=>{if(audio.duration)audio.currentTime=e.target.value/1000*audio.duration};
$('#pl-play').onclick=()=>audio.paused?audio.play():audio.pause();
$('#pl-prev').onclick=()=>step(-1);$('#pl-next').onclick=()=>step(1);
$('#pl-back').onclick=()=>audio.currentTime=Math.max(0,audio.currentTime-15);$('#pl-fwd').onclick=()=>audio.currentTime+=15;
$('#pl-speed').onclick=()=>{const sp=[1,1.25,1.5,0.75],i=(sp.indexOf(audio.playbackRate)+1)%4;audio.playbackRate=sp[i];store.set('speed',sp[i]);$('#pl-speed').textContent=AR(sp[i])+'×'};
let sleepT=null;$('#pl-sleep').onclick=()=>{const opts=[0,15,30,60],cur=S.sleep||0,nx=opts[(opts.indexOf(cur)+1)%4];S.sleep=nx;clearTimeout(sleepT);if(nx){sleepT=setTimeout(()=>{audio.pause();S.sleep=0;toast('انتهى مؤقّت النوم');$('#pl-sleep').classList.remove('on')},nx*60000);toast('سيتوقف الصوت بعد '+AR(nx)+' دقيقة')}else toast('أُلغي مؤقّت النوم');$('#pl-sleep').classList.toggle('on',!!nx)};
$('#pl-loop').onclick=()=>{S.loop=!S.loop;$('#pl-loop').classList.toggle('on',S.loop);toast(S.loop?'تكرار السورة':'إيقاف التكرار')};
$('#pl-close').onclick=()=>{audio.pause();$('#player').hidden=true;S.cur=null};
audio.addEventListener('timeupdate',()=>{const n=Date.now();if(n-(S._ps||0)>5000){S._ps=n;savePos()}});
audio.addEventListener('pause',savePos);
audio.addEventListener('play',()=>{S.recov=0});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')savePos()});
window.addEventListener('pagehide',savePos);
let wdLast=0,wdStall=0;
setInterval(()=>{if(!S.cur||audio.paused||audio.seeking||!isFinite(audio.currentTime))return;
  if(audio.currentTime>wdLast+0.2){wdLast=audio.currentTime;wdStall=0;return}
  wdStall++;if(wdStall<3)return;wdStall=0;
  if(S.recov===undefined)S.recov=0;if(S.recov>=3){toast('تعذر استكمال التشغيل. تحقق من الإنترنت');return}
  S.recov++;const t=audio.currentTime||0;savePos();toast('إعادة الاتصال بالصوت...');
  try{const src=audio.currentSrc||audio.src;let done=false;
    const cont=()=>{if(done)return;done=true;try{if(t>1&&isFinite(audio.duration)&&audio.duration)audio.currentTime=Math.min(Math.max(0,t-1),audio.duration-1)}catch(e){}audio.play().catch(()=>{})};
    audio.addEventListener('loadedmetadata',cont,{once:true});
    audio.src=src;audio.load();setTimeout(cont,9000)}catch(e){}
},4000);

/* ---------- reading log / wird ---------- */
function logPage(p){
  const day=todayKey(),w=store.get('wird',{goal:5,days:{}});w.days[day]=w.days[day]||[];if(!w.days[day].includes(p))w.days[day].push(p);store.set('wird',w);
  const k=store.get('khatma',[]);if(!k.includes(p)){k.push(p);store.set('khatma',k)}
}
function streak(){const w=store.get('wird',{goal:5,days:{}});let n=0;const d=new Date();for(;;){const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if((w.days[key]||[]).length>0)n++;else if(n>0||key!==todayKey())break;d.setDate(d.getDate()-1)}return n}

/* ---------- views ---------- */
function setTab(t){S.tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));$('#topsub').textContent='';render();view.scrollTop=0}
function render(){({home:vHome,mushaf:vMushaf,listen:vListen,adhkar:vAdhkar,more:vMore})[S.tab]()}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));

function pageInfo(p){const f=PAGES[p-1][0];const s=surah(f[0]);const juz=[...META.juz].reverse().find(x=>x.page<=p);return{s,juz:juz?juz.juz:1}}

function cheer(t,g,s){if(t>=g)return s>=3?'ما شاء الله! أتممت وردك اليوم وأنت في اليوم '+AR(s)+' على التوالي، ثبّتك الله':'ما شاء الله، أتممت وردك اليوم. بارك الله فيك';if(t>0)return 'بدأت بخير، باقي '+AR(g-t)+' من وردك اليوم';if(s>0)return 'حافظ على مداومتك '+AR(s)+' يوم متتالي، افتح المصحف اليوم';return 'ابدأ وردك اليوم، أحب الأعمال أدومها وإن قل'}
function tickCountdown(){const el=$('#cd');if(!el)return;const d=dayTimes();if(!d){el.hidden=true;return}const now=new Date();let nx=null,diff=0;for(const k of Object.keys(NAMES)){if(k==='Sunrise')continue;const [h,m]=d.t[k].match(/\d+/g);const t=new Date();t.setHours(+h,+m,0,0);if(t>now){nx=k;diff=t-now;break}}if(!nx){el.hidden=true;return}const hh=Math.floor(diff/3600000),mm=Math.floor(diff%3600000/60000);el.hidden=false;el.innerHTML=`<div class="row between"><div><div class="mut">الصلاة القادمة</div><b style="font-size:20px">${NAMES[nx]}</b></div><div style="font-size:22px;color:var(--acc)">بعد ${hh?AR(hh)+' س ':''}${AR(mm)} د</div></div>`}
function vHome(){
  const w=store.get('wird',{goal:5,days:{}}),today=(w.days[todayKey()]||[]).length,k=store.get('khatma',[]).length;
  const pi=pageInfo(S.page);
  view.innerHTML=`
  <div class="card"><div class="mut">آخر موضع قراءة</div><div class="row between"><div><div class="sname">سورة ${plain(pi.s.name)}</div><div class="mut">صفحة ${AR(S.page)} · الجزء ${AR(pi.juz)}</div></div><button class="btn" id="h-cont">تابع القراءة</button></div></div>
  <div class="card" id="cd" hidden></div><div class="card" id="dayah"></div>
  <div class="card"><h3>الورد اليومي</h3><div class="row between mut"><span>اليوم: ${AR(today)} من ${AR(w.goal)} صفحات</span><span>${AR(streak())} يوم متتالي</span></div><div class="bar" style="margin:8px 0"><i style="width:${Math.min(100,today/w.goal*100)}%"></i></div>
  <div class="mut">الختمة: ${AR(k)} من ٦٠٤ صفحة</div><div style="margin-top:8px;color:var(--pri);font-weight:700" class="cheer">${cheer(today,w.goal,streak())}</div><div class="bar" style="margin-top:6px"><i style="width:${k/604*100}%"></i></div></div>
  <div class="tiles"><button class="tile" data-go="prayer"><b>${ico("prayer")}</b>مواقيت الصلاة</button><button class="tile" data-go="qibla"><b>${ico("qibla")}</b>القبلة</button><button class="tile" data-go="tasbih"><b>${ico("tasbih")}</b>السبحة</button><button class="tile" data-go="bm"><b>${ico("bm")}</b>العلامات</button></div>
  <h2 style="margin-top:16px">السور</h2><input type="search" id="q" placeholder="ابحث باسم السورة أو كلمة أو جذر أو معنى"><div class="card list" id="slist"></div>`;
  $('#h-cont').onclick=()=>{setTab('mushaf')};
  view.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{setTab('more');setTimeout(()=>openTool(b.dataset.go),0)});
  const norm=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const draw=q=>{const f=norm(q.trim());$('#slist').innerHTML=META.surahs.filter(s=>!f||norm(s.name).includes(f)||String(s.n)===f||s.en.toLowerCase().includes(f.toLowerCase())).map(s=>`<div data-p="${s.page}" data-n="${s.n}"><span class="num">${AR(s.n)}</span><span class="grow"><span class="sname">${plain(s.name)}</span><br><span class="mut">${s.type} · ${AR(s.ayahs)} ${ayahsWord(s.ayahs)} · صفحة ${AR(s.page)}</span></span><button class="btn alt sm" data-l="${s.n}">${ico('play',14)} استماع</button></div>`).join('')};
  dailyCard();draw('');tickCountdown();clearInterval(vHome.t);vHome.t=setInterval(tickCountdown,30000);
  const flat=()=>vHome.flat||(vHome.flat=PAGES.flatMap((pg,pi)=>pg.map(([s,a,t])=>({s,a,p:pi+1,t,n:norm(t)}))));
  $('#q').oninput=e=>{const v=e.target.value;draw(v);const f=norm(v.trim());let ex=$('#ares');if(!ex){ex=document.createElement('div');ex.id='ares';ex.className='card list';$('#q').after(ex)}
    if(f.length<3){ex.innerHTML='';ex.hidden=true;return}const rs=flat().filter(x=>x.n.includes(f));ex.hidden=!rs.length;ex.innerHTML=(rs.length?'<div class="mut">نتائج في الآيات: '+AR(rs.length)+(rs.length>40?' (أول ٤٠)':'')+'</div>':'')+rs.slice(0,40).map(x=>`<div data-p="${x.p}" data-aya="1"><span class="grow"><span class="sname" style="font-size:19px;line-height:1.9">${x.t}</span><br><span class="mut">${plain(surah(x.s).name)} · آية ${AR(x.a)} · صفحة ${AR(x.p)}</span></span></div>`).join('')};
  $('#q').addEventListener('input',e=>{clearTimeout(vHome.ms);vHome.ms=setTimeout(()=>meanSearch(e.target.value),350)});
  document.addEventListener('click',e=>{const r=e.target.closest('#ares [data-p]');if(r){S.page=+r.dataset.p;store.set('page',S.page);setTab('mushaf')}},{once:true});
  $('#slist').onclick=e=>{const l=e.target.closest('[data-l]');if(l){play(S.rec,+l.dataset.l);return}const r=e.target.closest('[data-p]');if(r){S.page=+r.dataset.p;store.set('page',S.page);setTab('mushaf')}};
}

const isMark=w=>w&&[...w].every(c=>c.charCodeAt(0)>=0x6D6&&c.charCodeAt(0)<=0x6DC);
function wordsHTML(t,endHtml){const ws=t.split(' ').filter(Boolean),out=[];for(const w of ws){if(isMark(w)&&out.length)out[out.length-1]+='\u00A0'+w;else out.push(w)}if(out.length)out[out.length-1]+=endHtml;return out.map(w=>'<span class="w">'+w+'</span>').join(' ')}
function pageHTML(p){
  const bms=store.get('bm',[]);let h='<div class="seg">';const P=PAGES[p-1];
  P.forEach(([s,a,t],i)=>{
    if(a===1){h+='</div>'+`<div class="sura sname">سورة ${plain(surah(s).name)}</div>`;if(s!==1&&s!==9)h+=`<div class="bism">${META.bismillah}</div>`;h+='<div class="seg">'}
    const isb=bms.some(b=>b.s===s&&b.a===a);
    h+=`<span class="ay${isb?' bm':''}" data-s="${s}" data-a="${a}">${wordsHTML(t,'<span class="end">\u00A0﴿'+AR(a)+'﴾</span>')}</span> `;
  });
  return h+'</div>';
}
async function fitPage(p){
  const pg=$('#pg');if(!pg||S.tmode)return;
  try{await document.fonts.ready}catch(e){}
  const P=PAGES[p-1];const target=p<=2?8:15;
  const segs=[...pg.querySelectorAll('.seg')];
  // last line of a segment: center when the segment ends a surah or precedes a header
  segs.forEach((g,i)=>{g.style.textAlignLast=(i<segs.length-1)?'center':'justify'});
  const lastAyah=P[P.length-1];const sdat=surah(lastAyah[0]);
  if(lastAyah[1]===sdat.ayahs&&segs.length)segs[segs.length-1].style.textAlignLast='center';
  const cs=getComputedStyle(pg);const inner=pg.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  const LH=2.0;pg.style.lineHeight=LH;
  const lines=()=>{const fs=parseFloat(pg.style.fontSize);let n=0;pg.querySelectorAll('.seg').forEach(g=>{n+=Math.round(g.getBoundingClientRect().height/(fs*LH))});n+=pg.querySelectorAll('.sura,.bism').length;return n};
  let lo=12,hi=34,best=12;
  for(let i=0;i<9;i++){const mid=(lo+hi)/2;pg.style.fontSize=mid+'px';if(lines()<=target){best=mid;lo=mid}else hi=mid}
  pg.style.fontSize=best+'px';
  pg.style.minHeight=(target*best*LH+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom))+'px';
  pg.classList.add('fit');
}
function tafsirPageHTML(p){let h='';for(const [s,a,t] of PAGES[p-1]){if(a===1)h+=`<div class="sura sname">سورة ${plain(surah(s).name)}</div>`+((s!==1&&s!==9)?`<div class="bism">${META.bismillah}</div>`:'');h+=`<div class="tcard"><div class="tay" data-s="${s}" data-a="${a}">${t}<span class="end">\u00A0﴿${AR(a)}﴾</span></div><div class="tafsir">${TAFSIR?TAFSIR[s-1][a-1]:''}</div></div>`}return h}
function vMushaf(){
  const p=S.page,pi=pageInfo(p);
  view.innerHTML=`<div id="mhead"><span>${plain(pi.s.name)}</span><span>الجزء ${AR(pi.juz)}</span></div><div class="page${S.tmode?' tm':''}" id="pg">${S.tmode&&TAFSIR?tafsirPageHTML(p):pageHTML(p)}</div>
  <div id="mnav"><button class="btn alt" id="m-next">التالية</button><input type="text" inputmode="numeric" id="m-go" value="${AR(p)}"><button class="btn alt" id="m-prev">السابقة</button></div>
  <div class="row wrap" style="margin-top:10px"><button class="btn alt sm" id="m-fl">تتبع التلاوة: ${store.get('follow',true)?'تشغيل':'إيقاف'}</button><button class="btn alt sm" id="m-idx">الفهرس</button><button class="btn alt sm" id="m-a">أ−</button><button class="btn alt sm" id="m-A">أ+</button><button class="btn alt sm" id="m-th">${ico('palette',16)} الخلفية</button><button class="btn alt sm" id="m-tf">${ico('book',16)} ${S.tmode?'عرض المصحف':'التفسير تحت كل آية'}</button><button class="btn alt sm" id="m-bm">${ico('bm',16)} علامة الصفحة</button></div>`;
  logPageDelayed(p);fitPage(p);
  const go=n=>{n=Math.max(1,Math.min(604,n));S.page=n;store.set('page',n);render();view.scrollTop=0};
  $('#m-next').onclick=()=>go(S.page+1);$('#m-prev').onclick=()=>go(S.page-1);
  $('#m-go').onchange=e=>{const v=String(e.target.value).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));go(parseInt(v)||S.page)};
  $('#m-a').onclick=()=>fs(-2);$('#m-A').onclick=()=>fs(2);
  $('#m-bm').onclick=()=>{const f=PAGES[p-1][0];toggleBm(f[0],f[1],p)};
  $('#m-fl').onclick=()=>{store.set('follow',!store.get('follow',true));render()};
  $('#m-idx').onclick=indexSheet;$('#m-th').onclick=()=>{S.theme={cream:'white',white:'dark',dark:'cream'}[S.theme];applyTheme()};$('#m-tf').onclick=async()=>{S.tmode=!S.tmode;store.set('tmode',S.tmode);if(S.tmode&&!TAFSIR)TAFSIR=await j('data/tafsir.json');render()};
  let x0=null;const pg=$('#pg');pg.ontouchstart=e=>x0=e.touches[0].clientX;pg.ontouchend=e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>70)go(S.page+(dx>0?1:-1))};
  pg.onclick=e=>{const a=e.target.closest('.ay,.tay');if(!a)return;const w=e.target.closest('.w');if(w&&a.classList.contains('ay')){wordSheet(w.textContent,+a.dataset.s,+a.dataset.a,p,[...a.querySelectorAll('.w')].indexOf(w));return}ayahSheet(+a.dataset.s,+a.dataset.a,p)};
  $('#topsub').textContent='صفحة '+AR(p);
}
let lpT;function logPageDelayed(p){clearTimeout(lpT);lpT=setTimeout(()=>logPage(p),4000)}
function fs(d){S.fs=Math.max(18,Math.min(44,S.fs+d));store.set('fs',S.fs);document.documentElement.style.setProperty('--fs',S.fs+'px')}
function toggleBm(s,a,p){const b=store.get('bm',[]);const i=b.findIndex(x=>x.s===s&&x.a===a);if(i>=0){b.splice(i,1);toast('أُزيلت العلامة')}else{b.push({s,a,p,t:Date.now()});toast('تمت إضافة العلامة')}store.set('bm',b);closeSheet();if(S.tab==='mushaf')render()}

let MEAN=null;
async function wordSheet(raw,s,a,p,idx){
  try{if(!MEAN)MEAN=await j('data/words.json');if(!TAFSIR)TAFSIR=await j('data/tafsir.json')}catch(e){toast('معاني الكلمات تحتاج اتصالاً لأول مرة');return}
  const row=MEAN.d[s+':'+a]||[],e=row[idx];
  const clean=raw.replace(/[\u06DD\u0660-\u0669\uFD3E\uFD3F]/g,'').trim();
  let h=`<h3>معنى الكلمة</h3><div class="dkr" style="font-size:1.6em">${clean}</div>`;
  if(e){
    if(e[6].length)h+=e[6].map(g=>`<div class="card" style="margin-top:8px"><b>${g[0]}</b><div style="margin-top:4px;line-height:1.9">${g[1]}</div><small style="opacity:.6">${MEAN.b[g[2]]}</small></div>`).join('');
    if(e[0])h+=`<div class="card" style="margin-top:8px"><b>المعنى بالإنجليزية</b><div dir="ltr" style="margin-top:4px">${e[0]}</div></div>`;
    h+=`<div class="card" style="margin-top:8px"><b>التحليل</b><div style="margin-top:4px;line-height:1.9">${e[1]}${e[2]?' · الجذر: '+e[2]:''}${e[3]?' · الأصل: '+e[3]:''}${e[4].length?'<br>سابقة: '+e[4].join('، '):''}${e[5].length?'<br>لاحقة: '+e[5].join('، '):''}</div></div>`;
  }
  const t=TAFSIR[s-1]&&TAFSIR[s-1][a-1];
  if(t)h+=`<div class="card" style="margin-top:8px"><b>معنى الآية (التفسير الميسر)</b><div style="margin-top:4px;line-height:1.9">${t}</div></div>`;
  if(e&&e[2])h+=`<div class="row wrap" style="margin-top:10px"><button class="btn alt sm" id="w-root">كل الآيات بنفس الجذر (${e[2]})</button></div>`;
  h+=`<small style="opacity:.6;display:block;margin-top:10px">المصدر: الموسوعة القرآنية quranpedia.net · المدونة القرآنية corpus.quran.com</small>`;
  sheet(h,el=>{const b=$('#w-root',el);if(b)b.onclick=()=>rootSheet(e[2])});
}

/* ---------- follow along, word search, root, daily ayah ---------- */
let TIMING=null,AYPAGE=null,AYTXT=null;
const nk2=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
function ayIdx(){if(!AYPAGE){AYPAGE={};AYTXT=[];PAGES.forEach((pg,i)=>pg.forEach(([s,a,t])=>{AYPAGE[s+':'+a]=i+1;AYTXT.push([s,a,t,i+1])}))}}
const ayPage=(s,a)=>{ayIdx();return AYPAGE[s+':'+a]};
const ayWords=t=>{const ws=t.split(' ').filter(Boolean),o=[];for(const w of ws){if(isMark(w)&&o.length)o[o.length-1]+='\u00A0'+w;else o.push(w)}return o};
function followTick(){
  if(!S.cur||S.cur.rid!==123||!TIMING||S.tab!=='mushaf'||S.tmode||store.get('follow',true)===false||audio.paused)return;
  const T=TIMING[S.cur.n];if(!T)return;const t=audio.currentTime*1000;const cur=T.find(x=>t>=x[1]&&t<x[2]);if(!cur)return;
  const pg=ayPage(S.cur.n,cur[0]);if(pg&&pg!==S.page&&!S.sheetOpen){S.page=pg;store.set('page',pg);render();return}
  const el=document.querySelector('.ay[data-s="'+S.cur.n+'"][data-a="'+cur[0]+'"]');if(!el)return;
  if(!el.classList.contains('now')){document.querySelectorAll('.ay.now').forEach(x=>x.classList.remove('now'));el.classList.add('now')}
  const ws=[...el.querySelectorAll('.w')];if(!ws.length)return;
  const wt=ws.map(w=>Math.max(1,w.textContent.replace(/[^\u0621-\u064A]/g,'').length));const tot=wt.reduce((a,b)=>a+b,0);
  const fr=Math.min(.999,Math.max(0,(t-cur[1])/(cur[2]-cur[1])));let acc=0,k=0;for(;k<ws.length-1;k++){acc+=wt[k];if(acc/tot>fr)break}
  if(!ws[k].classList.contains('wn')){document.querySelectorAll('.w.wn').forEach(x=>x.classList.remove('wn'));ws[k].classList.add('wn')}
}
async function loadMean(){if(!MEAN){toast('جاري تحميل قاموس الكلمات...');MEAN=await j('data/words.json')}return MEAN}
function aySnippet(s,a,idx,extra){ayIdx();const r=AYTXT.find(x=>x[0]===s&&x[1]===a);if(!r)return'';const w=ayWords(r[2]);return `<div data-p="${r[3]}"><span class="grow"><span class="dkr" style="font-size:19px;line-height:2">${w.map((x,i)=>i===idx?'<mark style="background:rgba(184,137,43,.35);border-radius:4px">'+x+'</mark>':x).join(' ')}</span><br><span class="mut">سورة ${plain(surah(s).name)} · آية ${AR(a)}${extra?' · '+extra:''}</span></span></div>`}
let msT=0;
async function meanSearch(v){
  const my=++msT;let ex=$('#mres');if(!ex){ex=document.createElement('div');ex.id='mres';ex.className='card list';($('#ares')||$('#q')).after(ex);ex.onclick=e=>{const r=e.target.closest('[data-p]');if(r){S.page=+r.dataset.p;store.set('page',S.page);setTab('mushaf')}}}
  const raw=v.trim(),f=nk2(raw).replace(/\s+/g,' '),lat=/^[a-z' -]{3,}$/i.test(raw);
  if(!lat&&f.length<2||lat&&raw.length<3){ex.hidden=true;ex.innerHTML='';return}
  try{await loadMean()}catch(e){return}if(my!==msT)return;
  const res=[];let tot=0;const lq=raw.toLowerCase();
  for(const k in MEAN.d){const [s,a]=k.split(':').map(Number);MEAN.d[k].forEach((e,i)=>{let kind=null;
    if(lat){if(e[0].toLowerCase().split(/[ ,.()]+/).includes(lq)||e[0].toLowerCase().includes(lq)&&lq.length>3)kind='معنى بالإنجليزية'}
    else if(e[2]&&nk2(e[2])===f)kind='نفس الجذر';else if(e[3]&&nk2(e[3])===f)kind='نفس الأصل';
    else if(f.length>=3&&e[6].some(g=>nk2(g[1]).includes(f)))kind='في شرح معنى الكلمة';
    if(kind){tot++;if(res.length<50)res.push([s,a,i,kind])}})}
  ex.hidden=!tot;ex.innerHTML=tot?'<div class="mut">نتائج في الجذور والمعاني: '+AR(tot)+(tot>50?' (أول ٥٠)':'')+'</div>'+res.map(r=>aySnippet(r[0],r[1],r[2],r[3])).join(''):''}
async function rootSheet(root){
  await loadMean();const res=[];for(const k in MEAN.d){const [s,a]=k.split(':').map(Number);MEAN.d[k].forEach((e,i)=>{if(e[2]===root)res.push([s,a,i])})}
  const box=document.createElement('div');
  sheet(`<h3>آيات الجذر (${root})</h3><div class="mut">${AR(res.length)} كلمة${res.length>80?' (أول ٨٠)':''}. اضغط على الآية لفتحها في المصحف.</div><div class="card list" id="rs-l">${res.slice(0,80).map(r=>aySnippet(r[0],r[1],r[2],'')).join('')}</div>`,el=>{$('#rs-l',el).onclick=e=>{const r=e.target.closest('[data-p]');if(r){closeSheet();S.page=+r.dataset.p;store.set('page',S.page);setTab('mushaf')}}});
}
function dayAyah(off){ayIdx();const sh=AYTXT.filter(x=>x[2].length<170);const d=Math.floor(Date.now()/864e5)+(off||0);return sh[(d*7919)%sh.length]}
function dailyCard(){
  const el=$('#dayah');if(!el)return;const r=dayAyah(0);if(!r)return;const dn=store.get('daily',{on:false,t:'07:00'});
  el.innerHTML=`<h3>آية اليوم</h3><div class="dkr" style="font-size:22px;line-height:2.2">${r[2]} ﴿${AR(r[1])}﴾</div><div class="mut">سورة ${plain(surah(r[0]).name)} · آية ${AR(r[1])}</div><div class="row wrap" style="margin-top:8px"><button class="btn sm" id="d-go">افتحها في المصحف</button><button class="btn alt sm" id="d-t">تفسيرها</button></div>`+(window.NQAndroid?`<div class="row wrap" style="margin-top:10px;align-items:center"><label class="mut"><input type="checkbox" id="d-on" ${dn.on?'checked':''}> تنبيه يومي بآية اليوم</label><input type="time" id="d-tm" value="${dn.t}"></div>`:'<div class="mut" style="margin-top:8px">التنبيه اليومي يعمل في تطبيق الأندرويد.</div>');
  $('#d-go').onclick=()=>{S.page=r[3];store.set('page',r[3]);setTab('mushaf')};$('#d-t').onclick=()=>ayahSheet(r[0],r[1],r[3]);
  if(window.NQAndroid){const push=()=>{const d=store.get('daily',{on:false,t:'07:00'}),[h,m]=d.t.split(':').map(Number);const base=Math.floor(Date.now()/864e5),txt=[...Array(30)].map((_,i)=>{const x=dayAyah(i);return x[2]+' ﴿'+x[1]+'﴾ ['+plain(surah(x[0]).name)+']'});try{NQAndroid.setDaily(!!d.on,h||0,m||0,JSON.stringify(txt),base)}catch(e){}};
    $('#d-on').onchange=e=>{const d=store.get('daily',{on:false,t:'07:00'});d.on=e.target.checked;store.set('daily',d);push();toast(d.on?'تم تفعيل التنبيه اليومي':'تم إيقاف التنبيه')};$('#d-tm').onchange=e=>{const d=store.get('daily',{on:false,t:'07:00'});d.t=e.target.value||'07:00';store.set('daily',d);push()};if(dn.on)push()}
}
async function ayahSheet(s,a,p){
  if(!TAFSIR)TAFSIR=await j('data/tafsir.json');
  const txt=PAGES[p-1].find(x=>x[0]===s&&x[1]===a)[2];const isb=store.get('bm',[]).some(x=>x.s===s&&x.a===a);
  sheet(`<h3>سورة ${plain(surah(s).name)} · آية ${AR(a)}</h3><div class="dkr">${txt}</div><div class="row wrap"><button class="btn sm" id="a-bm">${isb?'إزالة العلامة':ico('bm',14)+' علامة'}</button><button class="btn alt sm" id="a-cp">نسخ</button><button class="btn alt sm" id="a-sh">${ico('share',14)} مشاركة كصورة</button><button class="btn alt sm" id="a-pl">${ico('play',14)} استمع للسورة</button></div><div class="card" style="margin-top:12px"><h3>تكرار للحفظ (يحتاج إنترنت)</h3><div class="row"><span class="mut">من آية ${AR(a)} إلى</span><input type="text" inputmode="numeric" id="r-to" value="${AR(a)}" style="width:70px;margin:0"><span class="mut">تكرار</span><input type="text" inputmode="numeric" id="r-n" value="${AR(3)}" style="width:60px;margin:0"></div><div class="row" style="margin-top:8px"><button class="btn sm" id="r-go">${ico('repeat',14)} ابدأ</button><button class="btn alt sm" id="r-stop">إيقاف</button></div></div><h3 style="margin-top:14px">التفسير الميسر</h3><div class="tafsir">${TAFSIR[s-1][a-1]}</div>`,
  el=>{$('#a-bm',el).onclick=()=>toggleBm(s,a,p);$('#a-cp',el).onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(txt+' ﴿'+AR(a)+'﴾ ['+surah(s).name+']');toast('تم النسخ')};$('#r-go',el).onclick=()=>repeatAyat(s,a,toN($('#r-to',el).value)||a,toN($('#r-n',el).value)||3);$('#r-stop',el).onclick=()=>{rp.stop=true;rpAudio.pause();toast('تم الإيقاف')};$('#a-sh',el).onclick=()=>shareAyah(s,a,txt);$('#a-pl',el).onclick=()=>{closeSheet();play(S.rec,s)}});
}
const toN=v=>parseInt(String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
const rpAudio=new Audio();const rp={stop:false};
async function repeatAyat(s,from,to,n){audio.pause();rp.stop=false;to=Math.min(to,surah(s).ayahs);if(to<from)to=from;const id=x=>String(s).padStart(3,'0')+String(x).padStart(3,'0');toast('جاري التشغيل');
  for(let r=0;r<n&&!rp.stop;r++)for(let x=from;x<=to&&!rp.stop;x++){rpAudio.src='https://everyayah.com/data/Alafasy_128kbps/'+id(x)+'.mp3';try{await rpAudio.play()}catch(e){toast('يحتاج اتصال بالإنترنت');return}await new Promise(res=>{rpAudio.onended=res;rpAudio.onerror=res;rpAudio.onpause=()=>{if(rp.stop)res()}})}}
async function shareAyah(s,a,txt){
  try{await document.fonts.load('40px Quran');await document.fonts.load('30px UI')}catch(e){}
  const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f3d2e');g.addColorStop(1,'#07241a');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='#d9a93f';x.lineWidth=4;x.strokeRect(40,40,W-80,H-80);x.lineWidth=1.5;x.strokeRect(56,56,W-112,H-112);
  x.direction='rtl';x.textAlign='center';x.fillStyle='#d9a93f';x.font='44px Quran';x.fillText('سورة '+plain(surah(s).name),W/2,150);
  const full=txt+' \u00A0﴿'+AR(a)+'﴾';const words=full.split(' ');let size=64,lines;
  const wrap=()=>{x.font=size+'px Quran';lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(x.measureText(t).width>W-200&&cur){lines.push(cur);cur=w}else cur=t}lines.push(cur)};
  wrap();while((lines.length*size*1.9>H-520)&&size>26){size-=3;wrap()}
  x.fillStyle='#f7f3e8';const lh=size*1.9,y0=H/2-(lines.length*lh)/2+lh*0.7;lines.forEach((l,i)=>x.fillText(l,W/2,y0+i*lh));
  x.fillStyle='#d9a93f';x.font='30px UI';x.fillText('﴿ '+plain(surah(s).name)+' : '+AR(a)+' ﴾',W/2,H-150);x.fillStyle='rgba(247,243,232,.6)';x.font='26px UI';x.fillText('نور القرآن',W/2,H-100);
  c.toBlob(async b=>{const f=new File([b],'ayah-'+s+'-'+a+'.png',{type:'image/png'});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'آية'});return}}catch(e){if(e.name==='AbortError')return}
    const u=URL.createObjectURL(b);sheet('<h3>صورة الآية</h3><img src="'+u+'" style="width:100%;border-radius:10px"><div class="mut" style="margin:8px 0">اضغط مطولاً على الصورة لحفظها أو مشاركتها.</div><a class="btn" download="'+f.name+'" href="'+u+'">حفظ الصورة</a>')},'image/png');
}
function indexSheet(){
  sheet(`<h3>الأجزاء</h3><div class="tiles">${META.juz.map(x=>`<button class="tile" data-p="${x.page}">الجزء ${AR(x.juz)}<div class="mut">${plain(surah(x.s).name)}</div></button>`).join('')}</div><h3 style="margin-top:14px">السور</h3><div class="list">${META.surahs.map(s=>`<div data-p="${s.page}"><span class="num">${AR(s.n)}</span><span class="sname grow">${plain(s.name)}</span><span class="mut">${AR(s.page)}</span></div>`).join('')}</div>`,
  el=>el.onclick=e=>{const t=e.target.closest('[data-p]');if(t){S.page=+t.dataset.p;store.set('page',S.page);closeSheet();render();view.scrollTop=0}});
}

async function vListen(){
  const rid=S.rec,have=await Promise.race([cachedSet(rid).catch(()=>new Set()),new Promise(r=>setTimeout(()=>r(new Set()),1200))]);if(S.tab!=='listen')return;
  const total=have.size;
  view.innerHTML=`<input type="search" id="lq" placeholder="ابحث عن سورة"><select id="rsel">${META.reciters.map(r=>`<option value="${r.id}" ${r.id==rid?'selected':''}>${r.name}</option>`).join('')}</select>
  <div class="card"><div class="row between"><div><b>القرآن كامل أوفلاين</b><div class="mut">${AR(total)} من ١١٤ سورة محفوظة بصوت ${recOf(rid).name}${recOf(rid).bundled?' (القارئ المدمج مع التطبيق)':''}</div></div></div><div class="bar" style="margin:8px 0"><i style="width:${total/114*100}%"></i></div>
  <div id="dlbox"></div><div class="mut" style="margin-top:6px">${recOf(rid).bundled?'هذا القارئ مدمج مع التطبيق ويُحفظ تلقائياً في الخلفية أول مرة تفتح فيها التطبيق متصلاً بالإنترنت (حوالي ٢٧٠ ميجا). ':'الحجم التقريبي للمصحف كامل: ١–٢ جيجا لهذا القارئ. يُفضّل التحميل على الواي فاي. '} نص المصحف والتفسير والأذكار محفوظة أوفلاين تلقائياً.</div></div>
  ${(()=>{const L=store.get('poslast',null);if(!L)return '';const t=savedPos(L.rid,L.n);if(!t||t<10)return '';return `<div class="card"><button class="btn grow" id="resume" style="width:100%">${ico('play',16)} متابعة الاستماع: سورة ${plain(surah(L.n).name)} من ${fmtT(t)}</button></div>`})()}
  <div class="card list" id="sl">${META.surahs.map(s=>`<div data-n="${s.n}"><span class="num">${AR(s.n)}</span><span class="grow sname">${plain(s.name)}</span><button class="btn alt sm" data-p="${s.n}" aria-label="تشغيل">${ico('play',14)}</button><button class="btn alt sm" data-d="${s.n}">${have.has(s.n)?ico('check',14)+' محمّلة':ico('download',14)+' تحميل'}</button></div>`).join('')}</div>`;
  $('#lq').value=S.lq||'';const nrm=s=>plain(s).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const filt=()=>{S.lq=$('#lq').value;const f=nrm(S.lq.trim());document.querySelectorAll('#sl>div').forEach(r=>{const s=surah(+r.dataset.n);r.style.display=!f||nrm(s.name).includes(f)||String(s.n)===f||s.en.toLowerCase().includes(f.toLowerCase())?'':'none'})};$('#lq').oninput=filt;filt();
  $('#rsel').onchange=e=>{S.rec=+e.target.value;store.set('rec',S.rec);vListen()};
  const dlb=(quick)=>{const el=$('#dlbox');if(!el)return;if(dl.run){el.innerHTML=`<div class="mut">جاري تحميل سورة ${plain(surah(dl.cur).name)} (${AR(dl.done)} من ${AR(dl.total)}) ${AR(Math.round(dl.pct*100))}٪</div><button class="btn alt sm" id="dl-stop" style="margin-top:6px">إيقاف</button>`;$('#dl-stop').onclick=()=>{dl.stop=true}}else{const missing=[...Array(114)].map((_,i)=>i+1).filter(n=>!have.has(n));el.innerHTML=missing.length?`<button class="btn grow" id="dl-all" style="width:100%">${ico('download',16)} تحميل القرآن كامل (${AR(missing.length)} سورة)</button>`:'<span class="pill">'+ico('check',12)+' القرآن كامل محمّل</span>';const b=$('#dl-all');if(b)b.onclick=async()=>{await downloadAll(rid,missing,q=>{if(S.tab==='listen'){dlb(q);}});if(S.tab==='listen')vListen()}}};
  dlb();const rs=$('#resume');if(rs)rs.onclick=()=>{const L2=store.get('poslast',null);if(L2)play(L2.rid,L2.n)};
  $('#sl').onclick=async e=>{const p=e.target.closest('[data-p]'),d=e.target.closest('[data-d]');
    if(p)return play(rid,+p.dataset.p);
    if(d){const n=+d.dataset.d;if(have.has(n)){await removeSurah(rid,n);toast('حُذفت من التحميلات');return vListen()}d.textContent='...';try{await downloadSurah(rid,n,x=>d.textContent=AR(Math.round(x*100))+'٪');vListen()}catch(err){d.innerHTML=ico('download',14)+' تحميل';toast('فشل التحميل، تحقق من الإنترنت')}}};
  if(dl.run)downloadAllHook();
}
function downloadAllHook(){}

function vAdhkar(){
  view.innerHTML=`<input type="search" id="q" placeholder="ابحث في الأذكار"><div class="card list" id="al"></div>`;
  const draw=q=>{$('#al').innerHTML=ADHKAR.filter(c=>!q||c.title.includes(q)).map(c=>`<div data-i="${c.id}"><span class="grow">${c.title}</span><span class="pill">${AR(c.items.length)}</span></div>`).join('')};
  draw('');$('#q').oninput=e=>draw(e.target.value.trim());
  $('#al').onclick=e=>{const r=e.target.closest('[data-i]');if(r)adhkarSheet(+r.dataset.i)};
}
function adhkarSheet(id){
  const c=ADHKAR.find(x=>x.id===id);
  sheet(`<h3>${c.title}</h3>`+c.items.map((it,i)=>`<div class="card"><div class="dkr">${it.t.replace(/\n/g,'<br>')}</div><button class="btn count" data-c="${i}" data-left="${it.c||1}">${(it.c||1)>1?'التكرار: '+AR(it.c)+' (اضغط للعد)':'تم'}</button></div>`).join(''),
  el=>el.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;let l=+b.dataset.left;if(l<=0)return;l--;b.dataset.left=l;navigator.vibrate&&navigator.vibrate(15);b.textContent=l>0?'المتبقي: '+AR(l):'تم';if(l<=0)b.style.opacity=.5});
}

/* ---------- more ---------- */
function vMore(){
  const n=store.get('notif',{on:false,am:'05:30',pm:'17:30'});
  view.innerHTML=`<div class="tiles"><button class="tile" data-go="prayer"><b>${ico("prayer")}</b>مواقيت الصلاة</button><button class="tile" data-go="qibla"><b>${ico("qibla")}</b>القبلة</button><button class="tile" data-go="tasbih"><b>${ico("tasbih")}</b>السبحة</button><button class="tile" data-go="bm"><b>${ico("bm")}</b>العلامات</button><button class="tile" data-go="wird"><b>${ico("wird")}</b>الورد والختمة</button><button class="tile" data-go="hadith"><b>${ico("hadith")}</b>الأحاديث</button><button class="tile" data-go="settings"><b>${ico("settings")}</b>الإعدادات</button></div><div id="tool" style="margin-top:12px"></div>
  <div class="card mut" style="margin-top:12px">معاني الكلمات: كل كلمة بمعناها وجذرها وتحليلها من المدونة القرآنية corpus.quran.com (GNU GPL) ومن كتب غريب القرآن (السراج للخضيري، كلمات القرآن لمخلوف، تذكرة الأريب لابن الجوزي، التبيان لابن الهائم) عبر الموسوعة القرآنية quranpedia.net. نص القرآن: رواية حفص عن عاصم (الرسم العثماني) من مشروع تنزيل tanzil.net. التفسير الميسر من مجمع الملك فهد. الصوتيات من mp3quran.net. الأذكار من حصن المسلم. الأحاديث من مشروع fawazahmed0/hadith-api (Unlicense). الخط: أميري قرآن (رخصة OFL).</div>`;
  view.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>openTool(b.dataset.go));
}
function openTool(t){
  if(S.tab!=='more')return;const el=$('#tool');if(!el)return;
  ({hadith:tHadith,prayer:tPrayer,qibla:tQibla,tasbih:tTasbih,bm:tBm,wird:tWird,settings:tSettings})[t](el);el.scrollIntoView({behavior:'smooth'});
}
const HB=[['nawawi','الأربعون النووية'],['bukhari','صحيح البخاري'],['muslim','صحيح مسلم']];const HC={};
async function tHadith(el){
  const hs=store.get('hs',{b:'nawawi',p:0,q:''});
  el.innerHTML=`<div class="card"><select id="hb">${HB.map(([k,n])=>`<option value="${k}" ${k===hs.b?'selected':''}>${n}</option>`).join('')}</select><input type="search" id="hq" placeholder="ابحث بكلمة أو رقم الحديث" value="${hs.q||''}"><div id="hl" class="mut">جاري التحميل...</div></div>`;
  const draw=async()=>{const k=hs.b;if(!HC[k])try{HC[k]=await j('data/h_'+k+'.json')}catch(e){$('#hl').textContent='تعذر التحميل';return}
    const all=HC[k],f=plain(hs.q||'').trim();let L=all;if(f)L=/^\d+$/.test(f)?all.filter(x=>String(x[0])===f):all.filter(x=>plain(x[1]).includes(f));
    const per=15,pages=Math.max(1,Math.ceil(L.length/per));hs.p=Math.min(hs.p,pages-1);store.set('hs',hs);
    $('#hl').innerHTML=`<div class="mut">${AR(L.length)} حديث · صفحة ${AR(hs.p+1)} من ${AR(pages)}</div>`+L.slice(hs.p*per,hs.p*per+per).map(x=>`<div class="card"><div class="dkr" style="font-size:20px;line-height:2.1">${x[1]}</div><div class="mut">${HB.find(b=>b[0]===k)[1]} · حديث رقم ${AR(x[0])}${k==='nawawi'?'':' · من الصحيحين'}</div></div>`).join('')+`<div class="row between"><button class="btn alt sm" id="hp">السابقة</button><button class="btn alt sm" id="hn">التالية</button></div><div class="mut" style="margin-top:8px">المصدر: fawazahmed0/hadith-api (رخصة Unlicense). الكتب الستة من المتون المشهورة؛ الصحيحان كل أحاديثهما صحيحة عند أهل العلم. لا يغني هذا عن الرجوع لأهل العلم.</div>`;
    $('#hp').onclick=()=>{if(hs.p>0){hs.p--;draw();el.scrollIntoView()}};$('#hn').onclick=()=>{if(hs.p<pages-1){hs.p++;draw();el.scrollIntoView()}}};
  $('#hb').onchange=e=>{hs.b=e.target.value;hs.p=0;draw()};let tm;$('#hq').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>{hs.q=e.target.value;hs.p=0;draw()},350)};draw();
}
function tTasbih(el){
  const t=store.get('tasbih',{n:0,total:0,goal:33,phrase:'سبحان الله'});
  const ph=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','اللهم صل على محمد'];
  el.innerHTML=`<div class="card" style="text-align:center"><select id="ph">${ph.map(p=>`<option ${p===t.phrase?'selected':''}>${p}</option>`).join('')}</select><div class="dkr" style="font-size:28px">${t.phrase}</div><button class="tasbih" id="tb">${AR(t.n)}</button><div class="mut">الإجمالي: ${AR(t.total)} · الهدف: ${AR(t.goal)}</div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn alt sm" id="tr">تصفير</button><button class="btn alt sm" id="tg">الهدف ${t.goal===33?'١٠٠':'٣٣'}</button></div></div>`;
  $('#tb').onclick=()=>{t.n++;t.total++;if(t.n>=t.goal){navigator.vibrate&&navigator.vibrate([60,40,60]);t.n=0;toast('أتممت '+AR(t.goal))}else navigator.vibrate&&navigator.vibrate(12);store.set('tasbih',t);$('#tb').textContent=AR(t.n)};
  $('#tr').onclick=()=>{t.n=0;store.set('tasbih',t);tTasbih(el)};$('#tg').onclick=()=>{t.goal=t.goal===33?100:33;store.set('tasbih',t);tTasbih(el)};
  $('#ph').onchange=e=>{t.phrase=e.target.value;t.n=0;store.set('tasbih',t);tTasbih(el)};
}
function tBm(el){
  const b=store.get('bm',[]).sort((x,y)=>y.t-x.t);
  el.innerHTML=`<div class="card list"><h3>العلامات</h3>${b.length?b.map((x,i)=>`<div data-i="${i}"><span class="grow">سورة ${plain(surah(x.s).name)} · آية ${AR(x.a)}<br><span class="mut">صفحة ${AR(x.p)}</span></span><button class="btn alt sm" data-x="${i}">حذف</button></div>`).join(''):'<div class="mut">لا توجد علامات. اضغط على أي آية في المصحف لإضافة علامة.</div>'}</div>`;
  el.onclick=e=>{const x=e.target.closest('[data-x]');if(x){b.splice(+x.dataset.x,1);store.set('bm',b);return tBm(el)}const r=e.target.closest('[data-i]');if(r){S.page=b[+r.dataset.i].p;store.set('page',S.page);setTab('mushaf')}};
}
function tWird(el){
  const w=store.get('wird',{goal:5,days:{}}),k=store.get('khatma',[]).length,today=(w.days[todayKey()]||[]).length;
  const left=604-k,days=Math.ceil(left/w.goal);
  el.innerHTML=`<div class="card"><h3>الورد اليومي</h3><div class="mut">عدد الصفحات يومياً</div><select id="wg">${[1,2,3,4,5,10,20].map(n=>`<option value="${n}" ${n===w.goal?'selected':''}>${AR(n)} ${n<=10&&n>2?'صفحات':'صفحة'}${n===20?' (ختمة شهرياً)':''}</option>`).join('')}</select>
  <div>اليوم: ${AR(today)} من ${AR(w.goal)} · ${AR(streak())} يوم</div><div class="bar" style="margin:8px 0"><i style="width:${Math.min(100,today/w.goal*100)}%"></i></div>
  <div class="mut">الختمة: ${AR(k)} من ٦٠٤ صفحة. بهذا الورد تنتهي بعد حوالي ${AR(days)} يوم.</div><div class="mut">تُحتسب الصفحة تلقائياً عند فتحها في المصحف لأكثر من ٤ ثوان.</div><button class="btn alt sm" id="kr" style="margin-top:8px">بدء ختمة جديدة</button></div>`;
  $('#wg').onchange=e=>{w.goal=+e.target.value;store.set('wird',w);tWird(el)};$('#kr').onclick=()=>{store.set('khatma',[]);tWird(el)};
}
function tSettings(el){
  const n=store.get('notif',{on:false,am:'05:30',pm:'17:30'});
  el.innerHTML=`<div class="card"><div class="sw"><span>خلفية القراءة</span><select id="sd" style="width:auto;margin:0">${[['cream','كريمي'],['white','أبيض'],['dark','داكن']].map(([v,n])=>`<option value="${v}" ${S.theme===v?'selected':''}>${n}</option>`).join('')}</select></div><div class="sw"><span>وضع التركيز: الشاشة تفضل مفتوحة أثناء القراءة</span><input type="checkbox" id="sfocus" ${store.get('focus',false)?'checked':''}></div><div class="sw"><span>هدوء أثناء فتح التطبيق: بلا أصوات أو إشعارات منه</span><input type="checkbox" id="squiet" ${store.get('quiet',true)?'checked':''}></div><div class="sw"><span>تذكير سورة الكهف يوم الجمعة</span><input type="checkbox" id="sk" ${n.kahf?'checked':''}></div><div class="sw"><span>تذكير أذكار الصباح والمساء</span><input type="checkbox" id="sn" ${n.on?'checked':''}></div><div class="row"><div class="grow"><div class="mut">الصباح</div><input type="text" id="tam" value="${n.am}"></div><div class="grow"><div class="mut">المساء</div><input type="text" id="tpm" value="${n.pm}"></div></div><div class="mut">التذكيرات تظهر عندما يكون التطبيق مفتوحاً أو في الخلفية. المتصفحات لا تسمح بتنبيهات مجدولة والتطبيق مغلق تماماً.</div>
  <div class="mut" style="margin-top:10px">المساحة المحجوزة: <span id="su">...</span></div></div>`;
  $('#sfocus').onchange=e=>{store.set('focus',e.target.checked);wakeLock(e.target.checked);if(e.target.checked&&!('wakeLock' in navigator))toast('المتصفح لا يدعم إبقاء الشاشة مفتوحة')};$('#squiet').onchange=e=>store.set('quiet',e.target.checked);
  $('#sd').onchange=e=>{S.theme=e.target.value;applyTheme()};
  $('#sn').onchange=async e=>{n.on=e.target.checked;if(n.on&&'Notification' in window){const r=await Notification.requestPermission();if(r!=='granted'){n.on=false;e.target.checked=false;toast('لم يُسمح بالإشعارات')}}store.set('notif',n)};
  $('#sk').onchange=async e=>{n.kahf=e.target.checked;if(n.kahf&&'Notification' in window&&Notification.permission==='default')await Notification.requestPermission();store.set('notif',n)};$('#tam').onchange=e=>{n.am=e.target.value;store.set('notif',n)};$('#tpm').onchange=e=>{n.pm=e.target.value;store.set('notif',n)};
  if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(s=>$('#su').textContent=fmtMB(s.usage)+' من '+fmtMB(s.quota)).catch(()=>{});
}
setInterval(()=>{const n=store.get('notif',{on:false});if(!('Notification' in window)||Notification.permission!=='granted')return;const d=new Date(),hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');if(n.kahf&&d.getDay()===5&&hm==='10:00'&&store.get('lastn.kahf')!==todayKey()){store.set('lastn.kahf',todayKey());nshow('يوم الجمعة: لا تنس قراءة سورة الكهف')}if(!n.on)return;const hm0=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  [['am','أذكار الصباح',1],['pm','أذكار المساء',1]].forEach(([k,t])=>{if(hm===n[k]&&store.get('lastn.'+k)!==todayKey()){store.set('lastn.'+k,todayKey());nshow('حان وقت '+t)}})},20000);

/* prayer */
function dayTimes(){try{const pos=store.get('pos',null);if(!pos)return null;const n=new Date(),m=store.get('pmethod',5);const data=store.get(`pt.${n.getFullYear()}-${n.getMonth()+1}.${m}.${pos.lat.toFixed(1)},${pos.lon.toFixed(1)}`,null);return data&&data.find(x=>+x.d===n.getDate())||null}catch(e){return null}}

function quiet(){return document.visibilityState==='visible'&&store.get('quiet',true)}
function nshow(body){if(quiet()){toast(body);return}navigator.serviceWorker.ready.then(r=>r.showNotification('نور القرآن',{body,icon:'icons/icon-192.png'}))}
let WL=null;
async function wakeLock(on){try{if(WL){await WL.release();WL=null}if(on&&'wakeLock' in navigator&&document.visibilityState==='visible'){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&store.get('focus',false))wakeLock(true)});
function chime(){try{const ac=new (window.AudioContext||window.webkitAudioContext)();[523,659,784,1047].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='sine';o.connect(g);g.connect(ac.destination);const t=ac.currentTime+i*0.45;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.start(t);o.stop(t+1.5)})}catch(e){}}
setInterval(()=>{const al=store.get('adhan',{});const d=dayTimes();if(!d)return;const n=new Date(),hm=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');
  Object.keys(NAMES).forEach(k=>{if(!al[k]||k==='Sunrise'&&false)return;const t=(d.t[k]||'').match(/\d+/g);if(!t)return;const th=t[0].padStart(2,'0')+':'+t[1];if(th===hm&&store.get('lastadhan.'+k)!==todayKey()){store.set('lastadhan.'+k,todayKey());const msg=k==='Sunrise'?'الشروق':'حان الآن موعد أذان '+NAMES[k];if(quiet())toast(msg);else{navigator.vibrate&&navigator.vibrate([300,150,300]);chime()}if(quiet());else if('Notification' in window&&Notification.permission==='granted')navigator.serviceWorker.ready.then(r=>r.showNotification('نور القرآن',{body:msg,icon:'icons/icon-192.png',requireInteraction:true,tag:'adhan-'+k}));else toast(msg)}})},15000);
var NAMES={Fajr:'الفجر',Sunrise:'الشروق',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
function getPos(){return new Promise((res,rej)=>{const c=store.get('pos',null);if(!navigator.geolocation){return c?res(c):rej()}navigator.geolocation.getCurrentPosition(p=>{const v={lat:p.coords.latitude,lon:p.coords.longitude};store.set('pos',v);res(v)},()=>c?res(c):rej(),{timeout:10000,maximumAge:3600000})})}
async function tPrayer(el){
  const method=store.get('pmethod',5);
  el.innerHTML=`<div class="card"><select id="pm">${[[5,'الهيئة المصرية'],[4,'أم القرى (مكة)'],[16,'دبي'],[3,'رابطة العالم الإسلامي'],[2,'أمريكا الشمالية'],[1,'كراتشي']].map(([v,n])=>`<option value="${v}" ${v===method?'selected':''}>${n}</option>`).join('')}</select><div id="pt" class="ptimes mut">جاري تحديد موقعك...</div></div>`;
  $('#pm').onchange=e=>{store.set('pmethod',+e.target.value);tPrayer(el)};
  try{
    const pos=await getPos(),now=new Date(),y=now.getFullYear(),m=now.getMonth()+1,key=`pt.${y}-${m}.${method}.${pos.lat.toFixed(1)},${pos.lon.toFixed(1)}`;
    let data=store.get(key,null),stale=false;
    if(!data){try{const r=await j(`https://api.aladhan.com/v1/calendar/${y}/${m}?latitude=${pos.lat}&longitude=${pos.lon}&method=${method}`);data=r.data.map(d=>({d:d.date.gregorian.day,t:d.timings,h:d.date.hijri.day+' '+d.date.hijri.month.ar+' '+d.date.hijri.year}));store.set(key,data)}catch(e){$('#pt').textContent='يلزم اتصال بالإنترنت مرة واحدة لتحميل المواقيت.';return}}
    const day=data.find(x=>+x.d===now.getDate());if(!day){$('#pt').textContent='لا توجد بيانات';return}
    const toD=s=>{const [h,mi]=s.match(/\d+/g);const d=new Date();d.setHours(+h,+mi,0,0);return d};
    let nxt=null;Object.keys(NAMES).forEach(k=>{if(!nxt&&toD(day.t[k])>now)nxt=k});
    const fm=s=>{const d=toD(s);let h=d.getHours()%12||12;return AR(h)+':'+AR(String(d.getMinutes()).padStart(2,'0'))+(d.getHours()>=12?' م':' ص')};
    $('#pt').className='ptimes';$('#pt').innerHTML=`<div class="mut"><span>${day.h}</span><span>${nxt?'القادمة: '+NAMES[nxt]:'انتهت صلوات اليوم'}</span></div>`+Object.keys(NAMES).map(k=>`<div class="${k===nxt?'nx':''}"><span>${NAMES[k]}</span><span>${fm(day.t[k])}</span></div>`).join('')+'<div class="mut" style="padding-top:10px"><b>تنبيه الأذان</b></div>'+Object.keys(NAMES).map(k=>`<div class="sw"><span>${NAMES[k]}</span><input type="checkbox" data-ad="${k}" ${(store.get('adhan',{})[k])?'checked':''}></div>`).join('')+'<div class="mut" style="padding-top:8px">يصدر التطبيق نغمة وإشعاراً وقت الصلاة. المتصفح لا يسمح بالتنبيه والتطبيق مغلق تماماً، فاتركه مفتوحاً أو في الخلفية.</div>';
    document.querySelectorAll('[data-ad]').forEach(cb=>cb.onchange=async()=>{const al=store.get('adhan',{});al[cb.dataset.ad]=cb.checked;store.set('adhan',al);if(cb.checked){if('Notification' in window&&Notification.permission==='default')await Notification.requestPermission();chime()}});
  }catch(e){$('#pt').textContent='تعذر تحديد الموقع. اسمح للتطبيق بالوصول للموقع.'}
}
/* qibla */
function qiblaBearing(lat,lon){const r=Math.PI/180,k={lat:21.4225*r,lon:39.8262*r},p=lat*r,dl=k.lon-lon*r;return(Math.atan2(Math.sin(dl),Math.cos(p)*Math.tan(k.lat)-Math.sin(p)*Math.cos(dl))/r+360)%360}
async function tQibla(el){
  el.innerHTML=`<div class="card" style="text-align:center"><div id="qd" class="mut">جاري تحديد موقعك...</div><div class="compass"><div class="needle" id="nd"></div><span>🕋</span></div><div id="qh" class="mut"></div><button class="btn alt sm" id="qs">تشغيل البوصلة</button></div>`;
  let q;try{const p=await getPos();q=qiblaBearing(p.lat,p.lon);$('#qd').textContent='اتجاه القبلة: '+AR(Math.round(q))+'° من الشمال'}catch(e){$('#qd').textContent='تعذر تحديد الموقع';return}
  const set=h=>{$('#nd').style.transform=`rotate(${q-h}deg)`;$('#qh').textContent='اتجاه الجهاز: '+AR(Math.round(h))+'°'};set(0);
  $('#qs').onclick=async()=>{try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){if(await DeviceOrientationEvent.requestPermission()!=='granted')return}}catch(e){}
    const h=e=>{let a=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.alpha!=null?360-e.alpha:null);if(a!=null)set(a)};
    window.addEventListener('deviceorientationabsolute',h,true);window.addEventListener('deviceorientation',h,true);toast('وجّه الهاتف بشكل أفقي')};
}

async function autoCache(){
  if(navigator.onLine)for(const b of ['nawawi','bukhari','muslim','../words'])try{await fetch('data/'+(b==='../words'?'words':'h_'+b)+'.json')}catch(e){} // bundled reciter: save the whole Quran for offline in the background, no user action
  if(!navigator.onLine||!('caches' in window)||dl.run)return;
  const rid=META.reciters[0].id;try{const have=await cachedSet(rid);const miss=[...Array(114)].map((_,i)=>i+1).filter(n=>!have.has(n));if(!miss.length)return;
    const ping=document.createElement('div');ping.id='bg';document.body.appendChild(ping);
    await downloadAll(rid,miss,()=>{const b=$('#bg');if(b)b.textContent='جاري حفظ القرآن كاملاً على جهازك للاستماع بدون إنترنت: '+AR(dl.done)+' من ١١٤';if(S.tab==='listen'&&!dl.run)render()});
    const b=$('#bg');if(b)b.remove()}catch(e){}
}
/* ---------- boot ---------- */
async function boot(){
  [META,PAGES,ADHKAR]=await Promise.all([j('data/meta.json'),j('data/pages.json'),j('data/adhkar.json')]);META.reciters[0].server=new URL('audio/alafasy/',location.href).href;META.reciters[0].bundled=true;if(S.tmode)TAFSIR=await j('data/tafsir.json');
  const qp=new URLSearchParams(location.search);const pg=+qp.get('page');if(pg)S.page=pg;setTab(qp.get('tab')||'home');if(qp.get('tool'))setTimeout(()=>openTool(qp.get('tool')),100);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
  setTimeout(autoCache,6000);
}
boot().catch(e=>{view.innerHTML='<div class="card">تعذر تحميل التطبيق. تأكد من الإنترنت لأول مرة.</div>'});
window.addEventListener('unhandledrejection',e=>{document.title='ERR '+(e.reason&&e.reason.message)+' @ '+((e.reason&&e.reason.stack)||'').split('\n')[1]});
window.addEventListener('error',e=>{document.title='ERR '+e.message+' @'+e.lineno});

if(store.get('focus',false))wakeLock(true);
