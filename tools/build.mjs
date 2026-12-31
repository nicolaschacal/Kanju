// Une src/ en un solo archivo: public/index.html (y copia las páginas sueltas de src/paginas).
import { readFileSync as lee, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const raiz = fileURLToPath(new URL('..', import.meta.url)), src = raiz + 'src/', sal = raiz + 'public/';
const css = ['base', 'muro', 'cuento', 'casa', 'ancha'].map(n => lee(`${src}css/${n}.css`, 'utf8')).join('');
// El orden importa: todo comparte un mismo ámbito. Las historias van en orden de nombre de archivo.
const historias = readdirSync(src + 'js/historias').filter(f => f.endsWith('.js')).sort((a, b) => parseInt(a) - parseInt(b)).map(f => 'historias/' + f.slice(0, -3));
const js = ['arte', 'arte-cielo', 'arte-cuentos', 'arte-tenebroso', 'arte-plato', 'arte-ropa', 'arte-mapa', 'arte-libro', 'arte-voz', 'arte-semana', 'arte-muebles', 'arte-tren', 'arte-familia', 'arte-hermanos', 'arte-amiga', 'arte-tienda', 'arte-comedor', 'arte-sueter', 'arte-oficina', 'arte-biblioteca', 'arte-llamada', 'arte-lugares', 'arte-fuego', 'arte-hospital', 'arte-tiempo', 'arte-hotel', 'arte-muneco', 'arte-cine', 'nucleo', 'sonido-datos', 'sonido', 'voz', 'ambiente', 'motor', ...historias.slice(0, 1), 'palabras', ...historias.slice(1), 'mas', 'nuevas', 'uniones', 'repaso', 'sobras', 'ejercicios', 'cuento', 'casa', 'teclado', 'cuenta'].map(n => lee(`${src}js/${n}.js`, 'utf8')).join('\n');
rmSync(sal, { recursive: true, force: true }); mkdirSync(sal, { recursive: true });
const temp = sal + '_rev.js'; writeFileSync(temp, `{\n${js}\n}`); execFileSync(process.execPath, ['--check', temp]); rmSync(temp);
const html = lee(src + 'index.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js);
writeFileSync(sal + 'index.html', html);
cpSync(src + 'paginas', sal, { recursive: true });
// Los íconos del logo (los dibuja apps/herramientas/iconos.cjs a partir de src/logo/logo.svg)
for (const f of ['favicon.ico', 'favicon.svg', 'icono-192.png', 'apple-touch-icon.png']) cpSync(src + 'logo/' + f, sal + f);
// La voz grabada: un paquete por cuento (ver src/js/voz.js)
cpSync(src + 'voz', sal + 'voz', { recursive: true });
// Pisadas, lluvia, viento… (ver src/js/ambiente.js)
cpSync(src + 'sonidos', sal + 'sonidos', { recursive: true });
console.log('public/index.html', Math.round(html.length / 1024) + ' KB');
