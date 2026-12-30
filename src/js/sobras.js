// ---------- Las piezas de sobra ----------
// Desde el cuento 4, lo que sobra en el muro se parece a lo que hace falta: otra cosa que esa acción admite, otra cualidad de esa cosa, otra acción posible.
// Siempre palabras ya ganadas, mezcladas con las necesarias. Sin el botón de cambiar: dejaba a la vista la respuesta.
// En «Repaso» manda el último cuento con avance; en «Jugar libre», ese cuento. Los cuentos 1 a 3 siguen con la mano de siempre.
const ESCALA=[[9,6],[6,5],[3,4]];let MANO='',SOBRA=[];
const deSobra=()=>{const i=ORDEN.indexOf(S.h);return MI&&!MI.fus?ESCALA.find(([d])=>i>=d)?.[1]||0:0};
const claseS=w=>w==='ある'||w==='いる'?'hay':VERB.includes(w)?'v':AA.includes(w)?RE.includes(w)?'r':'a':isN(w)?'n':ADV[w]?'d':'';
// Suenan casi igual (taller, comisaría, parque): nunca juntas en la bandeja
const CASI=['こうぼう','こうばん','こうえん'],casi=(a,b)=>a!==b&&CASI.includes(a)&&CASI.includes(b);
const glosa=w=>(WD[w]?.[0]||'').toLowerCase().replace(/\(.*?\)/g,'').split(',').map(x=>x.trim()).filter(Boolean);
function sobras(need,n,vale,fam){
  const ms=(MI.une||MI.op||[MI]).filter(m=>!m.sal),usa=[...new Set([...need,...ms.flatMap(usaPal)])],G=new Set(usa.flatMap(glosa)),U=new Set(usa.map(suena)),cerca=new Set(CUENTOS[S.h].pts.slice(Math.max(0,S.p-1),S.p+1).flatMap(palP));
  // Nada que signifique o suene lo mismo que una pieza necesaria: saldría otra frase igual de buena
  const ok=S.w.filter(c=>vale(c)&&!usa.includes(c)&&!U.has(suena(c))&&!usa.some(u=>casi(c,u))&&!glosa(c).some(g=>G.has(g)));
  const P=[];ok.forEach(c=>{const k=claseS(c),T=TAB[c];let z=0,por='';need.forEach(w=>{let q=0;const W=TAB[w];
    if(fam.includes(c)&&fam.includes(w))q=5;
    else if(!k||claseS(w)!==k)return;
    else if(k==='v'||k==='hay'){const m=ms.find(m=>m.v===w),o=m?.o||m?.d;q=1;if(T&&W&&(T.rige||'')===(W.rige||''))q++;if(o&&T?.objetos?.includes(o))q+=3;if(m&&!o&&T&&!T.objetos?.length)q+=2;if(m?.s&&T?.sujetos?.includes(m.s))q++}
    else if(k==='n'){const m=ms.find(m=>[m.s,m.o,m.d,m.p,m.nb].includes(w)),V=TAB[m?.v];q=TIPO[c]===TIPO[w]?2:-3;if(isPl(c)!==isPl(w))q-=2;if(V&&(m.o===w||m.d===w)&&V.objetos?.includes(c))q+=3;if(V&&m.s===w&&V.sujetos?.includes(c))q+=2}
    else if(k==='a'){const m=ms.find(m=>m.v===w||Object.values(m.md||{}).some(x=>x.a===w)),s=m&&(m.v===w?m.s:Object.keys(m.md).find(x=>m.md[x].a===w));q=1;if(s&&T?.de?.includes(s))q+=3}
    else q=suena(c).slice(-1)===suena(w).slice(-1)?3:1;
    if(q>z){z=q;por=w}});if(z)P.push([z+(cerca.has(c)?1:0)+Math.random()*.9,c,por])});
  P.sort((a,b)=>b[0]-a[0]);const out=[],van={},cabe=c=>!out.includes(c)&&!out.some(o=>casi(o,c)||suena(o)===suena(c)||glosa(o).some(g=>glosa(c).includes(g)));
  // Que cada palabra necesaria tenga su parecida antes de que otra tenga dos
  for(const t of [1,2,3,99])for(const [,c,por] of P)if(out.length<n&&(van[por]||0)<t&&cabe(c)){van[por]=(van[por]||0)+1;out.push(c)}
  for(const c of rnd([...ok]).sort((a,b)=>(S.u[a]||0)-(S.u[b]||0)))if(out.length<n&&cabe(c))out.push(c);
  return out}
// La mano no se toca mientras se arma la misma frase
function manoS(need,first,n,vale,fam){const N=[...new Set([...need,...first])].filter(w=>S.w.includes(w)),k=[LIBRE,S.h,S.p,S.tot||0,PRU?PRU.i:'',FOCO,...need].join('|');
  if(k===MANO&&N.every(w=>HAND.includes(w)))return;MANO=k;SOBRA=sobras(N,n,vale,fam);HAND=rnd([...N,...SOBRA])}
// Nunca más de dos filas: si no caben, se va la que menos se parece. Las necesarias se quedan siempre
function dosFilas(t){t.classList.remove('llena');if(!t.offsetWidth)return;const filas=()=>{let f=1,y=null;for(const e of t.children){if(y!==null&&e.offsetTop>y+25){f++;y=e.offsetTop}else y=Math.min(y??e.offsetTop,e.offsetTop)}return f};
  // con el teléfono acostado no hay alto para una tercera: primero se juntan las piezas
  if(GR==='costado'&&filas()>2)t.classList.add('llena');if(!deSobra())return;
  const va=SOBRA.filter(w=>!FR.includes(w));while(filas()>2&&va.length){const w=va.pop();SOBRA=SOBRA.filter(x=>x!==w);HAND=HAND.filter(x=>x!==w);t.querySelector(`[data-w="${w}"]`)?.remove()}}
