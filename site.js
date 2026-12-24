// The site, like GitHub Pages: HTTP/2, gzip, 10 minute memory. node site.js <port>
// /__set?root=..&delay=ms before each answer&kbps=shared line speed&connect=ms to reach the site the first time&down=1&clear=1   /__log
const http2=require('http2'),fs=require('fs'),path=require('path'),crypto=require('crypto'),zlib=require('zlib');
const DIE=process.env.QUIETLOSS?0:2;const S={root:'live',delay:0,kbps:0,connect:0,down:0,cut:0,gh:0};let cuts=0,log=[],Q=[],busy=false,last=0,gen=0;const sess=new Set(),memo={};
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webmanifest':'application/manifest+json'};
const pump=()=>{if(busy)return;Q=Q.filter(x=>x.gen===gen&&!x.s.destroyed);if(!Q.length)return;busy=true;const x=Q.shift(),n=Math.min(8192,x.b.length-x.o),now=Date.now();last=Math.max(last,now)+n*8/S.kbps;
 setTimeout(()=>{busy=false;if(x.gen!==gen)return pump();try{x.o+=n;if(!S.kbps){x.s.end(x.b.subarray(x.o-n));return pump();}if(x.o>=x.b.length)x.s.end(x.b.subarray(x.o-n,x.o));else{x.s.write(x.b.subarray(x.o-n,x.o));Q.push(x);}}catch(_){}pump();},Math.min(5000,S.kbps?last-now:0));};
const srv=http2.createSecureServer({key:fs.readFileSync(__dirname+'/k.pem'),cert:fs.readFileSync(__dirname+'/c.pem'),allowHTTP1:true},(q,s)=>{const u=new URL(q.url,'https://x');
 if(u.pathname==='/__set'){for(const [k,v] of u.searchParams){if(k==='root')S.root=v;else if(k in S)S[k]=+v;if(k==='clear')log=[];}
  gen++;Q=[];last=0;if(S.down)for(const x of sess){try{x.destroy();}catch(_){}}s.end(JSON.stringify(S));return;}
 if(u.pathname==='/__log'){s.end(JSON.stringify(log));return;}
 log.push([Date.now(),q.method,q.url,(q.stream&&q.stream.session)?2:1]);
 let p=decodeURIComponent(u.pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(__dirname,'www',S.root,p),x=q.stream&&q.stream.session,wait=S.delay+(x&&x.t0?Math.max(0,S.connect-(Date.now()-x.t0)):0);
 setTimeout(()=>{if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);s.end();return;}
  const st=fs.statSync(f),k=f+st.mtimeMs+st.size;let e=memo[k];if(!e){const raw=fs.readFileSync(f),z=/html|js|css|json|txt|manifest/.test(path.extname(f));e=memo[k]={b:z?zlib.gzipSync(raw,{level:6}):raw,z,tag:'"'+crypto.createHash('md5').update(raw).digest('hex')+'"'};}
  const h={'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':process.env.NOAGE&&f.endsWith('.html')?'max-age=0':'max-age=600',etag:S.gh?`${e.z?'W/':''}"${Math.floor(st.mtimeMs/1000).toString(16).padStart(8,'0')}-${st.size.toString(16)}"`:e.tag};if(e.z)h['content-encoding']='gzip';let body=e.b;if(S.cut&&st.size>6000&&Math.random()<S.cut/100){const raw=fs.readFileSync(f).subarray(0,Math.floor(st.size*(.2+.6*Math.random())));body=e.z?zlib.gzipSync(raw):raw;cuts++;if(!e.z)h['content-length']=st.size;}else h['content-length']=e.b.length;
  try{if(q.headers['if-none-match']===h.etag){s.writeHead(304,h);s.end();return;}s.writeHead(200,h);if(q.method==='HEAD'){s.end();return;}
  if(!S.kbps){s.end(body);return;}Q.push({s,b:body,o:0,gen});pump();}catch(_){}},wait);});
srv.on('session',x=>{if(S.down&&!x.ctl){}x.t0=Date.now();sess.add(x);x.on('close',()=>sess.delete(x));x.on('error',()=>{});});srv.on('sessionError',()=>{});srv.on('error',e=>console.log(e));
srv.listen(+process.argv[2]||8600,'127.0.0.1');
// "down": a second plain port for the controls, and the main port closes
require('http').createServer((q,s)=>{const u=new URL(q.url,'http://x');if(u.pathname==='/__cuts'){s.end(String(cuts));return;}
 if(u.pathname==='/__log'){s.end(JSON.stringify(log));return;}
 for(const [k,v] of u.searchParams){if(k==='root')S.root=v;else if(k in S)S[k]=+v;if(k==='clear')log=[];}last=0;if(S.down){gen++;Q=[];}else if(!S.kbps){for(const x of Q){try{x.s.end(x.b.subarray(x.o));}catch(_){}}Q=[];}
 const fin=()=>s.end(JSON.stringify(S));if(S.down){for(const x of sess){try{x.destroy(undefined,DIE);}catch(_){}}if(srv.listening)srv.close(()=>{});setTimeout(fin,60);}
 else if(!srv.listening)srv.listen(+process.argv[2]||8600,'127.0.0.1',fin);else fin();}).listen((+process.argv[2]||8600)+1,'127.0.0.1');
