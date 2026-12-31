# Kanju en iPhone, Android y Steam

Las tres apps y la web son el mismo juego. Todo sale de `src/`; en `apps/` solo está lo que cada tienda pide alrededor. **Nunca se copia un cuento, un dibujo o una voz a `apps/`.**

| Dónde | Qué es |
|---|---|
| `apps/ios`, `apps/android` | Proyectos de Capacitor 7, como HUMAIA y Paper Voyager |
| `apps/escritorio` | El programa para Windows y Linux (Electron), el que va a Steam |
| `apps/herramientas/arma.mjs` | Toma la web ya armada (`public/`), le mete las letras adentro y la deja en `apps/www` |
| `apps/puente/puente.js` | Lo que solo hace falta en un teléfono: copia del avance, pantalla de arranque, botón «atrás» de Android, entrada con Google y Apple. En la computadora, el archivo del avance y la entrada por el navegador |
| `apps/cuentas.json` | Los identificadores de Google de las apps (públicos). Vacío, no aparece el botón de Google |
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

## Guardar el avance con Google y Apple
En iPhone y en Steam salen los dos botones; en Android, el de Google. Es la misma cuenta que la de la web, así que quien empezó en Steam sigue en el teléfono y al revés. Solo pasa el avance: la compra es de cada tienda. **Hace falta que esta rama esté en `main`:** el servidor que está publicado todavía no acepta a las apps, y hasta entonces los botones no aparecen.

Cada botón aparece solo cuando está lo suyo. Nada de esto es secreto, salvo la clave de Apple del último paso.

### Apple (iPhone)
1. developer.apple.com → Identifiers → `com.nicolaschacal.kanju` → marcar **Sign in with Apple** → Save. Con eso el botón funciona.
2. Para poder publicar: developer.apple.com → Keys → **+** → «Sign in with Apple», elegir la app de Kanju y bajar el `.p8`. Apple pide que, al eliminar la cuenta, también se corte su permiso.
3. En Vercel, proyecto de Kanju → Settings → Environment Variables: `APPLE_TEAM_ID` (el de la cuenta), `APPLE_SIWA_KEY_ID` (el número de la clave) y `APPLE_SIWA_KEY` (el texto entero del `.p8`). Después, Redeploy.

### Google (iPhone y Android)
1. console.cloud.google.com → proyecto nuevo «Kanju», aparte del de HUMAIA, porque el nombre del proyecto es el que ve la persona. En la pantalla de consentimiento: nombre Kanju, correo de soporte, `https://kanju.chaccal.com` y su página de privacidad. Publicarla («In production»).
2. Clients → Create client, tres veces:

   | Tipo | Qué pide |
   |---|---|
   | Web | Origen autorizado: `https://kanju.chaccal.com` |
   | iOS | Bundle ID: `com.nicolaschacal.kanju` |
   | Android | Paquete: `com.nicolaschacal.kanju` y la huella SHA-1 |

   La huella de Android está en Play Console → Kanju → Integridad de la app → Firma de apps. Hay dos, la de Google y la de subida: se crea un cliente de Android para cada una. Sin la de Google, el botón falla en lo que se baja de la tienda.
3. En `apps/cuentas.json`: `googleWeb` lleva el id del cliente web y `googleIos` el de iOS. El de Android no se pone en ningún lado, alcanza con que exista.
4. En Vercel, `GOOGLE_CLIENT_ID`: el id web, una coma y el id de iOS, en ese orden. Después, Redeploy. Esto prende el botón de Google también en la web.

### Apple en Steam (y en la web)
En la computadora se entra desde el navegador, en `https://kanju.chaccal.com/entrar.html`, y la sesión vuelve sola al programa: Google no deja entrar dentro de una ventana del juego. Google usa ahí el cliente web de arriba, sin crear nada más. Para Apple hace falta un identificador más:
1. developer.apple.com → Identifiers → **+** → Services IDs: descripción «Kanju», identificador `com.nicolaschacal.kanju.web`.
2. Marcar Sign in with Apple → Configure: Primary App ID, la de Kanju; dominio `kanju.chaccal.com`; Return URL `https://kanju.chaccal.com/`.
3. En Vercel, `APPLE_CLIENT_ID` = `com.nicolaschacal.kanju.web`. Después, Redeploy. Prende el botón de Apple también en la web.

## iPhone, la primera vez
1. App Store Connect → Apps → **+** → app nueva: iOS, «Kanju», `com.nicolaschacal.kanju`, SKU `kanju-ios`. Si el identificador no sale en la lista, se crea antes en developer.apple.com → Identifiers.
2. Actions → **iOS, publicar** → versión `1.0`. Al terminar queda en TestFlight.
3. Se instala con la app TestFlight en el iPhone y se prueba.

Para la ficha: capturas de iPhone 6,9" y de iPad 13", porque la app también es para iPad. Privacidad: `https://kanju.chaccal.com/privacidad.html`. En «App Privacy» se declaran dos datos, vinculados a la persona, para que la app funcione y sin rastreo: **User ID** y **Gameplay Content**. Solo se mandan si alguien guarda con su cuenta.

## Android, la primera vez
1. Play Console → crear la app «Kanju».
2. Actions → **Android, publicar**, sin pista. Se baja el `.aab` y se sube a mano a **Prueba interna**: la primera versión de una app no se puede subir sola.
3. En «Seguridad de los datos», lo mismo: identificador de usuario y contenido del juego, opcionales, cifrados en el camino, y se pueden borrar desde la app.
4. Si la cuenta es personal y se creó después del 13 de noviembre de 2023, Google pide una prueba cerrada con 12 personas durante 14 días seguidos antes de publicar.

## Steam, la primera vez
Datos de la página de Valve, vistos el 30 de diciembre de 2026.
1. Registrarse en Steamworks: contrato, datos legales, banco a nombre de la misma persona, impuestos (la verificación puede tardar hasta 30 días) e identidad.
2. Pagar USD 100 por juego. No se devuelve, pero se recupera cuando el juego pasa los USD 1.000 de ventas.
3. Desde ese pago corren 21 días antes de poder publicar. La página «Próximamente» tiene que estar visible al menos dos semanas.
4. Actions → **Steam, armar versión**, y se bajan las carpetas. Se suben con `steamcmd` y `apps/steam/kanju.vdf` (ahí van los números que da Steamworks) o desde la web de Steamworks.
5. Valve revisa la página y el juego: de 1 a 5 días cada vez.

El programa de arranque es `Kanju.exe` en Windows y `kanju` en Linux. En la encuesta de contenido hay que declarar lo hecho con IA que se ve o se oye en el juego (las voces, por ejemplo).

### El avance en Steam
Sin cuenta, el juego guarda en un archivo y Steam Cloud lo lleva de una computadora a otra. Con cuenta, además sigue en el teléfono; si los dos avances difieren, queda el que llegó más lejos. En Steamworks → Kanju → Application → **Steam Cloud**:
- Byte quota per user: `1000000`. Number of files allowed per user: `10`.
- Auto-Cloud, una ruta: Root `WinAppDataRoaming`, Subdirectory `Kanju/avance`, Pattern `kanju.json`, OS `[All OSes]`, sin Recursive.
- Root Overrides, para Linux y Steam Deck: Original Root `WinAppDataRoaming`, OS `Linux`, New Root `LinuxHome`, Add/Replace Path `.config`.
- Guardar y **Publish** los cambios.

Falta probar en una Steam Deck si el navegador se abre desde el modo de juego. Si no se abre, ahí queda Steam Cloud.

El mando no está hecho: en Steam Deck se juega tocando la pantalla. Si la versión de Linux no abre desde Steam, se le agrega `--no-sandbox` en las opciones de arranque, o se publica solo la de Windows, que el Deck también abre.

## Antes de mandar a revisión
- [ ] **El cobro.** Hoy las apps traen todos los cuentos abiertos y gratis. En iPhone y Android, el muro de pago tiene que cobrar con el sistema de cada tienda (compra única dentro de la app); Paddle es solo para la web. En Steam no hace falta muro: el precio se pone en la tienda.
- [ ] **La cuenta.** Unir esta rama a `main` y cargar lo de «Guardar el avance con Google y Apple». En iPhone, Google nunca va sin Apple: lo pide la App Store. La página de privacidad no nombra Steam Cloud: decidir si se agrega. Probar entrar, cambiar de teléfono y eliminar la cuenta en aparatos de verdad.
- [ ] **Privacidad a la vista.** Apple pide un enlace a la privacidad dentro de la app. Hoy solo se ve al guardar con cuenta: falta decidir dónde ponerlo.
- [ ] Probar en un iPhone y un Android de verdad: sonido, girar la pantalla, escribir el nombre, cerrar y volver.
- [ ] Un cuento sin voces grabadas no habla en Android: ahí la app no puede usar la voz del teléfono. Grabarlas antes de sacar la versión.
