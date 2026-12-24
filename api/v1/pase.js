// GET (Bearer opcional) → { pase, precio, clave, regalo }. Sin cuenta, solo el precio.
// POST (Bearer) → vuelve a preguntarle a Paddle por la última compra de esta cuenta: al terminar de pagar y en «Restaurar» → { pase }
import { endpoint, autenticar, limitar, ipDe } from '../_lib/comun.js';
import { precio, clavePublica, configurado } from '../_lib/cobro.js';
import { pase, pon, alJuego, hayRegalo } from '../_lib/pases.js';
export default endpoint({
  GET: async req => {
    if (!process.env.DATABASE_URL) return { pase: null, precio: null };
    await limitar('pase|' + ipDe(req), 60);
    const c = req.headers.authorization ? await autenticar(req) : null;
    // sin conexión con Paddle se responde igual quién tiene el pase; el muro dice que no pudo cargar el precio
    return { pase: c ? alJuego(await pase(c)) : null, precio: await precio().catch(() => null), clave: configurado() ? clavePublica() : null, regalo: hayRegalo() };
  },
  POST: async req => { const c = await autenticar(req); await limitar('restaurar|' + c.id, 30); let p = await pase(c); if (!p && c.compra) { await pon(c.compra); p = await pase(c); } return { pase: alJuego(p) }; }
});
