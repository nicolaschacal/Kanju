# Kanju

Juego para aprender japonés pegando stickers de palabras. Cada frase ocurre en pantalla, y al final de cada historia se lee el cuento entero en japonés.

## Cómo está armado
- `src/js/historias/`: un archivo por historia (textos, palabras, frases y párrafos). Para sumar una, crea el archivo y agrégala a `ORDEN` en `src/js/cuento.js`.
- `src/js/motor.js`: el muro, la gramática y la escena. `src/js/cuento.js`: el hilo de las historias, el diario y las pantallas. `src/js/arte.js`: los yokai y los trazos de los kanji.
- `src/js/casa.js` y `src/css/casa.css`: lo que se ve fuera de una partida: portada, comienzo, inicio con un recuadro por cuento y partes. `src/js/repaso.js`: «Repaso» y «Jugar libre».
- `src/js/cuenta.js` y `api/`: guardar el avance con Google o Apple (opcional para quien juega).
- `npm run build` une todo en `public/index.html`. No se sube al repo: lo arma Vercel.
- `npm test` prueba la API con una base en memoria. `node pruebas/servidor.mjs` levanta el juego en http://localhost:4173.
- `src/js/arte-tenebroso.js`: árbol, fuego, agua, gato y compañía, más beber, dormir e ir. `src/js/arte-cielo.js`: la montaña y los rayos del sol. `docs/historia-4/` guarda el guion original y la hoja de criaturas.
- `src/js/voz.js` y `src/voz/`: la voz grabada, un paquete por cuento que se baja al abrirlo. Si falta un audio, habla la voz del teléfono.

## Variables en Vercel
| Variable | Qué es |
|---|---|
| `DATABASE_URL` | Conexión a Neon (proyecto `kanjuuapp`). El esquema está en `api/_lib/esquema.sql`. |
| `GOOGLE_CLIENT_ID` | Id de cliente OAuth de tipo web. Después, separados por comas, los de las apps. |
| `APPLE_CLIENT_ID` | Services ID de la web. Después, separado por coma, el bundle id de la app de iOS. |

Si falta el id de Google o de Apple, ese botón no aparece y el juego sigue igual.

### Google
1. Google Cloud → Google Auth Platform → Clients → Create client → Web application.
2. En «Authorized JavaScript origins» va la dirección del juego, sin barra final.
3. En Audience, publicar la app para que entre cualquiera.

### Apple
1. Apple Developer → Identifiers: un App ID con «Sign in with Apple» y un Services ID asociado a ese App ID.
2. En el Services ID, configurar «Sign in with Apple»: el dominio del juego y, como Return URL, la dirección completa con barra final.

## Kanju completo (el pago)
`src/js/pase.js` y la sección 8 de `src/js/casa.js` son lo que se ve. `api/_lib/pases.js` dice quién lo tiene y `api/_lib/cobro.js` habla con Paddle.

| Variable | Qué es |
|---|---|
| `PAGO` | `1` enciende el muro. Se lee al armar el juego: después de cambiarla hay que volver a publicar. |
| `PADDLE_API_KEY`, `PADDLE_CLIENT_TOKEN` | Claves de Paddle. Con las de prueba (`_sdbx_`, `test_`) no se cobra de verdad. |
| `PADDLE_PRICE_ID` | El precio que se vende. Si cambia, el nuevo va primero y el anterior después, separado por coma. |
| `PADDLE_WEBHOOK_SECRET` | Firma de los avisos. |

Para encenderlo, en este orden:
1. `GOOGLE_CLIENT_ID` o `APPLE_CLIENT_ID` puestos: la compra queda en una cuenta.
2. Correr `api/_lib/esquema.sql` en la base. Solo agrega; no cambia nada de lo guardado.
3. En Paddle: un producto con su precio (con los impuestos incluidos, así se cobra lo mismo que se ve) y un aviso a `/api/v1/aviso` con `transaction.completed`, `transaction.paid`, `adjustment.created`, `adjustment.updated` y todos los `subscription.*`.
4. Primero con el Paddle de prueba en una versión aparte, con su propia base. Después, las claves reales.
5. Fecha nueva en `privacidad.html` y `terminos.html`, y `PAGO=1`.

La cuenta del dueño lleva un pase puesto a mano, para mirar todo con `?todo`: entra una vez con su cuenta y se agrega su fila (`INSERT INTO pases (cuenta_id, origen) VALUES ('<id de su cuenta>', 'regalo')`). Nadie más lo recibe: Kanju arranca de cero.

El repo no puede ser público con el pago encendido: los cuentos están aquí.

Pendiente antes de encenderlo: los audios de los cuentos de pago y su índice (`public/voz`) salen a la vista de cualquiera que sepa la dirección, aunque el juego no los use sin pase. Falta decidir si también los entrega el servidor.

## Créditos
Trazos de los kanji: KanjiVG, de Ulrich Apel, CC BY-SA 3.0. Sonidos: Kenney, CC0. Voz: hecha con Qwen3-TTS, Apache 2.0. Letras: Potta One y Zen Maru Gothic, OFL.
