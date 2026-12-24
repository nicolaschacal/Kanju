// GET (Bearer) ?v=versión → los cuentos de pago, solo a quien los tiene: { v, c } o { v } si ya están al día. Sin pase, 402.
import { endpoint, autenticar, limitar } from '../_lib/comun.js';
import { exigePase } from '../_lib/pases.js';
import { contenido } from '../_lib/partir.js';
let todo = null;
export default endpoint({
  GET: async req => {
    const c = await autenticar(req); await limitar('cuentos|' + c.id, 20); await exigePase(c);
    todo ??= contenido(process.cwd() + '/src/js/historias'); // vercel.json los incluye en esta función
    return new URL(req.url, 'http://x').searchParams.get('v') === todo.version ? { v: todo.version } : { v: todo.version, c: todo.cuentos };
  }
});
