import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite'; import { generateKeyPair, SignJWT } from 'jose';
process.env.GOOGLE_CLIENT_ID = 'web-g, app-g'; process.env.APPLE_CLIENT_ID = 'web-a'; process.env.DATABASE_URL = 'x';
const { _usarSqlDePrueba } = await import('../api/_lib/comun.js'), { _usarJwksDePrueba } = await import('../api/_lib/proveedores.js');
const db = new PGlite(); await db.exec(readFileSync(new URL('../api/_lib/esquema.sql', import.meta.url), 'utf8'));
_usarSqlDePrueba(async (t, ...v) => (await db.query(t.reduce((s, x, i) => s + '$' + i + x), v)).rows);
const { publicKey, privateKey } = await generateKeyPair('RS256'); _usarJwksDePrueba('google', publicKey); _usarJwksDePrueba('apple', publicKey);
const idt = (sub, aud = 'web-g', iss = 'https://accounts.google.com', exp = '5m') => new SignJWT({}).setProtectedHeader({ alg: 'RS256' }).setSubject(sub).setAudience(aud).setIssuer(iss).setIssuedAt().setExpirationTime(exp).sign(privateKey);
const llama = async (ruta, method, body, token, origin) => { const h = (await import(`../api/v1/${ruta}.js`)).default; let out = '', cab = {}; const res = { setHeader(k, v) { cab[k] = v; }, end(s) { out = s; } }; await h({ method, body, headers: { ...(token ? { authorization: 'Bearer ' + token } : {}), ...(origin ? { origin } : {}) } }, res); return { st: res.statusCode, d: JSON.parse(out), cab }; };
const P = (mx, o = {}) => ({ mx, hs: {}, aw: [], ph: {}, ...o });
let A, B;
test('config solo muestra el id de la web', async () => assert.deepEqual((await llama('config', 'GET')).d, { google: 'web-g', apple: 'web-a', app: true }));
test('cuenta nueva guarda el avance del dispositivo', async () => { const r = await llama('cuenta', 'POST', { proveedor: 'google', idToken: await idt('u1'), progreso: P(3) }); assert.equal(r.st, 200); assert.equal(r.d.gana, 'dispositivo'); A = r.d; });
test('otro dispositivo con menos avance recibe el de la cuenta', async () => { const r = await llama('cuenta', 'POST', { proveedor: 'google', idToken: await idt('u1', 'app-g'), progreso: P(1) }); assert.equal(r.d.gana, 'cuenta'); assert.equal(r.d.progreso.mx, 3); B = r.d; });
test('guardar sube la versión; una copia vieja y menor no pisa', async () => {
  let r = await llama('progreso', 'PUT', { progreso: P(4), version: A.version }, A.token); assert.equal(r.d.version, 2);
  r = await llama('progreso', 'PUT', { progreso: P(3), version: B.version }, B.token); assert.equal(r.st, 409); assert.equal(r.d.gana, 'cuenta'); assert.equal(r.d.progreso.mx, 4);
  r = await llama('progreso', 'PUT', { progreso: P(1, { hs: { arbol: { mx: 6 } } }), version: 1 }, B.token); assert.equal(r.d.gana, 'dispositivo');
  r = await llama('progreso', 'PUT', { progreso: P(1, { hs: { arbol: { mx: 6 } } }), version: r.d.version }, B.token); assert.equal(r.st, 200);
  assert.equal((await llama('progreso', 'GET', undefined, A.token)).d.progreso.hs.arbol.mx, 6); });
test('quien llega con sesión y versión 0 (la computadora) no pisa un avance mayor', async () => {
  let r = await llama('progreso', 'PUT', { progreso: P(1), version: 0 }, A.token); assert.equal(r.st, 409); assert.equal(r.d.gana, 'cuenta');
  r = await llama('progreso', 'PUT', { progreso: P(50), version: 0 }, A.token); assert.equal(r.d.gana, 'dispositivo'); });
test('empezar de nuevo vacía la copia', async () => { const r = await llama('progreso', 'PUT', { progreso: {}, version: 0, fuerza: 1 }, A.token); assert.equal(r.st, 200); assert.deepEqual((await llama('progreso', 'GET', undefined, B.token)).d.progreso, {}); });
test('tokens falsos, vencidos o de otra app no entran', async () => {
  for (const t of ['x', await idt('u1', 'otra'), await idt('u1', 'web-g', 'https://malo'), await idt('u1', 'web-g', undefined, '-1m')]) assert.equal((await llama('cuenta', 'POST', { proveedor: 'google', idToken: t, progreso: {} })).st, 401);
  assert.equal((await llama('cuenta', 'POST', { proveedor: 'toString', idToken: 'x' })).st, 422); assert.equal((await llama('progreso', 'GET')).st, 401); });
test('Apple es una cuenta aparte', async () => { const r = await llama('cuenta', 'POST', { proveedor: 'apple', idToken: await idt('u1', 'web-a', 'https://appleid.apple.com'), progreso: P(0) }); assert.equal(r.d.gana, 'dispositivo'); });
test('la app de iPhone entra con Apple sin configurar nada', async () => { const r = await llama('cuenta', 'POST', { proveedor: 'apple', idToken: await idt('u2', 'com.nicolaschacal.kanju', 'https://appleid.apple.com'), progreso: P(2) }); assert.equal(r.st, 200);
  assert.equal((await llama('cuenta', 'POST', { proveedor: 'google', idToken: await idt('u2', 'com.nicolaschacal.kanju'), progreso: {} })).st, 401);
  assert.equal((await llama('cuenta', 'DELETE', { appleCode: 'x' }, r.d.token)).st, 200); assert.equal((await llama('progreso', 'GET', undefined, r.d.token)).st, 401); });
test('solo la web y las apps pueden llamar', async () => {
  for (const o of ['capacitor://localhost', 'https://localhost', 'app://kanju']) { assert.equal((await llama('config', 'GET', undefined, undefined, o)).cab['Access-Control-Allow-Origin'], o); assert.equal((await llama('cuenta', 'OPTIONS', undefined, undefined, o)).st, 204); }
  for (const o of [undefined, 'https://otra.com']) { assert.equal((await llama('config', 'GET', undefined, undefined, o)).cab['Access-Control-Allow-Origin'], undefined); assert.equal((await llama('cuenta', 'OPTIONS', undefined, undefined, o)).st, 405); } });
test('cerrar sesión solo afecta a ese dispositivo; eliminar borra todo', async () => {
  await llama('sesion', 'DELETE', undefined, B.token); assert.equal((await llama('progreso', 'GET', undefined, B.token)).st, 401); assert.equal((await llama('progreso', 'GET', undefined, A.token)).st, 200);
  await llama('cuenta', 'DELETE', undefined, A.token); assert.equal((await llama('progreso', 'GET', undefined, A.token)).st, 401); });
test('límite de entradas y de tamaño', async () => { let st; for (let i = 0; i < 25; i++) st = (await llama('cuenta', 'POST', { proveedor: 'google', idToken: 'x' })).st; assert.equal(st, 429); });
test('avance enorme se rechaza', async () => { const c = await import('../api/_lib/comun.js'); assert.throws(() => c.limpiarProgreso({ a: 'x'.repeat(4e5) }), /grande/); });
