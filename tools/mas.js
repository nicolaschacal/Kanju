// Se evalúa dentro del juego (?todo). Convierte docs/ejercicios/mas.txt en pedidos y calcula desde cuándo puede salir cada uno
(async TXT=>{const AL={あつい2:'\u2060あつい',おく2:'\u2060おく',かみ2:'\u2060かみ',なる2:'\u2060なる',きる2:'\u2060きる'},R={},ERR=[],OUT=[];
let cur=null;TXT.split('\n').forEach(l=>{l=l.trim();if(!l||l.startsWith('# '))return;if(l.startsWith('## ')){cur=l.slice(3);R[cur]=[];return}const [q,es]=l.split(/\s+=\s+/),o=q.startsWith('*'),[t,f]=q.replace(/^\*/,'').split('|');R[cur].push({o,t:t.trim(),f:(f||'0').trim(),es})});
const PQ={は:'s',が:'s',も:'s',を:'o',へ:'d',で:'p',と:'q',から:'de',まで:'a_'};
const uno=(T,f)=>{const m={},md={},po={};let i=0,pend=null,prev='';const cop=T.at(-1)==='だ';T=cop?T.slice(0,-1):[...T];const V=cop?'だ':T.pop();if(V==='なる'&&AA.includes(T.at(-1)))m.cu=T.pop();
  for(;i<T.length;i++){const w=T[i],n=T[i+1];if(w==='とても'&&AA.includes(n)&&isN(T[i+2])){pend={a:n,m:1};i++;continue}if(w==='だれも'){m.s=w;continue}if(w==='なにも'){m.o=w;continue}if(AA.includes(w)&&isN(n)){pend={a:w};continue}
    if(isN(w)){if(pend){md[w]=pend;pend=null}if(prev){po[w]=prev;prev=''}if(n==='の'){prev=w;i++;continue}if(n===undefined&&cop){m.nb=w;continue}
      if(n==='に'){(TIPO[w]==='hora'||TAB[w]?.dia)?m.h=w:m.d=w;i++;continue}const r=PQ[n];if(r){m[r]=w;if(r==='s'&&n!=='が')m.con=n;if(n==='も')m.tb=1;if(n==='へ')m.he=1;i++;continue}}
    m.a=w}
  m.v=V;if(!m.s)m.sin=1;if(f)m.f=f;if(Object.keys(md).length)m.md=md;if(Object.keys(po).length)m.po=po;return m};
const pon=m=>[...(m.s&&!m.con&&!m.sin?(m.s==='だれも'?[m.s]:[...(m.po?.[m.s]?[m.po[m.s],'の']:[]),m.md?.[m.s]?.m&&'とても',m.md?.[m.s]?.a,m.s,'が']).filter(Boolean):[]),...arma(m)].flatMap(w=>w===undefined?[]:[w]);
const prueba=(m)=>{MI={...m,hilo:1};V1=0;AF=0;DA=0;if(m.sal){FR=m.sal.slice();VF=m.f||0;return faltaSal()}if(m.une){const [a,b]=m.une;FR=[...arma(a),juntaDe(m),...arma(b)];V1=a.f||0;VF=b.f||0}else{FR=m.v==='だ'?n0(m):pon(m);if(m.f===24)FR.push('ましょう');if(m.ka)FR.push('か');if(m.v==='だ')DA=1;VF=m.f===24?0:m.f||0}
  const x=m.une?parseUne():parse(FR);if(!x.err&&!m.une)x.f=efe();const e=x.err||falta1(x)||corrige(x);if(!e)prueba.es=es({...x,solo:0});return e};
const n0=m=>{const de=w=>m.po?.[w]?[...de(m.po[w]),m.po[w],'の']:[],n=(w,p)=>[...de(w),m.md?.[w]?.m&&'とても',m.md?.[w]?.a,w,p].filter(Boolean);return[...n(m.s,m.con||'が'),...n(m.nb)]};
const LIB=[];// orden de lo visto
const rasgos=m=>{const F=new Set();if(m.sal){m.sal.forEach(w=>F.add(w));const p=m.sal.at(-1);if(m.f)F.add('f'+m.f+(AA.includes(p)?'a':'v'));return F}(m.une||[m]).forEach(x=>{usaPal(x).forEach(w=>F.add(w));(x.v==='だ'?n0(x):pon(x)).filter(isP).forEach(p=>F.add(p));if(x.con)F.add(x.con);if(x.f)F.add('f'+x.f+(x.v==='だ'?'d':AA.includes(x.v)?isNa(x.v)?'n':'a':'v'));if(x.ka)F.add('か');if(x.sin)0;if(x.cu)F.add('cu')});if(m.une)F.add('une'+juntaDe(m));return F};
const visto=new Set(['が','f0v']);const res={};
for(const [hi,h] of ORDEN.entries()){S.h=h;carga?.();S.fr=1;S.te=1;S.mx=0;S.b=0;S.vi=['nai'];const C=CUENTOS[h];visto.add(C.k);res[h]=[];
  for(const [pi,p] of C.pts.entries()){S.p=pi;S.mx=pi;const L=(R[`${hi+1}.${pi+1}`]||[]).map(q=>{let m;const T=q.t.split(' ').map(w=>AL[w]||w);
      if(q.t.includes(' /')){const [a,j,b]=q.t.split(/ \/(から|てから|まえに|あとで|り)?\/? /);const P=[a,b].map(s=>s.split(' ').map(w=>AL[w]||w)),f=q.f.split('/').map(Number),A=uno(P[0],f[0]),B=uno(P[1],f[1]);if(j==='から'){A.con='が';B.sin=1;m={une:[A,B],por:1}}else{delete A.sin;if(!A.s){A.sin=1}else{B.s=A.s;delete B.sin}m={une:[A,B],te:1,...(j==='てから'?{tras:1}:j==='まえに'?{pre:1}:j==='あとで'?{desp:1}:j==='り'?{tari:1}:{})}}}
      else if(T.some(w=>['です','ください','ね'].includes(w))||/^(どう|どうして|おやすみ)/.test(q.t)||T.includes('か')&&(T.includes('どうして')||T.includes('すき'))){m={sal:T,...(+q.f?{f:+q.f}:{})}}
      else if(T[0]==='いま'||T[0]==='また'||T[0]==='あの'&&T.at(-1)==='です'){m={sal:T,...(+q.f?{f:+q.f}:{})}}
      else{const ka=T.at(-1)==='か'||/\+か/.test(q.f);if(T.at(-1)==='か')T.pop();m=uno(T,parseInt(q.f));if(ka)m.ka=1;if(m.f>9)m.te=1}
      {const U=new Set((m.sal||(m.une||[m]).flatMap(usaPal)));if(!m.sal&&T.some(w=>WD[w]&&w!=='だ'&&!U.has(w))||T.includes('は')&&T.includes('が')&&!m.une)m={sal:T.filter(w=>w!=='+か'),...(parseInt(q.f)?{f:parseInt(q.f)}:{})}}let e='';try{e=prueba(m)}catch(z){e='EXC '+z.message}let E=q.es||prueba.es;
      if(e&&!m.sal){const e1=e,f=parseInt(q.f);const s={sal:q.t.split(' ').map(w=>AL[w]||w),...(f?{f}:{})};let e2='';try{e2=prueba(s)}catch(z){e2='EXC '+z.message}if(!e2&&q.es){m=s;e=''}else{ERR.push(`${hi+1}.${pi+1} ${q.t} |${q.f}: ${e1}${e2?' // '+e2:''}`);return null}}
      else if(e){ERR.push(`${hi+1}.${pi+1} ${q.t} |${q.f}: ${e}`);return null}
      if(!E){ERR.push(`${hi+1}.${pi+1} sin español: ${q.t}`);return null}
      m.es=E;let jp='';if(q.o){prueba(m);if(!m.sal){const T2=q.t.split(' ').map(w=>w==='/まえに/'?PREVIO:w==='/あとで/'?DESP:w==='/り/'?TARI:AL[w]||w).filter(w=>w!=='だ');FR=[...T2.filter(w=>w!=='か'),...(m.f===24?['ましょう']:[]),...(m.ka?['か']:[])]}jp=dicho().split(SEP).map((w,i)=>FR[i]==='は'?'は':FR[i]==='へ'?'へ':w).join(' ')}
      return{m,jp,F:rasgos(m)}}).filter(Boolean);
    // desde cuándo
    const base=new Set(visto);const at=[new Set([...base,...((p.s||[])[0]||[])])];(p.re||[]).forEach(r=>rasgos(r).forEach(x=>base.add(x)));
    const ac=new Set([...base]);const S_=j=>((p.s||[])[j]||[]).filter(Boolean);const kn=[];for(let j=0;j<=p.b.length;j++){const ini=p.b[j]?.ini;if(ini)kn.push(new Set(ac));S_(j).forEach(x=>ac.add(x));if(!ini)kn.push(new Set(ac));if(j<p.b.length)(p.b[j].op||[p.b[j]]).forEach(b=>{const bb={...p.b[j],...b};rasgos(bb).forEach(x=>ac.add(x));if(bb.ka||bb.sal?.includes('か'))ac.add('か')})}
    ac.forEach(x=>visto.add(x));
    L.forEach(q=>{q.min=kn.findIndex(k=>[...q.F].every(x=>k.has(x)));if(q.min<0){ERR.push(`${hi+1}.${pi+1} falta saber ${[...q.F].filter(x=>!kn.at(-1).has(x))}: ${q.m.es}`);q.min=p.b.length}});
    L.sort((a,b)=>a.min-b.min);const n=p.b.length,k=L.length;const used=[];L.forEach((q,i)=>{q.en=Math.min(n,Math.max(q.min,Math.max(1,Math.round((i+1)*n/k))))});
    res[h].push(L.map(q=>({en:q.en,...(q.jp?{jp:q.jp}:{}),m:q.m})));const tot=(p.re||[]).length+n+k;if(tot!==12)ERR.push(`${hi+1}.${pi+1}: ${tot} en total`);
    L.forEach(q=>OUT.push(`${hi+1}.${pi+1} [${q.en}/${n}] ${q.jp?'♪ '+q.jp:(prueba(q.m),dicho().split(SEP).join(' '))} — ${q.m.es}${q.m.sal?' (hecha)':''}`))}}
return{res,ERR,OUT}})
