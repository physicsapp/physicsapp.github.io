// opens and closes the app quickly with edits arriving, then opens with no signal; reports any opening that takes too long
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const os=require('os'),fs=require('fs'),http=require('http');
const get=q=>new Promise(ok=>http.get('http://127.0.0.1:8601/'+q,r=>{let b='';r.on('data',d=>b+=d);r.on('end',()=>ok(b));}));const U='https://localhost:8600/';
(async()=>{const N=+process.argv[2]||25;await get('__set?down=0&root=next&delay=0&kbps=0&connect=0');
 const c=await chromium.launchPersistentContext(fs.mkdtempSync(os.tmpdir()+'/pw'),{headless:true,ignoreHTTPSErrors:true,args:['--ignore-certificate-errors'],viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 let p=await c.newPage();await p.goto(U);await p.waitForFunction(()=>{const w=localStorage.getItem('fb:warm');return w&&JSON.parse(w).v===APP_VERSION;},null,{timeout:60000});await p.close();let bad=0;
 for(let i=0;i<N;i++){const root=i%2?'next':'noted';await get(`__set?down=0&root=${root}&delay=120&kbps=8000&connect=360`);
  p=await c.newPage();await p.goto(U+'#ch5/5.1',{waitUntil:'commit'});await p.waitForSelector('main .eyebrow',{timeout:20000});
  const want=root==='noted';await p.waitForFunction(w=>/EDITED NOTE/.test(document.querySelector('main').innerText)===w,want,{timeout:10000}).catch(()=>console.log(i,'edit did not show'));await p.close();
  await get('__set?down=1');await c.setOffline(true);p=await c.newPage();const L=[];p.on('console',m=>L.push(m.text()));p.on('pageerror',e=>L.push('ERR '+e.message));p.on('requestfailed',r=>L.push('failed '+r.url().slice(-40)));
  const t=Date.now();await p.goto(U+'#ch5/5.1',{waitUntil:'commit',timeout:8000}).catch(e=>L.push('goto '+e.message.split('\n')[0]));
  const ok=await p.waitForSelector('main .eyebrow',{timeout:6000}).then(()=>true,()=>false);
  if(!ok){bad++;const s=await Promise.race([p.evaluate(async()=>({main:document.querySelector('main')&&document.querySelector('main').innerHTML.slice(0,300),url:location.href,ctl:!!navigator.serviceWorker.controller,saved:typeof SAVED!=='undefined'&&!!SAVED,ch:typeof CACHE!=='undefined'&&Object.keys(CACHE),pages:typeof renderSection,hello:typeof askWorker==='function'?await askWorker({fb:'hello'},1500):'no askWorker',res:performance.getEntriesByType('resource').map(r=>r.name.slice(-30)+' '+Math.round(r.startTime)+'-'+Math.round(r.responseEnd))})),new Promise(r=>setTimeout(()=>r('page does not answer'),4000))]);console.log(i,root,'STUCK after',Date.now()-t,'ms',JSON.stringify(s,null,1),L);if(bad>2)break;}
  await p.close();await c.setOffline(false);}
 console.log('done, stuck:',bad);process.exit(0)})();
