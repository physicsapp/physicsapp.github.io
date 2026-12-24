#!/usr/bin/python3.12
# flow.py <data dir> <steps.json>: goes through steps in Safari's engine (one browser process)
import gi,time,sys,json,os,urllib.request
gi.require_version('Gtk','3.0');gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GObject
D,F=sys.argv[1:3];steps=json.load(open(F));U='https://127.0.0.1:8600/'
m=WebKit2.WebsiteDataManager(base_data_directory=D+'/d',base_cache_directory=D+'/c');m.set_tls_errors_policy(WebKit2.TLSErrorsPolicy.IGNORE)
ctx=WebKit2.WebContext.new_with_website_data_manager(m);ucm=WebKit2.UserContentManager()
ucm.add_script(WebKit2.UserScript.new("window.__err=[];addEventListener('error',e=>__err.push(String(e.message||(e.target&&(e.target.src||e.target.href)))),true);addEventListener('unhandledrejection',e=>__err.push('rejected '+(e.reason&&e.reason.message||e.reason)));",WebKit2.UserContentInjectedFrames.TOP_FRAME,WebKit2.UserScriptInjectionTime.START,None,None))
st=WebKit2.Settings()
if os.environ.get('FEAT'):
    l=WebKit2.Settings.get_all_features();on=os.environ['FEAT'].split(',')
    for i in range(l.get_length()):
        f=l.get(i)
        if f.get_identifier() in on:st.set_feature_enabled(f,True)
v=GObject.new(WebKit2.WebView,web_context=ctx,user_content_manager=ucm,settings=st)
w=Gtk.Window();w.set_default_size(390,844);w.add(v);w.show_all()
def pump(ms):
    e=time.time()+ms/1000
    while time.time()<e:
        while Gtk.events_pending():Gtk.main_iteration_do(False)
        time.sleep(.002)
def js(code):
    r=[]
    def cb(x,res):
        try:r.append(x.evaluate_javascript_finish(res).to_string())
        except Exception as e:r.append('ERR '+str(e))
    v.evaluate_javascript(code,-1,None,None,None,cb);t=time.time()
    while not r and time.time()-t<30:Gtk.main_iteration_do(False);time.sleep(.0005)
    return r[0] if r else 'none'
bad=0
def say(ok,what,more=''):
    global bad
    bad+=not ok;print('  ok  ' if ok else '  FAIL',what,more,flush=True)
def until(expr,limit=20):
    t=time.time()
    while time.time()-t<limit:
        x=js("(()=>{try{return !!(%s)}catch(e){return false}})()"%expr)
        if x=='true':return round((time.time()-t)*1000)
        pump(20)
    return None
for s in steps:
    k=s[0]
    if k=='site':urllib.request.urlopen('http://127.0.0.1:8601/__set?'+s[1]).read()
    elif k=='open':v.load_uri(U+s[1]);pump(120)
    elif k=='hash':js("location.hash=%s"%json.dumps(s[1]));pump(60)
    elif k=='wait':pump(s[1])
    elif k=='do':js(s[1]);pump(30)
    elif k=='until':
        ms=until(s[1],s[3] if len(s)>3 else 20);say(ms is not None,s[2],str(ms)+' ms' if ms is not None else js("typeof APP_VERSION+' '+document.querySelector('main').innerText.slice(0,150)"))
    elif k=='print':print('      ',s[2] if len(s)>2 else '',js(s[1]),flush=True)
    elif k=='errors':
        e=js("JSON.stringify(window.__err)");say(e=='[]','no errors on the page',e)
print('ALL OK' if not bad else str(bad)+' FAILED',flush=True);os._exit(0)
