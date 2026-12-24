# Encargo: cuentos inquietantes (piloto: cuento 5, el perro)

Decisión del autor: los cuentos deben inquietar y dar ganas de saber qué pasa, sin dejar de ser cuentos tiernos y acogedores. Miedo de linterna: sin sangre, sin muertes, sin crueldad. Inquieta al principio, abriga al final, y deja una última línea que no cierra.

## Reglas
1. **El japonés es siempre literal y concreto.** El miedo sale de lo que pasa y del orden en que pasa, nunca de metáforas, dobles sentidos o sujetos borrosos. Cada oración se entiende sola. Si el misterio es quién, se dice だれか, no se omite el sujeto.
2. **Una pregunta abierta por parte.** Cada parte termina con algo que falta saber. La respuesta llega recién en la penúltima.
3. **Japonés que se usa.** Dos o tres líneas de diálogo corto por parte, entre 「」, como habla la gente: 「だれ？」 「だいじょうぶ？」 「ちょっと まって」 「おなか が すいた」. Se ve claro quién habla (la oración de antes o la de después lo dice). Sin frases de manual que nadie diría.
4. **Gramática del capítulo y de los anteriores.** Se practica lo que ese cuento enseña y se recupera a propósito algo de los cuentos anteriores. Nada de gramática que venga después, salvo trozos fijos de diálogo con glosa propia (まって, すみません…), como máximo 4 nuevos por cuento.
5. **Las réplicas en español** pueden jugar más: Fude cuenta en voz baja y a veces no quiere seguir. Menos chiste y más tensión hasta la revelación; el humor vuelve cuando el miedo afloja. Que nunca expliquen el misterio antes de tiempo.
6. Se conservan formato, número de partes y momentos, decisiones y metas de `encargo.md` (32 a 41 palabras nuevas, 16 a 22 de muro, cada una 4+ veces, sobres antes de usarse, objetos y sujetos completos).

## Formato nuevo de diálogo en `pr`
Token con 「 pegado al comienzo de la primera palabra y 」 al final de la última; ？ pegado al final de la palabra: `「だれ？」|«¿Quién?»`, `いぬ は きく 、「だれ か いる？」` es válido pero prefiere la réplica en su propia línea. Sin 。 dentro.

## Arco del piloto: «El perro que llegaba tarde»
Todas las noches el perro camina de la estación a la casa, y alguien camina detrás. Si el perro camina, alguien camina. Si el perro se detiene, alguien también se detiene. Si corre, corre. El perro nunca se da vuelta. Por eso llega tarde: da rodeos, para en lo de la flor, del árbol, para no llevar a eso hasta la casa. En la casa lo esperan; oyen los pasos antes que él. A las siete el reloj se para siempre a la misma hora. En la parte 7 el perro por fin se da vuelta: era su propia cola (しっぽ), que tiene un ojo y dientes y lo seguía para no quedarse sola (así es el dibujo del personaje: 犬 con una cola que también tiene cara, y se turnan para perseguirse). Alivio, risa, cena, dos platos. Parte 8, todo tibio, todos duermen, el reloj vuelve a andar. Última línea: afuera, delante de la casa, alguien todavía camina. Y se detiene.
Puedes mejorar detalles, no el esqueleto. Usa a fondo あるく / とまる / はしる / いそぐ con ている, から / まで y に con hora, que son los conceptos del cuento. も («alguien también se detiene») es clave y ya se enseñó en el 4.
Mantén en lo posible la lista de palabras actual del cuento 5 (cuentos56.json); cambia las que ya no sirvan. だれか pasa aquí si la necesitas (en el 6 dejaría de ser nueva). Conserva las decisiones con sentido nuevo.
