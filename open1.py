#!/usr/bin/python3.12
# One cold opening in Safari's engine: a brand new browser process on a saved data folder, like opening an app that was swiped away.
# open1.py <data dir> <address> <css selector to wait for> [js to run after, for setup]
import gi,time,sys,json,os
gi.require_version('Gtk','3.0');gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
D,URL,SEL=sys.argv[1:4];AFTER=sys.argv[4] if len(sys.argv)>4 else '';LIMIT=float(os.environ.get('LIMIT','60'));LINGER=float(os.environ.get('LINGER') or '0')
m=WebKit2.WebsiteDataManager(base_data_directory=D+'/d',base_cache_directory=D+'/c')
m.set_tls_errors_policy(WebKit2.TLSErrorsPolicy.IGNORE)
ctx=WebKit2.WebContext.new_with_website_data_manager(m)
ucm=WebKit2.UserContentManager()
MARK="""(()=>{const M=window.__m={o:performance.timeOrigin},S=%s;
const look=()=>{if(M.dom==null&&document.querySelector(S)){M.dom=performance.now();const F=()=>['700 20px Archivo','400 16px "Source Sans 3"','500 16px "IBM Plex Mono"'].map(f=>document.fonts.check(f)?1:0).join('');requestAnimationFrame(()=>{M.fonts=F();setTimeout(()=>{M.paint=performance.now()});});document.fonts.ready.then(()=>{});const ft=setInterval(()=>{if(F()==='111'){M.fontsAt=performance.now();clearInterval(ft)}},4);ob.disconnect();}
  if(M.bars==null&&document.querySelector('.tabs a'))M.bars=performance.now();};
const ob=new MutationObserver(look);ob.observe(document,{childList:true,subtree:true});addEventListener('error',e=>{(M.err=M.err||[]).push(String(e.message))});})();"""%json.dumps(SEL)
ucm.add_script(WebKit2.UserScript.new(MARK,WebKit2.UserContentInjectedFrames.TOP_FRAME,WebKit2.UserScriptInjectionTime.START,None,None))
st=WebKit2.Settings()
if os.environ.get('FEAT'):
    l=WebKit2.Settings.get_all_features();on=os.environ['FEAT'].split(',')
    for i in range(l.get_length()):
        f=l.get(i)
        if f.get_identifier() in on:st.set_feature_enabled(f,True)
v=__import__('gi').repository.GObject.new(WebKit2.WebView,web_context=ctx,user_content_manager=ucm,settings=st)
w=Gtk.Window();w.set_default_size(390,844);w.add(v);w.show_all()
def pump(ms):
    e=time.time()+ms/1000
    while time.time()<e:
        while Gtk.events_pending():Gtk.main_iteration_do(False)
        time.sleep(.001)
def js(code):
    r=[]
    def cb(x,res):
        try:r.append(x.evaluate_javascript_finish(res).to_string())
        except Exception as e:r.append('ERR '+str(e))
    v.evaluate_javascript(code,-1,None,None,None,cb);t=time.time()
    while not r and time.time()-t<30:Gtk.main_iteration_do(False);time.sleep(.0005)
    return r[0] if r else 'none'
def acall(body,limit=600):
    js("window.__r=null;(async()=>{%s})().then(x=>window.__r=String(x),e=>window.__r='ERR '+e);1"%body);t=time.time()
    while time.time()-t<limit:
        x=js("window.__r")
        if x not in('null','undefined'):return x
        pump(100)
    return 'timeout'
pump(50)
t0=time.time();v.load_uri(URL);ok=False
while time.time()-t0<LIMIT:
    pump(15)
    if js("!!(window.__m&&window.__m.paint)")=='true':ok=True;break
out={'ok':ok}
if ok:
    out=json.loads(js("""JSON.stringify((()=>{const n=performance.getEntriesByType('navigation')[0]||{},R=performance.getEntriesByType('resource');const f=x=>Math.round(x*10)/10;
      const cls=u=>/tex-svg/.test(u)?'math':/\\.woff2/.test(u)?'font':/\\/js\\//.test(u)?'js':/style\\.css/.test(u)?'css':/(settings|schedule)\\.txt/.test(u)?'setup':/(book|notes)\\//.test(u)?'chapter':'other';
      const g={};for(const x of R){const k=cls(x.name),a=g[k]=g[k]||{n:0,from:1e9,to:0};a.n++;a.from=Math.min(a.from,x.startTime);a.to=Math.max(a.to,x.responseEnd);}
      for(const k in g){g[k].from=f(g[k].from);g[k].to=f(g[k].to);}
      return {ok:true,origin:window.__m.o,worker:f(n.workerStart||0),html0:f(n.responseStart||0),html1:f(n.responseEnd||0),bars:f(window.__m.bars||0),dom:f(window.__m.dom),paint:f(window.__m.paint),fcp:f((performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime||0),v:typeof APP_VERSION!=='undefined'?APP_VERSION:'',ctl:!!(navigator.serviceWorker&&navigator.serviceWorker.controller),g,err:window.__m.err,fonts:window.__m.fonts,fontsAt:f(window.__m.fontsAt||0)}})())"""))
    out['wall']=round(out['origin']+out['paint']-t0*1000,1);del out['origin']
if AFTER:out['after']=acall(AFTER)
if LINGER:pump(LINGER*1000)
print(json.dumps(out));sys.stdout.flush();os._exit(0)
