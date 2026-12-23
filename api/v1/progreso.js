// GET (Bearer) → { progreso, version }
// PUT (Bearer) { progreso, version, fuerza? } → { version }. Si otro dispositivo guardó antes: 409 con la versión
//   actual y quién gana ('cuenta' trae su progreso; 'dispositivo' reintenta con la versión nueva).
import { endpoint, sql, autenticar, limitar, limpiarProgreso, avance } from '../_lib/comun.js';
export default endpoint({
  GET: async req => { const c = await autenticar(req); return { progreso: c.progreso, version: c.version }; },
  PUT: async (req, { progreso, version, fuerza }) => {
    const c = await autenticar(req), p = limpiarProgreso(progreso);
    await limitar('guardar|' + c.id, 60);
    const [r] = await sql`UPDATE cuentas SET progreso = ${JSON.stringify(p)}::jsonb, version = version + 1, actualizado = now()
      WHERE id = ${c.id} AND (version = ${Number(version) | 0} OR ${!!fuerza}) RETURNING version`;
    if (r) return { version: r.version };
    const [a] = await sql`SELECT progreso, version FROM cuentas WHERE id = ${c.id}`;
    return { status: 409, datos: avance(p) > avance(a.progreso) ? { gana: 'dispositivo', version: a.version } : { gana: 'cuenta', version: a.version, progreso: a.progreso } };
  }
});
