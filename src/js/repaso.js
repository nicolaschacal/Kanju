// ---------- Repaso y juego libre ----------
// LIBRE: vacío mientras se juega el cuento; 'todo' en el repaso, con todos los cuentos hasta donde llegaste; o un cuento, solo con lo suyo.
// Es el mismo muro. Lo que se arma queda en el diario, pero el avance del cuento no se mueve
let LIBRE='',REC=[],vuelta=0;
const hayRepaso=()=>vistos().some(h=>prog(h)>0);
const deAqui=()=>{const P=LIBRE&&LIBRE!=='todo'&&!FOCO?propias(LIBRE):null;return w=>!P||P.has(w)};
// Los pedidos de las partes terminadas; de cada decisión, los dos caminos
const armadas=h=>CUENTOS[h].pts.slice(0,prog(h)).flatMap(p=>[...(p.re||[]),...(p.b||[])].flatMap(b=>b.fus?[]:b.op||[b]));
// Las palabras de ese cuento: las que repartió y las que usó, en las partes que terminaste
const propias=h=>new Set([CUENTOS[h].k,...CUENTOS[h].base,...CUENTOS[h].pts.slice(0,prog(h)).flatMap(palP),...armadas(h).flatMap(palN)]);
// Una vez lo que pasó en un cuento, otra una frase libre. No repite lo último que salió
function pedido(){if(PEND){const m=PEND;PEND=null;return m}const suyo=deAqui(),sirve=m=>!REC.includes(key(m))&&palN(m).every(w=>S.w.includes(w)&&suyo(w)),hs=LIBRE==='todo'?vistos().filter(h=>prog(h)):[LIBRE];
  /* primero, lo que todavía puede sumar para brillar */const suma=m=>palN(m).filter(w=>WD[w]&&sumaHoy(w)).length+Math.random()*1.5,delCuento=()=>{for(const h of rnd(hs)){const m=armadas(h).map(m=>[suma(m),m]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).find(m=>sirve(m)&&posible(m));if(m){const {dice,ini,n,fr,te,k,...q}=m;return q}}},libre=()=>{const t=LIBRE==='todo'&&tocaUnir();if(t&&sirve(t)&&posible(t))return t;/* con unas pocas palabras alcanza: probar todas tarda más de un segundo al final */const M=[];for(const m of missions(rnd(S.w.filter(suyo)).slice(0,40))){if(sirve(m)&&sensato(m)&&posible(m))M.push(m);if(M.length>5)break}return M[Math.random()*M.length|0]};
  for(;;){const m=vuelta++%2?libre()||delCuento():delCuento()||libre();if(m){REC=[...REC,key(m)].slice(-12);return{...m,hilo:0,re:1}}if(!REC.length)return null;REC=REC.slice(Math.ceil(REC.length/2))}}
