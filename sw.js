// Only public shell assets and GSI tiles. Never persist query strings or location.
const APP_BASE = 'fukuoka-app-v133';
// Bump for shell-only changes. Asset URLs still use the site version.
const SHELL_REVISION = 1;
const APP_CACHE = APP_BASE+'-r'+SHELL_REVISION;
const TILE_CACHE = 'fukuoka-tiles-v2';
const V = APP_BASE.split('-v').pop();
const SHELL = [
 'favicon.ico?v='+V,
 'favicon-16x16.png?v='+V,
 'favicon-32x32.png?v='+V,
 'favicon-48x48.png?v='+V,
 'apple-touch-icon.png?v='+V,
 'icon-192.png?v='+V,
 'icon-512.png?v='+V,
 'icon-maskable-512.png?v='+V,
 'manifest.json?v='+V,

 "guide.html",
 "journal.js?v=133",
 "journal-data.js?v=133",
 "journal.css?v=133",
 "art/art-a-hero.png",
 "art/art-a-vignette-strip.png",
 "art/day01.webp",
 "art/day02.webp",
 "art/day03.webp",
 "art/day04.webp",
 "art/day05.webp",
 "art/day06.webp",
 "art/day07.webp",
 "art/day08.webp",
 "art/day09.webp",
 "art/day10.webp",
 "art/day11.webp",
 "art/day12.webp"
,'./','index.html','itinerary.html','prep.html','map.html','changelog.html',
  'libs/leaflet.js','libs/leaflet.css','libs/images/layers.png','libs/images/layers-2x.png',
  'libs/site.css?v='+V,'trip.js?v='+V,'data.js?v='+V];
const publicURLs = new Set(SHELL.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    // Stage atomically under the new revision while the active worker serves its shell.
    const existed=await caches.has(APP_CACHE);
    const cache=await caches.open(APP_CACHE);
    // Worker-only changes can reuse the complete active shell. A partial
    // install must still pass the atomic addAll before the new worker takes over.
    const ready=existed&&(await Promise.all([...publicURLs].map(url=>cache.match(url))))
      .every(response=>response?.ok);
    try{
      if(!ready)await cache.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})));
    }catch(error){
      if(!existed)await caches.delete(APP_CACHE);
      throw error;
    }
    await self.skipWaiting();
  })());
});
// A v130 install could cache any subset, even just config.js. Match exact
// scope-relative resources, ignoring queries only for identifying obsolete keys.
const scope=self.registration.scope;
const oldPaths=new Set([...publicURLs,new URL('config.js',scope).href]
  .map(href=>href.split('?')[0]));

function legacyTile(url){
  if(url.origin==='https://cyberjapandata.gsi.go.jp')return url.pathname.startsWith('/xyz/');
  if(url.origin==='https://tile.openstreetmap.org')return /^\/\d+\/\d+\/\d+\.png$/.test(url.pathname);
  // Local tiles must be within this registration, not sibling or nested sites.
  return url.href.startsWith(scope)&&/^(?:[^/]+-)?tiles?(?:$|[./])/.test(url.href.slice(scope.length).split('?')[0]);
}

async function prune(key,owns,allowEmpty=false){
  const cache=await caches.open(key);
  const entries=await cache.keys();
  const owned=entries.filter(req=>owns(new URL(req.url)));
  if(!owned.length&&(!allowEmpty||entries.length))return false;
  if(owned.length===entries.length)await caches.delete(key);
  else await Promise.all(owned.map(req=>cache.delete(req,{ignoreVary:true})));
  return owned.length>0;
}

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    for(const key of keys){
      if(key===APP_CACHE)continue;
      const shell=/^(fukuoka(?:-private)?)-app-v(\d+)(?:-r\d+)?$/.exec(key);
      if(!shell)continue;
      const shared=shell[1]==='fukuoka'&&shell[2]==='130';
      if(!shared&&!APP_BASE.startsWith(shell[1]+'-app-v'))continue;
      const matched=await prune(key,url=>oldPaths.has(url.origin+url.pathname));
      // The shared v1 tile cache predates separate public/private shells.
      if(matched&&shared&&keys.includes('fukuoka-tiles-v1')){
        await prune('fukuoka-tiles-v1',legacyTile,true);
      }
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if((url.hostname==='cyberjapandata.gsi.go.jp'&&url.pathname.startsWith('/xyz/'))||url.hostname==='tile.openstreetmap.org'){
    event.respondWith((async()=>{
      // Only explicit offline downloads may persist a tile address.
      try{
        const hit=await caches.match(req,{cacheName:TILE_CACHE});
        if(hit)return hit;
      }catch(_){}
      return fetch(req,{cache:'no-store'});
    })());
    return;
  }
  if(req.mode==='navigate'){url.search='';url.hash='';}
  if(!publicURLs.has(url.href))return;
  event.respondWith((async()=>{
    try{
      const cache=await caches.open(APP_CACHE);
      const hit=await cache.match(url.href);
      if(hit)return hit;
    }catch(_){}
    return fetch(req);
  })());
});
