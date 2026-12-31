# Kanju

Juego para aprender japonés pegando stickers de palabras. Cada frase ocurre en pantalla, y al final de cada historia se lee el cuento entero en japonés.

## Cómo está armado
- `src/js/historias/`: un archivo por historia (textos, palabras, frases y párrafos). Para sumar una, crea el archivo y agrégala a `ORDEN` en `src/js/cuento.js`.
- `src/js/motor.js`: el muro, la gramática y la escena. `src/js/cuento.js`: el hilo de las historias, el diario y las pantallas. `src/js/arte.js`: los yokai y los trazos de los kanji.
- `src/js/casa.js` y `src/css/casa.css`: lo que se ve fuera de una partida: portada, comienzo, inicio con un recuadro por cuento y partes. `src/js/repaso.js`: «Repaso» y «Jugar libre».
- `src/js/cuenta.js` y `api/`: guardar el avance con Google o Apple (opcional para quien juega).
- `npm run build` une todo en `public/index.html`. No se sube al repo: lo arma Vercel.
- `apps/`: las apps de iPhone, Android y Steam, armadas con este mismo juego (`docs/apps.md`).
- `npm test` prueba la API con una base en memoria. `node pruebas/servidor.mjs` levanta el juego en http://localhost:4173.
- `src/js/arte-tenebroso.js`: árbol, fuego, agua, gato y compañía, más beber, dormir e ir. `src/js/arte-cielo.js`: la montaña y los rayos del sol. `docs/historia-4/` guarda el guion original y la hoja de criaturas.
- `src/js/voz.js` y `src/voz/`: la voz grabada, un paquete por cuento que se baja al abrirlo. Si falta un audio, habla la voz del teléfono.

## Variables en Vercel
| Variable | Qué es |
|---|---|
| `DATABASE_URL` | Conexión a Neon (proyecto `kanjuuapp`). El esquema está en `api/_lib/esquema.sql`. |
| `GOOGLE_CLIENT_ID` | Id de cliente OAuth de tipo web. Después, separados por comas, los de las apps. |
| `APPLE_CLIENT_ID` | Services ID, solo para entrar con Apple en la web. La app de iPhone no lo necesita. |
| `APPLE_TEAM_ID`, `APPLE_SIWA_KEY_ID`, `APPLE_SIWA_KEY` | Clave de «Sign in with Apple»: corta el permiso en Apple cuando alguien elimina su cuenta. Sin ella, la cuenta se borra igual. |

Si falta el id de Google o de Apple, ese botón no aparece y el juego sigue igual.

### Google
1. Google Cloud → Google Auth Platform → Clients → Create client → Web application.
2. En «Authorized JavaScript origins» va la dirección del juego, sin barra final.
3. En Audience, publicar la app para que entre cualquiera.

### Apple
1. Apple Developer → Identifiers: un App ID con «Sign in with Apple» y un Services ID asociado a ese App ID.
2. En el Services ID, configurar «Sign in with Apple»: el dominio del juego y, como Return URL, la dirección completa con barra final.

## Créditos
Trazos de los kanji: KanjiVG, de Ulrich Apel, CC BY-SA 3.0. Sonidos: Kenney, CC0. Los del cuento (`src/sonidos`) son grabaciones de Freesound, CC0, tomadas de ESC-50: pisadas, MentalSanityOff (218304); lluvia, yzhamua (188655); comer, marcjunker (204114); grillos, Znalac (163697); viento y lluvia del bosque, klangfabrik (117504 y 157149); madera, morosopher (191497); respiración, harleto (207116); mosca, galeku (46938); fuego, kingsrow (181563, 182368 y 182369), Vurca (189212), sagetyrtle (145774), Adam_N (164661) y ReadeOnly (186924); trenes, felix.blume (165606, 165791, 165845 y 188945) y avakas (197118 y 197121); mar, vhlam (133863) y monotraum (208810); gota, Adam_N (166326); puerta, E-Audio (118625); reloj, felix.blume (170377); pájaros, keweldog (223127); timbre, tuberatanka (102435). El proyector del cuento 17 está generado con ElevenLabs. Voz: Sensei y los personajes, con ElevenLabs (plan pago, con licencia comercial). Letras: Potta One y Zen Maru Gothic, OFL.
