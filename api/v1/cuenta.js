// POST { proveedor, idToken, progreso } → entra o crea la cuenta. Si había dos avances, queda el que llegó más lejos.
//   → { token, version, gana: 'dispositivo' } o { token, version, gana: 'cuenta', progreso }
// DELETE (Bearer) → elimina la cuenta, su avance, su pase y todas sus sesiones. Si paga una suscripción, primero se cancela.
import { endpoint, sql, autenticar, limitar, ipDe, nuevoToken, hashToken, limpiarProgreso, avance } from '../_lib/comun.js';
import { verificar } from '../_lib/proveedores.js';
import { cancela, mira } from '../_lib/cobro.js';

export default endpoint({
  POST: async (req, { proveedor, idToken, progreso }) => {
    await limitar('entrar|' + ipDe(req), 20);
    const sub = await verificar(proveedor, idToken), mio = limpiarProgreso(progreso), token = nuevoToken();
    const [nueva] = await sql`INSERT INTO cuentas (proveedor, proveedor_sub, progreso) VALUES (${proveedor}, ${sub}, ${JSON.stringify(mio)}::jsonb)
      ON CONFLICT (proveedor, proveedor_sub) DO NOTHING RETURNING id, version`;
    let c = nueva, gana = 'dispositivo';
    if (!c) {
      [c] = await sql`SELECT id, version, progreso FROM cuentas WHERE proveedor = ${proveedor} AND proveedor_sub = ${sub}`;
      if (avance(mio) > avance(c.progreso)) [c] = await sql`UPDATE cuentas SET progreso = ${JSON.stringify(mio)}::jsonb, version = version + 1, actualizado = now() WHERE id = ${c.id} RETURNING id, version`;
      else gana = 'cuenta';
    }
    await sql`INSERT INTO sesiones (token_hash, cuenta_id) VALUES (${hashToken(token)}, ${c.id})`;
    return { token, version: c.version, gana, ...(gana === 'cuenta' ? { progreso: c.progreso } : {}) };
  },
  DELETE: async req => {
    const c = await autenticar(req);
    for (const p of await sql`SELECT compra FROM pases WHERE cuenta_id = ${c.id} AND compra LIKE 'sub_%'`) if ((await mira(p.compra))?.vale) await cancela(p.compra);
    await sql`DELETE FROM cuentas WHERE id = ${c.id}`; return {};
  }
});
