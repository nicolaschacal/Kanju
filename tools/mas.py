# Arma src/js/mas.js a partir de docs/ejercicios/mas.txt. Necesita el juego compilado (npm run build) y playwright.
import json,re,sys,os
from playwright.sync_api import sync_playwright as P
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
h=open(R+'/public/index.html').read(); i=h.rfind('CASA.abre();\niniciaCuenta'); h=h[:i]+"window.__x=s=>eval(s);\n"+h[i:]
js=open(R+'/tools/mas.js').read(); js=js[js.index('(async'):].strip()
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page()
    g.route('**/*',lambda r:r.fulfill(body=h,content_type='text/html') if 'x.html' in r.request.url else r.abort()); g.goto('http://t.test/x.html?todo',wait_until='domcontentloaded')
    o=g.evaluate("([js,t])=>{window.__t=t;return __x(js+'(window.__t)')}",[js,open(R+'/docs/ejercicios/mas.txt').read()])
print('\n'.join(o['ERR'])); open(R+'/docs/ejercicios/mas-revision.txt','w').write('\n'.join(o['OUT'])+'\n')
L=['// ---------- Las frases que completan 12 por parte ----------','// Lo arma tools/mas.py a partir de docs/ejercicios/mas.txt: no se edita a mano. en: después de cuántos pedidos sale; jp: si es de oído; m: el pedido','const MAS={']
for k,ps in o['res'].items():
    L.append(k+':[');L+=[' ['+',\n  '.join(json.dumps(q,ensure_ascii=False).replace('\u2060','\\u2060') for q in p)+'],' for p in ps];L.append('],')
L.append('};\nObject.entries(MAS).forEach(([h,P])=>P.forEach((L,i)=>CUENTOS[h].pts[i].mas=L));');open(R+'/src/js/mas.js','w').write('\n'.join(L)+'\n')
print(sum(len(p) for ps in o['res'].values() for p in ps),'frases;',sum(1 for ps in o['res'].values() for p in ps for q in p if q.get('jp')),'de oído')
