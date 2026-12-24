// Quién tiene Kanju completo. La respuesta vive en el servidor: el navegador solo la muestra.
import { sql, ErrorHttp } from './comun.js';
import { mira } from './cobro.js';

// Copia en la base lo que Paddle dice hoy de una compra. Da igual el orden o las veces que llegue un aviso: siempre se vuelve a preguntar
export async function pon(id) {
  const c = await mira(id); if (!c || !/^[0-9a-f-]{36}$/.test(c.cuenta)) return null;
  if (c.vale) await sql`INSERT INTO pases (cuenta_id, origen, hasta, cliente, compra) SELECT id, 'web', ${c.hasta?.toISOString() ?? null}::timestamptz, ${c.cliente}::text, ${c.compra}::text FROM cuentas WHERE id = ${c.cuenta}::uuid
    ON CONFLICT (cuenta_id, origen) DO UPDATE SET hasta = EXCLUDED.hasta, cliente = EXCLUDED.cliente, compra = EXCLUDED.compra, actualizado = now()`;
  // una compra devuelta solo quita su propio pase
  else await sql`DELETE FROM pases WHERE cuenta_id = ${c.cuenta}::uuid AND origen = 'web' AND compra = ${c.compra}`;
  return c;
}

// Quien ya iba por el segundo cuento o más allá antes del cobro. Solo mientras dure REGALO_HASTA (una fecha: 2027-01-31)
export const hayRegalo = () => Date.parse(process.env.REGALO_HASTA || '') > Date.now();
const veterano = p => { const de = { ...(p?.hs && typeof p.hs === 'object' ? p.hs : {}) }; if (typeof p?.h === 'string') de[p.h] = p; return Object.entries(de).some(([h, q]) => h !== 'arbol' && Number(q?.mx) > 0); };

// → { origen, desde, hasta } o null
export async function pase(cuenta) {
  const busca = async () => (await sql`SELECT origen, creado AS desde, hasta, cliente, compra FROM pases WHERE cuenta_id = ${cuenta.id} AND (hasta IS NULL OR hasta > now()) ORDER BY hasta DESC NULLS FIRST LIMIT 1`)[0] || null;
  let p = await busca();
  if (!p && hayRegalo() && veterano(cuenta.progreso)) { await sql`INSERT INTO pases (cuenta_id, origen) VALUES (${cuenta.id}, 'regalo') ON CONFLICT DO NOTHING`; p = await busca(); }
  return p;
}
export const alJuego = p => p && { origen: p.origen, desde: p.desde, hasta: p.hasta, recibo: !!p.cliente };
export async function exigePase(cuenta) { const p = await pase(cuenta); if (!p) throw new ErrorHttp(402, 'sin-pase'); return p; }
