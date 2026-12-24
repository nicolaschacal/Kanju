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

// → { origen, desde, hasta } o null
export async function pase(cuenta) {
  return (await sql`SELECT origen, creado AS desde, hasta, cliente, compra FROM pases WHERE cuenta_id = ${cuenta.id} AND (hasta IS NULL OR hasta > now()) ORDER BY hasta DESC NULLS FIRST LIMIT 1`)[0] || null;
}
export const alJuego = p => p && { origen: p.origen, desde: p.desde, hasta: p.hasta, recibo: !!p.cliente };
export async function exigePase(cuenta) { const p = await pase(cuenta); if (!p) throw new ErrorHttp(402, 'sin-pase'); return p; }
