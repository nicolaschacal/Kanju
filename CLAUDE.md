# Kanju — reglas del repo
- Juego limpio, cozy e intuitivo. No sumar pantallas ni reglas sin que se pidan. Lo que ya existe se reutiliza tal cual; si conviene cambiarlo, preguntar antes.
- Dibujos nuevos: mostrarlos antes de meterlos en el juego.
- Una palabra es solo texto hasta que se pinta su kanji. Toda palabra llega en un sobre antes de usarse (o por fusión).
- Fude pide frases literales. Cada explicación aparece una sola vez. Español neutro, de tú.
- El diario es uno solo para todas las historias (`S.w`, `S.aw`, `S.ph`…). Por historia solo se guarda por dónde vas y qué elegiste (`S.hs`).
- El juego se llama Kanju y vive en https://kanju.chaccal.com.
- No cambiar las claves de `localStorage` (`kanjuu-cuento`, `kanjuu-cuenta`): ahí está el avance de la gente.
- Al servidor no se manda correo ni nombre de la cuenta. Si cambia lo que se guarda, actualizar `src/paginas/privacidad.html`.
- Antes de subir: `npm run build && npm test`.
