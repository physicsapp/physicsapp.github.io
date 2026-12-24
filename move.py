#!/usr/bin/python3
# move.py <engine old|new> <phone> <net> <seconds open, one per opening>: a phone with the live version meets the new one
import sys,subprocess,json,shutil,os
from bench import net,evict,site
k,D,NET=sys.argv[1:4];LING=[float(x) for x in sys.argv[4].split(',')]
d='data/_move';shutil.rmtree(d,ignore_errors=True);subprocess.run(['cp','-a','data/'+D,d])
LOOK='''const n=await caches.keys(),o={};for(const x of n)o[x]=(await(await caches.open(x)).keys()).length;let f=0;try{f=typeof savedNames==='function'?(await filesDb('readonly',s=>s.count())):0}catch(e){f=String(e)};
return JSON.stringify({v:APP_VERSION,ready:typeof SAVED!=='undefined'&&!!SAVED,caches:o,db:f,bar:!!document.getElementById('updbar'),grow:localStorage.getItem('fb:grow:3')?1:0,book:localStorage.getItem('fb:booksaved')})'''
for i,s in enumerate(LING+[1]):
    net(NET,'next');evict(d)
    AFTER="await new Promise(r=>setTimeout(r,%d));"%(s*1000)+LOOK
    o=subprocess.run(['./kit.sh',k,d,'https://127.0.0.1:8600/','.chlist .secrow',AFTER],capture_output=True,text=True).stdout
    l=[x for x in o.split('\n') if x.startswith('{')]
    j=json.loads(l[0]) if l else {}
    print(f"opening {i+1}: list on screen {j.get('paint')} ms (whole {j.get('wall')}), then open for {s} s ->",j.get('after'),j.get('err') or '',flush=True)
site('down=0&delay=0&kbps=0&connect=0')
