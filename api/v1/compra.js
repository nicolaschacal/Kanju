// POST (Bearer) → { id, clave }: prepara el pago de esta cuenta. GET (Bearer) → { url }: el recibo y, si es suscripción, dónde cancelarla
import { endpoint, sql, autenticar, limitar, ErrorHttp } from '../_lib/comun.js';
import { configurado, nuevaCompra, clavePublica, portal } from '../_lib/cobro.js';
import { pase, pon } from '../_lib/pases.js';
export default endpoint({
  POST: async req => {
    const c = await autenticar(req); if (!configurado()) throw new ErrorHttp(503, 'pago-no-configurado');
    await limitar('comprar|' + c.id, 10);
    // si ya pagó y el aviso venía en camino, no se le cobra otra vez
    if (!await pase(c) && c.compra) await pon(c.compra);
    if (await pase(c)) return { status: 409, datos: { error: 'ya-lo-tienes' } };
    const [v] = await sql`SELECT cliente FROM pases WHERE cuenta_id = ${c.id} AND origen = 'web'`, id = await nuevaCompra(c.id, v?.cliente);
    await sql`UPDATE cuentas SET compra = ${id} WHERE id = ${c.id}`;
    return { id, clave: clavePublica() };
  },
  GET: async req => { const c = await autenticar(req); await limitar('recibo|' + c.id, 10); const p = await pase(c); if (!p?.cliente) throw new ErrorHttp(404, 'sin-recibo'); return { url: await portal(p.cliente) }; }
});
