// every page, old and new version: same words, no errors
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
let root;const S=require('./server.js')(()=>root,8480),U='https://localhost:8480/';
const H=['','#equations','#review','#calc','#about','#read','#read/3','#read/3.2','#read/3/problems'];
for(let n=1;n<=15;n++){const d=JSON.parse(fs.readFileSync(__dirname+`/t/new/book/ch${String(n).padStart(2,'0')}.json`));H.push('#ch'+n,`#ch${n}/equations`,`#ch${n}/review`,`#ch${n}/${d.sections[0].num}`,`#ch${n}/${d.sections[d.sections.length-1].num}`);}
(async()=>{const T={};let errs=[];for(const r of ['old','new']){root=__dirname+'/t/'+r;
 const b=await chromium.launch({args:['--ignore-certificate-errors']});const ctx=await b.newContext({...(process.env.NOSW?{serviceWorkers:'block'}:{}),ignoreHTTPSErrors:true,viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const p0=await ctx.newPage();await p0.goto(U);if(!process.env.NOSW)await p0.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:30000});await p0.close();
 for(const h of H){const p=await ctx.newPage();p.on('pageerror',e=>errs.push(r+h+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(r+h+m.text())});await p.addInitScript(()=>{let s=7;Math.random=()=>(s=s*16807%2147483647)/2147483647;});
  await p.goto(U+h);await p.waitForFunction(()=>document.querySelector('main h1,main h2,main button')&&window.MathJax&&MathJax.startup&&MathJax.startup.promise);await p.waitForFunction(()=>!document.querySelector('.eqwait')&&!/Loading/.test(document.getElementById('main').innerText),null,{timeout:20000});await p.waitForTimeout(350);
  T[r+h]=(await p.evaluate(()=>document.getElementById('main').innerText+'|'+document.querySelectorAll('main mjx-container').length+'\n'+document.getElementById('main').innerHTML.replace(/MJX-\d+-/g,'MJX-'))).replace(/12\/2\d[a-z]/g,'V');await p.close();}
 await b.close();}
 const diff=H.filter(h=>T['old'+h]!==T['new'+h]);console.log(H.length,'pages, different:',diff,'errors:',errs.length,errs.slice(0,4));for(const h of diff.slice(0,3)){const a=T['old'+h].split('\n'),b=T['new'+h].split('\n');a.forEach((x,i)=>{if(x!==b[i]&&i<400)console.log(h,'|',x.slice(0,140),'=>',String(b[i]).slice(0,140))});}
 process.exit(0)})();
