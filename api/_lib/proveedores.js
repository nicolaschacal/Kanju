// Verifica el idToken de Google o Apple y devuelve el «sub»: el identificador estable de la persona. No se lee nada más.
//   GOOGLE_CLIENT_ID  ids de cliente OAuth, separados por comas. El primero es el de la web; después, los de las apps.
//   APPLE_CLIENT_ID   el Services ID, solo para entrar con Apple en la web. La app de iPhone no lo necesita: su bundle id se acepta siempre.
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { ErrorHttp } from './comun.js';

export const APP_IOS = 'com.nicolaschacal.kanju';
const lista = v => String(v || '').split(',').map(s => s.trim()).filter(Boolean);
const P = {
  google: { jwks: createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs')), issuer: ['https://accounts.google.com', 'accounts.google.com'], ids: () => lista(process.env.GOOGLE_CLIENT_ID) },
  apple: { jwks: createRemoteJWKSet(new URL('https://appleid.apple.com/auth/keys')), issuer: 'https://appleid.apple.com', ids: () => lista(process.env.APPLE_CLIENT_ID) }
};
export const _usarJwksDePrueba = (prov, jwks) => { P[prov].jwks = jwks; }; // solo pruebas
export const idWeb = prov => P[prov].ids()[0] || null;

export async function verificar(prov, idToken) {
  if (!Object.hasOwn(P, prov)) throw new ErrorHttp(422, 'proveedor-invalido');
  const audience = [...P[prov].ids(), ...(prov === 'apple' ? [APP_IOS] : [])];
  if (!audience.length) throw new ErrorHttp(503, prov + '-no-configurado');
  try {
    const { payload } = await jwtVerify(String(idToken || ''), P[prov].jwks, { issuer: P[prov].issuer, audience });
    if (!payload.sub) throw new Error('sin sub');
    return String(payload.sub);
  } catch (e) { throw new ErrorHttp(401, prov + '-invalido'); }
}
