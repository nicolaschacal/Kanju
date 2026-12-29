// ================= Voz: Sensei (ElevenLabs) y el viejo (Qwen3-TTS), grabados =================
// Los audios van en paquetes que se bajan al abrir un cuento: m1.mp3 trae las palabras del muro que estrena el cuento 1; l1.mp3, su lectura.
// voces.json dice, por paquete, dónde empieza cada audio y cuánto mide. La clave es cómo suena la pieza, en kana; con «。» detrás, la que cierra una frase; con «L:» delante, una línea leída.
// Los paquetes que empiezan con «s» son de ElevenLabs: s1, s2… las palabras que dice Sensei en el muro (cada cuento usa las de antes y suma las suyas); sl1, sl2… la lectura, con sus personajes. En los cuentos que no están en SEN sigue el viejo.
const SEN={arbol:['s1','sl1'],fuego:['s1','s2','sl2'],agua:['s1','s2','s3','sl3'],nieve:['s1','s2','s3','s4','sl4'],perro:['s1','s2','s3','s4','s5','s5b','sl5'],foto:['s1','s2','s3','s4','s5','s5b','s6','sl6'],tienda:['s1','s2','s3','s4','s5','s5b','s6','s7','sl7'],plato:['s1','s2','s3','s4','s5','s5b','s6','s7','s8','sl8'],ropa:['s1','s2','s3','s4','s5','s5b','s6','s7','s8','s9','sl9'],mapa:['s1','s2','s3','s4','s5','s5b','s6','s7','s8','s9','s10','sl10'],libro:['s1','s2','s3','s4','s5','s5b','s6','s7','s8','s9','s10','s11','sl11'],voz:['s1','s2','s3','s4','s5','s5b','s6','s7','s8','s9','s10','s11','s12','sl12']};
// Si falta un audio, habla la voz del teléfono.
const VOZ={k:null,b:null,s:{},de:'',p:new Map(),c:new Map(),n:[],id:0,h:''};
VOZ.ya=fetch('voz/voces.json').then(r=>r.ok?r.json():Promise.reject()).then(i=>{const m=new Map();for(const p in i)if(p[0]!=='s')for(const k in i[p])m.set(k,[p,...i[p][k]]);MALAS.forEach(k=>m.delete(k));VOZ.k=VOZ.b=m;for(const h in SEN){const s=new Map();SEN[h].forEach(p=>{for(const k in i[p]||{})s.set(k,[p,...i[p][k]])});VOZ.s[h]=new Map([...[...m].filter(([k])=>!k.startsWith('L:')&&!s.has(k.replace('。',''))),...s])}}).catch(()=>{VOZ.k=VOZ.b=new Map()});
const vElige=()=>{if(VOZ.de===S.h)return;VOZ.de=S.h;const k=VOZ.s[S.h]||VOZ.b;if(k!==VOZ.k){VOZ.k=k;VOZ.c.clear()}};
const vPaq=p=>{if(!VOZ.p.has(p))VOZ.p.set(p,fetch('voz/'+p+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(e=>{VOZ.p.delete(p);throw e}));return VOZ.p.get(p)};
// Primero lo del cuento abierto; después, de a uno, las palabras de los anteriores
const vBaja=async h=>{if(VOZ.h===h||S.off.voz)return;VOZ.h=h;await VOZ.ya;vElige();const n=ORDEN.indexOf(h)+1,hay=new Set([...VOZ.k.values()].map(v=>v[0]));for(const p of SEN[h]?[...SEN[h],...(h==='arbol'?['l1']:[])]:['m'+n,'l'+n,...Array.from({length:n-1},(_,i)=>'m'+(n-1-i))])if(hay.has(p)){if(VOZ.h!==h)return;await vPaq(p).catch(()=>{})}};
const vCalla=()=>{VOZ.id++;VOZ.n.forEach(s=>{try{s.stop()}catch(e){}});VOZ.n=[];try{speechSynthesis.cancel()}catch(e){}};
const vSaca=k=>{if(!VOZ.c.has(k)){const [p,a,n]=VOZ.k.get(k);const q=vPaq(p).then(B=>new Promise((ok,no)=>sBus().decodeAudioData(B.slice(a,a+n),b=>{const d=b.getChannelData(0);let i=0,j=d.length-1;while(i<j&&Math.abs(d[i])<.007)i++;while(j>i&&Math.abs(d[j])<.007)j--;ok({b,o:Math.max(0,i/b.sampleRate-.012),f:Math.min(b.duration,j/b.sampleRate+.015)})},no)));VOZ.c.set(k,q);q.catch(()=>VOZ.c.delete(k))}return VOZ.c.get(k)};
// Toca una lista de piezas pegadas, con la orilla suavizada (la coma es una pausa), y devuelve cuánto dura, en segundos
async function vToca(ks,id){const L=await Promise.all(ks.map(k=>k==='、'?null:vSaca(k)));if(id!==VOZ.id)return 0;if(ac.state!=='running')ac.resume().catch(()=>{});
  const t0=ac.currentTime+.03;let t=t0;for(const q of L){if(!q){t+=.22;continue}const s=ac.createBufferSource(),g=ac.createGain(),du=q.f-q.o,v=1.5;s.buffer=q.b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+du-.012);g.gain.linearRampToValueAtTime(0,t+du);s.connect(g).connect(ac.sal);s.start(t,q.o,du);VOZ.n.push(s);t+=du+.03}return t-t0}
// Junta los pedazos de una frase en las piezas más largas que haya: «ねこ·わ» es una sola, «たべて·いる» también
const vUne=(T,fin)=>{const n=T.length,B=[[]];for(let j=1;j<=n;j++)for(let i=Math.max(0,j-8);i<j;i++){if(!B[i])continue;let k=T.slice(i,j).join('');if(j===n&&fin&&VOZ.k.has(k+'。'))k+='。';if(VOZ.k.has(k)&&(!B[j]||B[i].length+1<B[j].length))B[j]=[...B[i],k]}return B[n]};
const vPiezas=t0=>{const S1=t=>[...suena(t)].map(c=>c===S.k?me().r:RD[c]||c).join(''),todo=S1(t0).replaceAll('、','');if(!document.querySelector('.lee')||!VOZ.k.has('L:'+todo)){
  const H=t0.split('、').filter(Boolean).map((h,i,a)=>{const T=h.split(SEP).map(S1).filter(Boolean);return vUne(T.length>1||a.length>1?T.map(w=>w==='は'?'わ':w==='へ'?'え':w):T,i===a.length-1)});if(H.length&&H.every(Boolean))return H.flatMap((h,i)=>i?['、',...h]:h)}
  return VOZ.k.has('L:'+todo)?['L:'+todo]:null};
// Líneas que quedaron mal grabadas (ahí 木 suena «chi»): se arman con sus palabras
const MALAS=['L:きがいる'];
// k: una línea leída que tiene su propia grabación, con la voz de quien habla («V:cuento.parte.línea»)
const speak=(t,k)=>{if(S.off.voz||!suena(t))return;vCalla();const id=VOZ.id;return VOZ.ya.then(()=>{if(id!==VOZ.id)return 0;vElige();const P=sBus()&&(k&&VOZ.k.has(k)?[k]:vPiezas(t));if(!P)return speakTel(t);return vToca(P,id).catch(()=>id===VOZ.id?speakTel(t):0)})};
