// Une src/ en un solo archivo: public/index.html (y copia las páginas sueltas de src/paginas).
import { readFileSync as lee, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { partir, esDePago } from '../api/_lib/partir.js';
const raiz = fileURLToPath(new URL('..', import.meta.url)), src = raiz + 'src/', sal = raiz + 'public/';
const css = ['base', 'muro', 'cuento', 'casa'].map(n => lee(`${src}css/${n}.css`, 'utf8')).join('');
// El orden importa: todo comparte un mismo ámbito. Las historias van en orden de nombre de archivo.
const historias = readdirSync(src + 'js/historias').filter(f => f.endsWith('.js')).sort((a, b) => parseInt(a) - parseInt(b)).map(f => 'historias/' + f.slice(0, -3));
// PAGO=1 enciende el cobro después del primer cuento: los demás salen sin lo de adentro. Sin eso, el juego va entero, como siempre
const cobra = process.env.PAGO === '1';
const fuente = n => { const t = lee(`${src}js/${n}.js`, 'utf8'); return cobra && n.startsWith('historias/') && esDePago(n.slice(10)) ? partir(t).map(p => p.afuera).join('\n') : t; };
const js = `const COBRA=${cobra};\n` + ['arte', 'arte-cielo', 'arte-cuentos', 'arte-tenebroso', 'arte-plato', 'arte-ropa', 'arte-mapa', 'arte-libro', 'arte-voz', 'arte-semana', 'nucleo', 'sonido-datos', 'sonido', 'voz', 'motor', ...historias.slice(0, 1), 'palabras', ...historias.slice(1), 'nuevas', 'uniones', 'repaso', 'cuento', 'casa', 'cuenta', 'pase'].map(fuente).join('\n');
rmSync(sal, { recursive: true, force: true }); mkdirSync(sal, { recursive: true });
const temp = sal + '_rev.js'; writeFileSync(temp, `{\n${js}\n}`); execFileSync(process.execPath, ['--check', temp]); rmSync(temp);
const html = lee(src + 'index.html', 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js);
writeFileSync(sal + 'index.html', html);
// Lo que las páginas dicen del pago, entre <!--PAGO--> y <!--/PAGO-->, sale solo cuando se cobra
readdirSync(src + 'paginas').filter(f => cobra || f !== 'terminos.html').forEach(f => { const t = lee(src + 'paginas/' + f, 'utf8'); writeFileSync(sal + f, cobra ? t.replace(/<!--\/?PAGO-->/g, '') : t.replace(/<!--PAGO-->[\s\S]*?<!--\/PAGO-->\n?/g, '')); });
// La voz grabada: un paquete por cuento (ver src/js/voz.js)
cpSync(src + 'voz', sal + 'voz', { recursive: true });
console.log('public/index.html', Math.round(html.length / 1024) + ' KB' + (cobra ? ', con pago' : ''));
