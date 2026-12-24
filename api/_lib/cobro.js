// Todo lo que se habla con Paddle, el servicio que cobra en la web. Si algún día se cambia de servicio, se cambia este archivo.
//   PADDLE_API_KEY       clave del servidor. Las de prueba dicen «_sdbx_» y van solas al Paddle de prueba.
//   PADDLE_CLIENT_TOKEN  clave pública, la que usa la página para abrir el pago («test_…» o «live_…»).
//   PADDLE_PRICE_ID      precio que se vende. Si cambia, el nuevo va primero y el viejo queda después, separado por coma.
//   PADDLE_WEBHOOK_SECRET  firma de los avisos que Paddle manda a /api/v1/aviso.
// Pago único o suscripción: lo decide el precio creado en Paddle. El juego lo lee de ahí y dice lo que corresponde.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { ErrorHttp } from './comun.js';

const E = process.env, lista = v => String(v || '').split(',').map(s => s.trim()).filter(Boolean);
const precios = () => lista(E.PADDLE_PRICE_ID);
export const configurado = () => !!(E.PADDLE_API_KEY && E.PADDLE_CLIENT_TOKEN && precios().length);
export const clavePublica = () => E.PADDLE_CLIENT_TOKEN || null;

let _pide = (...a) => fetch(...a);
export const _usarPaddleDePrueba = f => { _pide = f; guardado = null; }; // solo pruebas
async function pide(metodo, ruta, cuerpo) {
  if (!E.PADDLE_API_KEY) throw new ErrorHttp(503, 'pago-no-configurado');
  const base = E.PADDLE_API_KEY.includes('_sdbx_') ? 'https://sandbox-api.paddle.com' : 'https://api.paddle.com';
  let r;
  try { r = await _pide(base + ruta, { method: metodo, headers: { Authorization: 'Bearer ' + E.PADDLE_API_KEY, 'Paddle-Version': '1', ...(cuerpo ? { 'Content-Type': 'application/json' } : {}) }, body: cuerpo ? JSON.stringify(cuerpo) : undefined, signal: AbortSignal.timeout(9000) }); } catch (e) { throw new ErrorHttp(502, 'pago-sin-conexion'); }
  if (r.status === 404) return null;
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { console.error('Paddle', metodo, ruta.split('?')[0], r.status, d?.error?.code); throw new ErrorHttp(502, 'pago-error'); }
  return d.data;
}

// El precio que se muestra es el que cobra Paddle: no hay otro escrito en el juego
let guardado = null;
export async function precio() {
  if (!configurado()) return null;
  if (guardado && Date.now() - guardado.t < 6e5) return guardado.p;
  const d = await pide('GET', '/prices/' + precios()[0]); if (!d) throw new ErrorHttp(502, 'pago-sin-precio');
  const p = { monto: Number(d.unit_price.amount), moneda: d.unit_price.currency_code, cada: d.billing_cycle ? { n: d.billing_cycle.frequency, que: d.billing_cycle.interval } : null, incluyeImpuestos: d.tax_mode === 'internal' };
  guardado = { t: Date.now(), p }; return p;
}

// Prepara la compra, atada a la cuenta de quien juega. El pago se abre en la página con este id
export async function nuevaCompra(cuentaId, cliente) {
  const d = await pide('POST', '/transactions', { items: [{ price_id: precios()[0], quantity: 1 }], custom_data: { juego: 'kanju', cuenta: cuentaId }, ...(cliente ? { customer_id: cliente } : {}) });
  if (!d) throw new ErrorHttp(502, 'pago-error');
  return d.id;
}

const nuestro = d => d?.custom_data?.juego === 'kanju' && d.items?.some(i => precios().includes(i.price?.id ?? i.price_id)) ? d.custom_data.cuenta : null;
// Qué dice Paddle hoy de una compra: { cuenta, vale, hasta, cliente, compra }. null si no es de Kanju
export async function mira(id) {
  if (!/^(txn|sub)_[a-z0-9]{5,60}$/.test(String(id))) return null;
  if (id.startsWith('sub_')) {
    const d = await pide('GET', '/subscriptions/' + id), cuenta = nuestro(d); if (!cuenta) return null;
    // con un cobro fallido, una semana para arreglarlo; mientras, se sigue jugando
    const hasta = d.status === 'past_due' ? +new Date(d.current_billing_period?.starts_at || 0) + 7 * 864e5 : +new Date(d.current_billing_period?.ends_at || 0) + 864e5;
    return { cuenta, vale: ['active', 'trialing', 'past_due'].includes(d.status) && hasta > Date.now(), hasta: new Date(hasta), cliente: d.customer_id, compra: d.id, sigue: d.scheduled_change?.action !== 'cancel' };
  }
  const d = await pide('GET', `/transactions/${id}?include=adjustments`), cuenta = nuestro(d); if (!cuenta) return null;
  if (d.subscription_id) return mira(d.subscription_id);
  const devuelto = (d.adjustments || []).filter(a => a.status === 'approved' && ['refund', 'chargeback'].includes(a.action)).reduce((s, a) => s + Math.abs(Number(a.totals?.total) || 0), 0), total = Number(d.details?.totals?.grand_total ?? d.details?.totals?.total) || 0;
  const entero = (d.adjustments || []).some(a => a.status === 'approved' && ['refund', 'chargeback'].includes(a.action) && a.type === 'full');
  return { cuenta, vale: ['paid', 'completed'].includes(d.status) && !entero && !(total && devuelto >= total), hasta: null, cliente: d.customer_id, compra: d.id };
}
export async function portal(cliente) { const d = await pide('POST', `/customers/${cliente}/portal-sessions`, {}); return d?.urls?.general?.overview || null; }
export const cancela = id => pide('POST', `/subscriptions/${id}/cancel`, { effective_from: 'immediately' });

// Firma de un aviso: HMAC de «hora:cuerpo», con el cuerpo tal cual llegó
export function firmaVale(cabecera, crudo) {
  const partes = String(cabecera || '').split(';').map(p => p.split('=')), ts = partes.find(p => p[0] === 'ts')?.[1], secreto = E.PADDLE_WEBHOOK_SECRET;
  if (!secreto || !ts || Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const bien = createHmac('sha256', secreto).update(ts + ':' + crudo).digest();
  return partes.some(([k, v]) => { if (k !== 'h1') return false; const b = Buffer.from(String(v), 'hex'); return b.length === bien.length && timingSafeEqual(b, bien); });
}
