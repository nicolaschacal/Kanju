// ================= Sonidos del cuento: grabaciones reales (Freesound, CC0; van en src/sonidos y los créditos, en el README) =================
// En los datos de una parte: fx, qué pisadas se oyen después de una línea ({número de línea: nombre}). Al leer no suena nada más (decisión del dueño).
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
 viene:()=>pisa(6,.52,.25,1.4),
 va:()=>pisa(7,.5,1.3,.1),
 // El árbol: pasos lentos y pesados
 arbol:()=>pisa(4,1.1,.4,1.5,.55),
 come:()=>fxToca('come',0,1.5),
 llueve:()=>{const b=fxB.lluvia?.b;if(!b)return 0;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(2,t+.5);g.gain.setValueAtTime(2,t+2);g.gain.linearRampToValueAtTime(0,t+3.4);s.connect(g).connect(ac.sal);s.start(t,.06);FXS.push(s);return 3.4}};
const fxLinea=(p,i)=>{const f=CU.pts[p]?.fx?.[i];if(!f||S.off.snd||!ac)return 0;fxCalla();return FXN[f]?.()||0};
document.addEventListener('visibilitychange',()=>{if(document.hidden)fxCalla()});
