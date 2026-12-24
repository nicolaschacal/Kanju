// ================= La casa: portada, comienzo, inicio y partes =================
// Dos piezas. JUEGO es lo que la casa le pide al juego; CASA es todo lo que se ve fuera de una partida.
const JUEGO=(()=>{
  // el escenario queda vacío y nada de lo anterior sigue hablando
  const limpia=()=>{++run;JU.querySelectorAll('.pan,.hoja,.sheet,.lay,.drag,.fly').forEach(e=>e.remove());top_.innerHTML=stage.innerHTML=foot.innerHTML='';try{speechSynthesis.cancel()}catch(e){}};
  const abre=(h,l='')=>{limpia();if(h&&h!==S.h)pon(h);LIBRE=l};
  return{limpia,
    // «Seguir» en un cuento: donde quedó. Si su protagonista ya estaba pintado, primero se saludan
    seguir(h){abre(h);if(S.p<S.mx){S.p=S.mx;[S.b,S.fb]=S.bk||[0,0];S.bk=null}if(CU.ya&&S.aw.includes(S.k)&&!S.mx&&!S.vi.includes('hola'))return saluda();jugar()},
    repaso(){abre('','todo');MI=null;home()},
    libre(h){abre(h,h);MI=null;home()},
    diario(){abre('','todo');diario()},
    usuario(){abre('','todo');usuario()},
    lee(h,luego){abre(h);lector([...CU.pts.keys()],luego,{sig:'Listo'})},
    parrafo(h,p,luego){abre(h);lector([p],luego,{sig:'Listo'})},
    repite(h,p){abre(h);repetir(p)},
    desdeCero(h){abre(h);desdeCero()},
    // El comienzo terminado deja lo mismo que dejaba la parte 1. A quien ya tenía avance no le quita nada
    empieza(){if(S.h!=='arbol')pon('arbol');S.k='木';if(!S.kana)S.kana='トモダチ';if(S.nv===undefined)S.nv=0;
      ['木','ある','いる','ねる'].forEach(w=>{if(!S.w.includes(w))S.w.push(w);S.u[w]=Math.max(S.u[w]||0,w==='木'?3:1)});['ある','いる','ねる'].forEach(v=>S.ph[key({v,s:'木'})]??=['木','が',v]);
      if(S.mx<1)Object.assign(S,{mx:1,p:1,b:0,fb:0,bk:null});S.done=1;HAND=[];FR=[];MI=null;save()},
    // Dónde sigue: el cuento que tienes entre manos o, si ya está completo, el primero sin terminar
    actual(){const h=lista(S.h)?ORDEN.find(h=>!lista(h)):S.h,i=ORDEN.indexOf(h);return i<0?ORDEN.length-1:i},
    lista:()=>ORDEN.map(h=>{const C=CUENTOS[h],m=prog(h),d=KJ[C.k];return{h,t:C.t,n:C.pts.length,mx:m,ab:abierta(h),pago:debe(h)&&abierta(h),bg:d.bg,fg:d.fg,tierra:C.tierra,kgc:C.kgc,kg:C.kg(m),parte:C.pts[m]?.t,b:h===S.h?S.b:S.hs[h]?.b|0,partes:C.pts.map((p,i)=>({t:p.t,sk:C.sk[i],ar:C.ar[i]}))}}),
    hayRepaso,
    // Quién sale en la tapa, y dónde, según lo que ya jugaste
    tapa(h){const f=document.createElement('div');CUENTOS[h].fig(f,prog(h));return[...f.children].map(i=>i.tapa)},
    arte(k){const e=document.createElement('i'),s=mount(e,k,BRD[k]||17);return{vb:s.getAttribute('viewBox'),html:s.innerHTML}}};
})();

const CASA=(()=>{
// Todo se coloca en una hoja de 390 de ancho y H de alto, que se escala a la pantalla.
const NO='#17130F',SU='#2B231C',CR='#FFF8E6',AP='#B9AD98',KI='#9CC744',PARP='#5E9A3C',ROJO='#D43C2A',W=390;
const SAL='cubic-bezier(.16,1,.3,1)',CAE='cubic-bezier(.7,0,.84,0)',PEGA='cubic-bezier(.3,0,.2,1)',REB='cubic-bezier(.2,1.25,.4,1)';
const COL={ある:'#8A6A3A',いる:'#6B5AA8',ねる:'#4A4FA3',くる:'#3E7C74',ねこ:'#5B5066'},ROM={ある:'aru',いる:'iru',ねる:'neru',くる:'kuru',ねこ:'neko',が:'ga'};
const st=document.getElementById('st'),voz=document.getElementById('dice'),RED=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const espera=ms=>new Promise(r=>setTimeout(r,ms));
// un toque repetido sin querer no cuenta dos veces
let DOBLE=420;
let H=844,k=1,sT=0,sB=0,run=0,esc,actual=null,ultW=0,ultH=0;

function mide(){const g=getComputedStyle(document.getElementById('seg'));sT=parseFloat(g.paddingTop)||0;sB=parseFloat(g.paddingBottom)||0;
  const w=innerWidth||W,h=innerHeight||844;ultW=w;ultH=h;k=Math.min(w/W,h/600,w>500?h/760:9);H=Math.min(h/k,920);sT/=k;sB/=k;
  st.style.width=W+'px';st.style.height=H+'px';st.style.transform=`translate(${(-W*k/2).toFixed(1)}px,${Math.max(0,(h-H*k)/2).toFixed(1)}px) scale(${k})`}
addEventListener('resize',()=>{if(document.activeElement?.tagName==='INPUT')return;if(Math.abs(innerWidth-ultW)>2||Math.abs(innerHeight-ultH)>40){mide();actual?.()}});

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
  const v=pon(st,{x:0,y:0,w:W,h,z:40});v.style.overflow='hidden';const b=h/2-34,q=`Q195,${h/2+58} -20,${b}`,arr=pon(v,{x:0,y:0,w:W,h,dy:-h/2-90},`<path d="M-20,-120H410V${b}${q}Z" fill="${c}" stroke="${NO}" stroke-width="16"/>`),aba=pon(v,{x:0,y:0,w:W,h,dy:h/2+60},`<path d="M-20,${h+120}H410V${b}${q}Z" fill="${c}" stroke="${NO}" stroke-width="16"/>`);
  await Promise.all([mueve(arr,{dy:0},180,CAE),mueve(aba,{dy:0},180,CAE)]);cambia();await espera(negro);
  mueve(arr,{dy:-h/2-90},420,SAL);mueve(aba,{dy:h/2+60},420,SAL).then(()=>v.remove());await espera(160)}
const suelo=c=>document.documentElement.style.setProperty('--sue',c);
function escena(f){JUEGO.limpia();modo('solo');suelo(NO);actual=f;const id=++run;esc?.remove();esc=document.createElement('div');esc.style.cssText='position:absolute;inset:0;z-index:1';st.append(esc);
  const viva=async p=>{const r=await p;return id===run?r:new Promise(()=>{})};return{e:esc,viva,sigue:()=>id===run}}

// ---------- Stickers ----------
const ancho=w=>w==='が'?50:w.length*28+44;
const cara=(w,sub)=>{const a=ancho(w);if(w==='が')return`<rect y="6" width="50" height="58" rx="15" fill="#17130F" opacity=".22"/><rect y="3" width="50" height="58" rx="15" fill="${CR}"/>`+tx('が',25,35,25,{c:NO,po:1})+tx('ga',25,52,12.5,{c:'#5E5145'});return`<rect y="4" width="${a}" height="64" rx="18" fill="#17130F" opacity=".22"/><rect width="${a}" height="64" rx="18" fill="#fff"/><rect x="5" y="5" width="${a-10}" height="54" rx="13" fill="${COL[w]}"/>`+(sub?tx(w,a/2,35,27,{po:1})+tx(ROM[w],a/2,52,13):tx(w,a/2,42,28,{po:1}))};
const sticker=(p,w,x,y,q={})=>{const e=pon(p,{x:x-ancho(w)/2,y,w:ancho(w),h:64,cls:'stm',btn:`${w}, ${ROM[w]}`,r:-2,...q},cara(w,1));e.w=w;return e};
// La frase: piezas pegadas y huecos
function frase(p,y,L){const an=t=>t==='木'?66:t==='が'?50:t[0]==='_'?ancho(t.slice(1)):ancho(t),G=10,tot=L.reduce((s,t)=>s+an(t),0)+G*(L.length-1);let x=(W-tot)/2;const H_=[];
  L.forEach(t=>{const w=an(t);if(t==='木'){const e=pon(p,{x,y:y-8,w,h:82});e.ki=pon(e,{x:0,y:0,w,h:66});ki(e.ki,'cosa');pon(e,{x:14,y:62,w:38,h:22},`<rect width="38" height="22" rx="8" fill="${CR}"/>`+tx('き',19,16.500,15,{c:NO}));H_.ki=e.ki}
    else if(t==='が')pon(p,{x,y:y+3,w,h:58,r:1.5},`<rect y="3" width="50" height="58" rx="15" fill="#17130F" opacity=".22"/><rect width="50" height="58" rx="15" fill="${CR}"/>`+tx('が',25,32,25,{c:NO,po:1})+tx('ga',25,49,12.5,{c:'#5E5145'}));
    else if(t[0]==='_'){const e=pon(p,{x,y,w,h:64},`<rect x="1" y="1" width="${w-2}" height="62" rx="18" fill="${CR}" opacity=".45"/><rect class="late" x="1.500" y="1.500" width="${w-3}" height="61" rx="17.500" fill="none" stroke="${NO}" stroke-width="2" stroke-dasharray="7 7"/>`);H_.push({e,w:t.slice(1),cx:x+w/2,cy:y+32})}
    else pon(p,{x,y,w,h:64,r:-2},cara(t,1));x+=w+G});return H_}
// Arrastrar o tocar. Resuelve cuando un sticker queda pegado en un hueco que lo acepta.
function pegar(S,huecos,vale=()=>true,mal){return new Promise(res=>{let listo=0;
  const suelta=async(e,h)=>{if(listo||e.pegado)return;if(!h||!vale(e.w,h)){son(h?'mal':'despega');if(h)mal?.();await mueve(e,{dx:0,dy:0,s:1,r:-2},280,REB);return}
    listo=1;e.pegado=1;S.forEach(x=>{x.onpointerdown=x.onclick=null});const cx=e.o.x+e.o.w/2,cy=e.o.y+32;son('vuela',0,.5);await mueve(e,{dx:h.cx-cx,dy:h.cy-cy,s:1.06,r:-3},160,PEGA);son(Math.random()<.5?'pega':'pega2');h.lleno=e.w;mueve(e,{s:1},120,PEGA);try{navigator.vibrate?.(10)}catch(x){}res({w:e.w,e,h})};
  const libre=e=>huecos.find(h=>!h.fijo&&vale(e.w,h))||huecos.find(h=>!h.fijo);
  S.forEach(e=>{let g=null,ya=0;e.onpointerdown=v=>{if(listo||e.pegado)return;g=[v.clientX,v.clientY];ya=0;e.style.zIndex=20;try{e.setPointerCapture(v.pointerId)}catch(x){}};
    e.onpointermove=v=>{if(!g)return;const dx=(v.clientX-g[0])/k,dy=(v.clientY-g[1])/k;if(!ya&&Math.hypot(dx,dy)<8)return;ya=1;Object.assign(e._,{dx,dy,s:1.06});pinta(e)};
    e.onpointerup=e.onpointercancel=()=>{if(!g)return;g=null;if(!ya)return;const cx=e.o.x+e.o.w/2+e._.dx,cy=e.o.y+32+e._.dy,h=huecos.filter(h=>!h.fijo).map(h=>[Math.hypot(h.cx-cx,h.cy-cy),h]).sort((a,b)=>a[0]-b[0])[0];suelta(e,h&&h[0]<95?h[1]:null)};
    e.onclick=()=>{if(ya){ya=0;return}suelta(e,libre(e))}})})}
const entran=S=>S.forEach((e,i)=>{Object.assign(e._,{dy:150,r:12,a:0});mueve(e,{dy:0,r:i%2?2:-2,a:1},420,SAL,i*70);setTimeout(()=>son('vuela',0,.6),i*70)});
const medidas=()=>{const base=H-sB-22,ban=base-66,lin=ban-96;return{base,ban,lin,cap:lin-96,arr:sT+54}};
// El árbol de la escena, parado justo encima del texto
function arbol(p,et,{cap}=medidas()){const alto=Math.min(cap-sT-34,372),an=alto*352/346;const e=pon(p,{x:(W-an)/2,y:cap-alto-4,w:an,h:alto,og:'50% 100%'});ki(e,et);return e}

// ---------- 1. Portada ----------
const OJOS=[[14,16,'#9CC744',.3,-9],[58,30,'#F2542D',.42,9],[24,49,'#58B7E8',.72,-7]].map(([x,y,c,l,t])=>({x,y,c,h:eye(0,0,30,30,0,4,{lid:l,tilt:t,c,cut:-140})}));
function portada(){const{e,viva}=escena(portada),nuevo=!(S.k&&(S.done||S.mx));portada.link=null;const O=OJOS.map((o,i)=>{const n=pon(e,{x:o.x/100*W,y:sT+(H-sT)*o.y/100*.98,w:101,h:101});n.innerHTML=`<svg class="cr mira pes" viewBox="-40 -40 80 80" aria-hidden="true">${unico(o.h)}</svg>`;const s=n.firstChild;s.style.animationDelay=-i*1.7+'s';s.querySelectorAll('.bl').forEach(b=>b.style.animationDelay=-i*1.7+'s');n._.a=0;pinta(n);mueve(n,{a:1},260,SAL,350+i*420);return n});
  const t=pon(e,{x:0,y:H-sB-212,w:W,h:90,a:0},tx('Kanju',W/2,68,74,{po:1}));mueve(t,{a:1},700,SAL,1500);
  const p=pon(e,{x:0,y:H-sB-62,w:W,h:30,a:0},`<g class="late" style="animation-duration:3s">${tx('Toca la oscuridad',W/2,20,17,{c:CR})}</g>`);mueve(p,{a:1},500,SAL,1900);di('Kanju. Toca la oscuridad.');
  pon(e,{x:0,y:0,w:W,h:H,btn:'Toca la oscuridad',fn:async v=>{v.currentTarget.remove();son('trazo');son('bien',.1,.5);fuera(p);fuera(t,300);if(portada.link)fuera(portada.link);if(!nuevo){await viva(espera(200));return parpadeo(()=>inicio(ACT(),{entra:1}))}await viva(espera(260));
    O.slice(1).forEach((n,i)=>{const s=n.firstChild;s.classList.remove('pes');setTimeout(()=>{parpado(s,1);son('toca');mueve(n,{a:0},200,PEGA,260)},i*160)});await viva(espera(520));
    const g=O[0],s=g.firstChild;s.classList.remove('pes');await viva(mueve(g,{dx:W/2-g.o.x-50.500,dy:H*.4-g.o.y-50.500,s:3.300},520,'cubic-bezier(.32,.72,0,1)'));await viva(espera(520));son('baja');parpado(s,1);await viva(espera(330));
    await parpadeo(()=>nombre())}});portada.pie=p;ofrece()}
// «Ya tengo avance guardado», solo para quien llega sin nada y si hay con qué entrar. El aviso puede llegar después
function ofrece(){if(actual!==portada||portada.link||S.k||CT.token||!(NUBE.google||NUBE.apple))return;mueve(portada.pie,{dy:-24},260);portada.link=enlace(esc,'Ya tengo avance guardado',H-sB-54,()=>entraCuenta(),{x:75,w:240})}

// ---------- 2. Su nombre: cuatro trazos ----------
async function nombre(){const{e,viva}=escena(nombre);const P=Math.min(300,(H-sT-sB)*.4),py=H-sB-P-34,alto=Math.min(py-sT-140,330),an=alto*352/346;
  const t=pon(e,{x:(W-an)/2+48,y:py-alto-22,w:an,h:alto,og:'50% 100%'});ki(t,0);
  const fu=pon(e,{x:-52,y:py-222,w:205,h:206,r:12,dx:-240,dy:30,cls:'mudo'});dibuja(fu,'FU').classList.add('vive');
  const g=letras(e,{x:0,y:sT+58,w:W,a:0},[['¡Se está borrando!',30,{po:1}],['¡Rápido, escribe 木!',20,{i:1.5}]]);g._.r=-3;pinta(g);
  const nota=pon(e,{x:0,y:H-sB-34,w:W,h:28},''),pad=pon(e,{x:(W-P)/2,y:py,w:P,h:P});pad.classList.remove('mudo');pad.style.touchAction='none';
  setTimeout(()=>son('tiembla'),200);mueve(fu,{dx:0,dy:0},460,SAL,240);mueve(g,{a:1},220,SAL,420);let ido=0;
  await viva(traza(pad,P,n=>{if(!ido){ido=1;mueve(fu,{dx:-260,r:-8},420,CAE).then(()=>fu.remove());fuera(g,260)}ki(t,n<4?n:3);t._.s=1.05;pinta(t);mueve(t,{s:1},260,REB);avisa(['','Ya tiene línea.','Volvió, pero sin color.','Falta su nombre.',''][n])},m=>avisa(m)));
  function avisa(m){nota.innerHTML=m?`<svg viewBox="0 0 ${W} 28" aria-hidden="true">${tx(m,W/2,20,16,{c:AP})}</svg>`:'';if(m)di(m)}
  // los trazos viajan al papelito de su pecho
  const px=t.o.x+an*.5,pyy=t.o.y+alto*(298/346);await viva(mueve(pad,{dx:px-W/2,dy:pyy-(py+P/2),s:.13,r:-5},340,'cubic-bezier(.5,0,.2,1)'));pad.remove();ki(t,'cosa');son('pega');son('premio',.08);t._.s=1.09;pinta(t);mueve(t,{s:1},320,REB);
  letras(e,{x:0,y:t.o.y+alto+26,w:W,a:1},[['木',54,{po:1}],['き · ki · árbol',19,{c:AP,i:1.5}]]);await viva(espera(1500));
  const q=pon(e,{x:0,y:0,w:W,h:H,btn:'Seguir',fn:()=>sobre(['ある','いる','が','ねる'],muro)});await viva(espera(500));q.click()}

const muestra=(d,n=20)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const L=p.getTotalLength();return Array.from({length:n},(_,j)=>{const q=p.getPointAtLength(L*j/(n-1));return[q.x,q.y]})};
function traza(pad,P,cb,aviso){return new Promise(res=>{const D=STROKES['木'];let i=0,mal=0,pts=null;const L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const dib=(nk='')=>{let h=`<rect x="-3" y="-3" width="115" height="115" fill="${NO}" opacity="0"/>`;D.forEach((d,j)=>{if(j>i)h+=L(d,'#3A3028',9)});if(i<D.length){h+=L(D[i],'#6A5B4C',9)+L(D[i],ROJO,2.4,'stroke-dasharray="1 5"');const[x,y]=muestra(D[i],2)[0];h+=`<circle class="late" cx="${x}" cy="${y}" r="8" fill="${ROJO}" opacity=".4"/><circle cx="${x}" cy="${y}" r="4.6" fill="${ROJO}"/>`}D.forEach((d,j)=>{if(j<i)h+=L(d,CR,9)});pad.innerHTML=`<svg viewBox="0 0 109 109" aria-hidden="true">${h}${L(nk,CR,8,'id="tinta"')}</svg>`};dib();
  const pos=v=>{const r=pad.getBoundingClientRect();return[(v.clientX-r.x)/r.width*109,(v.clientY-r.y)/r.height*109]},dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const pareja=(p,n=20)=>{const a=[0];for(let j=1;j<p.length;j++)a.push(a[j-1]+dist(p[j],p[j-1]));const T=a[a.length-1]||1;let q=1;return Array.from({length:n},(_,j)=>{const t=T*j/(n-1);while(q<p.length-1&&a[q]<t)q++;const u=(t-a[q-1])/((a[q]-a[q-1])||1);return[p[q-1][0]+(p[q][0]-p[q-1][0])*u,p[q-1][1]+(p[q][1]-p[q-1][1])*u]})};
  pad.onpointerdown=v=>{if(i>=D.length)return;v.preventDefault();try{pad.setPointerCapture(v.pointerId)}catch(x){}pts=[pos(v)]};
  pad.onpointermove=v=>{if(!pts)return;pts.push(pos(v));pad.querySelector('#tinta').setAttribute('d','M'+pts.map(p=>p.map(z=>z.toFixed(1))).join('L'))};pad.onpointercancel=()=>{pts=null;dib()};
  pad.onpointerup=()=>{if(!pts)return;const p=pts;pts=null;if(p.length<2)return dib();const a=pareja(p),b=muestra(D[i]),m=a.reduce((z,q,j)=>z+dist(q,b[j]),0)/20,f=mal>1?1.6:1;
    if(m<14*f&&dist(a[0],b[0])<23*f&&dist(a[19],b[19])<25*f){i++;mal=0;dib();son(i%2?'trazo':'trazo2');cb(i);if(i===D.length)setTimeout(res,450)}
    else{mal++;son('mal');aviso(dist(a[0],b[19])<18&&dist(a[19],b[0])<18?'Al revés: empieza en el punto rojo.':mal>1?'Sigue la línea roja, sin apuro.':'Casi. Empieza en el punto rojo.');dib()}}})}

// ---------- 3. El sobre ----------
async function sobre(ws,luego){const{e,viva}=escena(()=>sobre(ws,luego));const pw=208,ph=300,x=(W-pw)/2,y=Math.max(sT+130,(H-ph)/2-8);
  const cap=letras(e,{x:0,y:y-74,w:W},[['Un sobre de Fude',26,{po:1}]]);cap._.r=-2;pinta(cap);
  const s=pon(e,{x,y,w:pw,h:ph,dy:H,r:-14});
  const cuerpo=pon(s,{x:0,y:40,w:pw,h:ph-40},`<path d="M0,0H${pw}V${ph-52}q0,12 -12,12H12q-12,0 -12,-12Z" fill="#fff"/><path d="M8,0H${pw-8}V${ph-54}q0,6 -6,6H14q-6,0 -6,-6Z" fill="${ROJO}"/>`+tx('Kanju',pw/2,ph-66,30,{po:1}));const f=pon(cuerpo,{x:26,y:8,w:156,h:176});dibuja(f,'FU').classList.remove('mira');
  let R='';for(let i=0;i<14;i++)R+=`<rect x="${8+i*13.72}" y="8" width="6.9" height="32" fill="#B32C1E"/>`;const tira=pon(s,{x:0,y:0,w:pw,h:40,og:'0 100%'},`<path d="M0,40V10q0,-10 10,-10H${pw-10}q10,0 10,10V40Z" fill="#fff"/><rect x="8" y="8" width="${pw-16}" height="32" fill="${ROJO}"/>${R}`);
  const linea=pon(s,{x:0,y:36,w:pw,h:8},`<path d="M0,4H${pw}" stroke="${CR}" stroke-width="4" stroke-dasharray="9 7"/><rect id="tajo" y="1" width="0" height="6" rx="3" fill="${CR}"/>`);
  const dedo=pon(s,{x:-15,y:25,w:30,h:30},`<circle cx="15" cy="15" r="11" fill="${CR}"/><circle cx="15" cy="15" r="14" fill="none" stroke="${CR}" stroke-width="1.500" opacity=".5"/>`);
  const pie=pon(e,{x:0,y:y+ph+26,w:W,h:30},tx('Pasa el dedo por la línea para cortarlo',W/2,20,16,{c:AP}));
  const zona=pon(e,{x:x-46,y:y-18,w:pw+92,h:130,btn:'Cortar el sobre',z:5});zona.style.touchAction='none';son('vuela');mueve(s,{dy:0,r:-2},520,SAL);
  if(dedo.animate&&!RED())dedo.animate([{transform:'translate(0,0)',opacity:0},{opacity:1,offset:.15},{transform:`translate(${pw}px,0)`,opacity:1,offset:.8},{transform:`translate(${pw}px,0)`,opacity:0}],{duration:1900,iterations:Infinity,easing:'ease-in-out'});
  await viva(new Promise(res=>{let lo=null,hi=0,on=0,ult=0,ya=0;const abre=()=>{if(ya)return;ya=1;zona.remove();res()};
    const mv=v=>{if(!on||ya)return;const r=s.getBoundingClientRect(),q=Math.max(0,Math.min(1,(v.clientX-r.x)/r.width));if(lo===null){lo=hi=q;dedo.style.visibility='hidden'}lo=Math.min(lo,q);hi=Math.max(hi,q);const j=linea.querySelector('#tajo');j.setAttribute('x',lo*pw);j.setAttribute('width',(hi-lo)*pw);if(hi-lo-ult>.06){ult=hi-lo;son('rasga')}if(hi-lo>.82)abre()};
    zona.onpointerdown=v=>{on=1;try{zona.setPointerCapture(v.pointerId)}catch(x){}mv(v)};zona.onpointermove=mv;zona.onpointerup=zona.onpointercancel=()=>{on=0};zona.onkeydown=v=>{if(v.key==='Enter'||v.key===' ')abre()}}));
  dedo.remove();linea.remove();son('corte');mueve(tira,{dx:60,dy:-190,r:44,a:0},620,SAL);fuera(cap);fuera(pie);await viva(espera(140));
  const tot=ws.reduce((s,w)=>s+ancho(w)+12,-12),F=Math.min(1,(W-44)/tot);let cx=(W-tot*F)/2;const S=ws.map(w=>{const a=ancho(w),q=sticker(e,w,cx+a*F/2,y+110,{s:.3,a:0,z:3});q.classList.add('mudo');q.tabIndex=-1;cx+=(a+12)*F;return q});
  S.forEach((q,i)=>{mueve(q,{s:F,a:1,dy:-40+Math.abs(i-(S.length-1)/2)*12,r:(i-(S.length-1)/2)*7},460,SAL,i*150);setTimeout(()=>{son('vuela');son('pega',.2)},i*150)});
  mueve(s,{dy:H*.9,r:10},700,'cubic-bezier(.5,0,.8,.4)',260);await viva(espera(560+ws.length*150));
  letras(e,{x:0,y:y+214,w:W},[['Palabras nuevas',26,{po:1}],['Todavía son solo texto.',17,{c:AP,i:1.6}]]);await viva(espera(1500));son('vuela');S.forEach((q,i)=>mueve(q,{dy:H*.6,a:0},340,CAE,i*50));await viva(espera(430));luego()}

// ---------- 4. El muro: la primera frase ----------
const panel=(e,m)=>caja(pon(e,{x:14,y:m.lin-13,w:W-28,h:90}),'rgba(255,248,230,.38)',24);
async function muro(){const{e,viva}=escena(muro),m=medidas();papelDe(e,AMA);panel(e,m);const t=arbol(e,'cosa',m),h=frase(e,m.lin,['木','が','_ある']);
  let c=letras(e,{x:0,y:m.cap+12,w:W},[['Este es tu muro.',24,{po:1,c:NO}],['Arrastra el sticker, o tócalo.',17,{c:'#4F3E14',i:1.6}]]);let S=[sticker(e,'ある',W/2,m.ban)];entran(S);
  await viva(pegar(S,h));await fuera(c,120);c=letras(e,{x:0,y:m.cap+8,w:W},[['Hay un árbol.',32,{po:1,c:NO}],['«ある» quiere decir «hay».',17,{c:'#4F3E14',i:1.7}]]);
  await viva(espera(2300));const enc=[sticker(e,'いる',W/2,m.ban)];entran(enc);await viva(espera(300));await fuera(c,140);c=letras(e,{x:0,y:m.cap+34,w:W},[['Ahora pega este encima.',17,{c:'#4F3E14'}]]);
  await viva(pegar(enc,h));await fuera(c,60);await viva(espera(240));await despierta(e,t,h,m);await viva(espera(1900));
  [...e.children].forEach(x=>{if(x!==t)fuera(x,200)});await viva(espera(200));explica({pie:t.o.y+t.o.h,alto:t.o.h*t._.s})}
// El momento: silencio, un parpadeo solo en la escena, y te mira
async function despierta(e,t,h,m){const Z=Math.min(1.1,(m.cap-sT-14)/t.o.h);await parpadeo(()=>{ki(t,'vivo');if(h.ki)ki(h.ki,'vivo').classList.remove('vive');t._.s=Z+.05;pinta(t)},{c:NO,h:m.lin-18,negro:320});son('golpe');mueve(t,{s:Z},700,SAL);
  const a=letras(e,{x:0,y:m.cap-12,w:W,s:1.5,a:0,r:-1,cls:'golpe',z:4},[['Hay un árbol.',22,{c:NO}]]),b=letras(e,{x:0,y:m.cap+16,w:W,s:1.8,a:0,r:-4,cls:'golpe',z:4},[['Es alguien.',46,{po:1,c:NO}]]);[a,b].forEach(borde);mueve(a,{s:1,a:1},160,PEGA,60);mueve(b,{s:1,a:1},180,PEGA,420);setTimeout(()=>son('sello'),540);di('Hay un árbol. Es alguien.')}
const borde=e=>e.querySelectorAll('text').forEach(t=>{t.setAttribute('stroke',AMA);t.setAttribute('stroke-width',9);t.setAttribute('stroke-linejoin','round');t.setAttribute('paint-order','stroke')});

// ---------- 5. Ki explica «ある» e «いる». Textos aprobados por la autora, la revisora y el lingüista ----------
const habla=()=>[1,1.2,.9].forEach((v,i)=>son('habla',i*.12,1,v));
async function explica(de){const{e,viva}=escena(()=>explica());papelDe(e,AMA);const by=H-sB-80,re=by-76,fh=142,fy=re-fh-6,ti=fy-44,alto=Math.min(ti-sT-30,372),an=alto*352/346;
  const t=pon(e,{x:(W-an)/2,y:ti-alto,w:an,h:alto,og:'50% 100%',...(de?{dy:de.pie-ti,s:de.alto/alto}:{})});ki(t,'vivo');mueve(t,{dy:0,s:1},460,SAL);
  const c=letras(e,{x:0,y:ti+4,w:W,a:0},[['Las dos dicen «hay».',21,{c:NO}]]);mueve(c,{a:1},260,SAL,200);habla();
  [['ある','Cosas y plantas','Una silla.','Un árbol cualquiera.'],['いる','Personas y animales','Tú. Un gato.','Yo.']].forEach(([w,q,a,b],i)=>{const f=pon(e,{x:18+i*180,y:fy,w:174,h:fh,a:0,dy:26,r:i?1.5:-1.5},`<rect y="4" width="174" height="${fh-4}" rx="20" fill="${NO}" opacity=".14"/><rect width="174" height="${fh-4}" rx="20" fill="${CR}"/><g transform="translate(${87-ancho(w)*.4} 10) scale(.8)">${cara(w,1)}</g>`+tx(q,87,84,15.500,{c:NO,w:900})+tx(a,87,105,14.500,{c:'#4F3E14'})+tx(b,87,124,14.500,{c:'#4F3E14'}));mueve(f,{a:1,dy:0},420,SAL,500+i*520);setTimeout(()=>son('pega',0,.7),560+i*520)});
  await viva(espera(1900));habla();const r=letras(e,{x:0,y:re+4,w:W,a:0},[['¿Se mueve porque quiere? «いる».',18,{c:NO}],['Soy un árbol. Y me muevo.',18,{c:NO,i:1.5}]]);mueve(r,{a:1},260);
  mueve(t,{r:-5},160,PEGA,900).then(()=>mueve(t,{r:0},300,REB));di('Las dos dicen «hay». «ある»: cosas y plantas. Una silla. Un árbol cualquiera. «いる»: personas y animales. Tú. Un gato. Yo. ¿Se mueve porque quiere? «いる». Soy un árbol. Y me muevo.');
  const b=boton(e,'Seguir',by,()=>parpadeo(()=>elige()),{c:NO,f:CR});b._.a=0;mueve(b,{a:1},260,SAL,300)}
// Tres veces, los mismos dos stickers. Si no es, dice por qué y se intenta de nuevo
const ELIGE=[['cosa',1,'ある',['Un árbol de la calle.','¿Cuál va?'],['Las plantas van con «ある».','Ya lo llamé. No contesta.']],
  ['vivo',1,'いる',['','¿Y yo?'],['Eso es para cosas y plantas.','¿Una planta te mira así?']],
  ['vivo',0,'いる',['','¿Y tú?'],['Tú te mueves porque quieres.','Te estoy viendo.']]];
async function elige(i=0){const{e,viva}=escena(()=>elige(i)),m=medidas(),[et,arb,ok,q,no]=ELIGE[i];papelDe(e,AMA);panel(e,m);const t=arbol(e,et,m),h=frase(e,m.lin,[...(arb?['木','が']:[]),'_'+ok]);if(et==='vivo'&&h.ki)ki(h.ki,'vivo').classList.remove('vive');
  const dice=([a,b],g)=>letras(e,{x:0,y:m.cap+(g&&!a?18:8),w:W},g&&!a?[[b,34,{po:1,c:NO}]]:[[a,20,{c:NO}],[b,20,{c:NO,i:1.45}]]);let c=dice(q,1);if(et==='vivo')habla();
  const S=['ある','いる'].map((w,j)=>sticker(e,w,W/2+(j?62:-62),m.ban));entran(S);
  const p=await viva(pegar(S,h,w=>w===ok,()=>{c.remove();c=dice(no);habla()}));S.forEach(x=>x!==p.e&&fuera(x,160));fuera(c,120);son('bien',.1,.6);
  if(i<2){await viva(espera(620));return i?elige(2):parpadeo(()=>elige(1))}
  await viva(espera(260));letras(e,{x:0,y:m.cap+22,w:W},[['Que no se te olvide.',24,{po:1,c:NO}]]);habla();await viva(espera(1700));premio()}

// ---------- 6. Primera recompensa: todo el color de golpe ----------
async function premio(){const{e,viva}=escena(premio);const AM='#F6C445',cy=H*.4;papelDe(e,AM);son('gran');
  const kj=pon(e,{x:-70,y:sT+20,w:520,h:520,r:-9,a:0},`<g transform="scale(4.77)">${STROKES['木'].map(d=>`<path d="${d}" fill="none" stroke="#EAB02C" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`);mueve(kj,{a:1,r:-6},500,SAL);
  const al=Math.min(H*.48,390),an=al*352/346,t=pon(e,{x:(W-an)/2+22,y:Math.max(sT+66,H*.13),w:an,h:al,s:1.7,r:9,a:0,og:'50% 60%'});ki(t,'vivo');mueve(t,{s:1,r:2,a:1},240,PEGA,120).then(()=>{son('pega');son('sello')});
  const y=Math.max(sT+66,H*.13)+al,n=letras(e,{x:24,y:y+2,w:340,a:0,dx:-60,r:-5},[['Ki',84,{po:1,c:NO,a:'start',i:1.05}]]);mueve(n,{dx:0,a:1},320,SAL,420);
  const q=letras(e,{x:132,y:y+34,w:240,a:0,dx:50},[['木 · き · árbol',21,{c:NO,a:'start'}],['Tu primer yokai',17,{c:NO,a:'start',i:1.5,w:500}]]);mueve(q,{dx:0,a:1},320,SAL,520);
  const b=boton(e,'Seguir',H-sB-84,()=>parpadeo(()=>cierre()),{c:NO,f:CR});b._.a=0;mueve(b,{a:1},260,SAL,900)}

// ---------- 7. Es de noche ----------
async function cierre(){const{e,viva}=escena(cierre),m=medidas();papelDe(e,AMA);panel(e,m);const t=arbol(e,'vivo',m),h=frase(e,m.lin,['木','が','_ねる']);ki(h.ki,'vivo').classList.remove('vive');
  let c=letras(e,{x:0,y:m.cap+10,w:W},[['Es de noche y Ki sigue solo.',19,{c:NO}],['¿Qué hace?',19,{i:1.4,c:NO}]]);const S=[sticker(e,'ねる',W/2,m.ban)];entran(S);await viva(pegar(S,h));await fuera(c,120);
  son('ronca');parpado(t.firstChild,1);parpado(h.ki.firstChild,1);t.firstChild.classList.replace('vive','duerme');c=letras(e,{x:0,y:m.cap+8,w:W},[['El árbol duerme.',32,{po:1,c:NO}],['«が» señala quién o qué: el árbol.',17,{c:'#4F3E14',i:1.7}]]);await viva(espera(2600));
  leer()}
// Lo que armaste, junto: el primer párrafo. Después, se hace de día y aparece el inicio
async function leer(){JUEGO.empieza();const{e,viva}=escena(leer);papelDe(e);const L=[['木がある。','Hay un árbol.'],['木がいる。','Hay un árbol. Es alguien.'],['木がねる。','El árbol duerme.']],y0=Math.max(sT+140,H*.23),P=Math.min(96,(H-sB-120-y0)/3);
  const c=letras(e,{x:28,y:y0-78,w:334,a:0},[['Alguien despierta',28,{po:1,a:'start',c:NO}],['Lo escribiste tú. Toca una línea si te trabas.',15.500,{a:'start',c:'#4F3E14',i:1.7}]]);mueve(c,{a:1},300);
  L.forEach(([j,s],i)=>{let ab=0;const b=pon(e,{x:28,y:y0+i*P,w:334,h:P-6,a:0,dy:14,btn:j,fn:()=>{ab=!ab;son('toca');b.querySelector('.es').style.opacity=ab?1:0;if(ab)di(s)}},tx(j,0,42,39,{po:1,a:'start',c:NO})+`<g class="es" style="opacity:0;transition:opacity .2s">${tx(s,2,67,16.500,{a:'start',c:NO})}</g>`);mueve(b,{a:1,dy:0},420,SAL,250+i*520);setTimeout(()=>son(i%2?'trazo2':'trazo',0,.7),250+i*520)});
  await viva(espera(2000));const b=boton(e,'Seguir',H-sB-84,()=>parpadeo(()=>inicio(0,{entra:1})),{c:NO,f:CR});b._.a=0;mueve(b,{a:1},260,SAL,200)}

// ---------- 7. La casa: los colores, las tapas y los botones de la web ----------
const PAP='#FFF1CF',GR='#6B5E48',AMA='#F6C445';document.documentElement.style.setProperty('--pap',PAP);
// dos renglones parejos, sin dejar una palabra sola
const parejo=(t,n)=>{if(t.length<=n)return[t];const p=t.split(' ');let m=null;for(let i=1;i<p.length;i++){const a=p.slice(0,i).join(' '),b=p.slice(i).join(' '),z=Math.max(a.length,b.length)+(a.endsWith(',')?-4:0)+(/(^| )(de|la|el|los|las|a|en|un|una|por|al|del|y|que|no|se)$/i.test(a)?3:0);if(!m||z<m.z)m={z,l:[a,b]}}return m.l};
const cabe=(L,z,n)=>Math.min(z,z*n/Math.max(...L.map(l=>l.length)));
const SOM=[,'0 1px 2px rgba(70,50,20,.08),0 5px 14px rgba(70,50,20,.10)','0 2px 5px rgba(70,50,20,.08),0 16px 36px rgba(70,50,20,.18)'];
const caja=(e,f,r,s=0)=>{e.caja={f,r,s};e.style.background=f;e.style.borderRadius=r+'px';if(s)e.style.boxShadow=SOM[s];return e};
const LISTA=()=>JUEGO.lista(),ACT=()=>JUEGO.actual();
const mezcla=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const gris=c=>{const n=parseInt(c.slice(1),16),v=Math.round((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11).toString(16).padStart(2,'0');return'#'+v+v+v},palido=c=>mezcla(gris(c),'#FFFFFF',.42);
const IC={repaso:c=>`<path d="M-8.600,-5.200A10,10 0 1 1 -9.900,2.200" fill="none" stroke="${c}" stroke-width="2.900" stroke-linecap="round"/><path d="M-10.200,-11.300V-4.600H-3.500" fill="none" stroke="${c}" stroke-width="2.900" stroke-linecap="round" stroke-linejoin="round"/>`,
  diario:c=>`<path transform="translate(-13 -13)" d="M13 6.500C10 4.400 6.500 4 3 4.600V20.400c3.500-.6 7-.2 10 1.900 3-2.100 6.500-2.500 10-1.900V4.600C19.500 4 16 4.400 13 6.500ZM13 6.500V22" fill="none" stroke="${c}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/>`,
  vuelve:c=>`<path d="M3.500-7L-3.500,0L3.500,7" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`};
const galon=(x,y,c)=>`<path d="M${x},${y-5}L${x+5},${y}L${x},${y+5}" fill="none" stroke="${c}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`;
function redondo(p,{x,y,d=46,ic,t,fn}){const e=pon(p,{x,y,w:d,h:d,btn:t,fn:()=>{son('toca');fn()},cls:'pre'},`<g transform="translate(${d/2} ${d/2})">${ic(NO)}</g>`);return caja(e,CR,d/2,1)}
const papelDe=(e,c=PAP)=>{const f=pon(e,{x:-2,y:-2,w:W+4,h:H+4});caja(f,c,0);suelo(c);return f};

// ---------- Los dibujos, tal como están en la web ----------
function yokai(p,c,x,y,w,h,r=0){const A=JUEGO.arte(c),e=pon(p,{x,y,w,h,r});e.innerHTML=`<svg class="cr mira" viewBox="${A.vb}" aria-hidden="true">${A.html}</svg>`;return e}
const sinColor=e=>{e.gris=1;e.caja.f=e.style.background=palido(e.cielo);e.querySelectorAll('svg').forEach(s=>{s.style.filter='grayscale(1)';s.style.opacity=s.parentNode.tierra?.55:1})};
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
function inicio(i=ACT(),{entra,gana}={}){const{e}=escena(inicio.vista=()=>inicio(foco));papelDe(e);const O=LISTA(),N=O.length,ac=ACT(),cerrado=j=>!O[j].ab;partida=O[ac].mx<O[ac].n?ac:-1;cuento.v=null;if(gana&&!i)gana=0;foco=gana&&!RED()?i-1:i;atras=()=>vuelve_();
  const D=58,yb=H-Math.max(sB+4,14)-20-D,ys=yb-54,yt=ys-62,ct=sT+74,ch=Math.min(yt-18-ct,400),cw=ch*.664,cy=ct+(yt-14-ct-ch)/2,cx=(W-cw)/2;inicio.carta={x:cx,y:cy,w:cw,h:ch,r:22};
  // arriba: dónde vas y quién eres
  const pu=pon(e,{x:95,y:sT+22,w:200,h:20}),puntos=()=>{const p=9,x0=100-(N-1)*p/2;pu.innerHTML=`<svg viewBox="0 0 200 20" aria-hidden="true">${O.map((_,j)=>j===foco?`<rect x="${x0+j*p-5}" y="7.500" width="10" height="5" rx="2.500" fill="${NO}"/>`:`<circle cx="${x0+j*p+(j<foco?-3:3)}" cy="10" r="2" fill="${NO}" opacity=".25"/>`).join('')}</svg>`};
  const av=pon(e,{x:W-66,y:sT+10,w:44,h:44,btn:'Tu perfil y ajustes',cls:'pre',z:4,fn:()=>{son('toca');aparece(perfil)}});caja(av,AMA,22,1);const am=caja(pon(av,{x:0,y:0,w:44,h:44}),'none',22);am.style.overflow='hidden';yokai(am,'Y1',-3,2,50,50);
  // los recuadros: uno de frente y los vecinos asomando, inclinados
  const pista=pon(e,{x:0,y:cy-16,w:W,h:ch+32,z:2});pista.classList.remove('mudo');pista.classList.add('pista');
  const Q=[],haz=j=>{const n=caja(pon(pista,{x:cx,y:16,w:cw,h:ch}),'none',22,2);n.cara=tapa(n,O[j],{w:cw,h:ch},cerrado(j)||gana&&j===i);return Q[j]=n};
  const SP=cw+30;let pos=foco,vel=0,meta=foco,g=null,corre=0;
  const coloca=()=>{for(let j=Math.max(0,Math.floor(pos)-1);j<=Math.min(N-1,Math.ceil(pos)+1);j++)if(!Q[j])haz(j);Q.forEach((n,j)=>{const x=j-pos,v=Math.abs(x)<1.9;n.style.display=v?'':'none';if(!v)return;const q=Math.max(-1.2,Math.min(1.2,x));n._.dx=x*SP;n._.ry=-q*24;n.style.zIndex=10-Math.round(Math.abs(x)*4);n.style.transform=`perspective(1000px) translateX(${(x*SP).toFixed(2)}px) rotateY(${(-q*24).toFixed(2)}deg)`})};
  let t0=0;const paso=t=>{if(!e.isConnected){corre=0;return}const dt=t0?Math.max(0,Math.min(.032,(t-t0)/1000)):.016;t0=t;if(!g?.ya){vel+=((meta-pos)*200-vel*24)*dt;pos+=vel*dt}if(RED()){pos=meta;vel=0}if(!g&&Math.abs(meta-pos)<.0008&&Math.abs(vel)<.004){pos=meta;vel=0;corre=0;coloca();return}coloca();requestAnimationFrame(paso)};
  const anda=()=>{if(corre)return;corre=1;t0=0;requestAnimationFrame(paso)};
  const va=j=>{j=Math.max(0,Math.min(N-1,j));if(j!==foco){son('vuela',0,.35);foco=j;textos()}meta=j;anda()};inicio.va=va;
  pista.onpointerdown=v=>{g={x:v.clientX,p:pos,id:v.pointerId,ux:v.clientX,ut:Date.now(),v:0}};
  pista.onpointermove=v=>{if(!g)return;const dx=(v.clientX-g.x)/k;if(!g.ya){if(Math.abs(dx)<8)return;g.ya=1;try{pista.setPointerCapture(g.id)}catch(x){}}const n=Date.now();if(n>g.ut){g.v=.6*g.v+.4*((v.clientX-g.ux)/k)/(n-g.ut);g.ux=v.clientX;g.ut=n}let p=g.p-dx/SP;if(p<0)p*=.3;if(p>N-1)p=N-1+(p-N+1)*.3;pos=p;const c=Math.max(0,Math.min(N-1,Math.round(pos)));if(c!==foco&&Math.abs(pos-c)<.42){foco=c;son('toca',0,.4);textos()}anda()};
  pista.onpointerup=pista.onpointercancel=v=>{if(!g)return;const q=g;g=null;if(!q.ya){if(v.type==='pointerup')toco(v);return}if(v.type==='pointercancel'){va(Math.round(q.p));return}vel=-q.v*1000/SP*.6;const b=Math.round(q.p);va(Math.max(b-1,Math.min(b+1,Math.round(pos-q.v*190/SP))))};
  const niega=()=>{son('mal',0,.5);const n=Q[foco],a=bl.aviso;if(a){a.innerHTML=a.fuerte;if(!RED()&&a.animate)a.animate([{transform:'scale(1)'},{transform:'scale(1.05)'},{transform:'scale(1)'}],{duration:340});di('Se abre al terminar '+O[foco-1].t)}if(!RED()&&n.cara.animate)n.cara.animate([0,-7,6,-4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:320})};
  const abre=()=>{son('trazo');const f=foco;if(O[f].pago)return aparece(()=>muralla());crece(()=>cuento(f),inicio.carta)},toco=v=>{const x=(v.clientX-innerWidth/2)/k;if(Math.abs(x)>cw/2+4)return va(foco+(x>0?1:-1));cerrado(foco)?niega():abre()};
  // debajo: el título, cuánto va, y el botón que sigue derecho con la próxima parte
  const cap=pon(e,{x:0,y:0,w:W,h:H,z:3});let bl;const suave=x=>{if(bl.ot&&!RED()&&x.animate)x.animate([{opacity:0},{opacity:1}],{duration:170,easing:'ease'});return x};const xg=22+D+10,wg=W-2*xg;
  const textos=()=>{const ot=!!bl;bl?.remove();bl=pon(cap,{x:0,y:0,w:W,h:H});bl.ot=ot;puntos();const o=O[foco],fin=o.mx>=o.n,ce=cerrado(foco),L=o.t.length<19?[o.t]:parejo(o.t,18),z=cabe(L,26,19);suave(letras(bl,{x:24,y:yt+60-z*L.length*1.14,w:342},L.map(t=>[t,z,{po:1,a:'start',c:NO,i:1.14}])));
    const s=ce?'Se abre al terminar el anterior':o.pago?'Con Kanju completo':fin?'Cuento completo':o.mx?`${o.mx} de ${o.n} partes hechas`:`${o.n} partes`;const an=[...s].reduce((q,x)=>q+(' il1'.includes(x)?4.500:'rtfj'.includes(x)?6.200:9),0);const su=pon(bl,{x:20,y:ys-1,w:ce?300:an+34,h:44,...(ce?{}:{btn:s+'. Ver las partes',cls:'pre',fn:abre})},tx(s,4,26,16,{a:'start',c:GR})+(ce?'':galon(an+15,21,GR)));suave(su);if(ce){bl.aviso=su;su.fuerte=`<svg viewBox="0 0 300 44" aria-hidden="true">${tx(s,4,26,16,{a:'start',c:NO,w:900})}</svg>`}
    const a=O[ac],t=ce?'Ir a mi cuento':o.pago?'Abrir':fin?'Leer el cuento':o.mx||o.b?'Seguir':'Empezar',f=()=>{son('toca');if(ce)return va(ac);if(o.pago)return aparece(()=>muralla());if(fin)return aparece(()=>{atras=()=>aparece(()=>inicio(foco),-1);JUEGO.lee(o.h,()=>atras());modo('juego')});atras=()=>vuelve_();crece(()=>JUEGO.seguir(o.h),{x:xg,y:yb,w:wg,h:D,r:29})},q=ce?a:o,j=Math.min(q.mx,q.n-1);
    const b=caja(pon(bl,{x:xg,y:yb,w:wg,h:D,btn:t+(ce||fin?'':': '+o.parte),cls:'pre',fn:f},tx(t,wg/2+(ce||fin?20:10),D/2+6.500,ce||fin?17.500:18.500,{c:CR,w:900})+(ce||fin?'':`<path d="M${wg-34},${D/2}h13m-6-6l6,6l-6,6" fill="none" stroke="${CR}" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>`)),NO,D/2,1);escenaDe(b,q,j,{x:9,y:9,w:40,h:40},20);di(o.t+'. '+s)};
  // repaso: frases de todos los cuentos, hasta donde llegaste
  const rep=JUEGO.hayRepaso();if(rep)redondo(cap,{x:22,y:yb,d:D,t:'Repaso',ic:IC.repaso,fn:()=>{const c={x:22+D/2,y:yb+D/2};atras=()=>encoge(()=>inicio(foco),c);crece(()=>{JUEGO.repaso();modo('juego')},c)}});
  redondo(cap,{x:W-22-D,y:yb,d:D,t:'Diario',ic:IC.diario,fn:()=>hoja('diario')});
  [...(rep?[['Repaso',22]]:[]),['Diario',W-22-D]].forEach(([t,x])=>pon(cap,{x:x-10,y:yb+D+2,w:D+20,h:20},tx(t,D/2+10,15,14,{c:NO,w:900})));
  coloca();textos();
  if(gana){const luz=()=>{const c=Q[i]?.cara;if(!e.isConnected||!c?.gris)return;gana=0;conColor(c);son('brillo');son('premio',.2,.6)};if(RED())luz();else espera(500).then(()=>{if(!e.isConnected)return;if(foco===i-1)va(i);return espera(560)}).then(luz)}
  if(entra)[[pista,{a:0,dy:60},100],[cap,{a:0,dy:24},340]].forEach(([n,q,t])=>{Object.assign(n._,q);pinta(n);mueve(n,{dy:0,a:1},520,'cubic-bezier(.2,1.1,.3,1)',t)});
  e.tabIndex=-1;e.onkeydown=v=>{if(v.key==='ArrowRight')va(foco+1);if(v.key==='ArrowLeft')va(foco-1)}}
const vuelve_=()=>encoge(()=>inicio(foco),inicio.carta);

// ---------- El cuento por dentro: sus partes, colgadas como escenas ----------
function cuento(i){if(LISTA()[i].pago)return muralla();const{e}=escena(cuento.vista=()=>cuento(i)),O=LISTA(),o=O[i],antes=cuento.v?.i===i&&cuento.v.mx===o.mx?cuento.v.y:-1,ac=ACT(),C=o.bg,F=o.fg;papelDe(e,C);foco=i;partida=O[ac].mx<O[ac].n?ac:-1;atras=()=>cuento(i);const r=document.createElement('div');r.className='rueda';r._rueda=1;e.append(r);let y=sT+84,ys=0;
  const L=[];for(let j=0,g=1;j<o.n;g=!g){if(g||o.n-j===1){L.push([j]);j++}else{L.push([j,j+1]);j+=2}}
  L.forEach(f=>{const g=f.length===1,w=g?252:163,h=Math.round(w*1.03),R=f.map(j=>parejo(o.partes[j].t,g?30:19)),alto=Math.max(...f.map((j,n)=>R[n].length*19+(j===o.mx&&o.ab?18:0)));f.forEach((j,n)=>{const q=o.partes[j],hecha=j<o.mx,ya=j===o.mx&&o.ab,x=g?(W-w)/2:24+n*179,y0=y,b=pon(r,{x,y,w,h:h+10+alto,btn:q.t+(hecha?', hecha':ya?', sigue aquí':', cerrada'),cls:'pre',fn:()=>{if(hecha){son('toca');otraVez(i,j)}else if(ya){son('trazo');const c={x,y:y0-(r.scrollTop||0),w,h,r:24};atras=()=>encoge(()=>cuento(i),c);crece(()=>JUEGO.seguir(o.h),c)}else{son('mal',0,.5);pie(1);di('Se abre al terminar '+o.partes[j-1].t);clearTimeout(b.tm);b.tm=setTimeout(()=>pie(0),2200);if(!RED()&&b.animate)b.animate([0,-6,5,-3,0].map(x=>({translate:x+'px'})),{duration:300})}}});
      if(ya)caja(pon(b,{x:-4,y:-4,w:w+8,h:h+8}),NO,28);caja(pon(b,{x:0,y:0,w,h}),'#FFFFFF',24,ya?0:1);escenaDe(b,o,j,{x:5,y:5,w:w-10,h:h-10},19,!hecha);
      const T=pon(b,{x:0,y:h+4,w,h:alto+6}),pie=av=>{const l=av?['Primero, la anterior']:R[n],c=l.length;T.innerHTML=`<svg viewBox="0 0 ${w} ${alto+6}" aria-hidden="true">${l.map((t,q)=>tx(t,w/2,19+q*19,cabe([t],16.500,g?30:20),{c:F,w:900})).join('')}${ya&&!av?tx('Sigue aquí',w/2,18+c*19,14,{c:F}):''}</svg>`};pie(0);if(ya)ys=y+h+alto});y+=h+alto+34});
  // y después, el cuento que viene
  // con algo ya jugado, el muro de este cuento, solo con lo suyo
  if(o.mx){const yl=y+4;caja(pon(r,{x:(W-196)/2,y:y+4,w:196,h:52,btn:'Jugar libre',cls:'pre',fn:()=>{son('toca');const c={x:(W-196)/2,y:yl-r.scrollTop,w:196,h:52,r:26};atras=()=>encoge(()=>cuento(i),c);crece(()=>{JUEGO.libre(o.h);modo('juego')},c)}},tx('Jugar libre',98,32.500,17.500,{c:NO,w:900})),CR,26,1);y+=78}
  // con ?todo, el cuento se puede jugar como recién llegado
  if(TODO){const yl=y-10;enlace(r,'Jugar desde el principio',yl,()=>{atras=()=>encoge(()=>cuento(i),{x:W/2,y:H/2});crece(()=>JUEGO.desdeCero(o.h),{x:W/2,y:H/2})},{x:75,w:240,c:F});y+=52}
  if(O[i+1]){const p=O[i+1],ce=!p.ab,w=150,h=w/.664;letras(r,{x:0,y:y+14,w:W},[['Siguiente cuento',15,{c:F}]]);y+=52;const b=pon(r,{x:(W-w)/2,y,w,h,r:-2,btn:p.t+(ce?', cerrado':''),cls:'pre',fn:()=>{son('toca');aparece(()=>inicio(i+1),-1)}});caja(b,'none',18,2);const c=tapa(b,p,{w,h},ce);c.caja.r=18;c.style.borderRadius='18px';y+=h+16;const l=parejo(p.t,18);letras(r,{x:0,y,w:W},l.map(t=>[t,21,{po:1,c:F,i:1.16}]));y+=l.length*25}
  y+=sB+34;pon(r,{x:0,y,w:10,h:10});r.dataset.h=y+10;r.scrollTop=antes>=0?antes:ys>H-40?ys-H+90:0;r.onscroll=()=>{cuento.v={i,mx:o.mx,y:r.scrollTop}};cuento.v={i,mx:o.mx,y:r.scrollTop};
  redondo(e,{x:20,y:sT+14,d:48,ic:IC.vuelve,t:'Volver al inicio',fn:()=>encoge(()=>inicio(i),inicio.carta)}).style.zIndex=5;const z=cabe([o.t],16.500,30),wt=o.t.length*z*.5+38;caja(pon(e,{x:Math.max(80,(W-wt)/2),y:sT+14,w:wt,h:48,z:5},tx(o.t,wt/2,29.500,z,{c:NO,w:900})),CR,24,1);di(o.t)}
// una parte ya hecha: jugarla otra vez o leer su párrafo, como en la web
function otraVez(i,j){const o=LISTA()[i],q=o.partes[j],h=266+sB,v=pon(esc,{x:0,y:0,w:W,h:H,z:60,a:0,btn:'Cerrar',fn:()=>cierra()});caja(v,'rgba(23,19,15,.42)',0);mueve(v,{a:1},220);const p=pon(esc,{x:0,y:H-h,w:W,h:h+30,z:61,dy:h+30});p.classList.remove('mudo');caja(p,CR,30,2);
  const cierra=()=>{mueve(v,{a:0},200).then(()=>v.remove());mueve(p,{dy:h+30},240,CAE).then(()=>p.remove())},L=cabe([q.t],26,20);letras(p,{x:0,y:24,w:W},[[q.t,L,{po:1,c:NO}]]);
  const b=(t,y,f,c,fg)=>caja(pon(p,{x:24,y,w:342,h:58,btn:t,cls:'pre',fn:()=>{son('toca');f()}},tx(t,171,36,18.500,{c:fg,w:900})),c,29);b('Leer su párrafo',74,()=>{cierra();aparece(()=>{atras=()=>aparece(()=>cuento(i),-1);JUEGO.parrafo(o.h,j,()=>atras());modo('juego')})},NO,CR);b('Volver a jugarla',142,()=>{cierra();atras=()=>encoge(()=>cuento(i),{x:W/2,y:H/2});i||j?crece(()=>JUEGO.repite(o.h,j),{x:W/2,y:H-sB-95}):muro()},'#F0E2BF',NO);
  pon(p,{x:95,y:208,w:200,h:44,btn:'Cerrar',fn:cierra},tx('Cerrar',100,27,16,{c:NO}));mueve(p,{dy:0},380,'cubic-bezier(.2,1.08,.3,1)');son('vuela',0,.4)}

// ---------- 8. Kanju completo: después del primer cuento ----------
const perfil=()=>{atras=()=>aparece(()=>inicio(foco),-1);JUEGO.usuario();modo('juego')};
// Las tapas que siguen, lo que ya hiciste, qué incluye y un botón. «vuelve» es a dónde lleva la ×
function muralla(vuelve=()=>inicio(foco)){const{e,sigue}=escena(()=>muralla(vuelve));papelDe(e);const O=LISTA(),F=O.filter(o=>o.h!==ORDEN[0]&&debe(o.h)),q0=Math.max(0,F.findIndex(o=>o.pago&&o.mx<o.n)),L=[...F.slice(q0),...F.slice(0,q0)],n=L.length,he=O.filter(o=>o.mx>=o.n).length; // al centro, el que le toca
  // sin cantidades: se siguen sumando cuentos

  const yb=H-sB-104,yc=yb-128,ti=['Alguien te espera','en el próximo'],gan=['Desbloquea los cuentos que vienen','y sigue aprendiendo japonés.'],yt=yc-34-ti.length*36-52,a0=sT+72,hc=Math.min(yt-a0-26,340),w=hc*.664,y=a0+(yt-a0-26-hc)*.45,paso=w+20;
  // tres tapas a la vista; cada tanto pasa una
  const pi=pon(e,{x:0,y:y-14,w:W,h:hc+28});let c=0;const T=new Map(),lugar=(i,ani)=>{for(let j=-2;j<=2;j++){const z=i+j;if(!T.has(z)){const t=pon(pi,{x:(W-w)/2,y:14,w,h:hc,dx:(z-c)*paso,r:Math.sign(z-c)*3});caja(t,'none',20,2);const q=tapa(t,L[(z%n+n)%n],{w,h:hc});q.caja.r=20;q.style.borderRadius='20px';T.set(z,t)}}
    c=i;T.forEach((t,z)=>{const d={dx:(z-c)*paso,r:Math.sign(z-c)*3};if(Math.abs(z-c)>2){t.remove();T.delete(z)}else if(ani)mueve(t,d,900,'cubic-bezier(.5,0,.15,1)');else{Object.assign(t._,d);pinta(t)}})};
  if(n){lugar(0);if(!RED()&&n>3){const gira=()=>setTimeout(()=>{if(!sigue()||!e.isConnected)return;if(!document.hidden)lugar(c+1,1);gira()},2800);gira()}}
  const hizo=he>1?'Ya lees cuentos en japonés':he?'Leíste tu primer cuento en japonés':'El primer cuento es gratis';
  letras(e,{x:0,y:yt,w:W},[[hizo,cabe([hizo],15.500,42),{c:'#A3441F',w:900}],...ti.map((t,i)=>[t,30,{po:1,c:NO,i:i?1.18:1.32}]),...gan.map((t,i)=>[t,16.500,{c:GR,i:i?1.32:1.75}])]);
  const cu=caja(pon(e,{x:24,y:yc,w:342,h:112}),CR,24,1);let bo;
  const fila=(y,t,d,der,abajo,c=NO)=>tx(t,20,y,17,{a:'start',c:NO,w:900})+(d?tx(d,20,y+20,cabe([d],14,abajo?26:33),{a:'start',c:GR}):'')+tx(der,322,y,17,{a:'end',c,w:900})+(abajo?tx(abajo,322,y+20,13,{a:'end',c:GR}):'');
  // el precio llega del servidor: mientras tanto no se puede tocar nada que cobre
  const dibuja_=()=>{if(!sigue())return;const p=PRE.precio,gr=PRE.regalo&&veterano(),k=p&&cadaCuanto(p);
    cu.innerHTML=`<svg viewBox="0 0 342 112" aria-hidden="true">${fila(30,'Kanju completo',gr?'Ya jugabas antes de que se cobrara':!p?'':k?'Se renueva hasta que canceles':'Un solo pago, sin suscripción',gr?'Gratis':p?plata(p):'',gr||!p?'':p.incluyeImpuestos?(k||''):(k?k+' + impuestos':'más impuestos'))}<path d="M20,68H322" stroke="#EFE3C4" stroke-width="2"/>${fila(95,'Cada cuento nuevo','','Incluido','','#4F7F2F')}</svg>`;
    const t=PRE.pide?'Un momento…':gr?'Seguir gratis':p?`Desbloquear · ${plata(p)}${k?' '+k:''}`:'Probar de nuevo';bo?.remove();bo=boton(e,t,yb,()=>PRE.pide?0:gr?restaura():p?compra(dibuja_):cargaPrecio().then(dibuja_),{c:NO,f:CR});bo.classList.add('pre');bo.style.opacity=PRE.pide?.55:1;
    if(!p&&!gr&&!PRE.pide)cu.innerHTML=`<svg viewBox="0 0 342 112" aria-hidden="true">${tx('No pudimos cargar el precio.',171,50,17,{c:NO,w:900})+tx('Revisa tu conexión.',171,74,15,{c:GR})}</svg>`;
    di(`${hizo}. ${ti.join(' ')}. ${gan.join(' ')} Cada cuento nuevo, incluido. ${gr?'Gratis para ti':p?plata(p)+(k?' '+k:', un solo pago'):''}`)};
  [['Términos y devoluciones','/terminos.html',55,172,'end'],['Privacidad','/privacidad.html',247,90,'start']].forEach(([t,u,x,w,a])=>pon(e,{x,y:H-sB-44,w,h:44,btn:t,cls:'pre',fn:()=>open(u,'_blank','noopener')},tx(t,a==='end'?w:0,25,14,{c:GR,a})));pon(e,{x:232,y:H-sB-44,w:10,h:44},tx('·',5,25,14,{c:GR}));
  pon(e,{x:16,y:sT+10,w:112,h:48,btn:'Restaurar mi compra',cls:'pre',fn:()=>{son('toca');restaura()}},tx('Restaurar',8,30,16.500,{a:'start',c:GR}));
  redondo(e,{x:W-66,y:sT+10,d:46,ic:c=>`<path d="M-6,-6L6,6M6,-6L-6,6" fill="none" stroke="${c}" stroke-width="2.900" stroke-linecap="round"/>`,t:'Cerrar',fn:()=>aparece(vuelve,-1)});
  if(!PRE.precio&&!PRE.pide)cargaPrecio().then(dibuja_);dibuja_()}

// ---------- Pantallas del juego real ----------
// juego: a pantalla entera, con una sola salida; hoja: el diario o el perfil suben sobre el inicio
const velo=document.createElement('div');velo.id='velo';document.body.append(velo);velo.onclick=()=>cierraHoja();
let atras=()=>vuelve_(),enHoja=false;
function modo(m){if(!JU)return;const j=m!=='solo';JU.className='jg'+(j?m==='hoja'?' enHoja':'':' fuera');velo.className=m==='hoja'?'si':'';enHoja=m==='hoja';if(m==='hoja')return;st.classList.toggle('paso',j);if(!j)return;++run;if(esc&&!esc.queda)esc.remove();esc=null;actual=()=>{}}
function hoja(q){escudo()();JUEGO[q]();modo('hoja');son('vuela',0,.5);JU.style.transform='';if(!RED()&&JU.animate)JU.animate([{transform:'translateY(104%)'},{transform:'translateY(0)'}],{duration:480,easing:'cubic-bezier(.2,1.08,.3,1)'})}
async function cierraHoja(desde=0){if(!enHoja)return;enHoja=false;velo.className='';son('baja',0,.4);if(!RED()&&JU.animate)await JU.animate([{transform:`translateY(${desde}px)`},{transform:'translateY(106%)'}],{duration:260,easing:'cubic-bezier(.5,0,.8,.5)'}).finished.catch(()=>{});JU.style.transform='';if(!JU.classList.contains('enHoja'))return;JUEGO.limpia();modo('solo')}
// la hoja también baja con el dedo, desde arriba
{let g=null;JU?.addEventListener('pointerdown',v=>{if(!enHoja)return;const r=JU.getBoundingClientRect();if(v.clientY-r.top<74&&!v.target.closest('button'))g={y:v.clientY}});addEventListener('pointermove',v=>{if(g)JU.style.transform=`translateY(${Math.max(0,v.clientY-g.y)}px)`},{passive:true});const f=v=>{if(!g)return;const d=v.clientY-g.y;g=null;if(d>90)cierraHoja(d);else{JU.style.transition='transform .3s cubic-bezier(.2,1.1,.3,1)';JU.style.transform='';setTimeout(()=>JU.style.transition='',320)}};addEventListener('pointerup',f);addEventListener('pointercancel',f)}
function salir(){if(enHoja)return cierraHoja();son('baja',0,.5);const h=S.h,O=LISTA(),j=O.findIndex(o=>o.h===h),a=ACT();if(j===partida&&O[j].mx>=O[j].n){const g=a>partida;partida=-1;return aparece(()=>g&&O[a].pago?muralla(()=>inicio(a,{gana:1})):inicio(g?a:j,{gana:g}))}atras()}

// ---------- Transiciones ----------
// lo que se ve ahora, aparte, para animarlo mientras lo nuevo queda debajo o encima
function saca(){if(!JU.classList.contains('fuera')&&!enHoja){const v=JU.cloneNode(true);v.removeAttribute('id');v.classList.add('copia');v.inert=true;const q='.pan>main,.cu,.lee article',A=JU.querySelectorAll(q),B=v.querySelectorAll(q);document.body.append(v);A.forEach((x,i)=>{if(B[i])B[i].scrollTop=x.scrollTop});return v}
  const v=esc;esc=null;if(v){v.queda=1;v.style.pointerEvents='none';v.classList.add('vieja')}return v}
const nueva=()=>JU.classList.contains('fuera')?esc:JU;
const recorte=(el,c)=>{const j=el===JU||el.classList.contains('jg'),z=j?k:1,ox=j?(innerWidth-W*k)/2:0,oy=j?Math.max(0,(innerHeight-H*k)/2):0,w=j?innerWidth:W,h=j?innerHeight:H;if(!c.w)return[`circle(${28*z}px at ${ox+c.x*z}px ${oy+c.y*z}px)`,`circle(${Math.hypot(w,h)}px at ${ox+c.x*z}px ${oy+c.y*z}px)`];return[`inset(${oy+c.y*z}px ${w-(ox+(c.x+c.w)*z)}px ${h-(oy+(c.y+c.h)*z)}px ${ox+c.x*z}px round ${(c.r||18)*z}px)`,'inset(0px 0px 0px 0px round 0px)']};
// mientras una pantalla cambia, los toques no llegan a la que viene
const escudo=()=>{const d=document.createElement('div');d.className='escudo';document.body.append(d);const t=performance.now();return()=>setTimeout(()=>d.remove(),Math.max(60,DOBLE-(performance.now()-t)))};
// el juego aparece ya con su color, sin pasar por el anterior
const hace=f=>{JU.classList.add('ya');f();setTimeout(()=>JU.classList.remove('ya'),90)};
// la tarjeta, o el botón, crece hasta ser la pantalla
async function crece(f,c){const libre=escudo();try{await crece_(f,c||inicio.carta)}finally{libre()}}
async function crece_(f,c){const v=saca();hace(f);const n=nueva();if(!v||!n)return v?.remove();if(RED()||!n.animate){v.remove();return}if(n===JU)JU.style.zIndex=3;else n.style.zIndex=50;const[a,b]=recorte(n,c);const D={duration:c.w?460:520,easing:'cubic-bezier(.5,.02,.15,1)'};n.animate([{opacity:0},{opacity:1}],{duration:130,easing:'linear'});await n.animate([{clipPath:a},{clipPath:b}],D).finished.catch(()=>{});v.remove();if(n===JU)JU.style.zIndex='';else n.style.zIndex=1}
// y al salir vuelve a su lugar
async function encoge(f,c){const libre=escudo();try{await encoge_(f,c)}finally{libre()}}
async function encoge_(f,c){const v=saca();hace(f);c=c||inicio.carta;if(!v)return;if(RED()||!v.animate){v.remove();return}v.style.zIndex=50;const[a,b]=recorte(v,c);await v.animate([{clipPath:b,opacity:1},{clipPath:a,opacity:1,offset:.82},{clipPath:a,opacity:0}],{duration:460,easing:'cubic-bezier(.45,.05,.2,1)'}).finished.catch(()=>{});v.remove()}
// un paso corto entre pantallas lisas
async function aparece(f,dir=1){const libre=escudo();try{await aparece_(f,dir)}finally{libre()}}
async function aparece_(f,dir){const v=saca();hace(f);const n=nueva();if(!v)return;if(RED()||!v.animate||!n){v.remove();return}v.style.zIndex=n===JU?50:0;if(n===JU){await v.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease'}).finished.catch(()=>{});v.remove();return}await n.animate([{opacity:0,transform:`translateX(${26*dir}px)`},{opacity:1,transform:'none'}],{duration:300,easing:SAL}).finished.catch(()=>{});v.remove()}

// El juego pasa al frente. Si se llega al muro desde el diario, al salir se vuelve al inicio
const juego=muro=>{if(enHoja){if(muro){const c={x:W/2,y:H/2};atras=()=>encoge(()=>inicio(foco),c)}esc?.remove();esc=null}modo('juego')};
const comienzo=()=>S.k&&(S.done||S.mx)?muro():nombre();

mide();
const abre=()=>Promise.race([Promise.all(['Kanju','あるいるねるくるねこがき木火水雪犬写店皿服図本声週'].map(t=>document.fonts?.load('40px "Potta One"',t))).catch(()=>{}),espera(1600)]).then(portada);
return{abre,salir,juego,comienzo,ofrece,muralla:()=>aparece(()=>muralla(()=>perfil())),abierto:()=>parpadeo(()=>inicio(ACT(),{gana:1})),refresca:()=>{if([inicio.vista,cuento.vista].includes(actual))actual()}};
})();
