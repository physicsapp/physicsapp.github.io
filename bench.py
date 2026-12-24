#!/usr/bin/python3
# bench.py <data dir> <root> <hash> <selector> <net> <runs> [label] [fresh]  cold openings; "fresh" starts every run from the same copy of the phone
import subprocess,sys,json,os,statistics as st,urllib.request,shutil,time
NETS={'airplane':'down=1','wifi':'delay=40&kbps=30000&connect=120','cell':'delay=120&kbps=8000&connect=360','weak':'delay=400&kbps=1500&connect=1200','awful':'delay=3000&kbps=300&connect=6000','instant':'delay=0&kbps=0&connect=0'}
def site(q):urllib.request.urlopen('http://127.0.0.1:8601/__set?'+q).read()
def evict(d):
    os.sync()
    for r,_,fs in os.walk(d):
        for f in fs:
            try:
                fd=os.open(os.path.join(r,f),os.O_RDONLY);os.posix_fadvise(fd,0,0,os.POSIX_FADV_DONTNEED);os.close(fd)
            except OSError:pass
def one(D,H,SEL,after=None,linger=None,base='https://127.0.0.1:8600/'):
    env=dict(os.environ,LIBGL_ALWAYS_SOFTWARE='1')
    if linger:env['LINGER']=str(linger)
    a=(['./kit.sh',os.environ['KIT']] if os.environ.get('KIT') else ['xvfb-run','-a','/usr/bin/python3.12','open1.py'])+[D,base+H,SEL]+([after] if after else [])
    o=subprocess.run(a,capture_output=True,text=True,env=env).stdout
    l=[x for x in o.split('\n') if x.startswith('{')]
    return json.loads(l[0]) if l else {'ok':False,'raw':o[-300:]}
def net(n,root):site('down=0&root=%s&%s&clear=1'%(root,NETS['instant']));site('down=0&'+NETS[n] if n!='airplane' else 'down=1')
if __name__=='__main__':
    D,ROOT,H,SEL,NET,N=sys.argv[1:7];N=int(N);LAB=sys.argv[7] if len(sys.argv)>7 else '';FRESH='fresh' in sys.argv[8:]
    R=[];bad=0
    for i in range(N+1):
        d=D
        if FRESH:
            d='data/_run';shutil.rmtree(d,ignore_errors=True);subprocess.run(['cp','-a',D,d])
        net(NET,ROOT);evict(d);j=one(d,H,SEL)
        if not j.get('ok'):bad+=1;print('no result',j);continue
        if i or FRESH:R.append(j)
        site('down=0&'+NETS['instant']);time.sleep(.4)
    if R:
        med=lambda k:round(st.median([r[k] for r in R]));g=lambda k,e:round(st.median([r['g'].get(k,{}).get(e,0) for r in R]))
        print(f"{LAB or D:<34} {NET:>8} {(H or 'menu'):<9} html {med('html0'):>4}-{med('html1'):<4} code {g('css','from'):>4}-{g('js','to'):<5} setup {g('setup','to'):>4}  list made {med('dom'):>5}  ON SCREEN {med('paint'):>5} fcp {med('fcp'):>4}  (range {round(min(r['paint'] for r in R))} to {round(max(r['paint'] for r in R))}; whole open {med('wall')}) fonts in first picture {','.join(sorted(set(str(r.get('fonts')) for r in R)))}, all at {med('fontsAt')} v{R[-1]['v']}{' FAILED '+str(bad) if bad else ''}",flush=True)
