// Lo que de verdad sale: pedidos sacados con las funciones del juego, en estados distintos
(async()=>{const mal={},n={},t={max:0,sum:0,c:0};const nota=(k,h,m)=>(mal[k]??=new Set).add(h+': '+es(m)+' ['+(respuesta(m.op?{...m,op:undefined,...m.op[0]}:m).FR.map(suena).join(' '))+' f'+(m.f||(m.une||[]).map(x=>x.f||0))+']');
const estado=(hi,fr)=>{ORDEN.forEach((q,i)=>{const k=i<=hi?CUENTOS[q].pts.length:0,vi=i<=hi?['F']:[];if(q===S.h){S.mx=S.p=k;S.vi=vi}else S.hs[q]={p:k,b:0,fb:0,mx:k,vi,bk:null,el:{}}});
 S.w=[...new Set(['木',...ORDEN.slice(0,hi+1).flatMap(q=>[CUENTOS[q].k,...CUENTOS[q].base,...CUENTOS[q].pts.flatMap(palP)])])].filter(w=>w&&w!=='だ');S.ph={};S.u={};S.w.forEach(w=>S.u[w]=3);S.fr=fr;S.te=1;S.co=2;S.gp=[]};
const ver=(k,h,m,inv)=>{n[k]=(n[k]||0)+1;for(const x of m.op||[m]){const q={...m,op:undefined,...x};const e=cumple(q);if(e)nota(k+' RECHAZA '+e.replace(/«[^»]*»/g,'«»'),h,q);if(!alcanza(q))nota(k+' FALTA PIEZA',h,q);
  if(!q.sal&&!q.une){MI=null;const R=respuesta(q);[FR,VF,V1,AF,DA]=[R.FR,R.VF,R.V1,R.AF,R.DA];if(q.s==='木'&&q.v==='ある'||['ねこ','いぬ'].includes(q.s)&&q.v==='ある'&&!q.o&&k!=='cuento')nota(k+' VIVO CON ある',h,q);FR=[]}}};
const out={},cu={};let N=0;
// respuestas casi bien: falta una pieza, o una acción cambiada; la pista nunca puede mandar usar algo que el pedido no lleva
const prueba=(h,m,FR0,R,como)=>{MI={...m,hilo:0,re:1};FR=FR0;VF=R.VF;V1=R.V1;AF=R.AF;DA=R.DA;let e;try{e=juzga().err}catch(x){e='EXC '+x.message}N++;if(!e)return;const usa=[...e.matchAll(/[Uu]sa «([^»]+)»|Falta «([^»]+)»|[Pp]ega «([^»]+)»/g)].map(q=>q[1]||q[2]||q[3]),rs=R.FR.map(suena);
 for(const u of usa)if(/[ぁ-ん一-龥]/.test(u)&&!rs.some(w=>w.includes(u)||u.includes(w))&&!suena(dicho()).includes(u))(out[e]??=new Set).add(h+' pide «'+es(m)+'», pegó '+FR0.map(suena).join(' ')+' ('+como+')');
 if(/^EXC/.test(e)||new RegExp('^Eso es «'+es(m).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'»').test(e))(out['MISMO '+e]??=new Set).add(h+' '+es(m)+' ← '+FR0.map(suena).join(' ')+' ('+como+')')};
estado(0,1);if(S.h!=='arbol')pon('arbol');LIBRE='arbol';
const j={v:'いる',s:'木',d:'にわ'};const R0=respuesta(j),tt=(w)=>{MI={...j,hilo:0,re:1};FR=w;VF=V1=AF=DA=0;return w.map(suena).join(' ')+' → '+(juzga().err||'BIEN')};
const fotos=[tt(['にわ','に','ある']),tt(['にわ','に','いる']),tt(['木','が','いる']),tt(R0.FR.slice()),tt(['木','が','にわ','に','ある'])];
const cta={};for(const [i,h] of ORDEN.entries()){estado(i,1);if(h!==S.h)pon(h);LIBRE=h;FOCO='';const A=armadas(h);cta[h]=A.filter(posible).length+'/'+A.length;
 const M=[...A,...oidas().map(x=>x.m)];for(let r=0;r<40;r++){const m=pedido();m&&M.push(m)}
 for(const m of M){if(m.sal||m.une||m.fus||m.op)continue;const R=respuesta(m);R.FR.forEach((_,k)=>prueba(h,m,R.FR.filter((_,q)=>q!==k),R,'falta una'));if(m.v==='いる'||m.v==='ある')prueba(h,m,R.FR.map(w=>w===m.v?(m.v==='いる'?'ある':'いる'):w),R,'いる/ある');R.FR.forEach((w,k)=>{if(['が','は','を','に','で','へ'].includes(w))['が','は','を','に','で','へ'].filter(p=>p!==w).forEach(p=>prueba(h,m,R.FR.map((x,q)=>q===k?p:x),R,'otro pegamento'))})}}
return fotos.join('\n')+'\n'+JSON.stringify(cta)+'\n'+N+'\n'+Object.entries(out).sort((a,b)=>b[1].size-a[1].size).map(([k,v])=>v.size+' × '+k+'\n    '+[...v].slice(0,3).join('\n    ')).join('\n')})()