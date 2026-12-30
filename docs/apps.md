# Kanju en iPhone, Android y Steam

Las tres apps y la web son el mismo juego. Todo sale de `src/`; en `apps/` solo está lo que cada tienda pide alrededor. **Nunca se copia un cuento, un dibujo o una voz a `apps/`.**

| Dónde | Qué es |
|---|---|
| `apps/ios`, `apps/android` | Proyectos de Capacitor 7, como HUMAIA y Paper Voyager |
| `apps/escritorio` | El programa para Windows y Linux (Electron), el que va a Steam |
| `apps/herramientas/arma.mjs` | Toma la web ya armada (`public/`), le mete las letras adentro y la deja en `apps/www` |
| `apps/puente/puente.js` | Lo que solo hace falta en un teléfono: copia del avance, pantalla de arranque, botón «atrás» de Android |
| `apps/arte` | Ícono y pantalla de arranque, hechos con los tres ojos de la portada (`npm run iconos` los rehace) |

La web no usa nada de `apps/`: Vercel sigue armando `public/` igual que antes.

## Sumar un cuento
1. Se agrega en `src/` como siempre y se publica en la web.
2. En GitHub, pestaña **Actions**, se lanza una versión nueva de cada app con un número más alto (1.0.1, 1.0.2…).
3. Se manda a revisión en cada tienda. Nada más: el cuento, sus voces y sus dibujos entran solos.

Quien ya tiene la app conserva su avance al actualizar.

## Lo que no se cambia después de publicar
- `com.nicolaschacal.kanju`, el identificador en Apple y Google. Queda fijo con la primera subida.
- `app://kanju` en `apps/escritorio/principal.cjs`, y las claves `kanjuu-cuento` y `kanjuu-cuenta`: ahí está el avance de la gente.
- La clave de subida de Android (`.jks`): guardarla fuera del repo.

## Compilar
En GitHub, sin Mac ni programas instalados. Los botones aparecen en **Actions** cuando esta rama está en `main`.

| Flujo | Qué hace |
|---|---|
| Apps, prueba | Compila todo, lo abre en un iPhone, un iPad y un Android simulados y en Windows y Linux, y deja fotos. No firma ni sube nada |
| iOS, publicar | Firma y sube a TestFlight |
| Android, publicar | Firma el `.aab` y lo deja para bajar; si se elige una pista, lo sube |
| Steam, armar versión | Deja las carpetas de Windows y Linux para bajar |

En una computadora: `cd apps && npm ci`, y después `npm run escritorio` (lo abre), `npm run android`, `npm run ios` o `npm run steam`.

## Secrets (GitHub → Settings → Secrets and variables → Actions)
Son los mismos nombres que en HUMAIA, pero cada repo tiene los suyos: hay que cargarlos otra vez en este.

- **iPhone:** `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`. Sirven los mismos valores que en HUMAIA.
- **Android:** `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD` (alias `upload`). Puede ser la misma clave de HUMAIA. `PLAY_SERVICE_ACCOUNT_JSON`, solo para que suba solo.

## iPhone, la primera vez
1. App Store Connect → Apps → **+** → app nueva: iOS, «Kanju», `com.nicolaschacal.kanju`, SKU `kanju-ios`. Si el identificador no sale en la lista, se crea antes en developer.apple.com → Identifiers.
2. Actions → **iOS, publicar** → versión `1.0`. Al terminar queda en TestFlight.
3. Se instala con la app TestFlight en el iPhone y se prueba.

Para la ficha: capturas de iPhone 6,9" y de iPad 13", porque la app también es para iPad. Privacidad: `https://kanju.chaccal.com/privacidad.html`. En «App Privacy», sin cuentas ni pagos, la app no recopila nada.

## Android, la primera vez
1. Play Console → crear la app «Kanju».
2. Actions → **Android, publicar**, sin pista. Se baja el `.aab` y se sube a mano a **Prueba interna**: la primera versión de una app no se puede subir sola.
3. Si la cuenta es personal y se creó después del 13 de noviembre de 2023, Google pide una prueba cerrada con 12 personas durante 14 días seguidos antes de publicar.

## Steam, la primera vez
Datos de la página de Valve, vistos el 30 de diciembre de 2026.
1. Registrarse en Steamworks: contrato, datos legales, banco a nombre de la misma persona, impuestos (la verificación puede tardar hasta 30 días) e identidad.
2. Pagar USD 100 por juego. No se devuelve, pero se recupera cuando el juego pasa los USD 1.000 de ventas.
3. Desde ese pago corren 21 días antes de poder publicar. La página «Próximamente» tiene que estar visible al menos dos semanas.
4. Actions → **Steam, armar versión**, y se bajan las carpetas. Se suben con `steamcmd` y `apps/steam/kanju.vdf` (ahí van los números que da Steamworks) o desde la web de Steamworks.
5. Valve revisa la página y el juego: de 1 a 5 días cada vez.

El programa de arranque es `Kanju.exe` en Windows y `kanju` en Linux. En la encuesta de contenido hay que declarar lo hecho con IA que se ve o se oye en el juego (las voces, por ejemplo).

El mando no está hecho: en Steam Deck se juega tocando la pantalla. Si la versión de Linux no abre desde Steam, se le agrega `--no-sandbox` en las opciones de arranque, o se publica solo la de Windows, que el Deck también abre.

## Antes de mandar a revisión
- [ ] **El cobro.** Hoy las apps traen todos los cuentos abiertos y gratis. En iPhone y Android, el muro de pago tiene que cobrar con el sistema de cada tienda (compra única dentro de la app); Paddle es solo para la web. En Steam no hace falta muro: el precio se pone en la tienda.
- [ ] **La cuenta.** En las apps no aparece «Guardar mi avance»: el avance queda en el dispositivo. Si se enciende con Google en iPhone, Apple pide ofrecer también la suya.
- [ ] **Privacidad a la vista.** Apple pide un enlace a la privacidad dentro de la app. Hoy solo se ve al guardar con cuenta: falta decidir dónde ponerlo.
- [ ] Probar en un iPhone y un Android de verdad: sonido, girar la pantalla, escribir el nombre, cerrar y volver.
- [ ] Un cuento sin voces grabadas no habla en Android: ahí la app no puede usar la voz del teléfono. Grabarlas antes de sacar la versión.
