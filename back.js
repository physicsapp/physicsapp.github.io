// a phone on the new version (whole book saved, some progress) when the old version is put back, and then the new one again
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const os=require('os'),fs=require('fs'),http=require('http');
const get=q=>new Promise(ok=>http.get('http://127.0.0.1:8601/'+q,r=>{let b='';r.on('data',d=>b+=d);r.on('end',()=>ok(b));}));const U='https://localhost:8600/',sleep=ms=>new Promise(r=>setTimeout(r,ms));
let bad=0;const ok=(n,c,x='')=>{console.log(c?'  ok  ':'  FAIL',n,x);if(!c)bad++;};
(async()=>{await get('__set?down=0&root=next&delay=60&kbps=20000&connect=100');
 const c=await chromium.launchPersistentContext(fs.mkdtempSync(os.tmpdir()+'/pw'),{headless:true,ignoreHTTPSErrors:true,args:['--ignore-certificate-errors'],viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const er=[];const go=async(h='')=>{const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto(U+h);await p.waitForSelector('main h1, main h2, .calcpage');return p;};
 const warm=p=>p.waitForFunction(()=>{const w=localStorage.getItem('fb:warm');return w&&JSON.parse(w).v===APP_VERSION;},null,{timeout:90000,polling:200});
 let p=await go();await warm(p);await p.evaluate(()=>localStorage.setItem('fb:grow:3',JSON.stringify({"3.1":9,"3.2":4})));await p.close();
 const see=p=>p.evaluate(async()=>({v:APP_VERSION,caches:await caches.keys(),grow:localStorage.getItem('fb:grow:3')}));
 await get('__set?root=back');
 for(let i=1;i<=3;i++){p=await go();await sleep(3500);const s=await see(p);console.log('      opening',i,'after the old one is back:',JSON.stringify(s));if(i===3){await warm(p);ok('the old version is back',s.v==='BACK');ok('progress is kept',s.grow==='{"3.1":9,"3.2":4}');}await p.close();}
 await get('__set?down=1');await c.setOffline(true);for(const h of ['','#ch5/5.3','#calc']){p=await go(h);ok('and opens with no signal '+h,await p.evaluate(()=>APP_VERSION)==='BACK');await p.close();}
 await c.setOffline(false);await get('__set?down=0&root=later');
 for(let i=1;i<=3;i++){p=await go();await sleep(3500);const s=await see(p);console.log('      opening',i,'after the new one is there again:',JSON.stringify(s));if(i===3){await warm(p);await sleep(300);const t=await see(p);ok('the new version again',t.v==='LATER'&&t.caches.join()==='freebody-app',JSON.stringify(t.caches));ok('progress is still kept',t.grow==='{"3.1":9,"3.2":4}');}await p.close();}
 console.log('page errors',er.length,[...new Set(er)]);console.log(bad?bad+' FAILED':'ALL OK');await get('__set?down=0&root=next&delay=0&kbps=0&connect=0');process.exit(0)})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
