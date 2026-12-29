// ================= Variantes de armar una frase (29 dic 2026, pedido del dueño) =================
// El juego es uno solo: armar frases y leer el cuento. Estas dos son la misma frase de siempre, con una vuelta; no hay ejercicios aparte.
// De oído: Sensei dice la frase en japonés en vez de mostrarla en español. Una por parte: `oye` (`en`, después de cuántos pedidos; `jp`, lo que se oye; `m`, el pedido). Nunca es una línea del cuento. No mueve la posición guardada: se marca en `vi` como `X<parte>.0`.
// El sticker parecido: una palabra ya pintada llega solo con su kanji, y al lado hay otro casi igual. Una por parte (`Z<parte>`). Si no hay un buen parecido, no sale. Los pares los eligió la lingüista: primero uno ya pintado, después uno que llega más adelante, y si no, uno básico de afuera.
// Trazos: KanjiVG, (c) Ulrich Apel, CC BY-SA 3.0
Object.entries({"験": ["M16.49,17.62c0.76,0.76,1.25,1.82,1.24,3.38c-0.02,7.37-0.07,24.26-0.17,34.5c-0.02,2.35,0.07,3.75-0.56,5.75", "M18.02,19.51c7.48-1.26,17.66-2.93,22.01-3.17c1.59-0.09,2.96-0.21,4-0.03", "M28.81,20.57c1,1,1.45,2.18,1.45,3.49c0,6.17-0.06,24.21-0.25,33.91", "M18.16,33.34c6.26-0.58,16.75-2.85,19.44-3.24c0.94-0.14,2.53-0.24,3-0.02", "M18.26,45.62c6.26-0.59,15.75-2.35,18.44-2.74c0.94-0.14,2.53-0.25,3-0.03", "M17.74,60.65c6.17-1.41,18.79-4.07,22.18-4.63c3.08-0.51,4.58,1.49,4.2,6.45C43.33,72.8,41.55,84.12,38.75,91c-2.43,5.96-5,2.12-6.71-0.86", "M10.54,74.75c0.37,6.29-0.75,11.82-1.14,13.07", "M16.62,71.25c1.38,2.54,2.5,6.88,2.88,10.25", "M23.8,68.47c1.45,2.28,2.82,5.53,3.33,8.03", "M30.5,64.5c1.75,1.75,4.36,4.24,4.96,7", "M66.48,11.5c0.06,0.71,0.27,1.89-0.11,2.87c-2.69,6.92-9.61,18.97-20.22,27.5", "M66.9,14.12c2.71,4.05,15.43,16.09,20.95,21.39c1.79,1.73,3.39,3.23,5.77,3.86", "M56.48,40.4c1.52,0.23,2.76,0.31,3.79,0.12c5.48-1.01,10.48-1.76,15.14-2.2c1.18-0.11,3.34-0.18,4.63,0.01", "M50.39,52.87c0.78,0.6,1.24,1.38,1.37,2.35c0.95,3.27,1.88,9.24,2.62,14.27c0.18,1.23,0.36,2.41,0.52,3.48", "M52.77,54.03c10.35-1.28,26.78-2.78,31.61-3.26c1.77-0.17,2.83,1.76,2.57,2.79c-1.05,4.26-1.71,5.44-3.48,13.57", "M55.28,69.97c4.64-0.44,17.59-1.68,26.08-2.41c1.89-0.16,3.56-0.3,4.87-0.4", "M66.72,42.5c0.9,1.25,1.35,2.83,1.37,4.63c0.41,26.49-4.84,39.12-23.95,49.62", "M68.15,69.87c2.67,4.03,15.45,15.9,21.14,21.32c1.88,1.79,3.43,3.34,5.96,4.06"], "毎": ["M44.13,10.62c0.11,1.39-0.04,2.48-0.54,3.78c-2.23,5.81-9.37,16.73-16.84,22.34", "M43.77,23.04c1.73,0.08,3.68,0.03,4.73-0.04c6.88-0.46,19.87-3.02,27.66-4.42c2.11-0.38,3.74-0.39,5.84-0.14", "M41.55,34.87c1.1,0.91,1.96,3.97,1.36,6.3C40.25,51.5,33.25,67,29.45,72.74c-1.98,2.99-0.52,4.58,1.57,4.62c11.98,0.26,25.1,1.88,37.95,5.72c5.92,1.77,11.28,4.6,15.77,7.92", "M44.26,37.32c9.17-1.07,22.11-2.57,28.58-3.32c3.9-0.45,6.36,2.01,6.1,5.12c-1.44,17.51-4.81,42.51-11.32,56.07c-2.99,6.22-6.5-1.15-7.52-2.27", "M58.71,39.5c0.51,1,0.75,2.74,0.53,4c-1.53,8.5-7.11,27-9.92,35", "M10.88,58.99c2.46,0.56,6.98,0.49,9.45,0.31c21.05-1.54,44.8-3.42,69.3-3.88c4.11-0.08,6.57,0.26,8.62,0.54"]}).forEach(([k,v])=>STROKES[k]??=v);
const PARECE={"木": "本", "もり": "林", "にわ": "店", "ねこ": "狼", "みみ": "目", "さかな": "黒", "あめ": "雪", "火": "水", "いぬ": "大", "でんしゃ": "電話", "えき": "験", "そと": "名", "うみ": "毎"},PARES={"本": "libro", "林": "arboleda", "店": "tienda", "狼": "lobo", "目": "ojo", "黒": "negro", "雪": "nieve", "水": "agua", "大": "grande", "電話": "teléfono", "験": "examen", "名": "nombre", "毎": "cada"};
let LT=-1,LEIDA='',SONO='';
const deOido=o=>({...o.m,oido:o.jp}),hizoX=()=>S.vi.includes('X'+S.p+'.0'),
  oidas=()=>(LIBRE==='todo'?ORDEN:[LIBRE]).flatMap(h=>CUENTOS[h].pts.slice(0,prog(h)).flatMap(p=>p.oye?[p.oye]:[])),
  // Para los puntos de arriba: cuántas de oído lleva la parte y cuántas van
  cuentaX=()=>enHilo()&&parte().oye?[1,hizoX()?1:0]:[0,0],
  // Con la voz apagada, o si se pide verla, sale escrita en español como todas
  claveO=o=>o.oido+(S.tot||0),tapada=o=>!!o?.oido&&!S.off.voz&&LEIDA!==claveO(o);
// Qué frase de oído toca ahora, si toca. En la práctica libre, una cada cuatro
function turno(){if(PRU||TALE||FOCO)return null;
  if(LIBRE){if(LT<0||LT>(S.tot||0))LT=S.tot||0;return(S.tot||0)-LT<3?null:rnd(oidas())[0]||null}
  if(!enHilo()||repasa())return null;const o=parte().oye;return o&&S.b>=o.en&&!hizoX()?o:null}
// Se ve igual que un pedido escrito: el mismo lugar, la misma letra. La frase se toca para oírla otra vez
function ponOido(m,o){const k=claveO(o),p=m.querySelector('p'),di=()=>{again(p.querySelector('.oi'),'pop',500);speak(vozO(o.oido))};m.querySelector(':scope>button')?.remove();m.classList.remove('con');
  p.innerHTML=`<button class="oi" aria-label="Escuchar otra vez">${EAR}Arma lo que dice Sensei.</button><button class="ve" aria-label="Verla en español">leer</button>`;p.querySelector('.oi').onclick=di;p.querySelector('.ve').onclick=()=>{LEIDA=k;ui()};
  if(SONO!==k){SONO=k;const id=run;setTimeout(()=>{if(id===run&&p.isConnected)di()},500)}}
// ---- El sticker parecido ----
const parecida=()=>{if(PRU||FOCO||!MI||MI.oido||MI.op||MI.fus||MI.ini||MI.rep===3||MI.une)return'';if(enHilo()?!parte().oye||S.vi.includes('Z'+S.p):(S.tot||0)%6!==2)return'';return usaPal(MI).find(w=>PARECE[w]&&wk(w)&&KIN[w]&&HAND.includes(w))||''};
const trazado=t=>[...t].map(c=>`<svg viewBox="4 4 101 101" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${STROKES[c].map(d=>`<path d="${d}"/>`).join('')}</g></svg>`).join('');
const soloKanji=(b,t)=>{b.className='stk po kk';b.innerHTML=trazado(t);b.style.setProperty('--c','#6B57A5');return b};
function ponParecida(t){const w=parecida();if(!w)return;const b=t.querySelector(`[data-w="${w}"]`);if(!b)return;
  if(!busy&&!S.vi.includes('par')){S.vi.push('par');save();const id=run;busy=1;dice('Sensei','Algunos kanji se parecen mucho. Míralos bien antes de pegar.').then(()=>{if(id===run)home()});return 1}soloKanji(b,KIN[w][0]);b.setAttribute('aria-label',KIN[w][0]);
  const x=PARECE[w],f=soloKanji(document.createElement('button'),x);f.setAttribute('aria-label',x);f.onclick=()=>{if(busy)return;fallo();$('say').textContent=`Ese es ${x}, ${PARES[x]}.`;again(f,'mal',420);son('mal')};
  // A veces antes, a veces después
  ((S.tot||0)+S.p)%2?b.before(f):b.after(f)}
