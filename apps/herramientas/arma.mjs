// Arma apps/www: el mismo juego de la web (public/), listo para funcionar sin conexión dentro de una app.
//   npm run arma      (desde apps/; primero corre tools/build.mjs, el de la web)
// No hay copias del juego aquí: cuentos, voces y sonidos salen siempre de src/.
import { readFileSync as lee, writeFileSync, mkdirSync, cpSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const aqui = fileURLToPath(new URL('..', import.meta.url)), web = aqui + '../public/', sal = aqui + 'www/';
if (!existsSync(web + 'index.html')) throw new Error('Falta public/: corre antes «node tools/build.mjs»');
rmSync(sal, { recursive: true, force: true }); mkdirSync(sal + 'letras', { recursive: true });
cpSync(web, sal, { recursive: true }); rmSync(sal + 'entrar.html', { force: true }); // esa página vive solo en la web

// ---- Las letras, adentro. Son las mismas de Google Fonts (paquetes @fontsource, licencia OFL) ----
const LETRAS = [['potta-one', [400]], ['zen-maru-gothic', [500, 700, 900]]];
let css = '', cubre = {};
for (const [paquete, pesos] of LETRAS) {
  const de = `${aqui}node_modules/@fontsource/${paquete}/`;
  cubre[paquete] = new Set();
  for (const peso of pesos) for (let [bloque] of lee(`${de}${peso}.css`, 'utf8').matchAll(/@font-face \{[^}]*\}/g)) {
    const archivo = bloque.match(/files\/([\w-]+\.woff2)/)[1];
    cpSync(`${de}files/${archivo}`, `${sal}letras/${archivo}`);
    css += bloque.replace(/src: [^;]+;/, `src: url(${archivo}) format("woff2");`) + '\n';
    for (const r of bloque.match(/unicode-range: ([^;]+)/)[1].split(',')) {
      let [a, z] = r.trim().slice(2).split('-').map(x => parseInt(x, 16));
      for (z ??= a; a <= z; a++) cubre[paquete].add(a);
    }
  }
  cpSync(de + 'LICENSE', `${sal}letras/${paquete}-OFL.txt`);
}
writeFileSync(sal + 'letras/letras.css', css);

// ---- Los identificadores de Google de estas apps (públicos): apps/cuentas.json ----
const IDS = JSON.parse(lee(aqui + 'cuentas.json', 'utf8'));
for (const [k, v] of Object.entries(IDS)) if (v && !/^[\w-]+\.apps\.googleusercontent\.com$/.test(v)) throw new Error(`cuentas.json: «${k}» no parece un id de cliente de Google`);
// En iPhone, Google vuelve a la app por una dirección hecha con ese id al revés: va en el Info.plist
{
  const f = aqui + 'ios/App/App/Info.plist', al = IDS.googleIos && IDS.googleIos.split('.').reverse().join('.');
  const limpio = lee(f, 'utf8').replace(/\t<key>CFBundleURLTypes<\/key>\n\t<array>[\s\S]*?\n\t<\/array>\n/, '');
  writeFileSync(f, al ? limpio.replace(/<\/dict>\n<\/plist>\s*$/, `\t<key>CFBundleURLTypes</key>\n\t<array>\n\t\t<dict>\n\t\t\t<key>CFBundleURLSchemes</key>\n\t\t\t<array>\n\t\t\t\t<string>${al}</string>\n\t\t\t</array>\n\t\t</dict>\n\t</array>\n</dict>\n</plist>\n`) : limpio);
}

// ---- La página. Cada cambio tiene que encontrar su lugar; si no, se corta aquí y no sale una app rota ----
let html = lee(sal + 'index.html', 'utf8');
const cambia = (de, a, veces = 1) => {
  const n = html.split(de).length - 1;
  if (veces ? n !== veces : !n) throw new Error(`Esperaba ${veces || 'al menos 1'} de «${de}» en index.html y hay ${n}`);
  html = html.split(de).join(a);
};
cambia(html.match(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/)?.[0] ?? 'Google Fonts',
  `<link rel="stylesheet" href="letras/letras.css">\n<script>window.KANJU_IDS=${JSON.stringify(IDS)}</script>\n<script src="puente.js"></script>`);
// Android le pasa al juego el tamaño de la muesca y del teclado (MainActivity.java); en iPhone queda el valor de siempre
for (const [en, es] of [['top', 'arr'], ['bottom', 'aba'], ['left', 'izq'], ['right', 'der']])
  cambia(`env(safe-area-inset-${en},0px)`, `var(--sist-${es},env(safe-area-inset-${en},0px))`, 0);
writeFileSync(sal + 'index.html', html);
cpSync(aqui + 'puente/puente.js', sal + 'puente.js');

// ---- Avisos útiles al sumar cuentos ----
const faltan = [...new Set(html)].filter(c => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(c) && !cubre['potta-one'].has(c.codePointAt(0)));
if (faltan.length) console.log('Ojo, sin dibujo en Potta One (saldrán con otra letra):', faltan.join(' '));
const afuera = [...new Set([...html.matchAll(/https:\/\/[\w.-]+/g)].map(m => m[0]))].filter(u => !/accounts\.google|appleid\.cdn|kanju\.chaccal/.test(u));
if (afuera.length) console.log('Ojo, el juego nombra direcciones de internet:', afuera.join(' '));
console.log(`apps/www listo: ${readdirSync(aqui + '../src/js/historias').filter(f => /^[1-9]/.test(f)).length} cuentos, ${readdirSync(sal + 'voz').length} archivos de voz`);
