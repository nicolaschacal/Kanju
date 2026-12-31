// Utilidades del servidor (Vercel Functions + Neon). Los archivos de api/_lib no son endpoints.
import { neon } from '@neondatabase/serverless';
import { createHash, randomBytes } from 'node:crypto';

let _sql = null;
export const sql = (...a) => (_sql ??= neon(process.env.DATABASE_URL))(...a);
export const _usarSqlDePrueba = f => { _sql = f; }; // solo pruebas locales (PGlite)

export class ErrorHttp extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const MAX = 300_000; // bytes de un pedido

async function leerCuerpo(req) {
  if (req.method === 'GET') return {};
  if (Number(req.headers['content-length'] || 0) > MAX) throw new ErrorHttp(413, 'cuerpo-grande');
  let o;
  try { // en Vercel, req.body ya viene leído (y tira si el JSON está mal)
    o = req.body;
    if (o === undefined && typeof req.on === 'function') {
      let s = '';
      for await (const c of req) { s += c; if (s.length > MAX) throw new ErrorHttp(413, 'cuerpo-grande'); }
      o = s;
    }
    if (Buffer.isBuffer(o)) o = o.toString('utf8');
    if (typeof o === 'string') o = o ? JSON.parse(o) : {};
  } catch (e) { throw e instanceof ErrorHttp ? e : new ErrorHttp(400, 'json-invalido'); }
  return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
}

// Las apps de iPhone y Android y el programa de computadora llaman desde estas direcciones, no desde la de la web
const APPS = new Set(['capacitor://localhost', 'https://localhost', 'app://kanju']);

// metodos: { GET: async (req, cuerpo) => datos | { status, datos } }
export const endpoint = metodos => async (req, res) => {
  const responder = (status, datos) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(datos ?? {})); };
  if (APPS.has(req.headers.origin)) {
    res.setHeader('Access-Control-Allow-Origin', req.headers.origin); res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type'); res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE'); res.setHeader('Access-Control-Max-Age', '86400');
    if (req.method === 'OPTIONS') return responder(204);
  }
  if (!Object.hasOwn(metodos, req.method)) return responder(405, { error: 'metodo-no-permitido' });
  try {
    const r = await metodos[req.method](req, await leerCuerpo(req));
    return r?.status ? responder(r.status, r.datos) : responder(200, r);
  } catch (e) {
    if (e instanceof ErrorHttp) return responder(e.status, { error: e.message });
    console.error(e);
    return responder(500, { error: 'error-interno' });
  }
};

// Del token de sesión solo se guarda su SHA-256
export const hashToken = t => createHash('sha256').update(String(t)).digest('hex');
export const nuevoToken = () => randomBytes(32).toString('base64url');
export async function autenticar(req) {
  const m = /^Bearer ([\w-]{20,100})$/.exec(req.headers.authorization || '');
  if (!m) throw new ErrorHttp(401, 'sin-token');
  const h = hashToken(m[1]);
  const [c] = await sql`SELECT c.*, s.token_hash FROM sesiones s JOIN cuentas c ON c.id = s.cuenta_id WHERE s.token_hash = ${h}`;
  if (!c) throw new ErrorHttp(401, 'token-invalido');
  return c;
}

// Máximo de pedidos por minuto y por clave
export async function limitar(clave, maximo) {
  const [r] = await sql`
    INSERT INTO limites (clave, ventana, cuenta) VALUES (${clave}, now(), 1)
    ON CONFLICT (clave) DO UPDATE SET
      cuenta  = CASE WHEN limites.ventana < now() - interval '1 minute' THEN 1 ELSE limites.cuenta + 1 END,
      ventana = CASE WHEN limites.ventana < now() - interval '1 minute' THEN now() ELSE limites.ventana END
    RETURNING cuenta`;
  if (r.cuenta > maximo) throw new ErrorHttp(429, 'demasiados-pedidos');
}
export const ipDe = req => hashToken(String(req.headers['x-forwarded-for'] || '?').split(',')[0].trim()).slice(0, 24);

// ---------- Avance ----------
export function limpiarProgreso(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return {};
  if (JSON.stringify(p).length > MAX * .9) throw new ErrorHttp(413, 'progreso-grande');
  return p;
}
// Cuánto se jugó: partes de cuento terminadas, después yokai despiertos y frases distintas. Decide quién gana si hay dos copias.
export function avance(p) {
  const n = x => Math.min(99, Math.max(0, Number(x) || 0)), largo = x => (Array.isArray(x) ? x.length : x && typeof x === 'object' ? Object.keys(x).length : 0);
  const partes = n(p?.mx) + Object.values(p?.hs && typeof p.hs === 'object' ? p.hs : {}).reduce((s, h) => s + n(h?.mx), 0);
  return partes * 1e6 + Math.min(999, largo(p?.aw)) * 1e3 + Math.min(999, largo(p?.ph));
}
