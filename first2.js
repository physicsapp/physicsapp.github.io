const {chromium}=require('/opt/npm-tools/node_modules/playwright');const os=require('os'),fs=require('fs');
let root;const S=require('./server.js')(()=>root,8472),U='https://localhost:8472/';const CPU=4;
const NETS={'good wifi':{delay:40,kbps:30000,connect:0},'ok cell':{delay:150,kbps:8000,connect:0},'weak cell':{delay:900,kbps:800,connect:0},'weak+connecting':{delay:900,kbps:800,connect:2700}};
(async()=>{for(const n of ['good wifi','ok cell','weak cell'])for(const h of ['','#ch5/5.3','#ch5/review'])for(const r of ['old','new']){root=__dirname+'/t/'+r;S.reset();Object.assign(S.net,NETS[n],{mode:process.env.MODE||'fair'});
 const ctx=await chromium.launchPersistentContext(fs.mkdtempSync(os.tmpdir()+'/pw'),{headless:true,ignoreHTTPSErrors:true,args:['--ignore-certificate-errors'],viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:CPU});
 const t=Date.now();await p.goto(U+h,{waitUntil:'commit',timeout:60000});await p.waitForSelector('.tabs a',{timeout:60000});const b=Date.now()-t;
 await p.waitForSelector(h?'main h1, main .eyebrow, main .pot':'.chlist .secrow',{timeout:60000});const w=Date.now()-t;let m='';
 if(h==='#ch5/5.3'){if(process.env.SHOT&&r==='new'&&n==='weak cell')await p.screenshot({path:process.env.SHOT});await p.waitForSelector('main mjx-container',{timeout:90000});m='equations '+(Date.now()-t);if(await p.locator('.eqwait').count())m+=' LEFTOVER BOXES';}
 console.log(n.padEnd(16),(h||'menu').padEnd(12),r,'bars',b,'words',w,m,er.length?er:'');await ctx.close();}
process.exit(0)})();
