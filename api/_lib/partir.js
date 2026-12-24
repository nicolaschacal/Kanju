// Parte cada cuento de pago en dos: lo que se ve de afuera (título, tapa, nombres de las partes) y el cuento en sí.
// Con el pago encendido (PAGO=1), al navegador llega solo lo de afuera; lo demás lo entrega api/v1/cuentos.js a quien ya lo tiene.
// Los archivos de src/js/historias/ no cambian: se leen tal cual están.
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const DENTRO = ['llega', 'trazos', 'ya', 'para', 'ex'], DE_PARTE = ['s', 'b', 'pr'];
export const archivos = dir => readdirSync(dir).filter(f => f.endsWith('.js')).sort((a, b) => parseInt(a) - parseInt(b));
// El primer cuento es gratis; 0-palabras.js es el diccionario de todos
export const esDePago = f => parseInt(f) > 1;

export function partir(codigo) {
  const c = vm.createContext({ CUENTOS: {} }); vm.runInContext(codigo, c);
  return Object.entries(c.CUENTOS).map(([h, C]) => {
    const dentro = Object.fromEntries(DENTRO.filter(k => k in C).map(k => [k, C[k]]));
    dentro.pts = C.pts.map(p => Object.fromEntries(DE_PARTE.filter(k => k in p).map(k => [k, Array.from(p[k], x => x ?? [])])));
    // un cuento vacío tiene que ser un cuento válido: el resto del juego lo recorre sin saber que falta
    const afuera = { ...C, falta: 1, para: C.pts.map(() => []), ex: [], pts: C.pts.map(p => Object.fromEntries(Object.entries(p).filter(([k]) => !DE_PARTE.includes(k)))) };
    for (const k of ['llega', 'trazos', 'ya']) delete afuera[k];
    const js = v => typeof v === 'function' ? v.toString() : v && typeof v === 'object' && !Array.isArray(v) ? `{${Object.entries(v).map(([k, x]) => JSON.stringify(k) + ':' + js(x)).join(',')}}` : Array.isArray(v) ? `[${Array.from(v, js).join(',')}]` : JSON.stringify(v) ?? 'undefined';
    return { h, dentro, afuera: `CUENTOS.${h}=${js(afuera)};` };
  });
}

// Todo lo de adentro, con una versión que cambia solo si cambia algún cuento
export function contenido(dir) {
  const cuentos = {};
  archivos(dir).filter(esDePago).forEach(f => partir(readFileSync(dir + '/' + f, 'utf8')).forEach(({ h, dentro }) => { cuentos[h] = dentro; }));
  return { cuentos, version: createHash('sha256').update(JSON.stringify(cuentos)).digest('hex').slice(0, 12) };
}
