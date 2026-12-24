# tapbench.py <engine> <runs>: cold opening in airplane mode and on a phone signal, then taps: a chapter, a section, the garden, the calculator
import sys,json,subprocess,os,statistics as st
from bench import evict,net,site
k,N=sys.argv[1],int(sys.argv[2])
JS='''const T={};const until=async(f)=>{const t=performance.now();for(;;){if(f())break;await new Promise(r=>setTimeout(r,4));if(performance.now()-t>20000)return -1;}await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));return Math.round(performance.now()-t);};
const tap=s=>document.querySelector(s).click();await new Promise(r=>setTimeout(r,%d));
tap('.secrow[href="#ch5"]');T.chapter=await until(()=>/Newton/.test((document.querySelector('main h1')||{}).textContent||'')&&!document.querySelector('.chlist'));
await new Promise(r=>setTimeout(r,400));tap('a[href="#ch5/5.3"]');T.section=await until(()=>document.querySelector('main .eyebrow')&&/5\\.3/.test(document.querySelector('main .eyebrow').textContent));T.math=T.section+await until(()=>document.querySelector('main mjx-container')&&!document.querySelector('.eqwait'));
await new Promise(r=>setTimeout(r,400));tap('.tabs a[data-tab=review]');T.gardens=await until(()=>/arden/.test((document.querySelector('main h1')||{}).textContent||''));
await new Promise(r=>setTimeout(r,400));tap('.tabs a[data-tab=calc]');T.calc=await until(()=>document.querySelector('.calcpage'));return JSON.stringify(T)'''
for wait in (250,3000):
  for n in ('airplane','cell'):
    for d,r in (('LB','live'),('NB','next')):
        R=[]
        for i in range(N+1):
            net(n,r);evict('data/'+d)
            o=subprocess.run(['./kit.sh',k,'data/'+d,'https://127.0.0.1:8600/','.chlist .secrow',JS%wait],capture_output=True,text=True).stdout
            l=[x for x in o.split('\n') if x.startswith('{')]
            if l and i:R.append(json.loads(json.loads(l[0])['after']) if json.loads(l[0])['after'].startswith('{') else {'err':json.loads(l[0])['after']})
        site('down=0&delay=0&kbps=0&connect=0')
        bad=[x for x in R if 'err' in x];R=[x for x in R if 'err' not in x]
        print(f"{r:<5} {n:<9} tapped {wait/1000} s after opening:",{q:round(st.median([x[q] for x in R])) for q in R[0]} if R else '',bad[:1] or '',flush=True)
