// Lo que de verdad sale: pedidos sacados con las funciones del juego, en estados distintos
(async()=>{const mal={},n={},t={max:0,sum:0,c:0};const nota=(k,h,m)=>(mal[k]??=new Set).add(h+': '+es(m)+' ['+(respuesta(m.op?{...m,op:undefined,...m.op[0]}:m).FR.map(suena).join(' '))+' f'+(m.f||(m.une||[]).map(x=>x.f||0))+']');
const estado=(hi,fr)=>{ORDEN.forEach((q,i)=>{const k=i<=hi?CUENTOS[q].pts.length:0,vi=i<=hi?['F']:[];if(q===S.h){S.mx=S.p=k;S.vi=vi}else S.hs[q]={p:k,b:0,fb:0,mx:k,vi,bk:null,el:{}}});
 S.w=[...new Set(['木',...ORDEN.slice(0,hi+1).flatMap(q=>[CUENTOS[q].k,...CUENTOS[q].base,...CUENTOS[q].pts.flatMap(palP)])])].filter(w=>w&&w!=='だ');S.ph={};S.u={};S.w.forEach(w=>S.u[w]=3);S.fr=fr;S.te=1;S.co=2;S.gp=[]};
const ver=(k,h,m,inv)=>{n[k]=(n[k]||0)+1;for(const x of m.op||[m]){const q={...m,op:undefined,...x};const e=cumple(q);if(e)nota(k+' RECHAZA '+e.replace(/«[^»]*»/g,'«»'),h,q);if(!alcanza(q))nota(k+' FALTA PIEZA',h,q);
  if(!q.sal&&!q.une){MI=null;const R=respuesta(q);[FR,VF,V1,AF,DA]=[R.FR,R.VF,R.V1,R.AF,R.DA];if(q.s==='木'&&q.v==='ある'||['ねこ','いぬ'].includes(q.s)&&q.v==='ある'&&!q.o&&k!=='cuento')nota(k+' VIVO CON ある',h,q);FR=[]}}};
const corre=(h,L,k,R)=>{if(h!==S.h)pon(h);LIBRE=L;FOCO='';MI=null;FR=[];PEND=null;REC=[];let vac=0;for(let r=0;r<R;r++){const a=performance.now(),m=pedido(),d=performance.now()-a;t.max=Math.max(t.max,d);t.sum+=d;t.c++;if(!m){vac++;continue}ver(k,h,m);S.tot=(S.tot||0)+1;if(r%3===0)S.ph[key(m)]=[];LT=S.tot-5;const o=turno();if(o)ver(k+' oído',h,o.m)}if(vac)(mal[k+' SIN PEDIDO']??=new Set).add(h+' '+vac)};
for(const fr of [1,3,5])for(const [i,h] of ORDEN.entries()){
  estado(i,fr);corre(h,h,'libre, recién terminado',50);
  estado(i,fr);corre(h,'todo','repaso',50);
  estado(ORDEN.length-1,fr);corre(h,h,'libre, con todos hechos',50)}
return JSON.stringify(n)+'\nms por pedido: '+(t.sum/t.c|0)+' máx '+(t.max|0)+'\n'+Object.entries(mal).map(([k,v])=>v.size+' × '+k+'\n   '+[...v].slice(0,6).join('\n   ')).join('\n')})()
