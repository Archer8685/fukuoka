// 共用導覽和離線搜尋。版別、行前原文與插圖清單隨站點一起打包。
(()=>{
'use strict';
const J=JOURNAL, page=document.body.dataset.page;
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const parse=s=>{const box=document.createElement('template');box.innerHTML=s;return box.content};
const plain=s=>parse(s).textContent.trim().replace(/\s+/g,' ');
const key='kyushu.2027.'+J.scope+'.';
const read=(id,init)=>{try{return JSON.parse(localStorage.getItem(key+id))??init}catch{return init}};
function save(id,val){
  try{localStorage.setItem(key+id,JSON.stringify(val))}
  catch{if(!$('#storage-error'))$('.j-top').insertAdjacentHTML('afterend','<p role="alert" id="storage-error">此裝置無法保存，離開後可能遺失勾選。</p>')}
}
const names=['全程','由布院','湯之坪','節分祭','小倉','門司港','高千穗','太宰府','相島','豪斯登堡','百道濱','柳川','福岡城'];
const art=d=>J.art.includes(d)?`art/day${String(d).padStart(2,'0')}.webp`:'';
const strip='<img class="strip" width="967" height="295" src="art/art-a-vignette-strip.png" alt="">';
const ribbon=(title)=>`<div class="ribbon">${strip}<div>${title}</div></div>`;
const topics=['jr','luggage','entry','pay','halal','dine','htb','net','contact','misc'];
// Preserve the stored checkmarks and links of all pre-existing timeline rows.
const extraDates=new Map([['1/15','review-0115'],['2/2','review-0202']]);
function idFor(id,i){
 if(id!=='timeline')return id+'-item-'+(i+1);
 return extraDates.get(J.timeline[i]?.[0])||'timeline-item-'+J.timeline.slice(0,i+1).filter(([d])=>!extraDates.has(d)).length;
}
const bookKey=['JR','ゆふいん号','ゆふいんの森','多牛','田舎庵','Klook','今半','相島','魚蔵','豪斯登堡','teamLab','極味','柳川','むさし','河太郎'];
const books=J.book.map(([name])=>bookKey.find(k=>name.includes(k))||name);
const hlink=(url,txt)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(txt)}</a>`;
const matches=[
 [/ゆふいん号|機場巴士/,'西鐵'],[/ゆふいんの森/,'JR 2 號表'],[/田舎庵/,'田舎庵'],[/Klook 119927|高千穗峽/,'Klook 119927','預約行程'],[/高千穗小火車/,'鐵道'],
 [/今半/,'今半'],[/相島|新宮港/,'新宮町','渡船公告'],[/魚蔵/,'魚蔵'],[/豪斯登堡|光之王國/,'護照 ¥7,600 起','購票資訊'],[/豪斯登堡/,'園方日曆','園區日曆'],
 [/teamLab/,'當日日曆','營業日曆'],[/極味/,'極味や赤坂','飲食說明'],[/水郷柳川観光/,'2/11 預約頁','預約船票'],[/河太郎/,'訂位頁','直接訂位'],[/河太郎/,'河太郎'],
 [/CAFE LA RUCHE/,'咖啡館'],[/アルテジオ/,'アルテジオ'],[/東長寺/,'東長寺'],[/太宰府天滿宮/,'天滿宮'],[/九州國立博物館/,'九博'],[/寶可夢中心/,'寶可夢'],[/唐戶市場/,'唐戶市場 2027 年 2 月曆','市場日曆'],[/御花/,'御花'],[/プリンセスピピ/,'Pipi 店方'],[/鋼彈立像/,'ν鋼彈 2026–27 冬季燈光','演出公告'],[/皿倉山/,'冬季纜車','纜車時刻'],[/若松屋/,'若松屋店鋪'],[/マイング/,'マイング'],[/福岡機場/,'機場'],[/門司港復古區/,'門司港 2026–27 公告','點燈公告']
];
function webLinks(s,p){
 const urls=new Map();
 for(const [re,k,t] of matches)if(re.test(s)&&J.links[k])urls.set(J.links[k],t||'官網資訊');
 for(const r of [p?.website,p?.verification,p?.source,...(p?.sources||[]),...(p?.review||[]).flatMap(r=>r.scope?r.urls:[])]){
   const u=typeof r==='string'?r:r?.url;
   if(/^https?:\/\/[^\s]+$/.test(u)&&!urls.has(u))urls.set(u,'資料來源 '+(urls.size+1));
 }
 if(s==='JR 車票')urls.set('https://www.jrkyushu-timetable.jp/','JR 時刻表');
 return [...urls].map(([u,t])=>hlink(u,t)).join('');
}
const _J2T=(typeof J2T!=="undefined")?J2T:{};
function j2t(s){let r="";for(const c of s)r+=_J2T[c]||c;return r;}
function _normFull(s){return j2t((s||"").replace(/[·・\s]/g,"").toLowerCase());}
function _norm(s){return j2t((s||"").replace(/[（(].*?[)）]/g,"").replace(/[·・\s]/g,"").toLowerCase());}
const _IDX=PLACES.map(p=>[_norm(p.name),_normFull(p.name),p]);
function lookup(name){
  if(name?.endsWith("住宿區"))return null;
  const full=_normFull(name),n=_norm(name);if(!n)return null;
  const exact=_IDX.find(([,pfull])=>pfull===full);if(exact)return exact[2];
  let best=null,bestDiff=Infinity;
  for(const [pn,,p] of _IDX){
    if(pn===n)return p;
    if(pn.includes(n)||n.includes(pn)){
      const diff=Math.abs(pn.length-n.length);
      if(diff<bestDiff){best=p;bestDiff=diff;}
    }
  }
  return best;
}
function placeMapURL(p,day=0,stop=0){return 'map.html?q='+encodeURIComponent(p.name.trim())+(day?'&day='+day:'')+(day&&stop?'&stop='+stop:'');}
function placeMapLink(p,label,day){return `<a href="${placeMapURL(p,day)}" target="_blank" rel="noopener">${label||p.name}</a>`;}
// 現場導航用：有 Google Maps URI 就直連，否則拿日文名＋地址／區域搜尋，避免同名分店錯配
function gmapURL(p){
  if(!p)return"";
  return p.google_maps_uri || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.name_ja||p.name,p.address||p.area||p.city].filter(Boolean).join(' '))}`;
}
function gmapLink(p){if(!p)return"";
  return `<div style="margin-top:4px"><a href="${gmapURL(p)}" target="_blank" rel="noopener" style="font-size:11.5px;color:#1b4f8a;border:0;text-decoration:none">🧭 在 Google Maps 開啟</a></div>`;}
function _distKm(a,b){const dx=(a.lat-b.lat)*111,dy=(a.lng-b.lng)*93;return Math.sqrt(dx*dx+dy*dy);}
const FOOD_CATS=new Set(["餐飲"]);

function nearbyEats(p,listed){
  if(!p||!p.lat)return"";
  const pick=PLACES.filter(q=>q.lat&&!q.referenceOnly&&!/永久歇業|永久閉店/.test(q.notes||"")&&q.city===p.city&&FOOD_CATS.has(q.category)&&q.name!==p.name)
    .map(q=>({q,d:_distKm(p,q)})).filter(x=>x.d<=0.6).sort((a,b)=>a.d-b.d).slice(0,4);
  for(const x of pick)listed.add(x.q.name);
  return pick.map(x=>`${placeMapLink(x.q)} ${Math.max(50,Math.round(x.d*1000/50)*50)}m`).join('、');
}
function nearbyText(p,listed){
  if(!p||!p.lat)return"";
  return PLACES.filter(q=>q.lat&&!q.referenceOnly&&!/永久歇業|永久閉店/.test(q.notes||"")&&q.city===p.city&&q.name!==p.name&&!['交通','住宿'].includes(q.category))
    .map(q=>[_distKm(p,q),q]).filter(x=>x[0]<=0.6).sort((a,b)=>a[0]-b[0]).slice(0,4)
    .filter(([,q])=>!listed.has(q.name))
    .map(x=>`${placeMapLink(x[1])} ${Math.max(50,Math.round(x[0]*1000/50)*50)}m`).join("、");
}
function altHTML(stop,day){
  // 備選只採行程明列的地點，距離不能判斷餐別、營業時間或飲食限制。
  const names=[...(stop.alt||[]),...(stop.excluded||[])];
  if(!names.length)return"";
  const main=lookup(stop.name);
  const items=names.map(nm=>{
    const q=PLACES.find(p=>p.name===nm);if(!q)return null;
    const d=(main&&main.lat&&q.lat)?_distKm(main,q):null;
    const dist=d!=null?` ${Math.max(50,Math.round(d*1000/50)*50)}m`:'';
    return `${stop.excluded?.includes(nm)?"⛔ 週二休，不適用（僅查閱）":""}${placeMapLink(q,null,day)}${dist}${foodWarning(q)}`;
  }).filter(Boolean);
  if(!items.length)return"";
  return `<div class="alt">🔁 備選：${items.join('、')}</div>`;
}

const KIND={spot:{c:"#1b4f8a",t:"景點"},meal:{c:"#e67e22",t:"用餐"},shop:{c:"#a78bfa",t:"購物"},area:{c:"#37474f",t:"住宿區"},hotel:{c:"#37474f",t:"住宿"},move:{c:"#5d4037",t:"交通"}};

const knownStops=TRIP.flatMap(day=>day.stops.map((stop,n)=>({day,stop,id:`stop-${day.d}-${n+1}`})));
function reservation(s){
 const index=books.findIndex(k=>s.name.includes(k)||s.bookingFor?.includes?.(k));
 return index>=0?`<a href="prep.html#book-item-${index+1}">訂位與票券</a>`:'';
}
function backupHTML(group,index){
 return `<div id="plan-${index+1}"><h3>${group.g}</h3><ul>${group.items.map((s,i)=>`<li id="plan-${index+1}-${i+1}">${s}</li>`).join('')}</ul></div>`;
}
function cover(day,home=false){
 const d=day.d,src=home?art(3):art(d);
 const badge=home?'九州 · 12 天 11 夜':`<span class="badge-date">D${d} ${day.date}（${day.wd}）</span><span class="badge-city">${day.city}</span>`;
 const name=home?'福岡・九州，冬日十二天':day.title.replace('・午後博多購物・穆斯林友善和食','<span class="second-line">午後博多購物・穆斯林友善和食</span>');
 return `<div class="water ${src?'':'unpainted'}">${src?`<img src="${src}" alt="" width="800" height="450">`:''}<span>${badge}</span>
 <div><h1>${name}</h1>${home?`<a href="itinerary.html">翻開行程 →</a>`:`<a href="map.html?day=${d}">${day.stops.length} 站 · 在地圖查看 →</a>`}</div></div>`;
}
const tasks=()=>{
 const deadlines={'儘早確認':0,'2027/1/1（五）':1,'2027/1/3–1/4':3,'1/10–1/13':10,'出發前 1–2 週':18,'出發前 3 天':29,'1/15':15,'2/2':33};
 const rows=J.timeline.map(([date,title,body],i)=>({id:idFor('timeline',i),title,date,body,initial:date.includes('✅'),due:deadlines[date]??-1}));
 J.book.forEach(([title,date,body],i)=>rows.push({id:idFor('book',i),title,date,body,initial:/已訂|已確認/.test(title+body)&&!/未保證|待訂/.test(body),due:60+i}));
 J.packing.forEach((title,i)=>rows.push({id:'pack-check-'+(i+1),title,date:'打包',initial:false,due:100+i}));
 return rows;
};
const todo=tasks();
const done=t=>read('done.'+t.id,t.initial)===true;
function soon(t){
 const now=new Date(), today=Date.parse(now.toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'})+'T00:00:00+08:00');
 return !done(t)&&t.due<=33&&(t.due===0||Date.UTC(2027,0,t.due)-28800000<=today+7*86400000);
}
function progress(){
 const box=$('#progress');if(!box)return;
 const n=todo.filter(done).length;
 const next=todo.filter(t=>!done(t)).sort((a,b)=>a.due-b.due).slice(0,3);
 box.innerHTML=`<div class="progress-top"><h2>行前進度</h2><strong>${n} / ${todo.length}</strong></div><progress aria-label="行前完成數" value="${n}" max="${todo.length}"></progress>`+
 (page==='index'?`<h3>近期待辦</h3>${next.map(t=>`<a class="next" href="prep.html#${t.id}"><b>${esc(t.date)}</b><span>${esc(t.title)}</span> ›</a>`).join('')||'<p>全部完成</p>'}<a href="prep.html">查看全部待辦 →</a>`:
 '');
}
function refresh(){
 progress();
 if(page!=='prep')return;
 const filter=$('.tasks button[aria-pressed=true]')?.dataset.filter||'all';
 for(const t of todo){
   const row=document.getElementById(t.id);
   if(!row)continue;
   $('input',row).checked=done(t);
   row.dataset.done=String(done(t));
   row.hidden=!({all:true,done:done(t),pending:!done(t),soon:soon(t)})[filter];
 }
 for(const box of $$('#timeline,#book,#pack')){
   const all=$$('[data-done]',box);
   $('.task-count',box).textContent=`${all.filter(x=>!x.hidden).length} 項符合 · ${all.filter(x=>x.dataset.done==='true').length}/${all.length} 完成`;
 }
}
function outline(root){
 for(const s of $$('section[id]',root)){
   $$('tr:has(td),li,p,.hl,h3',s).forEach((el,i)=>{if(!el.id)el.id=idFor(s.id,i)});
   for(const table of $$('table',s)){
     const labels=$$('th',table).map(x=>x.textContent);
     for(const row of $$('tr',table))$$('td',row).forEach((td,i)=>{td.dataset.label=labels[i]||''});
   }
 }
}
function prepare(){
 $('#timeline h2').insertAdjacentHTML('afterend',`<div class="tasks" role="group" aria-label="待辦篩選">${Object.entries({all:'全部',pending:'未完成',soon:'即將到期',done:'已完成'}).map(([id,label])=>`<button data-filter="${id}" aria-pressed="${id==='all'}">${label}</button>`).join('')}</div>`);
 const info=document.createElement('aside');
 info.className='intro-notes';
 info.append(...$$('.page p,.page .sub'));
 $('#timeline').after(info);
 $('#timeline').insertAdjacentHTML('beforeend','<p class="help">即將到期包含儘早確認、已過期與未來七天內開始的待辦。勾選記錄保存在這台裝置，票券與訂位以業者確認為準。</p>');
 for(const b of $$('.tasks button'))b.onclick=()=>{$$('.tasks button').forEach(x=>x.setAttribute('aria-pressed',String(b===x)));refresh()};
 for(const id of ['timeline','book','pack']){
   const sec=document.getElementById(id);
   $('h2',sec).insertAdjacentHTML('afterend','<p class="task-count" aria-live="polite"></p>');
   const rows=id==='pack'?$$('.chk li',sec):$$('tr:has(td)',sec);
   rows.forEach((row,i)=>{
     row.id=id==='pack'?'pack-check-'+(i+1):idFor(id,i);
     const t=todo.find(x=>x.id===row.id);
     const label=`<label class="tick"><input type="checkbox" aria-label="${esc(t.title)}" data-task="${t.id}"><span>${id==='book'?'已辦妥':id==='pack'?'':'完成'}</span></label>`;
     if(id==='pack')row.innerHTML=label.replace('<span></span>',`<span>${row.innerHTML}</span>`);
     else row.cells[0].insertAdjacentHTML('afterbegin',label);
     if(id==='book'){
       const idx=knownStops.find(x=>x.stop.name.includes(books[i]));
       let target=idx?`itinerary.html#${idx.id}`:'prep.html#jr';
       if(books[i]==='Klook')target='itinerary.html#day-6';
       const actions=webLinks(t.title,idx?lookup(idx.stop.name):null);
       row.cells[2].insertAdjacentHTML('beforeend',`<div class="actions">${actions}<a href="${target}">${idx||books[i]==='Klook'?'前往行程':'交通說明'}</a></div>`);
     }
     $('input',row).onchange=ev=>{save('done.'+t.id,ev.target.checked);refresh()};
   });
 }
 $('#book').after($('#pack'));
 refresh();
}

// 同日同地只放一份資料。以當天第一次到訪的站序建立穩定錨點。
function placesFor(day){
 const places=new Map();
 day.stops.forEach((s,i)=>{
   const p=lookup(s.name),name=p?.name||s.name;
   if(!places.has(name))places.set(name,{name,p,id:`read-${day.d}-${i+1}`,entries:[]});
   places.get(name).entries.push({s,i});
 });
 return [...places.values()];
}
const dailyPlaces=TRIP.map(placesFor);
function readingEntry(day,{id,p,name,entries}){
     const facts=[];
    if(p){
      // 有 area 但沒有 rank 的地點只印區域名，不要印出「第 undefined 名」
      if(p.tabelog)facts.push(['t','⭐ 食べログ '+p.tabelog+(p.tabelog_area?'（'+p.tabelog_area+(p.tabelog_rank?' 第 '+p.tabelog_rank+' 名':'')+'）':'')]);
      if(p.halal===true)facts.push(['h','☪ 清真'+(p.halal_cert?'（'+p.halal_cert+'）':'')]);
      else if(p.halal==='友善')facts.push(['h','☪ 清真友善']);
      else if(p.halal==='礼拝所')facts.push(['h','🕌 禮拜所']);
      if(p.winter)facts.push(['w','❄️ 冬季限定／2 月亮點']);
      if(p.ticket)facts.push(['','🎫 '+p.ticket]);
      if(p.price)facts.push(['','💰 '+p.price]);
    }
    const moreBits=name.endsWith('住宿區')?['住宿區不標位置，請依個人訂房資料前往。']:[];
    if(p){
      for(const r of datedReviews(p,day.d)){
        const grade=r.scope||{票:'官票區間',公:'公告範圍',通:'通常資訊',未:'未確證',衝:'來源有出入'}[r.grade];
        moreBits.push(grade+' · '+r.visit+' · '+r.evidence+'。'+r.caution);
      }
      if(p.hours&&!p.review)moreBits.push(`🕐 ${p.hours}`);
      if(FOOD_CATS.has(p.category)&&p.dishes&&p.dishes.length)moreBits.push(`🍽 菜色參考：${menuFor(p,entries.some(({s})=>s.label?.includes("晚餐"))).slice(0,5).join("、")}`);
      if(!FOOD_CATS.has(p.category)&&p.activities&&p.activities.length)moreBits.push(`🎡 看點：${p.activities.slice(0,4).join("、")}`);
      if(p.notes)moreBits.push(`⚠️ ${p.notes}`);
      // 先取原來各四筆，再合併兩組重複地點，避免增加未列過的推薦。
      const listed=new Set();
      if(entries.some(({s})=>['spot','meet','hotel'].includes(s.kind))){
        const eats=nearbyEats(p,listed);
        if(eats)moreBits.push(`🍽 附近餐飲（未核對無豬與營業時段）：${eats}`);
      }
      const nb=entries.some(({s})=>s.kind!=='meal')?nearbyText(p,listed):'';
      if(nb)moreBits.push(`🧭 附近：${nb}`);
      if(!p.lat)moreBits.push(`⚠️ 這個地點暫無座標，請改用 Google Maps 連結導航`);
      if(p.coord_status==='area')moreBits.push(`📍 地圖上是區域概略位置，導航請點地點名稱進地圖後用「在 Google Maps 開啟」`);
    }


 const ja=p?.name_ja&&_normFull(p.name_ja)!==_normFull(name)?p.name_ja:'';
 const bits=[...(p?visitLines(p,day.d,0,true).map(esc):[]),[ja,p?.city,p?.area].filter(Boolean).join('／'),p?.reason?'💡 '+p.reason:'',facts.map(f=>f[1]).join('　'),...moreBits];
 const meal=p?.tabelog?hlink('https://tabelog.com/rstLst/?sw='+encodeURIComponent(p.name_ja||p.name),'食べログ'):'';
 const goBack=entries.map(({s,i})=>`<a href="#stop-${day.d}-${i+1}">返回第 ${i+1} 站 · ${s.t}</a>`).join('');
 return `<article class="reading-entry" id="${id}"><h3>${name}</h3>
 <div class="extra">${bits.filter(Boolean).map(x=>`<p>${x}</p>`).join('')}</div>
 <div class="actions">${webLinks(name,p)}${meal}</div><div class="actions return">${goBack}</div></article>`;
}
function readings(day){
 const entries=dailyPlaces[day.d-1];
 return `<section id="read-${day.d}" class="reading"><h2>D${day.d} · 當日延伸閱讀</h2>
 <a href="#day-${day.d}">← 回到當日行程</a><nav class="actions" aria-label="第 ${day.d} 天地點索引">${entries.map(e=>`<a href="#${e.id}">${e.name}</a>`).join('')}</nav>
 ${entries.map(e=>readingEntry(day,e)).join('')}</section>`;
}
function visitInfo(p,day,s){
 const v=p?.verification?.visits?.find(item=>item.date===day.date&&item.time===s.t);
 if(!v)return '';
 const rows=[['公告',v.announced||'未列當日公告'],['通常',v.usual||'依公告'],['待核',v.pending]];
 const fact=rows.map(([k,val])=>`<div><b>${k}</b>　${val}</div>`).join('');
 return `<details class="visit-hours"><summary>時段與當日確認事項</summary>${fact}</details>`;
}
function station(s,i,day,mode){
 const p=lookup(s.name),k=KIND[s.kind]||KIND.spot,id=`stop-${day.d}-${i+1}`;
 const tm=s.end?s.t+'–'+s.end:s.t;
 const entry=dailyPlaces[day.d-1].find(e=>e.name===(p?.name||s.name));
 const area=s.kind==='area';
 const nav=area?'':hlink(gmapURL(p||{name:s.name}),'導航');
 const direct=mode==='detail'?`<a href="#${entry.id}">延伸閱讀</a>${reservation(s)}${webLinks(s.name,p)}`:`<a href="#${id}">詳細</a>`;
 const detail=mode==='detail'?`<div class="note">${s.note||''}</div>${visitInfo(p,day,s)}${altHTML(s,day.d)}`:'';
 return `<article id="${id}" data-reading="${entry.id}" class="journey kind-${s.kind}"><div class="station ${/⚠|🔴|待訂|待購|停航/.test(s.note)?'warn':''}">
 <div class="stop-top"><time>${tm}</time><span class="lbl">${s.label||k.t}</span></div>
 <h3>${area?s.name:`<a href="${placeMapURL(p,day.d,i+1)}">${s.name}</a>`}</h3>${detail}
 <div class="actions station-nav">${area?'住宿區不提供定位':`<a href="${placeMapURL(p,day.d,i+1)}">地圖</a>`}${nav}${direct}</div></div>
 ${s.go&&mode!=='brief'?`<div class="leg"><b>↓ 下一段交通</b> <span>${s.go}</span></div>`:''}</article>`;
}
const reminder=[
 '', '行李容量與機場巴士指定席，出發前再確認。','晨霧與天候有關，清晨注意保暖。','確認ゆふいんの森出票結果與博多寄物時間。','17:45 候車、17:53 下山、18:15 接駁，田舎庵目標 19:15。','唐戶市場和門司港的營業與點燈時間，出發前再查。','核對憑證、保船及步道，小火車另付，準備無豬午餐。','查梅花花況與鋼彈演出公告。','前一晚查海況與新宮町渡船公告，往返未明或停航改去海之中道。自備無豬午餐、飲水與防風衣。','園內原則禁帶外食，午間確認晚餐，19:30 決定回程，晚案 20:45 到出口。','核對兩館開門時間及指定場次。','確認乘船時間、報到地點與回程方式。','免稅品先完成海關確認，再辦託運。'
];

const modeLabels={brief:'精簡',detail:'詳細',transport:'轉乘動線'};
const filters={any:'全部',ride:'移動',food:'餐飲',alt:'備案'};
let state=read('travel',{day:1,mode:'detail',filter:'any',y:0});
const chips=(name,labels)=>Object.entries(labels).map(([k,v])=>`<button type="button" data-${name}="${k}" aria-pressed="${state[name]===k}">${v}</button>`).join('');
function dailyNotes(day){
 const items=BACKUPS.flatMap((g,n)=>g.items.filter(t=>{
   if(state.filter==='food')return n===3;
   if(n!==2&&n!==0&&n!==4)return false;
   return new RegExp('2/'+day.d+'(?![0-9])').test(plain(t))&&!plain(t).startsWith('待訂餐廳');
 }));
 if(!items.length)return '';
 return `<aside class="paper relevant"><h2>${state.filter==='food'?'用餐提醒':'當日備案與提醒'}</h2><ul>${items.map(s=>`<li>${s}</li>`).join('')}</ul></aside>`;
}
function alignDates(){
 const bar=$('.dates'),cur=$('.dates [aria-current]');
 if(!bar||!cur)return;
 const cells=Number(getComputedStyle(bar).getPropertyValue('--cells'));
 const start=Math.max(0,state.day-1-Math.floor(cells/2));
 bar.scrollLeft=bar.children[start].offsetLeft-bar.children[0].offsetLeft;
}
function render(hash=''){
 const day=TRIP[state.day-1],days=day?[day]:TRIP;
 $('#days').innerHTML=`<div class="dates">${TRIP.map(d=>`<a href="#day-${d.d}" ${state.day===d.d?'aria-current="date"':''}><strong>D${d.d} <small>${d.date}</small></strong><span>${names[d.d]}</span></a>`).join('')}</div><a class="all-days" href="#all" ${!day?'aria-current="date"':''}>全程</a>`;
 alignDates();
 $('#j-open b').textContent=day?'D'+day.d:'全程';
 const route=$('#route');
 route.dataset.view=state.mode;
 if(day&&/^#read-\d+/.test(hash)){
   route.innerHTML=readings(day);return;
 }
 const modes=`<div class="controls"><div class="modes" role="group" aria-label="閱讀模式">${chips('mode',modeLabels)}</div><div class="filters-j" role="group" aria-label="站點篩選">${chips('filter',filters)}</div></div>`;
 const hero=day?cover(day):'<h1>九州全程 · 12 天</h1>';
 const html=days.map(d=>{
   const matches=d.stops.map((s,i)=>({s,i})).filter(({s})=>({any:true,ride:Boolean(s.go),food:s.kind==='meal'||lookup(s.name)?.category==='餐飲',alt:s.alt?.length||/雨備|備案|停航/.test(s.note)})[state.filter]);
   const split=matches.findIndex(({s})=>/^(1[3-9]|2\d):/.test(s.t));
   const notice=`<div class="daily-notice"><b>${d.d===8?'海況與行前提醒':'今日提醒'}</b>　${reminder[d.d]}</div>`;
   const aside=state.mode==='detail'&&state.filter==='any';
   const list=matches.map(({s,i},idx)=>(idx===split&&idx>0&&state.mode==='detail'?ribbon('午後 · '+names[d.d]):'')+station(s,i,d,state.mode)).join('');
   return `<div class="j-day" ${day?'':'id="day-'+d.d+'"'}>${!day?cover(d):''}
   ${aside?notice:''}${list||'<p>當天沒有符合的站點。</p>'}${aside?'':notice}
   <a class="reading-link" href="#read-${d.d}">D${d.d} 當日延伸閱讀 · ${dailyPlaces[d.d-1].length} 個地點 →</a>
   ${day&&(state.mode==='detail'||state.filter==='food')?dailyNotes(d):''}
   </div>`;
 }).join('');
 const pages=`<nav class="actions ends" aria-label="其他行程資訊">${day&&day.d>1?`<a href="#day-${day.d-1}">← 前一天</a>`:''}${day&&day.d<12?`<a href="#day-${day.d+1}">下一天 →</a>`:''}
 <a href="#backup">完整備案</a><a href="#tips">通用提醒</a><a href="index.html#twelve">十二日總覽</a></nav>`;
 const all=!day?`<section id="backup"><h2>📌 備選與備案清單</h2>${BACKUPS.map(backupHTML).join('')}</section><section id="tips">${J.tips}</section>${J.intro}${state.mode==='detail'?TRIP.map(readings).join(''):''}`:'';
 route.innerHTML=hero+modes+html+pages+all;
 if(day)$('#route .water').id='day-'+day.d;
}
function itinerary(){
 history.scrollRestoration='manual';
 let timer;
 function remember(){
   clearTimeout(timer);
   const snapshot={...state,y:window.scrollY};
   history.replaceState({travel:snapshot,anchor:location.hash},'');
   if(!location.hash.startsWith('#read-'))save('travel',snapshot);
 }
 function change(hash,restore){
   clearTimeout(timer);
   const m=hash.match(/^#(day|stop|read)-(\d+)(?:-\d+)?$/);
   if(restore)state={...restore};
   else if(m&&TRIP[Number(m[2])-1]){
     state.day=Number(m[2]);state.filter='any';
     if(m[1]==='stop')state.mode='detail';
   }else if(/^#(?:all|backup|plan-|tips)/.test(hash)){
     state.day=0;state.filter='any';
   }
   render(hash);
   if(restore)scrollTo(0,restore.y);
   else if(m?.[1]==='day'||hash==='#all'||!hash)scrollTo(0,0);
   else jump(hash);
   remember();
 }
 function open(hash){
   remember();
   history.pushState(null,'',hash);change(hash);
   const target=hash.startsWith('#day-')||hash==='#all'?$('#route h1'):document.getElementById(hash.slice(1));
   if(target){target.tabIndex=-1;target.focus({preventScroll:true})}
 }
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.defaultPrevented){e.preventDefault();open(a.hash);return}
   const b=e.target.closest('[data-mode],[data-filter]');if(!b)return;
   Object.assign(state,b.dataset);
   if(!/^#(day-\d+|all)$/.test(location.hash))history.replaceState(null,'',state.day?'#day-'+state.day:'#all');
   const attr=b.hasAttribute('data-mode')?'mode':'filter';
   render();
   const active=$(`[data-${attr}][aria-pressed="true"]`);
   active.focus({preventScroll:true});
   if(active.getBoundingClientRect().top<72)active.scrollIntoView({block:'center'});
   remember();
 });
 addEventListener('resize',alignDates);
 addEventListener('hashchange',()=>{
   const record=history.state;
   change(location.hash,record?.anchor===location.hash?record.travel:null);
 });
 addEventListener('pagehide',remember);
 addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(remember,140)},{passive:true});
 const record=history.state;
 const refresh=performance.getEntriesByType('navigation')[0]?.type==='reload';
 const resume=refresh&&record?.anchor===location.hash?record.travel:!location.hash?state:null;
 const initial=location.hash;
 change(initial,resume);
 // 原生片段定位發生在首次排版之後，重新整理應還原此頁的瀏覽紀錄。
 addEventListener('pageshow',ev=>{
   if(ev.persisted)return;
   requestAnimationFrame(()=>{
     if(initial!==location.hash)return;
     if(resume)scrollTo(0,resume.y);
     else if(/^#day-/.test(initial))scrollTo(0,0);
   });
 },{once:true});
}
function jump(hash){
 const el=document.getElementById(hash.slice(1));if(!el)return;
 if(page==='prep'&&el.hidden)$('[data-filter="all"]')?.click();
 el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
}
function handbook(){
 $('#rain').insertAdjacentHTML('beforeend',backupHTML(BACKUPS[2],2).replace(/<h3>.*?<\/h3>/,''));
 const sec=$$('#journal section');
 for(const s of sec){
   if(s.id==='misc'){
     $$('h3',s).forEach(h=>{if(h.textContent.includes('日文'))h.id='japanese';if(h.textContent.includes('緊急'))h.id='emergency'});
   }
 }
 $('#topics').innerHTML=sec.map(s=>`<a href="#${s.id}">${$('h2',s).textContent.replace(/^.*? /,'').replace(/（.*/,'')}</a>`).join('')+
   '<a href="#japanese">常用日文</a><a href="#emergency">緊急聯絡</a><a href="map.html">購物地圖</a>';
 $('#luggage').insertAdjacentHTML('beforebegin',ribbon('旅途小事'));
 $('#pay').insertAdjacentHTML('beforebegin','<section id="shopping"><h2>購物與伴手禮</h2>'+knownStops.filter(x=>x.stop.kind==='shop').map(({day,stop,id})=>`<a class="next" href="itinerary.html#${id}"><b>${day.date}</b><span>${stop.name}</span> ›</a>`).join('')+'</section>');
 $('#topics').insertAdjacentHTML('afterbegin','<a href="#shopping">購物</a>');
}

function chapters(){
 const nav=$('.toc');
 const menu=document.createElement('div');
 menu.className='chapters';
 nav.before(menu);menu.append(nav);
 const select=document.createElement('select');
 select.setAttribute('aria-label','快速跳章');
 select.add(new Option('跳章',''));
 for(const a of $$('a',nav))select.add(new Option(a.textContent,a.getAttribute('href')));
 select.onchange=()=>{
   const target=select.value;select.selectedIndex=0;
   if(!target)return;
   if(target===location.hash)jump(target);else location.href=target;
 };
 menu.append(select);
 const content=document.createElement('div');content.className='chapter-body';
 while(menu.nextSibling)content.append(menu.nextSibling);
 menu.after(content);
 function mark(){
   const el=document.getElementById(location.hash.slice(1));
   if(!el)return;
   const link=$$('a',nav).find(a=>a.hash===location.hash)||$$('a',nav).find(a=>a.hash==='#'+el.closest('section')?.id);
   if(!link)return;
   $$('a',nav).forEach(a=>a.removeAttribute('aria-current'));link.setAttribute('aria-current','location');
   if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft+=link.getBoundingClientRect().left-nav.getBoundingClientRect().left;
 }
 addEventListener('hashchange',mark);mark();
}
function search(){
 const dialog=document.createElement('dialog');
 dialog.id='finder';dialog.setAttribute('aria-label','全站搜尋');
 dialog.innerHTML=`<div class="finder-head"><input type="search" autocomplete="off" aria-label="搜尋全站" placeholder="站點、交通、日文名稱…" id="keyword"><button aria-label="關閉搜尋">✕</button></div>
 <div class="quick">${['豪斯登堡','無豬','行李','訂位','下雨','相島'].map(t=>`<button>${t}</button>`).join('')}</div><p role="status"></p><div id="matches"></div>`;
 document.body.append(dialog);
 const input=$('input',dialog),output=$('#matches'),status=$('[role=status]',dialog);
 const clean=s=>_normFull(String(s).normalize('NFKC')).replace(/[\p{P}\p{Z}\s]/gu,'');
 const index=[];
 let indexedDay=-1;
 function contextDay(){
   if(page==='itinerary')return state.day;
   return page==='map'?Number(new URLSearchParams(location.search).get('day'))||0:0;
 }
 const add=(type,title,text,href,alias='')=>{
   const body=plain(text);
   index.push({type,title,body,href,key:clean(title+' '+body+' '+alias)});
 };
 function build(){
   for(const day of TRIP)add('每日',`D${day.d} · ${day.date} ${day.city}`,day.title+' · '+reminder[day.d],'itinerary.html#day-'+day.d);
   for(const {day,stop:s,id} of knownStops){
     const p=lookup(s.name);
     add('行程',`D${day.d} · ${s.t} ${s.name}`,[visitSlots(s.name,day.d).find(x=>x.day===day.d&&x.stop===day.stops.indexOf(s)+1)?.text,s.label,s.note,s.go,visitInfo(p,day,s),altHTML(s,day.d)].filter(Boolean).join(' · '),'itinerary.html#'+id,[p?.name_ja,p?.name_zh].join(' '));
   }
   for(const day of TRIP){
     for(const entry of dailyPlaces[day.d-1]){
       const block=parse(readingEntry(day,entry));
       const body=[...block.querySelectorAll('.extra p,.actions:not(.return) a')].map(e=>e.textContent).join(' · ');
       add('延伸閱讀',`D${day.d} · ${entry.name}`,esc(body),'itinerary.html#'+entry.id,
         [entry.p?.name_ja,entry.p?.name_zh,...[...block.querySelectorAll('a')].map(e=>e.getAttribute('href'))].join(' '));
     }
   }
   for(const [id,src] of Object.entries(J.sections)){
     const frag=parse(src);outline(frag);
     const title=$('h2',frag).textContent;
     const guide=topics.includes(id)&&id!=='dine', type=guide?'手冊':'行前';
     const base=guide?'guide.html#':'prep.html#';
     add(type,title,title,base+id);
     for(const el of $$('tr:has(td),li,p,.hl,h3',frag)){
       const cells=$$('td',el),body=cells.length?cells.map(c=>c.textContent).join(' · '):el.innerHTML;
       let target=el.id;
       if(id==='pack'&&el.matches('li'))target='pack-check-'+($$('li',frag).indexOf(el)+1);
       if(guide&&el.matches('h3')&&id==='misc'){
         if(el.textContent.includes('日文'))target='japanese';
         if(el.textContent.includes('緊急'))target='emergency';
       }
       add(type,title,body,base+target,id==='book'?'預約 訂位 票券':'');
     }
   }
   BACKUPS.forEach((g,n)=>g.items.forEach((s,i)=>add('備案',plain(g.g),s,`${n===2?'guide':'itinerary'}.html#plan-${n+1}-${i+1}`,n===2?'下雨 雨備 取消':'備選')));
   add('總覽','重要提醒',J.events,'index.html#important');
   add('行程','通用交通提醒',J.tips,'itinerary.html#tips');
   if(J.flights)add('總覽','住宿與航班',J.flights,'index.html#flights');
   add('公告','更新紀錄',J.log,'changelog.html');
   for(const p of PLACES){
     const rows=visitSlots(p.name,indexedDay);
     const details=[p.name_ja,p.name_zh,p.area,p.reason,p.notes,p.hours,p.address,p.cuisine,...(p.dishes||[]),...(p.activities||[])];
     if(!rows.length){
       add('地圖',p.name,[...visitLines(p),...details,...(p.review||[]).map(r=>[r.visit,r.evidence,r.caution].join(' '))].filter(Boolean).join(' · '),placeMapURL(p));
     }
     for(const x of rows){
       const reviews=(p.review||[]).filter(r=>r.visit.startsWith('2027-02-'+String(x.day).padStart(2,'0')));
       const body=[x.text,p.duration?'一般參考（停留時間） '+p.duration:'',...details,...reviews.map(r=>[r.visit,r.evidence,r.caution].join(' '))];
       add('地圖','D'+x.day+' · '+p.name,body.filter(Boolean).join(' · '),placeMapURL(p,x.day,x.stop));
     }
   }
 }
 function show(){
   const term=input.value.trim();output.replaceChildren();
   if(!clean(term)){status.textContent='可搜尋全站行程、地圖與手冊。';return}
   const variants=[['下雨','雨備','雨天','停航'],['無豬','不吃豬','豬肉','豚肉'],['訂位','預約','予約','待訂'],['行李','寄物','荷物'],['豪斯登堡','ハウステンボス'],['相島','あいのしま','貓之島'],['由布院','湯布院','ゆふいん']];
   const words=term.split(/\s+/).filter(w=>clean(w)).map(w=>(variants.find(v=>v.map(clean).includes(clean(w)))||[w]).map(clean));
   const groups=new Map();let count=0;
   for(const item of index){
     if(!words.every(group=>group.some(w=>item.key.includes(w))))continue;
     if(!groups.has(item.type))groups.set(item.type,[]);
     groups.get(item.type).push(item);count++;
   }
   status.textContent=count?`共 ${count} 筆 · ${groups.size} 類`:'找不到相符內容，試試較短的中日文地名。';
   for(const [type,items] of groups){
     const section=document.createElement('section');
     section.innerHTML=`<h2>${type} · ${items.length}</h2>`;
     const rank=item=>indexedDay&&item.title.startsWith('D'+indexedDay+' · ')?0:1;
     items.sort((a,b)=>rank(a)-rank(b)||Number(clean(b.title).includes(clean(term)))-Number(clean(a.title).includes(clean(term))));
     let n=0;
     function more(){
       for(const i of items.slice(n,n+5)){
         const a=document.createElement('a');a.href=i.href;
         const off=/^D\d+ · /.test(i.title)?0:Math.max(0,i.body.toLowerCase().indexOf(term.toLowerCase())-16);
         a.innerHTML=`<b>${esc(i.title)}</b><span>${off?'…':''}${esc(i.body.slice(off,off+110))}${i.body.length>off+110?'…':''}</span>`;
         a.onclick=()=>{
           dialog.close();
           if(a.pathname===location.pathname&&a.hash){
             if(page==='prep')$('[data-filter="all"]').click();
             if(location.hash===a.hash){history.replaceState(null,'',location.href);window.dispatchEvent(new HashChangeEvent('hashchange'))}
           }
         };
         section.append(a);
       }
       n+=5;
       if(n<items.length){
         const b=document.createElement('button');b.textContent=`更多${type}（${items.length-n}）`;
         b.onclick=()=>{const prev=b.previousElementSibling;b.remove();more();prev.nextElementSibling.focus()};section.append(b);
       }
     }
     more();output.append(section);
   }
 }
 $('#j-open').onclick=()=>{if(indexedDay!==contextDay()){indexedDay=contextDay();index.length=0;build()}dialog.showModal();input.focus();input.select();show()};
 $('.finder-head button',dialog).onclick=()=>dialog.close();
 input.oninput=show;
 $$('.quick button',dialog).forEach(b=>b.onclick=()=>{input.value=b.textContent;show();input.focus()});
 document.addEventListener('keydown',ev=>{
   if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();$('#j-open').click()}
 });
}
function init(){
 search();
 if(page==='index'){
   $('#cover').innerHTML=cover(TRIP[0],true);
   $('#twelve').innerHTML='<h2>十二日路線</h2><div class="route-grid">'+TRIP.map(d=>`<a href="itinerary.html#day-${d.d}">${art(d.d)?`<img src="${art(d.d)}" width="800" height="450" alt="">`:''}<div><b>D${d.d} · ${d.date}（${d.wd}）</b><strong>${names[d.d]}</strong><span>${d.title}</span></div></a>`).join('')+'</div>';
 }
 if(page==='prep'||page==='guide'){
   outline($('#journal'));
   $('#journal .page').insertAdjacentHTML('beforeend',strip);
 }
 if(page==='prep')prepare();
 if(page==='guide')handbook();
 if(page==='guide'||page==='prep')chapters();
 if(page==='itinerary')itinerary();
 if(page==='index'||page==='prep'){
   refresh();addEventListener('storage',refresh);addEventListener('pageshow',refresh);
 }
 if(page!=='map'){
   const top=$('.j-up');
   function update(){top.hidden=scrollY<460}
   top.onclick=()=>{scrollTo(0,0);$('.j-brand').focus({preventScroll:true})};
   addEventListener('scroll',update,{passive:true});update();
   if(page!=='itinerary'){
     if(location.hash)jump(location.hash);
     addEventListener('hashchange',()=>jump(location.hash));
   }

 }
}
init();
})();

