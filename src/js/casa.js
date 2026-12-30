// ================= La casa: portada, comienzo, inicio y partes =================
// Dos piezas. JUEGO es lo que la casa le pide al juego; CASA es todo lo que se ve fuera de una partida.
const JUEGO=(()=>{
  // el escenario queda vacío y nada de lo anterior sigue hablando
  const limpia=()=>{++run;JU.querySelectorAll('.pan,.hoja,.sheet,.lay,.drag,.fly').forEach(e=>e.remove());top_.innerHTML=stage.innerHTML=foot.innerHTML='';vCalla()};
  const abre=(h,l='')=>{limpia();if(h&&h!==S.h)pon(h);LIBRE=l;if(h){vBaja(S.h);if(CU.fx)fxCarga()}};
  return{limpia,
    // «Seguir» en un cuento: donde quedó. Si su protagonista ya estaba pintado, primero se saludan
    seguir(h){abre(h);if(S.p<S.mx){S.p=S.mx;[S.b,S.fb]=S.bk||[0,0];S.bk=null}if(CU.ya&&S.aw.includes(S.k)&&!S.mx&&!S.vi.includes('hola'))return saluda();if(debe(S.h)){CASA.juego();color(KJ[S.k].bg,KJ[S.k].fg);return leeParte(S.mx-1)}jugar()},
    repaso(){/* pide de todos los cuentos: el menú tiene que ser el del último, no el del último abierto */abre(vistos().filter(h=>prog(h)).pop()||'','todo');MI=null;home()},
    libre(h){abre(h,h);MI=null;home()},
    diario(){abre('','todo');diario()},
    usuario(){abre('','todo');usuario()},
    lee(h,luego){abre(h);lector([...CU.pts.keys()],luego,leida(h)?{sig:'Listo'}:{fin:1})},
    parrafo(h,p,luego){abre(h);lector([p],luego,{sig:'Listo'})},
    repite(h,p){abre(h);delete S.vu[h];repetir(p)},
    vuelta(h){abre(h);otraVuelta()},
    desdeCero(h){abre(h);desdeCero()},
    // Dónde sigue: el cuento que tienes entre manos o, si ya está completo, el primero sin terminar
    actual(){const h=leida(S.h)?ORDEN.find(h=>!leida(h)):S.h,i=ORDEN.indexOf(h);return i<0?ORDEN.length-1:i},
    lista:()=>ORDEN.map(h=>{const C=CUENTOS[h],m=prog(h)-debe(h),d=KJ[C.k];return{h,t:C.t,n:C.pts.length,mx:m,le:leida(h),vu:S.vu[h],nv:leida(h)?balance(h).nivel:0,ab:abierta(h),bg:d.bg,fg:d.fg,tierra:C.tierra,kgc:C.kgc,kg:C.kg(m),parte:C.pts[m]?.t,b:debe(h)?1:h===S.h?S.b:S.hs[h]?.b|0,partes:C.pts.map((p,i)=>({t:p.t,sk:C.sk[i],ar:C.ar[i]}))}}),
    hayRepaso,
    // Quién sale en la tapa, y dónde, según lo que ya jugaste
    tapa(h){const f=document.createElement('div');CUENTOS[h].fig(f,prog(h));return[...f.children].map(i=>i.tapa)},
    arte(k){const e=document.createElement('i'),s=mount(e,k,BRD[k]||17);return{vb:s.getAttribute('viewBox'),html:s.innerHTML}}};
})();

const CASA=(()=>{
// Todo se coloca en una hoja de 390 de ancho y H de alto, que se escala a la pantalla.
const NO='#17130F',SU='#2B231C',CR='#FFF8E6',AP='#B9AD98',KI='#9CC744',PARP='#5E9A3C',ROJO='#D43C2A';let W=390;
const SAL='cubic-bezier(.16,1,.3,1)',CAE='cubic-bezier(.7,0,.84,0)',PEGA='cubic-bezier(.3,0,.2,1)',REB='cubic-bezier(.2,1.25,.4,1)';
const COL={ある:'#8A6A3A',いる:'#6B5AA8',ねる:'#4A4FA3',くる:'#3E7C74',ねこ:'#5B5066'},ROM={ある:'aru',いる:'iru',ねる:'neru',くる:'kuru',ねこ:'neko',が:'ga'};
const st=document.getElementById('st'),voz=document.getElementById('dice'),RED=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const espera=ms=>new Promise(r=>setTimeout(r,ms));
// un toque repetido sin querer no cuenta dos veces
let DOBLE=420;
let H=844,k=1,sT=0,sB=0,sL=0,sR=0,ME=W/2,run=0,esc,actual=null,ultW=0,ultH=0;

function mide(){const g=getComputedStyle(document.getElementById('seg'));sT=parseFloat(g.paddingTop)||0;sB=parseFloat(g.paddingBottom)||0;sL=parseFloat(g.paddingLeft)||0;sR=parseFloat(g.paddingRight)||0;
  const w=innerWidth||W,h=innerHeight||844;ultW=w;ultH=h;
  // teléfono parado: como siempre. Teléfono acostado: «costado». Desde 900 de ancho y apaisada, computadora o tableta acostada; entre medio, tableta parada
  const antes=GR;GR=w>=900&&h>=480&&w/h>1.15?'ancha':w>600&&h>=640?'tableta':w>=480&&h<480&&w/h>1.3?'costado':'';
  if(GR){k=GR==='ancha'?Math.min(h/720,w/1060):GR==='costado'?Math.min((h-sT-sB)/336,(w-sL-sR)/700):Math.min(w/640,h/820);W=w/k;H=h/k}else{W=390;k=Math.min(w/W,h/600,w>500?h/760:9);H=Math.min(h/k,920)}
  ZJ=GR?k:1;{const r=document.documentElement;r.classList.toggle('gran',!!GR&&GR!=='costado');r.classList.toggle('costado',GR==='costado');r.classList.toggle('ancha',GR==='ancha');r.classList.toggle('tableta',GR==='tableta');const V={'--W':W,'--H':H,'--k':k,'--vh':H/100+'px','--vw':W/100+'px'};for(const q in V)GR?r.style.setProperty(q,V[q]):r.style.removeProperty(q)}
  if(antes!==GR||GR==='costado')setTimeout(()=>{if($('ln')&&!busy){dosFilas($('tray'));line()}});setTimeout(()=>{if($('sc'))Object.keys(CA).forEach(w=>put1(w,{...CA[w]},CA[w].m))});
  sT/=k;sB/=k;if(GR!=='costado')sL=sR=0;sL/=k;sR/=k;ME=(W+sL-sR)/2;/* el medio de lo que se ve: la muesca queda a un costado */
  st.style.width=W+'px';st.style.height=H+'px';st.style.transform=`translate(${(-W*k/2).toFixed(1)}px,${Math.max(0,(h-H*k)/2).toFixed(1)}px) scale(${k})`}
// al girar no se pierde nada: con el diario abierto, el inicio se acomoda debajo; en el lector, la página sigue en la misma oración
let DEBAJO=0;
const acomoda=()=>{const A=document.querySelector('.lee:not(.copia *) article'),o=A&&A.scrollTop>8?A.ve:null;mide();if(o)requestAnimationFrame(()=>{if(o.isConnected)A.scrollTop+=(o.getBoundingClientRect().top-A.getBoundingClientRect().top)/ZJ-6});DEBAJO=enHoja;try{actual?.()}finally{DEBAJO=0}};
const gira=()=>{if(document.activeElement?.tagName==='INPUT')return;if(Math.abs(innerWidth-ultW)>2||Math.abs(innerHeight-ultH)>(GR?2:40))acomoda()};addEventListener('resize',gira);
// el teléfono puede avisar tarde de qué lado quedó la muesca
addEventListener('orientationchange',()=>setTimeout(()=>{const g=getComputedStyle(document.getElementById('seg'));if(GR==='costado'&&['Top','Bottom','Left','Right'].some((q,i)=>Math.abs((parseFloat(g['padding'+q])||0)/k-[sT,sB,sL,sR][i])>1))acomoda()},450));
// si se giró mientras se escribía el nombre, se acomoda al terminar
addEventListener('focusout',()=>setTimeout(()=>{if(Math.abs(innerWidth-ultW)>2)gira()},300));

// ---------- Piezas ----------
const css=p=>`translate(${p.dx.toFixed(1)}px,${p.dy.toFixed(1)}px) rotate(${p.r}deg) scale(${p.s})`;
const pinta=e=>{e.style.transform=css(e._);e.style.opacity=e._.a};
// una pieza: caja x,y,w,h en la hoja, con un dibujo adentro
function pon(p,o,html=''){const e=document.createElement(o.fn||o.btn?'button':'div');e.className='n '+(o.cls||'')+(o.fn||o.btn?'':' mudo');e.style.cssText=`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;transform-origin:${o.og||'50% 50%'}`;if(o.z)e.style.zIndex=o.z;
  e.o=o;e._={dx:o.dx||0,dy:o.dy||0,r:o.r||0,s:o.s??1,a:o.a??1};pinta(e);if(o.btn)e.setAttribute('aria-label',o.btn);if(o.fn){let ult=-1e9;e.onclick=v=>{const t=performance.now();if(t-ult<DOBLE)return;ult=t;o.fn(v)}}
  if(html)e.innerHTML=`<svg viewBox="0 0 ${o.w} ${o.h}" aria-hidden="true">${html}</svg>`;p.append(e);return e}
function mueve(e,a,ms=300,curva=SAL,esperaMs=0){const de={...e._},va=!RED()&&e.getAnimations?.().find(x=>x.id==='m'&&x.playState==='running');let T0=css(de);if(va){/* si iba a medio camino, sigue desde donde está */const v=getComputedStyle(e);T0=v.transform;de.a=+v.opacity;va.cancel()}Object.assign(e._,a);const T1=css(e._);pinta(e);if(RED()||!e.animate)return espera(RED()?60:ms+esperaMs);
  try{return e.animate([{transform:T0,opacity:de.a},{transform:T1,opacity:e._.a}],{id:'m',duration:ms,easing:curva,delay:esperaMs,fill:'backwards'}).finished.catch(()=>{})}catch(x){return espera(ms)}}
const fuera=async(e,ms=200)=>{await mueve(e,{a:0},ms,PEGA);e.remove()};
const tx=(s,x,y,z,{c=CR,po=0,a='middle',w=700}={})=>`<text class="${po?'po':''}" x="${x}" y="${y}" font-size="${z}" font-weight="${po?400:w}" fill="${c}" text-anchor="${a}">${s}</text>`;
const di=t=>{voz.textContent=t};
// texto en varias líneas: [[texto, tamaño, {opciones}], …]
function letras(p,o,L){let y=0,h='';L.forEach(([s,z,q={}])=>{y+=z*(q.i||1.24);h+=tx(s,q.a==='start'?0:o.w/2,y-z*.22,z,q)});const e=pon(p,{...o,h:o.h||y},h);di(L.map(l=>l[0]).join(' '));return e}
let ui=0;const unico=h=>{const q='_'+(++ui);return h.replace(/id="(\w+)"/g,(_,a)=>`id="${a+q}"`).replace(/url\(#(\w+)\)/g,(_,a)=>`url(#${a+q})`)};
function dibuja(e,clave){const A=JUEGO.arte(clave);e.innerHTML=`<svg class="cr mira" viewBox="${A.vb}" aria-hidden="true">${unico(A.html)}</svg>`;return e.firstChild}
const parpado=(svg,cerrar)=>svg.querySelectorAll('.bl').forEach(b=>{const r=b.querySelector('rect'),n=cerrar?+r.getAttribute('height')/2.65*1.45:0;b.dataset.y=n;b.style.transform=n?`translateY(${n}px)`:''});
// Lo que hace de Ki alguien: brazos, ojo y boca. Sin eso queda un árbol cualquiera
function alguien(s){for(const q of ['.bd','.main']){const g=s.querySelector(q),K=[...g.children],b=K.findIndex(x=>x.querySelector('.mo')),o=K.findIndex(x=>x.querySelector('.pup'));K.forEach((x,i)=>{if(i<2||i===b||o>=0&&i>=o&&i<K.length-1)x.classList.add('vivo')})}}
// Ki por etapas: 0 y 1, solo línea; 2, sin color; 3, sin borde; «cosa», un árbol cualquiera; «vivo» y «zz», alguien
function ki(e,et){const s=dibuja(e,'Y1'),m=s.querySelector('.main');alguien(s);e.et=et;s.classList.remove('vive','duerme');
  if(et!=='vivo'&&et!=='zz')s.querySelectorAll('.vivo').forEach(x=>x.remove());
  if(typeof et==='number'){s.querySelector('.bd').remove();m.lastElementChild.remove();if(et<2){const c=et?CR:'#6A5B4C';m.querySelectorAll('[fill]').forEach(x=>{const f=x.getAttribute('fill');if(f.startsWith('url'))x.remove();else if(f!=='none')x.setAttribute('fill',f===NO?c:NO)});m.querySelectorAll('[stroke]').forEach(x=>{if(x.getAttribute('stroke')===NO)x.setAttribute('stroke',c);else x.remove()})}else if(et===2)s.style.filter='grayscale(1)'}
  if(et==='zz')parpado(s,1);if(et==='vivo')s.classList.add('vive');if(et==='zz')s.classList.add('duerme');return s}
addEventListener('pointermove',mira,{passive:true});addEventListener('pointerdown',mira,{passive:true});
function mira(v){document.querySelectorAll('.mira').forEach(s=>{const r=s.getBoundingClientRect(),x=v.clientX-r.x-r.width/2,y=v.clientY-r.y-r.height*.42,l=Math.hypot(x,y)||1,m=Math.min(1,l/80);s.style.setProperty('--px',(x/l*8*m).toFixed(1));s.style.setProperty('--py',(y/l*6*m).toFixed(1))})}

function boton(p,t,y,fn,{c=CR,f=NO,w=342,x,h=58}={}){x??=(W-w)/2;return pon(p,{x,y,w,h,btn:t,fn:()=>{son('toca');fn()}},`<rect width="${w}" height="${h}" rx="${h/2}" fill="${c}"/>`+tx(t,w/2,h/2+6.5,19,{c:f,w:900}))}
function enlace(p,t,y,fn,{x=95,w=200,c=CR}={}){return pon(p,{x,y,w,h:46,btn:t,fn:()=>{son('toca');fn()}},tx(t,w/2,28,16,{c})+`<path d="M${w/2-t.length*4.1},35H${w/2+t.length*4.1}" stroke="${c}" stroke-width="1.5" opacity=".6"/>`)}

// ---------- La firma: el parpadeo ----------
// Dos párpados cierran la escena, algo cambia en la oscuridad y se abren.
async function parpadeo(cambia,{c=PARP,h=H,negro=120}={}){if(RED()){cambia();return}
  const v=pon(st,{x:0,y:0,w:W,h,z:40});v.style.overflow='hidden';const b=h/2-34,q=`Q${W/2},${h/2+(GR&&GR!=='costado'?130:58)} -20,${b}`,arr=pon(v,{x:0,y:0,w:W,h,dy:-h/2-90},`<path d="M-20,-120H${W+20}V${b}${q}Z" fill="${c}" stroke="${NO}" stroke-width="16"/>`),aba=pon(v,{x:0,y:0,w:W,h,dy:h/2+60},`<path d="M-20,${h+120}H${W+20}V${b}${q}Z" fill="${c}" stroke="${NO}" stroke-width="16"/>`);
  await Promise.all([mueve(arr,{dy:0},180,CAE),mueve(aba,{dy:0},180,CAE)]);cambia();await espera(negro);
  mueve(arr,{dy:-h/2-90},420,SAL);mueve(aba,{dy:h/2+60},420,SAL).then(()=>v.remove());await espera(160)}
const suelo=c=>document.documentElement.style.setProperty('--sue',c);
function escena(f){if(!DEBAJO){JUEGO.limpia();modo('solo')}suelo(NO);actual=f;const id=++run;esc?.remove();esc=document.createElement('div');esc.style.cssText='position:absolute;inset:0;z-index:1';st.append(esc);
  const viva=async p=>{const r=await p;return id===run?r:new Promise(()=>{})};return{e:esc,viva,sigue:()=>id===run}}

// ---------- 1. Portada ----------
const OJOS=[[14,16,'#9CC744',.3,-9],[58,30,'#F2542D',.42,9],[24,49,'#58B7E8',.72,-7]].map(([x,y,c,l,t])=>({x,y,c,h:eye(0,0,30,30,0,4,{lid:l,tilt:t,c,cut:-140})}));
function portada(){const{e,viva}=escena(portada),nuevo=!(S.k&&(S.done||S.mx));portada.link=null;const O=OJOS.map((o,i)=>{const z=GR==='ancha'?150:GR==='costado'?104:GR?140:101,[ox,oy]=GR==='ancha'?[[20,13],[66,24],[37,41]][i]:GR==='costado'?[[14,34],[73,24],[42,5]][i]:[o.x,o.y],n=pon(e,{x:ox/100*W,y:sT+(H-sT)*oy/100*.98,w:z,h:z});n.innerHTML=`<svg class="cr mira pes" viewBox="-40 -40 80 80" aria-hidden="true">${unico(o.h)}</svg>`;const s=n.firstChild;s.style.animationDelay=-i*1.7+'s';s.querySelectorAll('.bl').forEach(b=>b.style.animationDelay=-i*1.7+'s');n._.a=0;pinta(n);mueve(n,{a:1},260,SAL,350+i*420);return n});
  const t=pon(e,{x:0,y:H-sB-(GR==='costado'?148:GR?226:212),w:W,h:90,a:0},tx('Kanju',W/2,68,GR==='costado'?70:GR?96:74,{po:1}));mueve(t,{a:1},700,SAL,1500);
  const p=pon(e,{x:0,y:H-sB-(GR==='costado'?46:62),w:W,h:30,a:0},`<g class="late" style="animation-duration:3s">${tx('Toca la oscuridad',W/2,20,17,{c:CR})}</g>`);mueve(p,{a:1},500,SAL,1900);di('Kanju. Toca la oscuridad.');
  pon(e,{x:0,y:0,w:W,h:H,btn:'Toca la oscuridad',fn:async v=>{v.currentTarget.remove();son('trazo');son('bien',.1,.5);fuera(p);fuera(t,300);if(portada.link)fuera(portada.link);if(!nuevo){await viva(espera(200));return parpadeo(()=>inicio(ACT(),{entra:1}))}await viva(espera(260));
    O.slice(1).forEach((n,i)=>{const s=n.firstChild;s.classList.remove('pes');setTimeout(()=>{parpado(s,1);son('toca');mueve(n,{a:0},200,PEGA,260)},i*160)});await viva(espera(520));
    const g=O[0],s=g.firstChild;s.classList.remove('pes');await viva(mueve(g,{dx:W/2-g.o.x-g.o.w/2,dy:H*.4-g.o.y-g.o.h/2,s:3.300},520,'cubic-bezier(.32,.72,0,1)'));await viva(espera(520));son('baja');parpado(s,1);await viva(espera(330));
    await parpadeo(comienzo)}});portada.pie=p;ofrece()}
// «Ya tengo avance guardado», solo para quien llega sin nada y si hay con qué entrar. El aviso puede llegar después
function ofrece(){if(actual!==portada||portada.link||S.k||CT.token||!(NUBE.google||NUBE.apple))return;mueve(portada.pie,{dy:-24},260);portada.link=enlace(esc,'Ya tengo avance guardado',H-sB-(GR==='costado'?44:54),()=>entraCuenta(),{x:(W-240)/2,w:240})}

// ---------- 2. La casa: los colores, las tapas y los botones de la web ----------
// el inicio va sobre el negro de la portada y cada cuento, por dentro, sobre su color (pedido del dueño, 30 dic 2026).
// NOCHE dice en cuál de los dos se está dibujando: cambian las sombras, los botones redondos y el gris de lo cerrado
const AR='#C9BCA4',AMA='#F6C445';let NOCHE=1;
// dos renglones parejos, sin dejar una palabra sola
const parejo=(t,n)=>{if(t.length<=n)return[t];const p=t.split(' ');let m=null;for(let i=1;i<p.length;i++){const a=p.slice(0,i).join(' '),b=p.slice(i).join(' '),z=Math.max(a.length,b.length)+(a.endsWith(',')?-4:0)+(/(^| )(de|la|el|los|las|a|en|un|una|por|al|del|y|que|no|se)$/i.test(a)?3:0);if(!m||z<m.z)m={z,l:[a,b]}}return m.l};
const cabe=(L,z,n)=>Math.min(z,z*n/Math.max(...L.map(l=>l.length)));
const SOM=[[,'0 1px 2px rgba(70,50,20,.08),0 5px 14px rgba(70,50,20,.10)','0 2px 5px rgba(70,50,20,.08),0 16px 36px rgba(70,50,20,.18)'],[,'0 1px 2px rgba(0,0,0,.2),0 5px 14px rgba(0,0,0,.22)','0 2px 5px rgba(0,0,0,.2),0 16px 36px rgba(0,0,0,.35)']];
const caja=(e,f,r,s=0)=>{e.caja={f,r,s};e.style.background=f;e.style.borderRadius=r+'px';if(s)e.style.boxShadow=SOM[NOCHE][s];return e};
const LISTA=()=>JUEGO.lista(),ACT=()=>JUEGO.actual();
const mezcla=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const gris=c=>{const n=parseInt(c.slice(1),16),v=Math.round((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11).toString(16).padStart(2,'0');return'#'+v+v+v},apagado=c=>NOCHE?mezcla(gris(c),NO,.5):mezcla(gris(c),'#FFFFFF',.42);
const IC={repaso:c=>`<path d="M-8.600,-5.200A10,10 0 1 1 -9.900,2.200" fill="none" stroke="${c}" stroke-width="2.900" stroke-linecap="round"/><path d="M-10.200,-11.300V-4.600H-3.500" fill="none" stroke="${c}" stroke-width="2.900" stroke-linecap="round" stroke-linejoin="round"/>`,
  diario:c=>`<path transform="translate(-13 -13)" d="M13 6.500C10 4.400 6.500 4 3 4.600V20.400c3.500-.6 7-.2 10 1.900 3-2.100 6.500-2.500 10-1.900V4.600C19.500 4 16 4.400 13 6.500ZM13 6.500V22" fill="none" stroke="${c}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/>`,
  vuelve:c=>`<path d="M3.500-7L-3.500,0L3.500,7" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`};
const galon=(x,y,c)=>`<path d="M${x},${y-5}L${x+5},${y}L${x},${y+5}" fill="none" stroke="${c}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`;
function redondo(p,{x,y,d=46,ic,t,fn}){const e=pon(p,{x,y,w:d,h:d,btn:t,fn:()=>{son('toca');fn()},cls:'pre'},`<g transform="translate(${d/2} ${d/2})">${ic(NOCHE?CR:NO)}</g>`);return NOCHE?caja(e,SU,d/2):caja(e,CR,d/2,1)}
const fondoDe=(e,c=NO)=>{const f=pon(e,{x:-2,y:-2,w:W+4,h:H+4});caja(f,c,0);suelo(c);return f};

// ---------- Los dibujos, tal como están en la web ----------
function yokai(p,c,x,y,w,h,r=0){const A=JUEGO.arte(c),e=pon(p,{x,y,w,h,r});e.innerHTML=`<svg class="cr mira" viewBox="${A.vb}" aria-hidden="true">${A.html}</svg>`;return e}
const sinColor=e=>{e.gris=1;e.caja.f=e.style.background=apagado(e.cielo);e.querySelectorAll('svg').forEach(s=>{s.style.filter='grayscale(1)';s.style.opacity=s.parentNode.tierra?(NOCHE?.42:.55):NOCHE&&s.classList.contains('cr')?.8:1})};
const conColor=e=>{e.gris=0;e.style.transition='background-color .7s ease';e.caja.f=e.style.background=e.cielo;e.querySelectorAll('svg').forEach(s=>{s.style.transition='filter .7s ease,opacity .7s ease';s.style.filter='';s.style.opacity=''})};
// la tapa del cuento: la misma pantalla de inicio de la web, recortada en el recuadro
function tapa(p,o,{x=0,y=0,w,h},apagada){const z=w/390,V=844,y0=V*.745-h/z,Y=v=>(v-y0)*z,e=caja(pon(p,{x,y,w,h}),o.bg,22,0);e.style.overflow='hidden';e.cielo=o.bg;
  const k_=[...o.kg].length;pon(e,{x:0,y:0,w,h},`<text class="po" x="${w/2}" y="${Y(V*.11+335*.88)}" font-size="${335*z/Math.max(1,k_*.62)}" fill="${o.kgc}" opacity=".13" text-anchor="middle">${o.kg}</text>`);
  pon(e,{x:0,y:0,w,h},`<path d="M0,${Y(494)}Q${w/2},${Y(468)} ${w},${Y(494)}V${h+2}H0Z" fill="${o.tierra}"/>`).tierra=1;
  JUEGO.tapa(o.h).forEach(([a,l,b,ww,hh,g])=>yokai(e,a,l/100*w,Y(V*(1-(b+hh)/100)),ww/100*w,hh/100*V*z,g));if(apagada)sinColor(e);return e}
// la escena de una parte, con los lugares de la web
function escenaDe(p,o,j,{x=0,y=0,w,h},r=22,apagada){const q=o.partes[j],e=caja(pon(p,{x,y,w,h}),q.sk,r,0);e.style.overflow='hidden';e.cielo=q.sk;
  pon(e,{x:0,y:0,w,h},`<path d="M${-w*.05},${h*.775}Q${w/2},${h*.69} ${w*1.05},${h*.775}V${h+2}H${-w*.05}Z" fill="${o.tierra}"/>`).tierra=1;q.ar.forEach(([a,l,b,ww,hh,g])=>yokai(e,a,l/100*w,h*(1-(b+hh)/100),ww/100*w,hh/100*h,g));if(apagada)sinColor(e);return e}

// ---------- El inicio ----------
let foco=0,partida=0;
function inicio(i=ACT(),{entra,gana}={}){const{e}=escena(()=>inicio(foco));NOCHE=1;fondoDe(e);e.tinte=pon(e,{x:-2,y:-2,w:W+4,h:H+4,a:0});const O=LISTA(),N=O.length,ac=ACT(),cerrado=j=>!O[j].ab;partida=O[ac].mx<O[ac].n?ac:-1;cuento.v=null;if(gana&&!i)gana=0;foco=gana&&!RED()?i-1:i;atras=()=>vuelve_();
  let D=58,yb=H-Math.max(sB+4,GR?26:14)-20-D;let ys=yb-(GR?58:54),yt=ys-(GR?48:62),ct=sT+(GR?66:74);let ch=Math.min(yt-18-ct,GR==='ancha'?460:GR?600:400),cw=ch*.664,cy=ct+(yt-14-ct-ch)/2,cx=(W-cw)/2;
  // teléfono acostado: los cuentos a la izquierda y, al lado, el título y los botones
  const LD=GR==='costado',AN=LD?Math.min(340,(W-sL-sR)*.47):0,XT=W-Math.max(sR,14)-10-AN,CP=LD?XT-30:W;if(LD){yb=H-Math.max(sB,8)-18-20-D;ch=H-Math.max(sT,10)-Math.max(sB,10)-26;cw=ch*.664;cy=Math.max(sT,10)+10;cx=(sL+CP-cw)/2}
  const CX=cx+cw/2;inicio.carta={x:cx,y:cy,w:cw,h:ch,r:22};
  // arriba: dónde vas y quién eres
  const pu=pon(e,{x:LD?XT-4:(W-200)/2,y:sT+22,w:200,h:20}),puntos=()=>{const p=9,x0=LD?9:100-(N-1)*p/2;pu.innerHTML=`<svg viewBox="0 0 200 20" aria-hidden="true">${O.map((_,j)=>j===foco?`<rect x="${x0+j*p-5}" y="7.500" width="10" height="5" rx="2.500" fill="${CR}"/>`:`<circle cx="${x0+j*p+(j<foco?-3:3)}" cy="10" r="2" fill="${CR}" opacity=".34"/>`).join('')}</svg>`};
  const av=pon(e,{x:LD?XT+AN-44:W-(GR?80:66),y:sT+(LD?12:GR?18:10),w:44,h:44,btn:'Tu perfil y ajustes',cls:'pre',z:4,fn:()=>{son('toca');aparece(()=>{atras=()=>aparece(()=>inicio(foco),-1);JUEGO.usuario();modo('juego')})}});caja(av,AMA,22,1);const am=caja(pon(av,{x:0,y:0,w:44,h:44}),'none',22);am.style.overflow='hidden';yokai(am,'Y1',-3,2,50,50);
  // los recuadros: uno de frente y los vecinos asomando, inclinados
  const pista=pon(e,LD?{x:0,y:0,w:CP,h:H,z:2}:{x:0,y:cy-16,w:W,h:ch+32,z:2}),PY=LD?cy:16;pista.classList.remove('mudo');pista.classList.add('pista');if(LD)pista.classList.add('asoma');
  const Q=[],haz=j=>{const n=caja(pon(pista,{x:cx,y:PY,w:cw,h:ch}),'none',22,2);n.cara=tapa(n,O[j],{w:cw,h:ch},cerrado(j)||gana&&j===i);return Q[j]=n};
  const SP=cw+(GR?24:30),LJ=GR?Math.ceil((LD?CX+cw:W/2+cw)/SP):1.9,GI=GR?15:24,VE=GR?LJ:1;let pos=foco,vel=0,meta=foco,g=null,corre=0;
  const coloca=()=>{for(let j=Math.max(0,Math.floor(pos)-VE);j<=Math.min(N-1,Math.ceil(pos)+VE);j++)if(!Q[j])haz(j);Q.forEach((n,j)=>{const x=j-pos,v=Math.abs(x)<LJ;n.style.display=v?'':'none';if(!v)return;const q=Math.max(-1.2,Math.min(1.2,x));n._.dx=x*SP;n._.ry=-q*GI;n.style.zIndex=10-Math.round(Math.abs(x)*4);n.style.transform=`perspective(1000px) translateX(${(x*SP).toFixed(2)}px) rotateY(${(-q*GI).toFixed(2)}deg)${GR?` scale(${(1-.09*Math.min(1,Math.abs(x))-.05*Math.max(0,Math.min(2,Math.abs(x)-1))).toFixed(3)})`:''}`})};
  let t0=0;const paso=t=>{if(!e.isConnected){corre=0;return}const dt=t0?Math.max(0,Math.min(.032,(t-t0)/1000)):.016;t0=t;if(!g?.ya){vel+=((meta-pos)*200-vel*24)*dt;pos+=vel*dt}if(RED()){pos=meta;vel=0}if(!g&&Math.abs(meta-pos)<.0008&&Math.abs(vel)<.004){pos=meta;vel=0;corre=0;coloca();return}coloca();requestAnimationFrame(paso)};
  const anda=()=>{if(corre)return;corre=1;t0=0;requestAnimationFrame(paso)};
  const va=j=>{j=Math.max(0,Math.min(N-1,j));if(j!==foco){son('vuela',0,.35);foco=j;textos()}meta=j;anda()};inicio.va=va;
  pista.onpointerdown=v=>{g={x:v.clientX,p:pos,id:v.pointerId,ux:v.clientX,ut:Date.now(),v:0}};
  pista.onpointermove=v=>{if(!g){if(GR)pista.style.cursor=Math.abs((v.clientX-innerWidth/2)/k+W/2-CX)>cw/2+4||!cerrado(foco)?'pointer':'default';return}const dx=(v.clientX-g.x)/k;if(!g.ya){if(Math.abs(dx)<8)return;g.ya=1;try{pista.setPointerCapture(g.id)}catch(x){}}const n=Date.now();if(n>g.ut){g.v=.6*g.v+.4*((v.clientX-g.ux)/k)/(n-g.ut);g.ux=v.clientX;g.ut=n}let p=g.p-dx/SP;if(p<0)p*=.3;if(p>N-1)p=N-1+(p-N+1)*.3;pos=p;const c=Math.max(0,Math.min(N-1,Math.round(pos)));if(c!==foco&&Math.abs(pos-c)<.42){foco=c;son('toca',0,.4);textos()}anda()};
  pista.onpointerup=pista.onpointercancel=v=>{if(!g)return;const q=g;g=null;if(!q.ya){if(v.type==='pointerup')toco(v);return}if(v.type==='pointercancel'){va(Math.round(q.p));return}vel=-q.v*1000/SP*.6;const b=Math.round(q.p);va(Math.max(b-1,Math.min(b+1,Math.round(pos-q.v*190/SP))))};
  const niega=()=>{son('mal',0,.5);const n=Q[foco],a=bl.aviso;if(a){a.innerHTML=a.fuerte;if(!RED()&&a.animate)a.animate([{transform:'scale(1)'},{transform:'scale(1.05)'},{transform:'scale(1)'}],{duration:340});di('Se abre al terminar '+O[foco-1].t)}if(!RED()&&n.cara.animate)n.cara.animate([0,-7,6,-4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:320})};
  const abre=()=>{son('trazo');const f=foco;TINTE=O[f].bg;crece(()=>cuento(f),inicio.carta)},toco=v=>{const x=(v.clientX-innerWidth/2)/k+W/2-CX;if(Math.abs(x)>cw/2+4)return va(foco+(GR?Math.round(x/SP)||(x>0?1:-1):x>0?1:-1));cerrado(foco)?niega():abre()};
  // debajo: el título, cuánto va, y el botón que sigue derecho con la próxima parte
  const cap=pon(e,{x:0,y:0,w:W,h:H,z:3});let bl;const suave=x=>{if(bl.ot&&!RED()&&x.animate)x.animate([{opacity:0},{opacity:1}],{duration:170,easing:'ease'});return x};const GX=W/2-250,xg=LD?XT+D+12:GR?GX+D+14:22+D+10,wg=LD?AN-2*D-24:W-2*xg,xD=LD?XT:GR?GX:22,xD2=LD?XT+AN-D:W-xD-D;
  const textos=()=>{const ot=!!bl;bl?.remove();bl=pon(cap,{x:0,y:0,w:W,h:H});bl.ot=ot;puntos();const o=O[foco],fin=o.mx>=o.n,ce=cerrado(foco),L=GR&&!LD||o.t.length<19?[o.t]:parejo(o.t,18),z=LD?cabe(L,31,18):GR?34:cabe(L,26,19);if(LD)ys=yb-(yb-sT-60-z*L.length*1.14-40)/2-40;suave(letras(bl,LD?{x:XT-4,y:ys-4-z*L.length*1.14,w:AN+20}:GR?{x:0,y:yt+50-z*1.14,w:W}:{x:24,y:yt+60-z*L.length*1.14,w:342},L.map(t=>[t,z,{po:1,...(GR&&!LD?{}:{a:'start'}),c:CR,i:1.14}])));
    const s=ce?'Se abre al terminar el anterior':fin?o.le?'Cuento completo':'Falta leerlo entero':o.mx?`${o.mx} de ${o.n} partes hechas`:`${o.n} partes`;const an=[...s].reduce((q,x)=>q+(' il1'.includes(x)?4.500:'rtfj'.includes(x)?6.200:9),0);const su=pon(bl,{x:LD?XT-4:GR?(W-an-(ce?8:26))/2:20,y:ys-1,w:ce?300:an+34,h:44,...(ce?{}:{btn:s+'. Ver las partes',cls:'pre',fn:abre})},tx(s,4,26,16,{a:'start',c:AR})+(ce?'':galon(an+15,21,AR)));suave(su);if(ce){bl.aviso=su;su.fuerte=`<svg viewBox="0 0 300 44" aria-hidden="true">${tx(s,4,26,16,{a:'start',c:CR,w:900})}</svg>`}
    const a=O[ac],t=ce?'Ir a mi cuento':fin?'Leer el cuento':o.mx||o.b?'Seguir':'Empezar',f=()=>{son('toca');if(ce)return va(ac);if(fin)return aparece(()=>{atras=()=>aparece(()=>inicio(foco),-1);JUEGO.lee(o.h,()=>atras());modo('juego')});atras=()=>vuelve_();TINTE=o.bg;crece(()=>JUEGO.seguir(o.h),{x:xg,y:yb,w:wg,h:D,r:29})},q=ce?a:o,j=Math.min(q.mx,q.n-1);
    const b=caja(pon(bl,{x:xg,y:yb,w:wg,h:D,btn:t+(ce||fin?'':': '+o.parte),cls:'pre',fn:f},tx(t,wg/2+(ce||fin?20:10),D/2+6.500,ce||fin?17.500:18.500,{c:NO,w:900})+(ce||fin?'':`<path d="M${wg-34},${D/2}h13m-6-6l6,6l-6,6" fill="none" stroke="${NO}" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>`)),CR,D/2,1);b.dataset.sigue=1;escenaDe(b,q,j,{x:9,y:9,w:40,h:40},20);di(o.t+'. '+s)};
  // repaso: frases de todos los cuentos, hasta donde llegaste
  const rep=JUEGO.hayRepaso();if(rep)redondo(cap,{x:xD,y:yb,d:D,t:'Repaso',ic:IC.repaso,fn:()=>{const c={x:xD+D/2,y:yb+D/2};atras=()=>encoge(()=>inicio(foco),c);crece(()=>{JUEGO.repaso();modo('juego')},c)}});
  redondo(cap,{x:xD2,y:yb,d:D,t:'Diario',ic:IC.diario,fn:()=>hoja('diario')});
  [...(rep?[['Repaso',xD]]:[]),['Diario',xD2]].forEach(([t,x])=>pon(cap,{x:x-10,y:yb+D+2,w:D+20,h:20},tx(t,D/2+10,15,14,{c:CR,w:900})));
  coloca();textos();
  if(gana){const luz=()=>{const c=Q[i]?.cara;if(!e.isConnected||!c?.gris)return;gana=0;conColor(c);son('brillo');son('premio',.2,.6)};if(RED())luz();else espera(500).then(()=>{if(!e.isConnected)return;if(foco===i-1)va(i);return espera(560)}).then(luz)}
  if(entra)[[pista,{a:0,dy:60},100],[cap,{a:0,dy:24},340]].forEach(([n,q,t])=>{Object.assign(n._,q);pinta(n);mueve(n,{dy:0,a:1},520,'cubic-bezier(.2,1.1,.3,1)',t)});
  let ru=0,rt=0;e.va=d=>va(foco+d);e.onwheel=v=>{if(!GR)return;const t=Date.now();if(t-rt>220)ru=0;ru+=Math.abs(v.deltaX)>Math.abs(v.deltaY)?v.deltaX:v.deltaY;if(Math.abs(ru)>40&&t-rt>220){va(foco+(ru>0?1:-1));ru=0;rt=t}};
  e.tabIndex=-1;e.onkeydown=v=>{if(GR)return;if(v.key==='ArrowRight')va(foco+1);if(v.key==='ArrowLeft')va(foco-1)}}
const vuelve_=()=>{TINTE=LISTA()[foco].bg;return encoge(()=>inicio(foco),inicio.carta)};

// ---------- El cuento por dentro: sus partes, colgadas como escenas ----------
function cuento(i){const LD=GR==='costado',{e}=escena(()=>cuento(i)),O=LISTA(),o=O[i],antes=cuento.v?.i===i&&cuento.v.mx===o.mx&&cuento.v.g===GR?cuento.v.y:-1,ac=ACT(),F=o.fg;NOCHE=0;fondoDe(e,o.bg);foco=i;partida=O[ac].mx<O[ac].n?ac:-1;atras=()=>cuento(i);const r=document.createElement('div');r.className='rueda';r._rueda=1;e.append(r);let y=sT+(LD?78:GR?96:84),ys=0;
  // en grande, dos filas (computadora) o de a tres (tableta); el tamaño sale del lugar que hay
  const NC=GR==='ancha'?(o.n<5?o.n:Math.ceil(o.n/2)):LD?(o.n<5?o.n:Math.min(4,Math.ceil(o.n/2))):GR?3:0,NF=NC?Math.ceil(o.n/NC):0,GA=GR==='ancha'?30:20,PW=GR==='ancha'?Math.min(((H-y-108)/NF-70)/1.03,(W-420-(NC-1)*GA)/NC,250):LD?Math.min(150,(W-sL-sR-60-(NC-1)*GA)/NC):GR?(W-64-2*GA)/3:0;if(GR==='ancha')y+=Math.max(0,(H-y-108-NF*(PW*1.03+68))/2);const Y0=y;
  const L=[];if(GR)for(let j=0;j<o.n;j+=NC)L.push(Array.from({length:Math.min(NC,o.n-j)},(_,q)=>j+q));else for(let j=0,g=1;j<o.n;g=!g){if(g||o.n-j===1){L.push([j]);j++}else{L.push([j,j+1]);j+=2}}
  L.forEach(f=>{const g=!GR&&f.length===1,w=GR?PW:g?252:163,h=Math.round(w*1.03),R=f.map(j=>parejo(o.partes[j].t,g?30:19)),alto=Math.max(...f.map((j,n)=>R[n].length*19+(j===o.mx&&o.ab?18:0)));f.forEach((j,n)=>{const q=o.partes[j],hecha=j<o.mx,ya=j===o.mx&&o.ab,x=GR?ME-(f.length*w+(f.length-1)*GA)/2+n*(w+GA):g?(W-w)/2:24+n*179,y0=y,b=pon(r,{x,y,w,h:h+10+alto,btn:q.t+(hecha?', hecha':ya?', sigue aquí':', cerrada'),cls:'pre',fn:()=>{if(hecha){son('toca');otraVez(i,j)}else if(ya){son('trazo');const c={x,y:y0-(r.scrollTop||0),w,h,r:24};atras=()=>encoge(()=>cuento(i),c);crece(()=>JUEGO.seguir(o.h),c)}else{son('mal',0,.5);pie(1);di('Se abre al terminar '+o.partes[j-1].t);clearTimeout(b.tm);b.tm=setTimeout(()=>pie(0),2200);if(!RED()&&b.animate)b.animate([0,-6,5,-3,0].map(x=>({translate:x+'px'})),{duration:300})}}});
      if(ya)caja(pon(b,{x:-4,y:-4,w:w+8,h:h+8}),NO,28);caja(pon(b,{x:0,y:0,w,h}),'#FFFFFF',24,ya?0:1);escenaDe(b,o,j,{x:5,y:5,w:w-10,h:h-10},19,!hecha);
      const T=pon(b,{x:0,y:h+4,w,h:alto+6}),pie=av=>{const l=av?['Primero, la anterior']:R[n],c=l.length;T.innerHTML=`<svg viewBox="0 0 ${w} ${alto+6}" aria-hidden="true">${l.map((t,q)=>tx(t,w/2,19+q*19,cabe([t],16.500,g?30:20),{c:F,w:900})).join('')}${ya&&!av?tx('Sigue aquí',w/2,18+c*19,14,{c:F}):''}</svg>`};pie(0);if(ya)ys=y+h+alto});y+=h+alto+(GR?30:34)});
  // y después, el cuento que viene
  // con algo ya jugado, el muro de este cuento, solo con lo suyo
  const YB=GR==='ancha'?H-104-sB:y+4,XL=GR&&o.le?ME-206:ME-98;if(GR==='ancha')y=YB-4;
  if(o.mx){const yl=y+4;caja(pon(r,{x:XL,y:y+4,w:196,h:52,btn:'Jugar libre',cls:'pre',fn:()=>{son('toca');const c={x:XL,y:yl-r.scrollTop,w:196,h:52,r:26};atras=()=>encoge(()=>cuento(i),c);crece(()=>{JUEGO.libre(o.h);modo('juego')},c)}},tx('Jugar libre',98,32.500,17.500,{c:NO,w:900})),CR,26,1);y+=78}
  // cuento terminado: cuánto sabes de él, y jugarlo otra vez entero
  if(o.le){if(GR)y-=78;else y-=4;letras(r,{x:ME-W/2,y:GR?y+66:y,w:W},[[`Tu nivel en este cuento: ${o.nv} %`,15,{c:F,w:900}]]);y+=GR?4:28;const yl=y,w=o.vu===undefined?216:282,x=GR?ME+6:(W-w)/2;caja(pon(r,{x,y,w,h:52,btn:o.vu===undefined?'Volver a jugarlo':'Seguir la vuelta',cls:'pre',fn:()=>{son('toca');const c={x,y:yl-r.scrollTop,w,h:52,r:26};atras=()=>encoge(()=>cuento(i),c);crece(()=>{JUEGO.vuelta(o.h);modo('juego')},c)}},tx(o.vu===undefined?'Volver a jugarlo':`Seguir jugándolo: parte ${o.vu+1} de ${o.n}`,w/2,32.500,o.vu===undefined?17.500:16,{c:CR,w:900})),NO,26,1);y+=78}
  // con ?todo, el cuento se puede jugar como recién llegado
  if(TODO){const yl=GR==='ancha'?YB+8:GR?y+6:y-10;enlace(r,'Jugar desde el principio',yl,()=>{atras=()=>encoge(()=>cuento(i),{x:W/2,y:H/2});crece(()=>JUEGO.desdeCero(o.h),{x:W/2,y:H/2})},{x:GR==='ancha'?W/2-460:GR?ME-120:75,w:240,c:F});y+=52}
  const hueco=(W-NC*PW-(NC-1)*GA)/2;
  if(O[i+1]&&GR==='ancha'&&hueco>176){const p=O[i+1],ce=!p.ab,w=Math.min(132,hueco-70),h=w/.664,x=W-hueco/2-w/2+8,l=parejo(p.t,15),yy=(H-h-60)/2;letras(r,{x:x-40,y:yy-30,w:w+80},[['Siguiente cuento',14,{c:F}]]);const b=pon(r,{x,y:yy,w,h,r:-2,btn:p.t+(ce?', cerrado':''),cls:'pre',fn:()=>{son('toca');aparece(()=>inicio(i+1),-1)}});caja(b,'none',16,2);const c=tapa(b,p,{w,h},ce);c.caja.r=16;c.style.borderRadius='16px';letras(r,{x:x-40,y:yy+h+12,w:w+80},l.map(t=>[t,16,{po:1,c:F,i:1.18}]))}
  else if(O[i+1]){const p=O[i+1],ce=!p.ab,w=150,h=w/.664;letras(r,{x:ME-W/2,y:y+14,w:W},[['Siguiente cuento',15,{c:F}]]);y+=52;const b=pon(r,{x:ME-w/2,y,w,h,r:-2,btn:p.t+(ce?', cerrado':''),cls:'pre',fn:()=>{son('toca');aparece(()=>inicio(i+1),-1)}});caja(b,'none',18,2);const c=tapa(b,p,{w,h},ce);c.caja.r=18;c.style.borderRadius='18px';y+=h+16;const l=parejo(p.t,18);letras(r,{x:ME-W/2,y,w:W},l.map(t=>[t,21,{po:1,c:F,i:1.16}]));y+=l.length*25}
  if(GR==='ancha'&&(hueco>176||!O[i+1]))y=H-12;else y+=sB+34;pon(r,{x:0,y,w:10,h:10});r.dataset.h=y+10;r.scrollTop=antes>=0?antes:ys>H-40?ys-H+90:0;r.onscroll=()=>{cuento.v={i,mx:o.mx,g:GR,y:r.scrollTop}};cuento.v={i,mx:o.mx,g:GR,y:r.scrollTop};
  redondo(e,{x:LD?Math.max(sL,14)+6:GR?32:20,y:sT+(LD?12:GR?20:14),d:48,ic:IC.vuelve,t:'Volver al inicio',fn:()=>vuelve_()}).style.zIndex=5;const z=cabe([o.t],16.500,30),wt=o.t.length*z*.5+38;caja(pon(e,{x:Math.max(80,ME-wt/2),y:sT+(LD?12:GR?20:14),w:wt,h:48,z:5},tx(o.t,wt/2,29.500,z,{c:NO,w:900})),CR,24,1);di(o.t)}
// una parte ya hecha: jugarla otra vez o leer su párrafo, como en la web
function otraVez(i,j){const o=LISTA()[i],q=o.partes[j],h=266+sB,PA=GR?440:W,v=pon(esc,{x:0,y:0,w:W,h:H,z:60,a:0,btn:'Cerrar',fn:()=>cierra()});caja(v,'rgba(23,19,15,.42)',0);mueve(v,{a:1},220);const p=pon(esc,{x:ME-PA/2,y:H-h,w:PA,h:h+30,z:61,dy:h+30});p.classList.remove('mudo');caja(p,CR,30,2);
  const cierra=()=>{mueve(v,{a:0},200).then(()=>v.remove());mueve(p,{dy:h+30},240,CAE).then(()=>p.remove())},L=cabe([q.t],26,20);letras(p,{x:0,y:24,w:PA},[[q.t,L,{po:1,c:NO}]]);
  const b=(t,y,f,c,fg)=>caja(pon(p,{x:(PA-342)/2,y,w:342,h:58,btn:t,cls:'pre',fn:()=>{son('toca');f()}},tx(t,171,36,18.500,{c:fg,w:900})),c,29);b('Leer su párrafo',74,()=>{cierra();aparece(()=>{atras=()=>aparece(()=>cuento(i),-1);JUEGO.parrafo(o.h,j,()=>atras());modo('juego')})},NO,CR);b('Volver a jugarla',142,()=>{cierra();atras=()=>encoge(()=>cuento(i),{x:W/2,y:H/2});i||j?crece(()=>JUEGO.repite(o.h,j),{x:W/2,y:H-sB-95}):muro()},'#F0E2BF',NO);
  pon(p,{x:(PA-200)/2,y:208,w:200,h:44,btn:'Cerrar',fn:cierra},tx('Cerrar',100,27,16,{c:NO}));mueve(p,{dy:0},380,'cubic-bezier(.2,1.08,.3,1)');son('vuela',0,.4)}

// ---------- Pantallas del juego real ----------
// juego: a pantalla entera, con una sola salida; hoja: el diario o el perfil suben sobre el inicio
const velo=document.createElement('div');velo.id='velo';document.body.append(velo);velo.onclick=()=>cierraHoja();
let atras=()=>vuelve_(),enHoja=false;
function modo(m){if(!JU)return;const j=m!=='solo';JU.className='jg'+(j?m==='hoja'?' enHoja':'':' fuera');velo.className=m==='hoja'?'si':'';enHoja=m==='hoja';if(m==='hoja')return;st.classList.toggle('paso',j);if(!j)return;++run;if(esc&&!esc.queda)esc.remove();esc=null;actual=()=>{}}
function hoja(q){escudo()();JUEGO[q]();modo('hoja');son('vuela',0,.5);JU.style.transform='';if(!RED()&&JU.animate)JU.animate([{transform:'translateY(104%)'},{transform:'translateY(0)'}],{duration:480,easing:'cubic-bezier(.2,1.08,.3,1)'})}
async function cierraHoja(desde=0){if(!enHoja)return;enHoja=false;velo.className='';son('baja',0,.4);if(!RED()&&JU.animate)await JU.animate([{transform:`translateY(${desde}px)`},{transform:'translateY(106%)'}],{duration:260,easing:'cubic-bezier(.5,0,.8,.5)'}).finished.catch(()=>{});JU.style.transform='';if(!JU.classList.contains('enHoja'))return;JUEGO.limpia();modo('solo')}
// la hoja también baja con el dedo, desde arriba
{let g=null;JU?.addEventListener('pointerdown',v=>{if(!enHoja)return;const r=JU.getBoundingClientRect();if(v.clientY-r.top<74&&!v.target.closest('button'))g={y:v.clientY}});addEventListener('pointermove',v=>{if(g)JU.style.transform=`translateY(${Math.max(0,v.clientY-g.y)/ZJ}px)`},{passive:true});const f=v=>{if(!g)return;const d=v.clientY-g.y;g=null;if(d>90)cierraHoja(d);else{JU.style.transition='transform .3s cubic-bezier(.2,1.1,.3,1)';JU.style.transform='';setTimeout(()=>JU.style.transition='',320)}};addEventListener('pointerup',f);addEventListener('pointercancel',f)}
function salir(){if(enHoja)return cierraHoja();son('baja',0,.5);const h=S.h,O=LISTA(),j=O.findIndex(o=>o.h===h),a=ACT();if(j===partida&&O[j].mx>=O[j].n){const g=a>partida;partida=-1;return aparece(()=>inicio(g?a:j,{gana:g}))}atras()}

// ---------- Transiciones ----------
// lo que se ve ahora, aparte, para animarlo mientras lo nuevo queda debajo o encima
function saca(){if(!JU.classList.contains('fuera')&&!enHoja){const v=JU.cloneNode(true);v.removeAttribute('id');v.classList.add('copia');v.inert=true;const q='.pan>main,.cu,.lee article',A=JU.querySelectorAll(q),B=v.querySelectorAll(q);document.body.append(v);A.forEach((x,i)=>{if(B[i])B[i].scrollTop=x.scrollTop});return v}
  const v=esc;esc=null;if(v){v.queda=1;v.style.pointerEvents='none';v.classList.add('vieja')}return v}
const nueva=()=>JU.classList.contains('fuera')?esc:JU;
const recorte=(el,c)=>{const j=el===JU||el.classList.contains('jg'),z=j&&!GR?k:1,ox=j&&!GR?(innerWidth-W*k)/2:0,oy=j&&!GR?Math.max(0,(innerHeight-H*k)/2):0,w=j&&!GR?innerWidth:W,h=j&&!GR?innerHeight:H;if(!c.w)return[`circle(${28*z}px at ${ox+c.x*z}px ${oy+c.y*z}px)`,`circle(${Math.hypot(w,h)}px at ${ox+c.x*z}px ${oy+c.y*z}px)`];return[`inset(${oy+c.y*z}px ${w-(ox+(c.x+c.w)*z)}px ${h-(oy+(c.y+c.h)*z)}px ${ox+c.x*z}px round ${(c.r||18)*z}px)`,'inset(0px 0px 0px 0px round 0px)']};
// mientras una pantalla cambia, los toques no llegan a la que viene
const escudo=()=>{const d=document.createElement('div');d.className='escudo';document.body.append(d);const t=performance.now();return()=>setTimeout(()=>d.remove(),Math.max(60,DOBLE-(performance.now()-t)))};
// el juego aparece ya con su color, sin pasar por el anterior
const hace=f=>{JU.classList.add('ya');f();setTimeout(()=>JU.classList.remove('ya'),90)};
// entre el inicio y un cuento, su color tiñe el negro que rodea a la tapa: al entrar se enciende y al volver se recoge
let TINTE='';
const tine=(v,a,b,ms,curva)=>{const t=v?.tinte,c=TINTE;TINTE='';if(!t||!c||RED()||!t.animate)return;caja(t,c,0);t.animate([{opacity:a},{opacity:b}],{duration:ms,easing:curva,fill:'forwards'})};
// la tarjeta, o el botón, crece hasta ser la pantalla
async function crece(f,c){const libre=escudo();try{await crece_(f,c||inicio.carta)}finally{libre()}}
async function crece_(f,c){const v=saca();tine(v,0,.5,460,'cubic-bezier(.3,0,.3,1)');hace(f);const n=nueva();if(!v||!n)return v?.remove();if(RED()||!n.animate){v.remove();return}if(n===JU)JU.style.zIndex=3;else n.style.zIndex=50;const[a,b]=recorte(n,c);const D={duration:c.w?460:520,easing:'cubic-bezier(.5,.02,.15,1)'};n.animate([{opacity:0},{opacity:1}],{duration:130,easing:'linear'});await n.animate([{clipPath:a},{clipPath:b}],D).finished.catch(()=>{});v.remove();if(n===JU)JU.style.zIndex='';else n.style.zIndex=1}
// y al salir vuelve a su lugar
async function encoge(f,c){const libre=escudo();try{await encoge_(f,c)}finally{libre()}}
async function encoge_(f,c){const v=saca();hace(f);tine(esc,.5,0,620,'cubic-bezier(.4,0,.6,1)');c=c||inicio.carta;if(!v)return;if(RED()||!v.animate){v.remove();return}v.style.zIndex=50;const[a,b]=recorte(v,c);await v.animate([{clipPath:b,opacity:1},{clipPath:a,opacity:1,offset:.82},{clipPath:a,opacity:0}],{duration:460,easing:'cubic-bezier(.45,.05,.2,1)'}).finished.catch(()=>{});v.remove()}
// un paso corto entre pantallas lisas
async function aparece(f,dir=1){const libre=escudo();try{await aparece_(f,dir)}finally{libre()}}
async function aparece_(f,dir){const v=saca();hace(f);const n=nueva();if(!v)return;if(RED()||!v.animate||!n){v.remove();return}v.style.zIndex=n===JU?50:0;if(n===JU){await v.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease'}).finished.catch(()=>{});v.remove();return}await n.animate([{opacity:0,transform:`translateX(${26*dir}px)`},{opacity:1,transform:'none'}],{duration:300,easing:SAL}).finished.catch(()=>{});v.remove()}

// El juego pasa al frente. Si se llega al muro desde el diario, al salir se vuelve al inicio
const juego=muro=>{if(enHoja){if(muro){const c={x:W/2,y:H/2};atras=()=>encoge(()=>inicio(foco),c)}esc?.remove();esc=null}modo('juego')};
// La primera vez: Sensei se presenta y te lleva al primer cuento, que se juega como todos
const comienzo=()=>{S.k='木';if(!S.kana)S.kana='トモダチ';S.nv??=0;save();JUEGO.seguir('arbol')};

mide();
const abre=()=>Promise.race([Promise.all(['Kanju','あるいるねるくるねこがき木火水雪犬写店皿服図本声週'].map(t=>document.fonts?.load('40px "Potta One"',t))).catch(()=>{}),espera(1600)]).then(portada);
return{abre,salir,juego,ofrece};
})();

