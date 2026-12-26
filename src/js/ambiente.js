// ================= Sonidos del cuento: grabaciones reales (Freesound, CC0; van en src/sonidos y los créditos, en el README) =================
// En los datos de una parte: amb, el ambiente que suena de fondo al leerla; fx, qué se oye después de cada línea ({número de línea: nombre}).
// En el muro, los cuentos con `fx` usan las mismas pisadas, el mismo comer y la misma lluvia. Todo se apaga con «Sonidos», en los ajustes.
const FX_N=['pisada1','pisada2','pisada3','come','cruje1','cruje2','cruje3','madera','aliento','grillos','viento','lluvia'],fxB={};let AMB=null,ambN='';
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
 cruje:()=>{fxToca('cruje1',.1,.35);fxToca('cruje2',1.3,.5);return fxToca('cruje3',2.5,.8)},
 // Un árbol no camina: se arrastra
 arbol:()=>{fxToca('madera',0,.5,.75);pisa(3,1.35,.35,.95,.5);return fxToca('cruje3',3.6,.7,.7)},
 // Se callan los grillos, y algo respira
 oye:()=>{ambCalla(5.5);return fxToca('aliento',.9,.8,.85)},
 come:()=>fxToca('come',0,1.5),
 llueve:()=>{const b=fxB.lluvia?.b;if(!b)return 0;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(2,t+.5);g.gain.setValueAtTime(2,t+2);g.gain.linearRampToValueAtTime(0,t+3.4);s.connect(g).connect(ac.sal);s.start(t,.06);FXS.push(s);return 3.4},
 madera:()=>fxToca('madera',0,.6,.8)};
const fxLinea=(p,i)=>{const f=CU.pts[p]?.fx?.[i];if(!f||S.off.snd||!ac)return 0;fxCalla();return FXN[f]?.()||0};
// El ambiente: una vuelta sin costura, que entra y sale despacio
function ambiente(n){if(n===ambN&&(AMB||!n))return;ambN=n||'';if(AMB){const {s,g}=AMB,t=ac.currentTime;AMB=null;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.45);s.stop(t+2.5)}if(!n||S.off.snd||!sBus())return;
  fxPide(n)?.then(()=>{const b=fxB[n]?.b;if(!b||ambN!==n||AMB)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;s.loop=true;s.loopStart=.06;s.loopEnd=b.duration-.06;g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(1,t,.9);s.connect(g).connect(ac.sal);s.start(t,.06);AMB={s,g}})}
const ambCalla=d=>{if(!AMB)return;const g=AMB.g.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.12);g.setTargetAtTime(1,t+d,1.4)};
document.addEventListener('visibilitychange',()=>{if(document.hidden){fxCalla();const n=ambN;ambiente('');ambV=n}else if(ambV){if(document.querySelector('.lee'))ambiente(ambV);ambV=''}});let ambV='';
