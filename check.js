// node check.js [only]  behaviour of the new version in Chrome: first visit, no signal, edits, updates, phones coming from the live version
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const os=require('os'),fs=require('fs'),http=require('http');
const U='https://localhost:8600/',only=process.argv[2];let bad=0,errs=[];
const get=q=>new Promise((ok,no)=>http.get('http://127.0.0.1:8601/'+q,r=>{let b='';r.on('data',d=>b+=d);r.on('end',()=>ok(b));}).on('error',no));
const NET={instant:'delay=0&kbps=0&connect=0',cell:'delay=120&kbps=8000&connect=360',weak:'delay=900&kbps=800&connect=0'};
const site=(root,net='instant')=>get(`__set?down=0&clear=1&root=${root}&${NET[net]}`),down=()=>get('__set?down=1'),log=async()=>JSON.parse(await get('__log')).map(x=>x[1]+' '+x[2]);
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),ok=(n,c,x='')=>{console.log((c?'  ok   ':'  FAIL ')+n,x);if(!c)bad++;};
const mk=(dir=fs.mkdtempSync(os.tmpdir()+'/pw'))=>chromium.launchPersistentContext(dir,{headless:true,ignoreHTTPSErrors:true,args:['--ignore-certificate-errors'],viewport:{width:390,height:844},isMobile:true,hasTouch:true}).then(c=>(c.dir=dir,c));
async function go(ctx,h='',sel='.chlist .secrow'){const p=await ctx.newPage();p.on('pageerror',e=>errs.push(h+' '+e.message));const t=Date.now();await p.goto(U+h,{timeout:60000,waitUntil:'commit'});const got=await p.waitForSelector(sel,{timeout:20000}).then(()=>true,()=>false);if(!got){const d=await Promise.race([p.evaluate(async()=>({main:(document.querySelector('main')||{innerHTML:'no main'}).innerHTML.slice(0,200),url:location.href,ctl:!!(navigator.serviceWorker.controller),saved:typeof SAVED!=='undefined'&&!!SAVED,ch:typeof CACHE!=='undefined'?Object.keys(CACHE):0,pages:typeof renderSection,routeN:typeof ROUTE_N!=='undefined'?ROUTE_N:0,early:typeof EARLY!=='undefined'?Object.keys(EARLY):0,hello:typeof askWorker==='function'?await askWorker({fb:'hello'},1500):'no askWorker',res:performance.getEntriesByType('resource').map(r=>r.name.slice(-30)+' '+Math.round(r.startTime)+'-'+Math.round(r.responseEnd))})),sleep(5000).then(()=>'page does not answer')]).catch(e=>e.message);console.log('  STUCK '+h+' '+sel,JSON.stringify(d));throw new Error('stuck');}p.ms=Date.now()-t;return p;}
const until=async(p,f,ms=120000)=>{const t=Date.now();while(!(await p.evaluate(f).catch(()=>false))){if(Date.now()-t>ms)throw new Error('waited too long for '+f);await sleep(200);}};
const ev=(p,f,a)=>p.evaluate(f,a),h1=p=>p.locator('main h1').first().innerText(),text=p=>p.locator('main').innerText(),ver=p=>ev(p,()=>APP_VERSION),saved=p=>ev(p,()=>typeof SAVED!=='undefined'&&!!SAVED);
const warmed=p=>p.waitForFunction(()=>{const w=localStorage.getItem('fb:warm');return w&&JSON.parse(w).v===APP_VERSION;},null,{timeout:120000,polling:200});
const phone=async()=>{await site('next');const c=await mk();const p=await go(c);await warmed(p);await p.close();return c;};   // a phone that has the app saved
const T={
 async first(){
  await site('next');const c=await mk();let p=await go(c);ok('first visit comes from the site',!(await saved(p)));await warmed(p);
  const s=await ev(p,async()=>({caches:await caches.keys(),app:(await(await caches.open('freebody-app')).keys()).length,files:(await savedNames()).size}));ok('one small cache, the rest in the database',s.caches.join()==='freebody-app'&&s.app<20&&s.files>190,JSON.stringify(s));await p.close();
  await site('next');p=await go(c);ok('second opening is the saved page',await saved(p));await sleep(1500);const l=await log();ok('it only asks the site for news',l.length<=6,l.join(', '));await p.close();
  await down();await c.setOffline(true);
  for(const [h,sel] of [['','.chlist .secrow'],['#ch9/9.2','main mjx-container'],['#ch14/review','main .plant, main .pot, main h1'],['#ch3/launch','main h1'],['#equations','main a'],['#calc','main button'],['#ch12/equations','main mjx-container'],['#review','main h1'],['#about','main h1']]){p=await go(c,h,sel);const t=await text(p);ok('no signal opens '+(h||'the list'),!/didn.t load|offline, and/.test(t),p.ms+' ms');
   if(h==='#ch9/9.2'){await p.waitForTimeout(500);const im=await ev(p,()=>[...document.querySelectorAll('main img')].filter(i=>i.loading!=='lazy'||i.complete).map(i=>i.naturalWidth>0));ok('  pictures too',im.every(x=>x),im.length+' pictures');}
   if(h==='#about'){await p.waitForTimeout(800);const t=await text(p);ok('  all 15 chapters listed as saved',/15 of 15 study chapters/.test(t));ok('  opening time shown',/took (less than )?\d+\.\d seconds to open/.test(t),(t.match(/This time[^\n]*/)||[''])[0]);}
   await p.close();}
  await c.setOffline(false);await c.close();
 },
 async edits(){
  const c=await phone();
  await site('next','cell');let p=await go(c,'#ch5/5.3','main .eyebrow');await sleep(500);await ev(p,()=>{document.querySelector('main').firstElementChild.mark=1;scrollTo(0,500);});await sleep(3000);
  ok('nothing changed: the page is not drawn again',await ev(p,()=>document.querySelector('main').firstElementChild.mark===1&&scrollY===500));await p.close();
  await site('noted','weak');p=await go(c,'#ch5/5.3','main .eyebrow');const t0=Date.now(),a=await h1(p);await sleep(300);await ev(p,()=>scrollTo(0,420));await p.waitForFunction(()=>/EDITED/.test(document.querySelector('main h1').textContent),null,{timeout:12000});ok('a book edit shows by itself',!/EDITED/.test(a),(Date.now()-t0)+' ms after opening');await sleep(1800);ok('  at the same place on the page',Math.abs(await ev(p,()=>scrollY)-420)<3,await ev(p,()=>scrollY));await p.close();
  await site('next');p=await go(c,'#ch5/5.1','main .eyebrow');await sleep(1500);await p.close();
  await site('noted','cell');p=await go(c,'#ch5/5.1','main .eyebrow');await p.waitForFunction(()=>/EDITED NOTE/.test(document.querySelector('main').innerText),null,{timeout:8000});ok('a notes edit shows by itself',true);await p.close();
  await down();await c.setOffline(true);p=await go(c,'#ch5/5.1','main .eyebrow');ok('  and stays, with no signal',/EDITED NOTE/.test(await text(p)));await p.close();await c.setOffline(false);
  // the list: class dates turned off
  await site('setup','cell');p=await go(c);const d0=/In class from/.test(await text(p));await p.waitForFunction(()=>!/In class from/.test(document.querySelector('main').innerText),null,{timeout:8000});ok('a settings edit shows by itself',d0);await p.close();
  await down();await c.setOffline(true);p=await go(c);ok('  and is there from the start the next time',!/In class from/.test(await text(p)));await p.close();await c.setOffline(false);
  await site('next','cell');p=await go(c);await p.waitForFunction(()=>/In class from/.test(document.querySelector('main').innerText),null,{timeout:8000});ok('  and back again',true);await p.close();
  // during a review nothing moves
  await site('next');p=await go(c,'#ch5/5.1','main .eyebrow');await sleep(1200);await p.close();
  await site('noted','weak');p=await go(c,'#ch5/review','main button');await p.locator('main button').first().click();await sleep(300);const q=await text(p);await sleep(5000);ok('a review in progress is left alone',await text(p)===q);await p.close();
  // an edit with a mistake
  await site('badjson','cell');for(const n of ['stays on screen','is there the next time too']){p=await go(c,'#ch6/6.1','main .eyebrow');await sleep(3500);ok('a chapter file with a mistake: the good copy '+n,/6\.1/.test(await text(p)));if(n[0]==='s')await p.close();}
  await p.evaluate(()=>{location.hash='#ch6/about';});await p.waitForSelector('#vercheck');ok('  and the About page tells about it',/book\/ch06\.json on the site has a mistake/.test(await text(p)),((await text(p)).match(/book\/ch06\.json on the site[^\n]*/)||[''])[0]);await p.close();
  await site('next');p=await go(c,'#ch6/6.1','main .eyebrow');await sleep(1500);await p.evaluate(()=>{location.hash='#ch6/about';});await p.waitForSelector('#vercheck');ok('  until it is fixed',!/on the site has a mistake/.test(await text(p)));await p.close();await c.close();
 },
 async quick(){
  const c=await phone();let p,missed=0;for(let i=0;i<16;i++){const want=i%2===0;await get('__set?root='+(want?'noted':'next')+'&delay='+[0,5,15,30,60][i%5]+'&kbps=0');p=await go(c,'#ch5/5.1','main .eyebrow');const good=await p.waitForFunction(w=>/EDITED NOTE/.test(document.querySelector('main').innerText)===w,want,{timeout:4000}).then(()=>true,()=>false);if(!good)missed++;await p.close();}
  ok('16 edits that arrive almost at once all show',missed===0,missed+' missed');
  for(let i=0;i<6;i++){const no=i%2===0;await get('__set?root='+(no?'setup':'next')+'&delay='+[0,10,40][i%3]);p=await go(c);const good=await p.waitForFunction(w=>/In class from/.test(document.querySelector('main').innerText)!==w,no,{timeout:5000}).then(()=>true,()=>false);if(!good)missed++;await p.close();}ok('6 settings edits too',missed===0,missed+' missed');
  // settings change on a page saved without its marks must not break it
  await site('nomark');p=await go(c);await p.waitForSelector('#updbar',{timeout:20000});await p.click('#updbar .btn');await p.waitForFunction(()=>typeof APP_VERSION!=='undefined'&&APP_VERSION==='NOMARK'&&document.querySelector('.chlist'),null,{timeout:20000});await sleep(1200);await p.close();
  fs.writeFileSync(__dirname+'/www/nomark/settings.txt',fs.readFileSync(__dirname+'/www/setup/settings.txt'));p=await go(c);await sleep(1500);await p.close();p=await go(c);await sleep(500);ok('a settings edit while index.html has no marks',await ver(p)==='NOMARK'&&!/In class from/.test(await text(p)));await p.close();fs.writeFileSync(__dirname+'/www/nomark/settings.txt',fs.readFileSync(__dirname+'/www/next/settings.txt'));await c.close();
 },
 async crash(){
  // versions with mistakes that only show when they run
  let c=await phone();await site('toybug');let p=await go(c);await p.waitForSelector('#updbar',{timeout:20000});await p.click('#updbar .btn');await until(p,()=>typeof APP_VERSION!=='undefined'&&APP_VERSION==='TOYBUG'&&!!document.querySelector('.chlist'),20000);await sleep(800);await p.close();
  const errs=[];p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(U);await p.waitForSelector('.chlist .secrow');await sleep(1200);
  const s=await ev(p,()=>({saved:!!SAVED,five:(()=>{try{return typeof elevatorArt;}catch(e){return 'undefined';}})(),six:typeof raceNewMission,last:typeof carNewMission}));ok('a mistake in one toy leaves the other toys alone',s.saved&&s.five==='undefined'&&s.six==='function'&&s.last==='function'&&errs.length===1,JSON.stringify(s)+' '+errs.join());await p.close();
  await site('crash');p=await go(c);await p.waitForSelector('#updbar',{timeout:20000});await p.click('#updbar .btn');await sleep(2500);let t=await p.evaluate(()=>[APP_VERSION,document.querySelector('main').innerText.trim()].join('|'));ok('a version that crashes while it opens shows nothing',t==='CRASH|',t);await p.close();
  p=await c.newPage();await p.goto(U);await sleep(1500);t=await p.evaluate(()=>APP_VERSION+'|'+document.querySelector('main').innerText.trim());ok('  and is still there the next time',t==='CRASH|',t);await p.close();
  await site('next');p=await c.newPage();await p.goto(U);await sleep(6000);await p.close();p=await go(c);ok('  but after a good one is uploaded the app gets it by itself',await ver(p)==='12/24a'&&await p.evaluate(()=>!!SAVED));await p.close();
  // the same with no signal in between: nothing bad happens
  await site('crash');p=await go(c);await p.waitForSelector('#updbar',{timeout:20000});await p.close();await get('__set?down=1');p=await c.newPage();await p.goto(U).catch(()=>{});await sleep(5000);await p.close();await get('__set?down=0');await site('next');p=await c.newPage();await p.goto(U);await sleep(6000);await p.close();p=await go(c);ok('  also after a try with no signal',await ver(p)==='12/24a');await p.close();await c.close();
 },
 async updates(){
  const c=await phone();
  await site('later','cell');let p=await go(c);ok('a new version is out: the app opens on the one it has',await ver(p)==='12/24a',p.ms+' ms');const t=Date.now();await p.waitForSelector('#updbar',{timeout:20000});ok('  the bar shows once everything is saved',true,(Date.now()-t)+' ms later');
  await down();const t1=Date.now();await p.click('#updbar .btn');await p.waitForFunction(()=>typeof APP_VERSION!=='undefined'&&APP_VERSION==='LATER'&&document.querySelector('.chlist .secrow'),null,{timeout:20000,polling:20});ok('  Update works even if the connection is gone',/LATER/.test(await h1(p)),(Date.now()-t1)+' ms');await p.close();
  const l=await ev(p=await go(c),async()=>(await(await caches.open('freebody-app')).keys()).map(k=>k.url.replace(location.origin,'')).filter(k=>/saved|js/.test(k)));ok('  one version before is kept',l.filter(x=>/part\d/.test(x)).length===4,l.join(' '));await p.close();
  await site('next','cell');p=await go(c);await p.waitForSelector('#updbar');await p.close();p=await go(c);ok('without a tap, the new version is there at the next opening',await ver(p)==='12/24a'&&await saved(p));await sleep(2500);ok('  and no bar',await p.locator('#updbar').count()===0);
  await p.close();
  // the version on the site is missing a file
  await site('broken','cell');p=await go(c);await sleep(4000);ok('a version with a missing file is not used, and no bar',await ver(p)==='12/24a'&&await p.locator('#updbar').count()===0);await p.click('.tabs a[data-tab=calc]');await p.waitForSelector('.calcpage');ok('  and the app keeps working',true);await p.close();p=await go(c);ok('  the next time too',await ver(p)==='12/24a');await p.close();
  // connection drops while the new version is on its way
  await site('later','weak');p=await go(c);await sleep(2600);await down();await sleep(1500);await p.close();await site('next');p=await go(c);ok('a download cut off halfway changes nothing',await ver(p)==='12/24a'&&await saved(p));await sleep(1200);await p.close();
  // back to the front
  p=await go(c);await sleep(1500);await site('later');await ev(p,()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForSelector('#updbar',{timeout:10000});ok('coming back to the app also finds the new version',true);await p.close();
  // About page button
  await site('next');p=await go(c,'#about','#vercheck');await sleep(1500);await p.click('#vercheck');await p.waitForFunction(()=>typeof APP_VERSION!=='undefined'&&APP_VERSION==='12/24a',null,{timeout:20000});ok('Check for updates on the About page',true);await sleep(800);await p.click('#vercheck');await p.waitForFunction(()=>/newest version/.test(document.getElementById('vermsg').textContent),null,{timeout:10000});ok('  and says when there is nothing new',true);await p.close();
  // a lost mark in index.html
  await site('nomark');p=await go(c);await p.waitForSelector('#updbar',{timeout:20000});await p.click('#updbar .btn');await p.waitForFunction(()=>typeof APP_VERSION!=='undefined'&&APP_VERSION==='NOMARK'&&document.querySelector('.chlist'),null,{timeout:20000});await sleep(500);await p.close();await down();await c.setOffline(true);p=await go(c,'#ch3/3.1','main mjx-container');ok('index.html without its marks still works offline',await ver(p)==='NOMARK');await p.close();await c.setOffline(false);await c.close();
 },
 async losses(){
  let c=await phone(),p;await site('next');
  p=await go(c);await ev(p,()=>caches.delete('freebody-app'));await p.close();p=await go(c);ok('saved app gone: opens from the site',!(await saved(p)));await until(p,async()=>!!(await(await caches.open('freebody-app')).match('saved/source.html')),20000);await p.close();p=await go(c);ok('  and is saved again',await saved(p));
  await ev(p,()=>new Promise(ok=>{const q=indexedDB.deleteDatabase('freebody');q.onsuccess=q.onerror=q.onblocked=()=>ok();}));await p.close();p=await go(c,'#ch4/4.2','main .eyebrow');ok('database gone: chapters come from the site',true);await sleep(800);await p.close();await down();await c.setOffline(true);p=await go(c,'#ch4/4.2','main .eyebrow');ok('  and that chapter is saved again',true);await p.close();await c.setOffline(false);await site('next');
  p=await go(c);await ev(p,async()=>{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();});await p.close();p=await go(c);ok('worker gone: opens from the site',await ver(p)==='12/24a');await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:20000});await p.close();p=await go(c);ok('  and recovers',await saved(p));await p.close();
  // rest of the code missing
  p=await go(c);await ev(p,async()=>{const k=await caches.open('freebody-app');for(const r of await k.keys())if(/part\d/.test(r.url))await k.delete(r);});await p.close();p=await go(c);await p.click('.tabs a[data-tab=calc]');await p.waitForSelector('.calcpage',{timeout:15000});ok('parts 2 and 3 missing: the files come from the site one by one',true);await p.close();await c.close();
 },
 async book(){
  const c=await phone();await site('next');let p=await go(c,'#read','#saveall:visible');ok('book: Save button shows',true);await p.click('#saveall');await p.waitForSelector('#unsave:visible',{timeout:120000});const n=await ev(p,async()=>(await savedNames('read/ch')).size);ok('whole book saved',n>700,n+' files');await p.close();
  await down();await c.setOffline(true);p=await go(c,'#read/5.3','article img');await sleep(600);const im=await ev(p,async()=>{const l=[...document.querySelectorAll('article img')];for(const i of l){i.scrollIntoView();await new Promise(r=>setTimeout(r,150));}return l.length;});await sleep(800);ok('reads with no signal, pictures too',await ev(p,()=>[...document.querySelectorAll('article img')].every(i=>i.naturalWidth>0)),im+' pictures');await p.close();
  p=await go(c,'#read/17','article');await p.waitForSelector('.savedmark');ok('chapter shows as saved',true);await p.close();p=await go(c,'#about','#offmsg');await sleep(1000);ok('About says so',/whole book is saved too/.test(await text(p)));await p.close();await c.setOffline(false);
  await site('next');p=await go(c,'#read','#unsave:visible');await p.click('#unsave');await p.waitForSelector('#saveall:visible');await sleep(500);ok('removed',await ev(p,async()=>(await savedNames('read/ch')).size)===0);
  await site('next','weak');await p.click('#saveall');await sleep(6000);await down();await p.waitForFunction(()=>/connection dropped/.test(document.getElementById('savemsg').textContent)||!document.getElementById('saveall').disabled,null,{timeout:60000});const part=await ev(p,async()=>(await savedNames('read/ch')).size);ok('connection drops while saving: what is there is kept',part>0&&part<700,part+' files');await p.close();
  await site('next');p=await go(c,'#read','#saveall:visible');await p.click('#saveall');await p.waitForSelector('#unsave:visible',{timeout:120000});ok('  and Save finishes the job',await ev(p,async()=>(await savedNames('read/ch')).size)===n);await p.close();
  p=await go(c,'#read/3.4','article');await sleep(1000);await p.close();await c.close();
 },
 async moving(){
  // a phone with the live version and the whole book, and some progress
  await site('live');let c=await mk(),p=await go(c);await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:30000});await warmed(p);await p.close();p=await go(c,'#read','#saveall:visible');await p.click('#saveall');await p.waitForSelector('#unsave:visible',{timeout:120000});
  await ev(p,()=>{localStorage.setItem('fb:progress-ch5',JSON.stringify({v:2,items:{},missions:{},preview:false,grow:{'5.1':9,'5.2':4},days:{}}));});const before=await ev(p,async()=>(await(await caches.open('freebody')).keys()).length);await p.close();
  const dir=c.dir;await c.close();fs.cpSync(dir,dir+'-2',{recursive:true});fs.cpSync(dir,dir+'-3',{recursive:true});
  c=await mk(dir);await site('next','cell');p=await go(c);ok('phone with the live version: opens',true,before+' files in the old cache');await until(p,async()=>!(await caches.has('freebody'))&&(await caches.has('freebody-app')),120000);const s=await ev(p,async()=>({files:(await savedNames()).size,book:(await savedNames('read/ch')).size,grow:JSON.parse(localStorage.getItem('fb:progress-ch5')).grow}));ok('  everything moved to the database',s.book>700&&s.files>980&&s.grow['5.1']===9,JSON.stringify(s));
  const l=(await log()).filter(x=>/read\/ch|img\//.test(x));ok('  without downloading any of it again',l.length===0,l.length+' picture or book requests');await p.close();
  p=await go(c);ok('  next opening is the saved page',await saved(p));ok('  with the garden progress',/1 plant in bloom|1 of/.test(await text(p)),((await text(p)).match(/[^\n]*bloom[^\n]*/)||[''])[0]);await p.close();await down();await c.setOffline(true);p=await go(c,'#read/8.2','article img');await sleep(800);ok('  the book opens with no signal',true);await p.close();await c.setOffline(false);await c.close();
  // closed halfway through the move, then no signal, then finished
  c=await mk(dir+'-2');await site('next');p=await go(c);await until(p,async()=>{if(!(await caches.has('freebody-app')))return false;const n=(await(await caches.open('freebody')).keys()).length;return n>0&&n<900;},60000);const left=await ev(p,async()=>(await(await caches.open('freebody')).keys()).length);await p.close();
  await down();await c.setOffline(true);for(const h of ['#read/1.1','#read/17.2','#ch2/2.1','#ch15/15.1']){p=await go(c,h,'main h1, main .eyebrow, article');await sleep(500);ok('  closed halfway ('+left+' left), no signal: '+h,!/didn.t load|isn.t saved/.test(await text(p)));if(h==='#read/17.2'){await p.close();continue;}await p.close();}
  await c.setOffline(false);await site('next');p=await go(c);await until(p,async()=>!(await caches.has('freebody')),120000);ok('  and the move finishes the next time',await ev(p,async()=>(await savedNames('read/ch')).size)>700);await p.close();await c.close();
  // very slow: the live version's own saved page opens first, then its Update bar
  c=await mk(dir+'-3');await site('next','weak');p=await go(c);const v0=await ver(p);await p.waitForFunction(()=>navigator.serviceWorker.controller&&document.getElementById('updbar')||APP_VERSION==='12/24a',null,{timeout:60000,polling:200});if(await p.locator('#updbar').count()){await p.click('#updbar .btn');}await p.waitForFunction(()=>typeof APP_VERSION!=='undefined'&&APP_VERSION==='12/24a'&&document.querySelector('.chlist'),null,{timeout:90000,polling:200});ok('  slow connection: '+v0+' first, then the new one',true);await p.close();await site('next');p=await go(c);await until(p,async()=>!!(await(await caches.open('freebody-app')).match('saved/source.html')),60000);await sleep(300);await p.close();p=await go(c);ok('  and the one after that is the saved page',await saved(p));await p.close();
  // an old page still open while the new worker takes over
  await c.close();c=await mk();await site('live');p=await go(c);await p.waitForFunction(()=>navigator.serviceWorker.controller);await warmed(p);const q=await go(c);await site('next');const r=await go(c);await until(r,async()=>!(await caches.has('freebody')),60000);await q.click('.secrow[href="#ch7"]');await q.waitForFunction(()=>/Work/.test(document.querySelector('main h1').textContent));await q.click('.tabs a[data-tab=calc]');await q.waitForSelector('.calcpage');ok('a tab still on the live version keeps working',await ver(q)==='12/23h');await c.close();
 }
};
(async()=>{for(const k in T)if(!only||only.split(',').includes(k)){console.log(k);try{await T[k]();}catch(e){console.log('  CRASH',e.message.split('\n')[0]);bad++;}}
 await site('next');const E=errs.filter(e=>!/ResizeObserver/.test(e));console.log('page errors:',E.length,[...new Set(E)].slice(0,6));console.log(bad?bad+' FAILED':'ALL OK');process.exit(0);})();
