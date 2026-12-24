// HTTP/2 like GitHub Pages: gzip, max-age=600, etag; net = {delay ms per request, kbps shared, dead:true => never answers}
const http2=require('http2'),fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const x0=e=>process.env.NOAGE&&e.x==='.html'?'max-age=0':'max-age=600';
module.exports=function(root,port){
  const net={connect:0,delay:0,kbps:0,dead:false,fail:false},log=[];let free=0;const memo={};
  /* one shared line of net.kbps, sent in 8 KB pieces: 'fair' takes turns between files, 'prio' also puts the more urgent ones (browser's priority header) first */
  let Q=[],busy=false,gen=0,last=0;
  const pump=()=>{if(busy)return;Q=Q.filter(x=>x.gen===gen&&!x.s.destroyed);if(!Q.length)return;busy=true;const m=Math.min(...Q.map(x=>x.u)),k=Q.findIndex(x=>x.u===m),x=Q.splice(k,1)[0];
    const n=Math.min(8192,x.b.length-x.o),now=Date.now();last=Math.max(last,now)+n*8/net.kbps;
    setTimeout(()=>{busy=false;try{x.o+=n;if(x.o>=x.b.length)x.s.end(x.b.subarray(x.o-n,x.o));else{x.s.write(x.b.subarray(x.o-n,x.o));Q.push(x);}}catch(_){}pump();},last-now);};
  const srv=http2.createSecureServer({key:fs.readFileSync(__dirname+'/k.pem'),cert:fs.readFileSync(__dirname+'/c.pem'),allowHTTP1:true},(q,s)=>{
    const u=new URL(q.url,'https://localhost');let p=decodeURIComponent(u.pathname);if(p.endsWith('/'))p+='index.html';
    log.push({t:Date.now(),m:q.method,u:q.url});
    if(net.fail){q.stream?q.stream.close(http2.constants.NGHTTP2_REFUSED_STREAM):s.destroy();return;}
    const f=path.join(root(),p);
    const go=()=>{ if(net.dead)return; // hangs
      if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);s.end();return;}
      const st=fs.statSync(f),key=f+st.mtimeMs;let e=memo[key];
      if(!e){const raw=fs.readFileSync(f),x=path.extname(f),z=/html|js|css|json|txt|webmanifest/.test(x);e=memo[key]={b:z?zlib.gzipSync(raw,{level:6}):raw,z,x,tag:'"'+crypto.createHash('md5').update(raw).digest('hex').slice(0,12)+'"'};}
      const h={'content-type':T[e.x]||'application/octet-stream','cache-control':x0(e),'etag':e.tag};if(e.z)h['content-encoding']='gzip';
      if(q.headers['if-none-match']===e.tag){s.writeHead(304,h);s.end();return;}
      if(q.method==='HEAD'){s.writeHead(200,h);s.end();return;}
      if(!net.kbps){try{s.writeHead(200,h);s.end(e.b);}catch(_){}return;}
      const u=+((q.headers.priority||'').match(/u=(\d)/)||[0,3])[1];
      try{s.writeHead(200,h);}catch(_){return;}
      Q.push({s,b:e.b,o:0,u:net.mode==='prio'?u:3,gen});pump();
    };
    const x=q.stream&&q.stream.session,c=x&&x.t0?Math.max(0,net.connect-(Date.now()-x.t0)):0;setTimeout(go,net.delay+c);
  });
  srv.on('session',x=>{x.t0=Date.now();});
  srv.on('error',()=>{});srv.on('sessionError',()=>{});srv.listen(port);
  return {net,log,srv,reset:()=>{gen++;Q=[];last=0;}};
};
