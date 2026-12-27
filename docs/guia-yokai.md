# Guía de estilo de los yokai de Kanju

Sacada de mirar los dibujos que ya están en el juego y de leer su código (`src/js/arte*.js`). Sirve para que cualquiera, persona o agente, dibuje uno nuevo que parezca de la misma mano.

## 1. La idea
1. **Sale de la palabra.** El dibujo es lo que la palabra es, con algo que está mal. El escritorio rumia. El paraguas duerme colgado.
2. **Se entiende solo**, sin el cuento: la pieza se reutiliza en otros.
3. **Una sola rareza fuerte**, y se lee en la silueta. Lo demás acompaña.
4. **Parte de algo real:** un yokai del folclore, un objeto o un animal. Es un guiño, nunca una copia, y nunca un personaje conocido.
5. **Inquieta sin ser cruel.** Nada de mascota tierna ni mejillas rosadas.
6. **No repite fórmula.** Antes de dibujar, mira la hoja completa. Un solo ojo, tronco con brazos en alto y caracol con casa ya están usados.

## 2. La línea y el color
| Qué | Cómo |
|---|---|
| Contorno | Tinta casi negra `#17130F`, de 6 a 7, con puntas redondas. Los detalles, de 3 a 5 |
| Borde | Blanco y grueso, como un sticker. Lo pone el motor: no se dibuja |
| Volumen | Tres tonos planos por material: base, sombra y luz. Sin degradados |
| Sombra | La forma en tono oscuro, corrida a la derecha y abajo, con trama de puntos. Lo hace `form()` |
| Luz | Un trazo corto y claro arriba a la izquierda |
| Paleta | Dos o tres materiales por criatura, colores terrosos y un acento vivo |

## 3. La cara
- **Ojos:** amarillo pálido `#FFF3B0`, pupila chica con un corte de luz, párpado a media asta. Miran de reojo.
- **Variar:** ninguno, uno, varios, en los dedos, en la lengua, dentro de un agujero.
- **Boca:** bordó oscuro `#5A1420`, colmillos blancos irregulares, lengua rosa. No siempre está donde va una boca.
- **Cejas:** pocas y pesadas. La expresión es cansada, glotona o demasiado amable. Nunca furia de villano.

## 4. El papelito
Cada criatura lleva su kanji en un papel blanco con una línea roja arriba (`ofuda`), torcido entre 2 y 8 grados. No tapa la cara ni lo que explica la palabra.

## 5. Medidas
- Los pies en `y = 0` y la cabeza cerca de `y = -300`. El ancho, de `-190` a `190`. Si no entra, se ajusta su cuadro en `VBT`.
- Se tiene que reconocer a 90 píxeles de ancho.
- Se mueven solo dos o tres partes chicas (`arm`, `tail`, `fl`, `mo`), con `piv()`.

## 6. Los verbos
**Ya no se dibujan** (regla del dueño, 27 dic 2026): son stickers con su kanji. Lo que sigue explica los que ya están hechos.

Son objetos que cobraron vida. `verbo(kanji, dibujo)` arma los cuatro gestos y no se suman más:
- **sí:** la acción, con el cuerpo entero.
- **no:** la boca atada con una soga de santuario.
- **deseo:** pupilas enormes y baba.
- **cortesía:** ojos cerrados y se quita el bombín.

El objeto dice el verbo sin explicación: una lupa busca, una pila sin carga se cansa.

## 7. Los días de la semana (cuento 13)
Son una familia, la única que comparte molde a propósito: siete hojas de un almanaque de pared.
- **Lo que no cambia:** el mismo tamaño de hoja, los costados rectos, el borde de abajo rasgado y la cabecera de color con dos anillas. Se tienen que ver en los siete, también en chico.
- **Lo que cambia:** el color de la cabecera y el dueño, que vive adentro de la hoja: 月 luna, 火 fuego, 水 agua, 木 árbol, 金 oro y dinero, 土 tierra, 日 sol.
- **El dueño es la palabra misma:** el martes es un fueguito y el viernes, un lingote de oro, no cosas que los recuerden.
- **El dueño puede asomarse** (una rama, los pies del domingo), pero nunca reemplaza a la hoja ni la tapa.
- **Un solo dueño y una sola rareza por hoja.** El viernes tenía monedas, cadenas, garras y candado, y se confundía. Quedó un lingote que sonríe con dientes de oro.
- **El domingo** está sentado, y la cabecera roja le hace de gorro.

## 8. Antes de mostrarlo
1. Ponlo en una hoja junto a seis que ya existen. ¿Se nota cuál es el nuevo?
2. Bórrale el kanji y pregunta a alguien qué ve.
3. Míralo chico.
4. Compáralo con toda la hoja: ¿repite un cuerpo o un truco?
5. Muéstraselo al dueño del juego antes de sumarlo.
