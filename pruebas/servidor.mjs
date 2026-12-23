// Servidor local de prueba: el juego + la API con una base en memoria y un «Google» falso. node pruebas/servidor.mjs
import http from 'node:http'; import { readFileSync, existsSync } from 'node:fs'; import { PGlite } from '@electric-sql/pglite'; import { generateKeyPair, SignJWT } from 'jose';
process.env.GOOGLE_CLIENT_ID = 'web-g'; process.env.APPLE_CLIENT_ID = 'web-a'; process.env.DATABASE_URL = 'x'; const raiz = new URL('..', import.meta.url).pathname;
const { _usarSqlDePrueba } = await import('../api/_lib/comun.js'), { _usarJwksDePrueba } = await import('../api/_lib/proveedores.js');
const db = new PGlite(); await db.exec(readFileSync(raiz + 'api/_lib/esquema.sql', 'utf8')); _usarSqlDePrueba(async (t, ...v) => (await db.query(t.reduce((s, x, i) => s + '$' + i + x), v)).rows);
const { publicKey, privateKey } = await generateKeyPair('RS256'); _usarJwksDePrueba('google', publicKey); _usarJwksDePrueba('apple', publicKey);
http.createServer(async (q, r) => { const u = new URL(q.url, 'http://x');
  if (u.pathname === '/_token') return r.end(await new SignJWT({}).setProtectedHeader({ alg: 'RS256' }).setSubject(u.searchParams.get('sub')).setAudience('web-g').setIssuer('https://accounts.google.com').setIssuedAt().setExpirationTime('5m').sign(privateKey));
  const m = /^\/api\/v1\/(\w+)$/.exec(u.pathname); if (m && existsSync(`${raiz}api/v1/${m[1]}.js`)) return (await import(`../api/v1/${m[1]}.js`)).default(q, r);
  const f = raiz + 'public' + (u.pathname === '/' ? '/index.html' : u.pathname); if (!existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('Content-Type', 'text/html; charset=utf-8'); r.end(readFileSync(f)); }).listen(4173, () => console.log('http://localhost:4173'));
