// ================= Sonidos del cuento: grabaciones reales (Freesound, CC0; van en src/sonidos y los créditos, en el README) =================
// En los datos de una parte: fx, qué pisadas se oyen después de una línea ({número de línea: nombre}). Lo demás que suena al leer está en `amb`, más abajo.
// En el muro, los cuentos con `fx` usan las mismas pisadas, el mismo comer y la misma lluvia. Todo se apaga con «Sonidos», en los ajustes.
const FX_N=['pisada1','pisada2','pisada3','come','lluvia'],fxB={};
const fxPide=n=>fxB[n]??=fetch('sonidos/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>sBus().decodeAudioData(b,ok,no))).then(b=>fxB[n].b=b).catch(()=>{delete fxB[n]});
const fxCarga=()=>{if(sBus()&&!S.off.snd)FX_N.forEach(fxPide)};
const hayFx=()=>!!CU?.fx&&!S.off.snd&&!!fxB.pisada1?.b;
// d: cuándo, en segundos · v: volumen · r: velocidad (más lento, más pesado). Devuelve cuánto dura
let FXS=[];
const fxToca=(n,d=0,v=1,r=1)=>{const b=fxB[n]?.b;if(!b||S.off.snd)return 0;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r*(.97+Math.random()*.06);g.gain.value=v;s.connect(g).connect(ac.sal);s.start(ac.currentTime+d);FXS.push(s);s.onended=()=>FXS=FXS.filter(x=>x!==s);return d+b.duration/r};
const fxCalla=()=>{FXS.forEach(s=>{try{s.stop()}catch(e){}});FXS=[]};
const pisa=(n,cada,v0,v1,r=1)=>{let t=0;for(let i=0;i<n;i++)t=fxToca('pisada'+(1+(i*2+(Math.random()*2|0))%3),i*cada*(.94+Math.random()*.12),v0+(v1-v0)*i/(n-1||1),r);return t};
const FXN={
 viene:()=>pisa(6,.52,.1,.56),
 va:()=>pisa(7,.5,.52,.04),
 // El árbol: pasos lentos y pesados
 arbol:()=>pisa(4,1.1,.16,.6,.55),
 come:()=>fxToca('come',0,1.5),
 llueve:()=>{const b=fxB.lluvia?.b;if(!b)return 0;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(2,t+.5);g.gain.setValueAtTime(2,t+2);g.gain.linearRampToValueAtTime(0,t+3.4);s.connect(g).connect(ac.sal);s.start(t,.06);FXS.push(s);return 3.4}};
const fxLinea=(p,i)=>{const f=CU.pts[p]?.fx?.[i];if(!f||S.off.snd||!ac)return 0;fxCalla();return FXN[f]?.()||0};
// El ambiente de la lectura (`amb` de cada parte): una cama casi inaudible que se repite, líneas en las que se calla y algún sonido suelto.
// cama:{n,v,ci,cf,r} (dónde empieza y termina la vuelta) · calla:{línea:segundos} (600: ya no vuelve) · ev:[{l,n,v,d,fin,r}] (fin:1, cuando la voz termina la línea) · pausa:{línea:segundos de silencio antes}
const AMB={mudo:0,h:0,t:0,p:-1,s:null,g:null,v:0,id:0};
const ambDe=p=>CU.pts[p]?.amb,ambCarga=ps=>{if(!sBus()||S.off.snd)return;ps.forEach(p=>{const a=ambDe(p);if(a){if(a.cama)fxPide(a.cama.n);a.ev?.forEach(e=>fxPide(e.n))}})};
const ambSube=(v,s)=>{if(!AMB.g)return;const g=AMB.g.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v,t+s)};
const ambFuera=(s=1.2)=>{clearTimeout(AMB.t);AMB.id++;AMB.p=-1;if(!AMB.s)return;ambSube(0,s);try{AMB.s.stop(ac.currentTime+s+.05)}catch(e){}AMB.s=AMB.g=null};
const ambPon=async p=>{if(AMB.p===p||S.off.snd||!ac)return;const c=ambDe(p)?.cama;ambFuera(2);if(!c)return;AMB.p=p;const id=AMB.id;await fxPide(c.n);if(id!==AMB.id||!fxB[c.n]?.b)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=fxB[c.n].b;s.loop=true;if(c.cf){s.loopStart=c.ci;s.loopEnd=c.cf}s.playbackRate.value=c.r||1;g.gain.value=0;s.connect(g).connect(ac.sal);s.start(0,c.ci||0);AMB.s=s;AMB.g=g;AMB.v=c.v;if(!AMB.mudo)ambSube(c.v,3)};
const ambLinea=(p,i,fin)=>{const a=ambDe(p);if(!a||S.off.snd||!ac)return;if(!fin){const q=a.calla?.[i],fijo=Object.entries(a.calla||{}).some(([j,s])=>s>=600&&j<=i),otra=AMB.p!==p;if(otra)AMB.h=0;const antes=AMB.mudo;AMB.mudo=fijo||!!q||Date.now()<AMB.h;ambPon(p);clearTimeout(AMB.t);if(AMB.mudo!==antes||otra)ambSube(AMB.mudo?0:AMB.v,AMB.mudo?.5:2.5);if(q&&!fijo)AMB.h=Date.now()+q*1000;if(AMB.h>Date.now()&&!fijo)AMB.t=setTimeout(()=>{AMB.mudo=0;ambSube(AMB.v,2.5)},AMB.h-Date.now())}a.ev?.forEach(e=>{if(e.l===i&&!!e.fin===!!fin)fxToca(e.n,e.d||0,e.v,e.r||1)})};
document.addEventListener('visibilitychange',()=>{if(document.hidden){fxCalla();ambFuera(.1)}});
