import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite'; import { generateKeyPair, SignJWT } from 'jose';
process.env.GOOGLE_CLIENT_ID = 'web-g, app-g'; process.env.APPLE_CLIENT_ID = 'web-a'; process.env.DATABASE_URL = 'x';
const { _usarSqlDePrueba } = await import('../api/_lib/comun.js'), { _usarJwksDePrueba } = await import('../api/_lib/proveedores.js');
const db = new PGlite(); await db.exec(readFileSync(new URL('../api/_lib/esquema.sql', import.meta.url), 'utf8'));
_usarSqlDePrueba(async (t, ...v) => (await db.query(t.reduce((s, x, i) => s + '$' + i + x), v)).rows);
const { publicKey, privateKey } = await generateKeyPair('RS256'); _usarJwksDePrueba('google', publicKey); _usarJwksDePrueba('apple', publicKey);
const idt = (sub, aud = 'web-g', iss = 'https://accounts.google.com', exp = '5m') => new SignJWT({}).setProtectedHeader({ alg: 'RS256' }).setSubject(sub).setAudience(aud).setIssuer(iss).setIssuedAt().setExpirationTime(exp).sign(privateKey);
const llama = async (ruta, method, body, token) => { const h = (await import(`../api/v1/${ruta}.js`)).default; let out = ''; const res = { setHeader() {}, end(s) { out = s; } }; await h({ method, body, url: '/api/v1/' + ruta, headers: token ? { authorization: 'Bearer ' + token } : {} }, res); return { st: res.statusCode, d: JSON.parse(out) }; };
const P = (mx, o = {}) => ({ mx, hs: {}, aw: [], ph: {}, ...o });
let A, B;
test('config solo muestra el id de la web', async () => assert.deepEqual((await llama('config', 'GET')).d, { google: 'web-g', apple: 'web-a' }));
test('cuenta nueva guarda el avance del dispositivo', async () => { const r = await llama('cuenta', 'POST', { proveedor: 'google', idToken: await idt('u1'), progreso: P(3) }); assert.equal(r.st, 200); assert.equal(r.d.gana, 'dispositivo'); A = r.d; });
test('otro dispositivo con menos avance recibe el de la cuenta', async () => { const r = await llama('cuenta', 'POST', { proveedor: 'google', idToken: await idt('u1', 'app-g'), progreso: P(1) }); assert.equal(r.d.gana, 'cuenta'); assert.equal(r.d.progreso.mx, 3); B = r.d; });
test('guardar sube la versión; una copia vieja y menor no pisa', async () => {
  let r = await llama('progreso', 'PUT', { progreso: P(4), version: A.version }, A.token); assert.equal(r.d.version, 2);
  r = await llama('progreso', 'PUT', { progreso: P(3), version: B.version }, B.token); assert.equal(r.st, 409); assert.equal(r.d.gana, 'cuenta'); assert.equal(r.d.progreso.mx, 4);
  r = await llama('progreso', 'PUT', { progreso: P(1, { hs: { arbol: { mx: 6 } } }), version: 1 }, B.token); assert.equal(r.d.gana, 'dispositivo');
  r = await llama('progreso', 'PUT', { progreso: P(1, { hs: { arbol: { mx: 6 } } }), version: r.d.version }, B.token); assert.equal(r.st, 200);
  assert.equal((await llama('progreso', 'GET', undefined, A.token)).d.progreso.hs.arbol.mx, 6); });
test('empezar de nuevo vacía la copia', async () => { const r = await llama('progreso', 'PUT', { progreso: {}, version: 0, fuerza: 1 }, A.token); assert.equal(r.st, 200); assert.deepEqual((await llama('progreso', 'GET', undefined, B.token)).d.progreso, {}); });
test('tokens falsos, vencidos o de otra app no entran', async () => {
  for (const t of ['x', await idt('u1', 'otra'), await idt('u1', 'web-g', 'https://malo'), await idt('u1', 'web-g', undefined, '-1m')]) assert.equal((await llama('cuenta', 'POST', { proveedor: 'google', idToken: t, progreso: {} })).st, 401);
  assert.equal((await llama('cuenta', 'POST', { proveedor: 'toString', idToken: 'x' })).st, 422); assert.equal((await llama('progreso', 'GET')).st, 401); });
test('Apple es una cuenta aparte', async () => { const r = await llama('cuenta', 'POST', { proveedor: 'apple', idToken: await idt('u1', 'web-a', 'https://appleid.apple.com'), progreso: P(0) }); assert.equal(r.d.gana, 'dispositivo'); });
test('cerrar sesión solo afecta a ese dispositivo; eliminar borra todo', async () => {
  await llama('sesion', 'DELETE', undefined, B.token); assert.equal((await llama('progreso', 'GET', undefined, B.token)).st, 401); assert.equal((await llama('progreso', 'GET', undefined, A.token)).st, 200);
  await llama('cuenta', 'DELETE', undefined, A.token); assert.equal((await llama('progreso', 'GET', undefined, A.token)).st, 401); });
test('límite de entradas y de tamaño', async () => { let st; for (let i = 0; i < 25; i++) st = (await llama('cuenta', 'POST', { proveedor: 'google', idToken: 'x' })).st; assert.equal(st, 429); });
test('avance enorme se rechaza', async () => { const c = await import('../api/_lib/comun.js'); assert.throws(() => c.limpiarProgreso({ a: 'x'.repeat(4e5) }), /grande/); });

// ---------- Kanju completo ----------
// Un Paddle de mentira: guarda compras y suscripciones, y responde como la API
const { createHmac } = await import('node:crypto'), { _usarPaddleDePrueba } = await import('../api/_lib/cobro.js');
Object.assign(process.env, { PADDLE_API_KEY: 'pdl_sdbx_apikey_x', PADDLE_CLIENT_TOKEN: 'test_x', PADDLE_PRICE_ID: 'pri_nuevo, pri_viejo', PADDLE_WEBHOOK_SECRET: 'secreto' });
const T = {}, SU = {}, canceladas = []; let caido = false, n = 0;
_usarPaddleDePrueba(async (u, { method, body }) => {
  if (caido) throw new Error('red'); const { pathname: p } = new URL(u), b = body && JSON.parse(body), ok = d => new Response(JSON.stringify({ data: d }), { status: 200 });
  assert.match(u, /^https:\/\/sandbox-api/);
  if (p === '/prices/pri_nuevo') return ok({ unit_price: { amount: '499', currency_code: 'USD' }, billing_cycle: null, tax_mode: 'internal' });
  if (p === '/transactions' && method === 'POST') { const id = 'txn_prueba' + ++n; T[id] = { id, status: 'ready', customer_id: null, custom_data: b.custom_data, items: b.items.map(i => ({ price: { id: i.price_id } })), details: { totals: { grand_total: '499' } } }; return ok(T[id]); }
  const m = /^\/(transactions|subscriptions)\/(\w+)(\/cancel)?$/.exec(p); if (m?.[3]) { canceladas.push(m[2]); return ok({}); }
  if (/portal-sessions$/.test(p)) return ok({ urls: { general: { overview: 'https://customer-portal.paddle.com/x' } } });
  const d = m && (m[1] === 'transactions' ? T : SU)[m[2]]; return d ? ok(d) : new Response('{}', { status: 404 });
});
const aviso = async (tipo, data, { secreto = 'secreto', ts = Date.now() / 1000 | 0 } = {}) => { const s = JSON.stringify({ event_type: tipo, data }), h1 = createHmac('sha256', secreto).update(ts + ':' + s).digest('hex'); return (await (await import('../api/v1/aviso.js')).POST(new Request('http://x/api/v1/aviso', { method: 'POST', body: s, headers: { 'paddle-signature': `ts=${ts};h1=${h1}` } }))).status; };
const entra = async (sub, progreso = P(6)) => { await db.query('DELETE FROM limites'); return (await llama('cuenta', 'POST', { proveedor: 'google', idToken: await idt(sub), progreso })).d.token; };
const tiene = async t => (await llama('pase', 'GET', undefined, t)).d.pase, cuentos = t => llama('cuentos', 'GET', undefined, t), compra = async t => (await llama('compra', 'POST', {}, t)).d.id;

test('sin cuenta se ve el precio, y nada más', async () => { await db.query('DELETE FROM limites'); const r = await llama('pase', 'GET'); assert.deepEqual(r.d.precio, { monto: 499, moneda: 'USD', cada: null, incluyeImpuestos: true }); assert.equal(r.d.pase, null); assert.equal((await cuentos()).st, 401); assert.equal((await llama('compra', 'POST', {})).st, 401); });
test('sin pagar no hay cuentos, aunque el avance diga que sí', async () => { const t = await entra('p1', P(8, { h: 'fuego', pase: { origen: 'web' } })); assert.equal((await cuentos(t)).st, 402); const id = await compra(t); assert.equal((await llama('pase', 'POST', {}, t)).d.pase, null); assert.equal(T[id].status, 'ready'); });
test('pagar abre los doce cuentos; devolver los cierra', async () => {
  const t = await entra('p2'), id = await compra(t); Object.assign(T[id], { status: 'completed', customer_id: 'ctm_1' });
  assert.equal(await aviso('transaction.completed', { id }), 200); assert.equal((await tiene(t)).origen, 'web'); assert.equal((await tiene(t)).hasta, null);
  const r = await cuentos(t); assert.equal(Object.keys(r.d.c).length, 12); assert.ok(r.d.c.fuego.pts[0].b.length); assert.equal((await llama('compra', 'POST', {}, t)).st, 409); assert.match((await llama('compra', 'GET', undefined, t)).d.url, /^https:/);
  T[id].adjustments = [{ action: 'refund', type: 'full', status: 'pending_approval', totals: { total: '499' } }]; await aviso('adjustment.created', { id: 'adj_1', transaction_id: id }); assert.ok(await tiene(t));
  T[id].adjustments[0].status = 'approved'; await aviso('adjustment.updated', { id: 'adj_1', transaction_id: id }); assert.equal(await tiene(t), null); assert.equal((await cuentos(t)).st, 402);
  await aviso('transaction.completed', { id }); assert.equal(await tiene(t), null); });
test('si se pierde el aviso, «Restaurar» encuentra la compra', async () => { const t = await entra('p3'), id = await compra(t); T[id].status = 'paid'; assert.equal(await tiene(t), null); assert.equal((await llama('pase', 'POST', {}, t)).d.pase.origen, 'web'); assert.equal((await cuentos(await entra('p3'))).st, 200); });
test('avisos con firma falsa, vieja o de otro producto no abren nada', async () => {
  const t = await entra('p4'), id = await compra(t); T[id].status = 'completed';
  assert.equal(await aviso('transaction.completed', { id }, { secreto: 'otro' }), 401); assert.equal(await aviso('transaction.completed', { id }, { ts: 1e9 }), 401); assert.equal(await tiene(t), null);
  T[id].items[0].price.id = 'pri_barato'; await aviso('transaction.completed', { id }); assert.equal(await tiene(t), null);
  T[id].items[0].price.id = 'pri_viejo'; await aviso('transaction.completed', { id }); assert.ok(await tiene(t)); });
test('una suscripción vale hasta su fecha, se renueva y se cancela al borrar la cuenta', async () => {
  const t = await entra('p5'), id = await compra(t), d = x => new Date(Date.now() + x * 864e5).toISOString(); T[id].status = 'completed'; T[id].subscription_id = 'sub_prueba1';
  SU.sub_prueba1 = { id: 'sub_prueba1', status: 'active', customer_id: 'ctm_2', custom_data: T[id].custom_data, items: [{ price: { id: 'pri_nuevo' } }], current_billing_period: { starts_at: d(-1), ends_at: d(29) } };
  await aviso('transaction.completed', { id }); assert.ok(new Date((await tiene(t)).hasta) > new Date(d(28)));
  SU.sub_prueba1.current_billing_period.ends_at = d(60); await aviso('subscription.updated', { id: 'sub_prueba1' }); assert.ok(new Date((await tiene(t)).hasta) > new Date(d(59)));
  SU.sub_prueba1.status = 'canceled'; await aviso('subscription.canceled', { id: 'sub_prueba1' }); assert.equal(await tiene(t), null);
  SU.sub_prueba1.status = 'active'; await aviso('subscription.resumed', { id: 'sub_prueba1' }); caido = true; assert.equal((await llama('cuenta', 'DELETE', undefined, t)).st, 502); caido = false; assert.ok(await tiene(t));
  await llama('cuenta', 'DELETE', undefined, t); assert.deepEqual(canceladas, ['sub_prueba1']); assert.equal(await aviso('subscription.canceled', { id: 'sub_prueba1' }), 200); });
test('sin conexión con Paddle, quien pagó sigue jugando y nadie paga dos veces', async () => { const t = await entra('p3'); caido = true; const r = await llama('pase', 'GET', undefined, t); assert.ok(r.d.pase); assert.equal((await cuentos(t)).st, 200); const u = await entra('p6'); assert.equal((await llama('compra', 'POST', {}, u)).st, 502); assert.equal(await aviso('transaction.completed', { id: 'txn_prueba1' }), 500); caido = false; });
test('el regalo es para quien ya iba por el segundo cuento, y solo mientras dura', async () => {
  const v = await entra('p7', P(2, { h: 'fuego', hs: { arbol: { mx: 6 } } })), nuevo = await entra('p8', P(6, { h: 'arbol' })); assert.equal(await tiene(v), null);
  process.env.REGALO_HASTA = '2999-01-01'; assert.equal((await tiene(v)).origen, 'regalo'); assert.equal(await tiene(nuevo), null); process.env.REGALO_HASTA = '2020-01-01'; assert.equal((await tiene(v)).origen, 'regalo'); assert.equal((await cuentos(v)).st, 200); });
