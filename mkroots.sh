# copies of the new version with one thing different on the site
mkdir -p /home/claude/cold/www; cd /home/claude/cold/www; A=/home/claude/repo/app
rm -rf next noted later broken nomark setup badjson crash toybug; mkdir next; cp -r $A/. next/; rm -rf next/.git
for d in noted later broken nomark setup badjson crash toybug; do cp -r next $d; done
python3 - <<'P'
import json,re
def sub(p,a,b,n=1):
    s=open(p,encoding='utf-8').read();assert a in s,(p,a);open(p,'w',encoding='utf-8').write(s.replace(a,b,n))
d=json.load(open('noted/book/ch05.json'));d['sections'][2]['title']='EDITED TITLE';json.dump(d,open('noted/book/ch05.json','w'))
sub('noted/notes/ch05.txt','In short: A force is a push or a pull','In short: EDITED NOTE A force is a push or a pull')
for d in('later','broken'):
    sub(d+'/index.html','const APP_VERSION="12/24a"','const APP_VERSION="LATER"');sub(d+'/js/pages/chapter-list.js','"Physics 2 chapters" : "Chapters"','"Physics 2 chapters" : "Chapters LATER"')
import os;os.remove('broken/js/pages/calculator.js')
sub('nomark/index.html','<!--saved:code-->','');sub('nomark/index.html','const APP_VERSION="12/24a"','const APP_VERSION="NOMARK"')
s=open('setup/settings.txt',encoding='utf-8').read();s2=re.sub(r'(?im)^Show class dates:.*$','Show class dates: no',s);assert s!=s2;open('setup/settings.txt','w',encoding='utf-8').write(s2)
open('badjson/book/ch06.json','a').write('oops')
sub('crash/index.html','const APP_VERSION="12/24a"','const APP_VERSION="CRASH"');sub('crash/js/core/router.js','function boot() {','function boot() {\n  thisDoesNotExist();')
sub('toybug/index.html','const APP_VERSION="12/24a"','const APP_VERSION="TOYBUG"');s=open('toybug/js/toys/ch05-elevator.js',encoding='utf-8').read();i=s.index('"use strict";')+13;open('toybug/js/toys/ch05-elevator.js','w',encoding='utf-8').write(s[:i]+'\nalsoNotThere();\n'+s[i:])
P
