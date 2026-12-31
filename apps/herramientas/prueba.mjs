// Comprueba una app ya abierta y deja fotos:  node herramientas/prueba.mjs <puerto> <carpeta> [android]
import { mkdirSync, writeFileSync } from 'node:fs';
import { conecta } from './cdp.mjs';
const [puerto, sal, tipo = 'computadora'] = process.argv.slice(2), w = ms => new Promise(r => setTimeout(r, ms));
mkdirSync(sal, { recursive: true });
let c = await conecta(puerto), mal = 0;
const ve = (t, ok, x = '') => { console.log((ok ? 'BIEN ' : 'MAL  ') + t + (x ? ' · ' + x : '')); if (!ok) mal++ };
const foto = async n => writeFileSync(`${sal}/${n}.png`, await c.foto());
const espera = async (js, ms = 30000) => { const t0 = Date.now(); for (;;) { if (await c.js(`!!(${js})`).catch(() => 0)) return true; if (Date.now() - t0 > ms) return false; await w(300) } };
const toca = t => c.js(`(()=>{const b=[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>4).reverse().find(b=>(b.getAttribute('aria-label')||b.textContent).includes(${JSON.stringify(t)}));b?.click();return !!b})()`);

ve('abre la portada', await espera(`document.querySelector('[aria-label="Toca la oscuridad"]')`)); await w(3500); await foto('1-portada');
ve('pantalla', true, await c.js(`innerWidth+'x'+innerHeight+' '+(document.documentElement.className||'telefono')+' muesca '+getComputedStyle(document.getElementById('seg')).padding`));
const letras = await c.js(`Promise.all([['400 40px "Potta One"','木火'],['700 20px "Zen Maru Gothic"','ねこ'],['500 20px "Zen Maru Gothic"','Kanju'],['900 20px "Zen Maru Gothic"','Kanju']].map(([f,t])=>document.fonts.load(f,t).then(l=>l.length))).then(l=>l.join())`);
ve('las letras vienen adentro', !letras.split(',').includes('0') && !(await c.js(`!!document.querySelector('link[href*="googleapis"]')`)), letras);
const audio = await c.js(`(async()=>{const i=await(await fetch('voz/voces.json')).json(),a=new OfflineAudioContext(1,44100,44100),l=[];for(const p of Object.keys(i).filter(k=>/^sl?\\d/.test(k))){const r=await fetch('voz/'+p+'.mp3');if(!r.ok){l.push('falta '+p);continue}const b=await r.arrayBuffer(),k=Object.values(i[p])[0];const d=await a.decodeAudioData(b.slice(k[0],k[0]+k[1]));if(!(d.duration>.1))l.push('mudo '+p)}return JSON.stringify({n:Object.keys(i).length,mal:l})})()`);
ve('las voces se abren', JSON.parse(audio).mal.length === 0, audio);
await toca('oscuridad'); await w(6000); await foto('2-comienzo');
ve('empieza el primer cuento', await espera(`!document.getElementById('juego').classList.contains('fuera')`)); await w(2500); await foto('3-primer-cuento');
ve('guarda el avance', await espera(`localStorage.getItem('kanjuu-cuento')`));
if (tipo === 'android') {
  ve('la entrada con Google responde', await c.js(`Promise.race([Capacitor.Plugins.SocialLogin.initialize({google:{webClientId:'prueba.apps.googleusercontent.com',mode:'online'}}).then(()=>!!KanjuApp),new Promise(r=>setTimeout(r,5000))])`));
  let copia = false;
  for (let i = 0; i < 15 && !copia; i++) { copia = await c.js(`Capacitor.Plugins.Preferences.get({key:'kanjuu-cuento'}).then(r=>!!r.value)`); if (!copia) await w(1500) }
  ve('hay copia del avance en el teléfono', copia);
  await c.js(`localStorage.clear();location.reload()`); await w(4000); c.cierra(); c = await conecta(puerto); await w(5000);
  ve('si el sistema borra el avance, vuelve de la copia', await c.js(`!!localStorage.getItem('kanjuu-cuento')`));
}
if (tipo === 'computadora') { await w(2500); ve('hay copia del avance en un archivo, para Steam', await c.js(`KanjuPC.lee()?.avance===localStorage.getItem('kanjuu-cuento')`)) }
for (const a of [...new Set(c.avisos)]) console.log('  ' + a);
ve('no sale a internet, salvo para la cuenta', !c.avisos.some(a => a.startsWith('SALE')));
ve('sin errores', !c.avisos.some(a => a.startsWith('ERROR')));
c.cierra(); console.log(mal ? `${mal} cosa(s) mal` : 'Todo bien'); process.exit(mal ? 1 : 0);
