# Revisión: «El perro que llegaba tarde» (perro2)

**Veredicto: aprobado con cambios.** La historia inquieta, se sigue bien y sirve para todo público. Las oraciones sueltas son japonés real en su mayoría. Hay que corregir los 21 puntos de abajo antes de publicarlo; el 1 afecta a todos los diálogos.

## Cambios obligatorios

### A. Japonés
| # | Dónde | Actual | Corregido | Por qué |
|---|---|---|---|---|
| 1 | Todas las líneas con verbo + `、「` (きく、いう) | `いぬ が きく 、「だれか いる？」` | `いぬ が きく 。「だれか いる？」` En general: `、「` pasa a `。「` después de きく / いう | 犬が聞く、「…」 no se escribe: con coma, la frase queda sin と y rota. 犬が聞く。「…」 sí es normal en un libro infantil. **Pide un ajuste técnico**: que `cuento.js` (`limpia` y el pintado, que hoy solo separan `、`) y el verificador acepten `。` al comienzo de un token |
| 2 | P2, línea 3 | `いぬ は ちょっと まつ 、だれか も まつ` | `いぬ は ちょっと まつ 。だれか も まつ` | Son dos oraciones completas; en japonés no se unen con coma |
| 3 | P2, línea 4 | `いぬ は いそぐ 、だれか も いそぐ` | `いぬ は いそぐ 。だれか も いそぐ` | Igual |
| 4 | P2, línea 5 | `いぬ は はしる 、だれか も はしる` | `いぬ は はしる 。だれか も はしる` | Igual. El corte, además, da más miedo |
| 5 | P1, línea 1 | `ろくじ に 、いぬ は でんしゃ を おりる` | `ろくじ に 、いぬ が でんしゃ を おりる` | El perro aparece por primera vez: が. Desde la línea 2, は |
| 6 | P1, líneas 7 y 9; P2, línea 8 | `いぬ が きく…` / `いぬ が いう…` / `いぬ が いう…` | `いぬ は きく 。「だれか いる？」` / `いぬ は いう 。「だいじょうぶ」` / `いぬ は いう 。「こわい」` | Está solo en escena y ya es el tema: は. Cuando varios se turnan para hablar (P3 a P7), が está bien |
| 7 | P2, línea 1 | `ろくじ じゅっぷん 、いぬ は みち で とまる｜Las seis y diez: el perro…` | `ろくじ じゅっぷん に 、いぬ は みち で とまる｜A las seis y diez, el perro se para en el camino` | Es el concepto del cuento y aquí falta el に |
| 8 | P4, línea 5 | `「だいじょうぶ 、いぬ は くる」｜«No pasa nada, el perro viene»` | `いえ が いう 。「だいじょうぶ 、いぬ は もう すぐ くる」｜La casa dice: «No pasa nada, el perro viene pronto»` | 犬は来る suena a sentencia. Con もうすぐ (cuento 4) es lo que se dice en la calle |
| 9 | P4, línea 7, y P8, línea 8 | `いえ の まえ で 「ぺた 、ぺた 、ぺた」 と おと が する` | `いえ の まえ で おと が する 。「ぺた 、ぺた 、ぺた」` | Este と de cita no se enseñó, y el juego lo glosa «y, con», que aquí es falso. Se conserva la traducción |
| 10 | P5, línea 9 | `だから 、ながい みち を あるく` | `だから 、いぬ は ながい みち を あるく｜Por eso el perro camina por un camino largo` | La oración anterior habla de だれか: sin sujeto, quien camina es ese alguien |
| 11 | P8, línea 4 | `あした 、いぬ は おそくない｜Mañana el perro no va a tardar` | `あした 、いぬ は おそく ならない｜Mañana el perro no va a llegar tarde` | 明日、犬は遅くない no se dice; es 遅くならない. なる es del cuento 2. En `formas`: quitar おそくない; agregar `"おそく":{"kj":"遅く","es":"tarde (cómo queda)"}` y `"ならない":{"kj":"ならない","es":"no se vuelve"}` |
| 12 | P8, línea 10 | `そして 、だれか が とまる｜Y alguien se para` | `そして 、おと が とまる｜Y el ruido se para` | Repetir 誰かが presenta a **otro** alguien. 音が止まる es natural y responde a 音はまだ止まらない, de la P4 |
| 13 | P8, decisión `fin` | `いぬ は しっぽ と いっしょに ねる` / `いぬ は うしろ を みて 、しっぽ と ねる` | `いぬ は しっぽ と あさ まで ねる｜El perro duerme con la cola hasta la mañana` / `いぬ は うしろ を みて 、しっぽ と あさ まで ねる｜El perro mira atrás y duerme con la cola hasta la mañana` | から/まで solo se practica en la P5 y no vuelve. 朝まで寝る es muy usual y muestra まで sin から |

### B. Explicaciones de Fude (`ini`)
| # | Dónde | Actual | Corregido | Por qué |
|---|---|---|---|---|
| 14 | P1, momento 1, 2.ª línea | «Es el mismo «に» de los lugares: marca el punto exacto donde algo pasa.» | «Aquí «に» marca un punto exacto en el tiempo: la hora en que algo pasa.» | Es falso y contradice el cuento 2: el lugar donde algo pasa lleva で |
| 15 | P1, momento 4 (だれか・うしろ・あるく) | sin `ini` | `"ini":["«を» también marca por dónde caminas o corres: うしろを あるく, caminar por detrás."]` | Uso nuevo de を en el muro (vuelve en la P2). El alumno pondrá に o で, con razón |
| 16 | P3, momento 1 | dos líneas | Agregar una tercera: «Se arma como el pasado: はしった, はしっている. Si el pasado es だ, es でいる: やすんだ, やすんでいる.» | «Termina en ている» no cubre やすんでいる, que sale en esa misma parte |
| 17 | P6, momento 2 (とけい・とまる, f 10) | sin `ini` | `"ini":["«とまる» pasa en un instante. Por eso とまっている no es «se está parando».","Es que ya se paró y sigue así: está parado."]` | Con solo la regla de la P3 («lo que está pasando ahora mismo»), el alumno lo lee mal |
| 18 | P5, momento 1 | «Dos pegamentos que van juntos» | «Dos pegamentos que suelen ir juntos» | から ya salió solo (きのうから, まどから), y まで sale solo en la P8 |

### C. Traducciones y glosas
| # | Dónde | Actual | Corregido | Por qué |
|---|---|---|---|---|
| 19 | おそい (`palabras` y P4, momento 3) | solo «lento» | Agregar `"nm":"lento; tarde"` y en el momento `"ini":["«おそい» es lento, y también que llega tarde."]`. P6, línea 3: «El gato dice: «Qué tarde»» | En los párrafos siempre significa «tarde». Con la glosa actual, 「おそい」 no se entiende |
| 20 | Traducciones de P3, línea 2, y P7, línea 7 | «…mirando el camino delante de la ventana» / «¿comes con nosotros?» | «Delante de la ventana, el gato está mirando el camino» / «El perro pregunta: «No pasa nada, ¿comemos juntos?»» | La primera ubica el camino, no al gato. La segunda agrega un «nosotros» que no está |
| 21 | Glosas | する «suena…» · しない «no suena» · ちいさく «pequeño (cómo queda)» · じゅっぷん «diez minutos» | する «hace (おとがする: se oye un ruido)» · しない «no hace (おとがしない: no se oye nada)» · ちいさく «pequeño, bajito (cómo queda o cómo se hace)» · じゅっぷん «diez minutos; y diez (en la hora)» | する no significa «sonar», y しない ya se usa como «no hace» en el cuento 7. 小さく鳴く es «bajito». 六時十分 es «y diez» |

## Sugerencias opcionales
- P8, línea 7: `みんな は いえ の なか で ねている`, sin いま. Todos (は) adentro, alguien (が) afuera: el contraste enseña solo.
- P8, línea 9: `だれか が まだ あるいている｜Alguien todavía está caminando`. Recupera まだ y ata mejor con la P4.
- P6, línea 5: `どうして いぬ は はいらない のかな`, con sujeto, según la regla 1 del encargo.
- P3, opción 1 del muro: かわで やすむ se acepta, pero parece dentro del agua. El párrafo (かわ の そば で) es mejor.
- P4: avisar que まいにち e いま van sin に.
- なく: glosar «ladrar (y la voz de cualquier animal)».
- `vida` de いぬ dice «Camina rápido desde cachorro», y la P1 dice ゆっくり あるく. Conviene unificar.

## Aprobado con dudas
- **P1 carga demasiado:** 12 palabras nuevas más する/しない; en los cuentos 2 a 4 el máximo es 10. Alivio posible: quitar la línea 9 y dejar いう para la P2 y だいじょうぶ para la P4 (だいじょうぶ quedaría en 3 encuentros, el mínimo de `encargo.md`, no el 4 de `encargo-miedo.md`).
- **晩ご飯が始まる / 始まらない:** se entiende, pero en una casa se diría 晩ご飯は七時だ. Pasa como tono de cuento.
- **誰かも…:** marcado, pero correcto si «alguien» ya es un personaje. Es el estribillo: se queda.
- **後ろの誰かは、犬のしっぽだった:** correcto y literario. だった sale una sola vez, solo con glosa.
- **しっぽがいる:** a propósito, y la réplica de Fude lo explica. Se queda.

## Lo que está bien
- 音がする, とおくで音がする, 「誰かいる？」, 「違う」, 「ちょっと待って」, 「お腹がすいた」, 「うん、ちょっとお腹がすいた」: así se habla.
- 駅から家まで十分だ, 道はまだ終わらない, 父はまだ帰らない como patrón de まだ帰らない: correctos.
- ある/いる y に/で, sin errores. ている se practica de sobra; に con hora, lo suficiente con el cambio 7.
- Recupera の, も, と, たい, el pasado, なる y のかな. No recupera la cortesía del cuento 4; es coherente con el registro y puede volver en el 6.
- Las demás glosas de `formas` y `palabras` son exactas.
- Historia: la pista de las 7:10 y el final abierto funcionan. Sin sangre ni crueldad.

## Premisas de los otros cuentos (solo lo didáctico)
- **1, árbol:** sí. ある/いる y la negación alcanzan para todo.
- **2, fuego:** sí, con un cambio. 電気がある/ない no significa luz prendida o apagada, sino que hay o no hay lámpara; usar いえ は あかるい / くらい / あかるく なる. El «para que alguien viniera» no se puede decir aún: contarlo con hechos (いえ は ひとり だ, いえ は 火 を まった).
- **3, agua:** sí, si «un lugar donde no se la bebieran» se cuenta en oraciones simples (木 も はな も みず を のむ / みず は いえ に いたい). だれか entra solo para leer.
- **4, nieve:** sí. どうして llega en el 5: las preguntas con «por qué» van en las réplicas en español. だれか tiene que llegar antes de la última línea.
- **6, foto:** sí. «Quien falta es quien saca la foto» exige una relativa: usar ちち が とります / だから 、ちち は しゃしん に いません. Glosar よにん (四人), de lectura irregular, y ろくにん.
- **7, tienda:** sí, con palabras nuevas. «Lo que cada cliente olvidó» exige una relativa: usar おきゃくさん は さいふ を わすれた / さいふ は はこ の なか に ある. わすれる y かえす (devolver) no están en la lista; もう ひとつ («uno más») necesita glosa propia.

---

# Segunda lectura: veredicto final

**APROBADO.** De los 21 obligatorios, 20 están completos y bien puestos. Del 21 falta solo una glosa, que no está en `perro2.json` sino en la tabla compartida.

**Por corregir (al integrar), en `src/js/historias/0-palabras.js`, `FOR`:**
- `'ちいさく'`: hoy `'pequeño (cómo queda)'` → `'pequeño, bajito (cómo queda o cómo se hace)'`. La P2 y la P6 lo usan para 小さく鳴く.
- `'しない'`: hoy `'no hace'` → `'no hace (おとがしない: no se oye nada)'`. En `perro2.json` ya está bien; que no gane la glosa vieja.

**Lo que se tocó de más: todo correcto y natural.**
- P1 aliviada: 10 palabras nuevas y 9 líneas. いう pasa a la P2 y だいじょうぶ a la P4, sin huecos.
- 「大丈夫、おやすみ」: natural. だいじょうぶ vuelve a tener 4 encuentros.
- 誰かがまだ歩いている: natural, y enlaza con 音はまだ止まらない de la P4.
- 今、みんなは家の中で寝ている: correcto; contrasta con 誰かが.
- どうして犬は入らないのかな: correcto.
- Avisos nuevos de Fude (を de recorrido, でいる, まいにち e いま sin に, おそい, とまっている): exactos.

Las dudas de 晩ご飯が始まる, 誰かも y 後ろの誰かは…だった quedan aceptadas como tono de cuento.
