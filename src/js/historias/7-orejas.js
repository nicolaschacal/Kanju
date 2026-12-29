// ================= Séptimo cuento: la tienda y el cuerpo =================
// Lo cuenta Sensei. La persona de la tienda elogia una parte del cuerpo y la noche siguiente la tiene ella. Nadie lo dice nunca: ni la lectura, ni Sensei, ni el gato, ni las preguntas. Cada cosa tiene una explicación corriente, y a nadie le duele lo que perdió.
// La clave sigue siendo «tienda»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/7-tienda-anterior.js
CUENTOS.tienda={t:'Qué bonitas orejas',k:'みせ',muro:1,fx:1,tierra:'#BE8D52',kgc:'#40260F',apag:['#B9A48A','#A48D70'],una:'#CDBBA2',
 llega:['Es de noche y hay una luz encendida. Es una tienda.','Se escribe 店, tienda. Escríbelo.'],
 trazos:['Un techo. Cruje.','Se movió la cortina.','El mostrador.','Ya está abierta.'],
 kg:()=>'店',
 // Portada: la tienda y quien la atiende, siempre completa
 fig:f=>{pone(f,'MISE',18,42,80,46);pone(f,'HITO',3,24,50,38)},
 mini:()=>'MISE',
 pw:['みせ','くち','\u2060かみ','あたま','みみ','て'],sk:['#BFC9F2','#F9BFA0','#F6C9E8','#CFE38A','#FFE08A','#BFE3EA'],
 ar:[[['HITO',12,6,76,88]],[['OTOKO',10,8,80,84]],[['KAMI2',10,8,80,84]],[['BOUSHI',8,14,84,72]],[['RINGO',14,6,72,88]],[['MISE',8,8,84,82]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'だ',s:'りんご',nb:'ひゃくえん',f:6,con:'は',es:'La manzana cuesta cien yenes'},{v:'だ',s:'これ',nb:'いくら',f:6,ka:1,con:'は',es:'¿Cuánto cuesta esto?'},{v:'ながい',s:'\u2060かみ',f:6,es:'Tiene el pelo largo, con cortesía'},{v:'いたい',s:'あたま',f:6,es:'Me duele la cabeza, con cortesía'},{v:'ある',s:'おかね',f:7,es:'No tengo dinero, con cortesía'}],
 base:['みせ'],
 fin:[
  {q:'¿Cuánto cuesta una manzana?',r:['ひゃくえん です','にひゃくえん です','さんびゃくえん です'],p:0,l:5,si:'Son muy ricas.'},
  {q:'¿Por qué no compra el niño?',r:['おかね が ありません から','りんご が ありません から','あたま が いたいです から'],p:4,l:1,si:'Contó dos veces.'},
  {q:'¿Qué pide el estudiante?',r:['パン を ひとつ','パン を ふたつ','りんご を ひとつ'],p:5,l:2,si:'Recién hecho.'},
  {jp:'いぬ は あし が ながいです 。みみ が ちいさいです',r:['El perro tiene las patas largas. Las orejas son pequeñas','El perro tiene las orejas largas. Las patas son pequeñas','El perro tiene las patas pequeñas. Las orejas son largas'],pi:'Lo que lleva «が» es la parte. «あし» es pierna, y también pata.',si:'Corre muchísimo.'},
  {jp:'りんご は ひゃくえん です から 、みっつ かいます',r:['La manzana cuesta cien yenes, así que compro tres','La manzana cuesta trescientos yenes, así que compro una','La manzana cuesta cien yenes, así que no compro'],pi:'Lo que va antes de «から» es la razón.',si:'Buen negocio.'}],
 pts:[
 {t:'La tienda',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{4:1},ev:[{l:2,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[['みせ'],['ひと','め'],['くち'],['おとこのひと'],['りんご'],['いくら'],['ひゃくえん']],re:[
  {v:'くる',s:'がくせい',d:'いえ',f:6,es:'Un estudiante viene a la casa, con cortesía'}],b:[
  {v:'ある',s:'みせ',f:6,es:'Hay una tienda, con cortesía',n:0,dice:['Neko','Está abierta. A esta hora.']},
  {sal:['みせ','の','ひと','は','め','が','おおきい'],f:6,es:'La persona de la tienda tiene los ojos grandes, con cortesía',n:0,ini:['Para decir cómo es alguien, por partes: primero la persona, con «は»; después la parte, con «が».','ひとは めが おおきいです: la persona tiene los ojos grandes.']},
  {v:'ある',s:'くち',f:7,es:'No tiene boca, con cortesía',n:0,ini:['«ある» también dice lo que alguien tiene. くちが ありません: no hay boca, no tiene boca.']},
  {v:'くる',s:'おとこのひと',f:6,es:'Viene un hombre, con cortesía',n:0},
  {v:'みる',s:'おとこのひと',o:'りんご',f:6,con:'は',es:'El hombre mira la manzana, con cortesía',n:0},
  {v:'だ',s:'これ',nb:'いくら',f:6,ka:1,con:'は',es:'¿Cuánto cuesta esto?',n:0,ini:['«いくら» pregunta cuánto cuesta. Va donde iría el precio.']},
  {v:'だ',s:'りんご',nb:'ひゃくえん',f:6,con:'は',es:'La manzana cuesta cien yenes',n:0,ini:['El yen es la moneda de Japón. ひゃくえん: cien yenes.']},
  {v:'こたえる',s:'ひと',po:{ひと:'みせ'},f:7,con:'は',es:'La persona de la tienda no contesta, con cortesía',n:0}],
  pr:['よる です 。みせ が あります|Es de noche. Hay una tienda','みせ の ひと は め が おおきいです 。くち が ありません|La persona de la tienda tiene los ojos grandes. No tiene boca','おとこのひと が きます 。りんご を みます|Viene un hombre. Mira una manzana','—こんばんは 。これ は いくらです か|Buenas noches. ¿Cuánto cuesta esto?','みせ の ひと は こたえません|La persona de la tienda no contesta','りんご は ひゃくえん です|La manzana cuesta cien yenes'],
  qs:[
  {q:'¿Cómo son los ojos de la persona de la tienda?',r:['おおきいです','ちいさいです','ながいです'],l:1,si:'Ve muy bien de noche.'},
  {q:'¿Qué mira el hombre?',r:['りんご を みます','ドア を みます','ねこ を みます'],l:2,si:'Está muy roja.'},
  {q:'¿Cuánto cuesta la manzana?',r:['ひゃくえん です','ひとり です','はちじ です'],l:5,si:'No es cara.'}]},
 {t:'La boca',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{3:1.6,5:0.7,6:0.8},ev:[{l:3,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[['パン','にひゃくえん'],['ふたつ','ください'],['ひとつ'],['かお'],['つぎ'],['ゆび','みせる']],re:[
  {v:'おおきい',s:'くち',po:{くち:'おとこのひと'},f:6,con:'は',es:'La boca del hombre es grande, con cortesía'}],b:[
  {v:'だ',s:'パン',nb:'にひゃくえん',f:6,con:'は',es:'El pan cuesta doscientos yenes',n:0,ini:['«に» también es el número dos: にひゃくえん, doscientos yenes.']},
  {sal:['パン','を','ふたつ','ください'],es:'Deme dos panes, por favor',n:0,ini:['Para pedir: la cosa con «を», cuántas, y «ください».','«ふたつ» es dos. La cantidad va sin pegamento, después de «を».']},
  {sal:['りんご','を','ひとつ','ください'],es:'Deme una manzana, por favor',n:0,dice:['Neko','¿Pescado no hay?']},
  {v:'みる',s:'ひと',o:'かお',po:{ひと:'みせ',かお:'おとこのひと'},f:6,con:'は',es:'La persona de la tienda mira la cara del hombre, con cortesía',n:0},
  {sal:['つぎ','の','よる','です'],es:'Es la noche siguiente',n:0},
  {v:'みせる',s:'おとこのひと',o:'ゆび',f:6,con:'は',es:'El hombre muestra los dedos, con cortesía',n:0,ini:['Se parecen, pero no son lo mismo: «みせ» es tienda; «みせる», mostrar.']},
  {sal:['ふたつ','です','か'],es:'¿Dos?',n:0}],
  pr:['パン は にひゃくえん です|El pan cuesta doscientos yenes','—パン を ふたつ ください|Deme dos panes, por favor','みせ の ひと は おとこのひと の かお を みます 。くち を みます|La persona de la tienda mira la cara del hombre. Mira la boca','つぎ の よる です 。おとこのひと が きます|Es la noche siguiente. Viene el hombre','—こんばんは|Buenas noches','おとこのひと は こたえません 。ゆび を みせます|El hombre no contesta. Muestra los dedos','—ふたつ です か|¿Dos?'],
  qs:[
  {q:'La primera noche, ¿qué pide el hombre?',r:['パン を ふたつ','パン を ひとつ','りんご を ふたつ'],l:1,si:'Tenía hambre.'},
  {q:'¿Cuánto cuesta un pan?',r:['にひゃくえん です','ひゃくえん です','いくら です か'],l:0,si:'Todavía está caliente.'},
  {q:'La noche siguiente, ¿qué muestra el hombre?',r:['ゆび を みせます','パン を みせます','くつ を みせます'],l:5,si:'Se entiende igual.'}]},
 {t:'El pelo',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{5:1},ev:[{l:0,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[,['\u2060かみ','ながい'],,['みっつ'],['さんびゃくえん'],['おかね']],re:[
  {v:'みせる',s:'おとこのひと',o:'て',f:7,con:'は',es:'El hombre no muestra la mano, con cortesía'}],b:[
  {v:'くる',s:'おんなのひと',d:'みせ',f:6,es:'Una mujer viene a la tienda, con cortesía',n:0},
  {v:'ながい',s:'\u2060かみ',f:6,es:'Tiene el pelo largo, con cortesía',n:0},
  {sal:['おんなのひと','は','\u2060かみ','が','ながい'],f:6,es:'La mujer tiene el pelo largo, con cortesía',n:0},
  {sal:['りんご','を','みっつ','ください'],es:'Deme tres manzanas, por favor',n:0},
  {sal:['さんびゃくえん','です'],es:'Son trescientos yenes',n:0,ini:['Después de «さん», tres, «ひゃく» suena «びゃく»: さんびゃくえん.']},
  {v:'\u2060おく',s:'おんなのひと',o:'おかね',d:'テーブル',f:6,con:'は',es:'La mujer pone el dinero en la mesa, con cortesía',n:0},
  {v:'みる',s:'ひと',o:'\u2060かみ',po:{ひと:'みせ','\u2060かみ':'おんなのひと'},f:6,con:'は',es:'La persona de la tienda mira el pelo de la mujer, con cortesía',n:0},
  {sal:['きれい','\u2060かみ','です','ね'],es:'Qué bonito pelo',n:0,ini:['«ね» va al final y busca que el otro esté de acuerdo, como «¿no?».'],dice:['Neko','El mío también.']}],
  pr:['おんなのひと が みせ に きます 。\u2060かみ が ながいです|Una mujer viene a la tienda. Tiene el pelo largo','—りんご を みっつ ください|Deme tres manzanas, por favor','—さんびゃくえん です|Son trescientos yenes','おんなのひと は テーブル に おかね を \u2060おきます|La mujer pone el dinero en la mesa','みせ の ひと は おんなのひと の \u2060かみ を みます|La persona de la tienda mira el pelo de la mujer','—きれいな \u2060かみ です ね|Qué bonito pelo'],
  qs:[
  {q:'¿Cómo es el pelo de la mujer?',r:['ながいです','ちいさいです','あたらしいです'],l:0,si:'Le llega a la cintura.'},
  {q:'¿Cuántas manzanas pide?',r:['みっつ','ふたつ','ひとつ'],l:1,si:'Le gustan mucho.'},
  {q:'¿Qué pone en la mesa?',r:['おかね を \u2060おきます','りんご を \u2060おきます','さら を \u2060おきます'],l:3,si:'Justo lo que era.'}]},
 {t:'La otra noche',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},calla:{5:600},pausa:{2:0.7,5:1.2},ev:[{l:1,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[['ぼうし'],['あたま','いたい'],['おなか'],,['かう'],['あし']],re:[
  {sal:['パン','を','みっつ','ください'],es:'Deme tres panes, por favor'}],b:[
  {v:'おおきい',s:'ぼうし',a:'とても',po:{ぼうし:'おんなのひと'},f:6,con:'は',es:'El sombrero de la mujer es muy grande, con cortesía',n:0},
  {v:'いたい',s:'あたま',f:6,es:'Me duele la cabeza, con cortesía',n:0,ini:['Lo que te duele lleva «が», y al final va «いたいです»: あたまが いたいです, me duele la cabeza.']},
  {v:'いたい',s:'おなか',f:6,ka:1,es:'¿Le duele la barriga?, con cortesía',n:0},
  {v:'いたい',s:'おなか',f:6,es:'Me duele la barriga, con cortesía',n:0,dice:['Neko','A mí me pasa con el tercer pescado.']},
  {v:'かう',s:'おんなのひと',o:'りんご',f:7,con:'は',es:'La mujer no compra manzanas, con cortesía',n:0},
  {v:'いたい',s:'あし',f:7,con:'は',es:'No me duelen las piernas, con cortesía',n:0},
  {v:'みる',s:'ひと',o:'おなか',po:{ひと:'みせ',おなか:'おんなのひと'},f:6,con:'は',es:'La persona de la tienda mira la barriga de la mujer, con cortesía',n:0}],
  pr:['つぎ の よる です 。みせ の ひと は \u2060かみ が ながいです|Es la noche siguiente. La persona de la tienda tiene el pelo largo','おんなのひと が きます 。おんなのひと の ぼうし は とても おおきいです|Viene la mujer. El sombrero de la mujer es muy grande','—あたま が いたいです か|¿Le duele la cabeza?','—いいえ 。おなか が いたいです|No. Me duele la barriga','おんなのひと は りんご を かいません|La mujer no compra manzanas','みせ の ひと は おんなのひと の おなか を みます|La persona de la tienda mira la barriga de la mujer'],
  qs:[
  {q:'¿Cómo es el sombrero de la mujer?',r:['とても おおきいです','ちいさいです','ながいです'],l:1,si:'Le queda bien.'},
  {q:'¿Qué le duele a la mujer?',r:['おなか が いたいです','あたま が いたいです','あし が いたいです'],l:3,si:'Tres manzanas son muchas.'},
  {q:'¿Qué hace la mujer?',r:['りんご を かいません','りんご を かいます','パン を かいます'],l:4,si:'Hoy no tiene ganas.'}]},
 {t:'El niño',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},calla:{6:600},pausa:{3:1.4,4:1.2,6:0.8,7:1,9:1.2},ev:[{l:0,n:'puerta-abre',v:0.069,d:0.05,fin:1},{l:3,n:'come',v:0.052,d:0.2,fin:1},{l:7,n:'puerta-abre',v:0.069,d:0.05,fin:1},{l:9,n:'come',v:0.052,d:0.2,fin:1}]},
  s:[,,,,,,['いりません'],['どうぞ']],re:[
  {v:'かう',s:'おかあさん',o:'パン',f:8,con:'は',es:'Mamá compró pan, con cortesía'}],b:[
  {sal:['こども','は','みみ','が','ちいさい'],f:6,es:'El niño tiene las orejas pequeñas, con cortesía',n:0},
  {v:'ある',s:'おかね',f:7,es:'No tengo dinero, con cortesía',n:0},
  {sal:['りんご','を','かう'],f:7,es:'No compro manzanas, con cortesía',n:0},
  {une:[{v:'ある',s:'りんご',con:'が',f:7},{v:'かう',sin:1,f:7}],por:1,pegada:1,es:'No hay manzanas, así que no compro, con cortesía',n:0,ini:['Hoy se unen dos ideas. «から», que ya conoces, también va en el medio: primero la razón, después lo que pasa.','La razón ya está pegada. Arma lo que sigue.']},
  {une:[{v:'ある',s:'おかね',con:'が',f:7},{v:'かう',sin:1,f:7}],por:1,pegada:2,es:'No tengo dinero, así que no compro, con cortesía',n:0,ini:['Ahora falta la razón: lo que va antes de «から».']},
  {une:[{v:'いたい',s:'あたま',con:'が',f:6},{v:'いく',sin:1,f:7}],por:1,es:'Me duele la cabeza, así que no voy, con cortesía',n:0,ini:['Esta vez la armas entera: la razón, «から» y lo que pasa.'],dice:['Neko','Yo uso esa excusa.']},
  {sal:['おかね','は','いりません'],es:'No hace falta dinero',n:0,ini:['Se parecen: «いりません», no hace falta; «いません», no está.']},
  {sal:['どうぞ'],es:'Toma',n:0},
  {sal:['きれい','みみ','です','ね'],es:'Qué bonitas orejas',n:0},
  {v:'たべる',s:'こども',o:'りんご',p:'へや',f:6,con:'は',es:'El niño come la manzana en el cuarto, con cortesía',n:0}],
  pr:['こども が みせ に きます 。こども は みみ が ちいさいです|Un niño viene a la tienda. El niño tiene las orejas pequeñas','—おかね が ありません から 、かいません|No tengo dinero, así que no compro','—おかね は いりません 。どうぞ 。きれいな みみ です ね|No hace falta dinero. Toma. Qué bonitas orejas','こども は へや で りんご を たべます|El niño come la manzana en el cuarto','おかあさん は ごはん を つくります|Mamá prepara la comida','—ごはん です|Es la comida','こども は こたえません|El niño no contesta','おかあさん が へや に きます|Mamá viene al cuarto','—ごはん です|Es la comida','こども は こたえません 。りんご を たべます|El niño no contesta. Come la manzana'],
  qs:[
  {q:'¿Por qué no compra el niño?',r:['おかね が ありません から','おなか が いたいです から','りんご が ありません から'],l:1,si:'Revisó los dos bolsillos.'},
  {q:'¿Dónde come la manzana?',r:['へや で たべます','みせ で たべます','にわ で たべます'],l:3,si:'Con la puerta abierta.'},
  {q:'Mamá llama. ¿Qué hace el niño?',r:['りんご を たべます','ごはん を たべます','へや で ねます'],l:9,si:'Está muy rica.'}]},
 {t:'Otra noche',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},calla:{4:600},pausa:{4:1.2,5:1.6},ev:[{l:1,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[],re:[
  {v:'だ',s:'りんご',nb:'いくら',f:6,ka:1,con:'は',es:'¿Cuánto cuesta la manzana?'}],b:[
  {sal:['みせ','の','ひと','は','みみ','が','ちいさい'],f:6,es:'La persona de la tienda tiene las orejas pequeñas, con cortesía',n:0},
  {v:'くる',s:'がくせい',d:'みせ',f:6,es:'Un estudiante viene a la tienda, con cortesía',n:0},
  {une:[{v:'ある',s:'おかね',con:'が',f:6},{v:'かう',o:'パン',sin:1,f:6}],por:1,es:'Tiene dinero, así que compra pan, con cortesía',n:0},
  {sal:['パン','を','ひとつ','ください'],es:'Deme un pan, por favor',n:0},
  {sal:['にひゃくえん','です'],es:'Son doscientos yenes',n:0},
  {v:'みる',s:'ひと',o:'あし',po:{ひと:'みせ',あし:'がくせい'},f:6,con:'は',es:'La persona de la tienda mira las piernas del estudiante, con cortesía',n:0},
  {sal:['きれい','て','です','ね'],es:'Qué bonitas manos',n:0}],
  pr:['つぎ の よる です 。みせ の ひと は みみ が ちいさいです|Es la noche siguiente. La persona de la tienda tiene las orejas pequeñas','がくせい が きます 。おかね が あります から 、パン を かいます|Viene un estudiante. Tiene dinero, así que compra pan','—こんばんは 。パン を ひとつ ください|Buenas noches. Deme un pan, por favor','—はい 。にひゃくえん です|Sí. Son doscientos yenes','みせ の ひと は がくせい の あし を みます 。て を みます|La persona de la tienda mira las piernas del estudiante. Mira las manos','—きれいな て です ね|Qué bonitas manos'],
  qs:[
  {q:'¿Quién viene a la tienda?',r:['がくせい が きます','おんなのひと が きます','だれも きません'],l:1,si:'Hoy tenía clase hasta tarde.'},
  {q:'¿Por qué compra pan?',r:['おかね が あります から','りんご が ありません から','おなか が いたいです から'],l:1,si:'Contó las monedas.'},
  {q:'¿Cuánto cuesta el pan?',r:['にひゃくえん です','ひゃくえん です','さんびゃくえん です'],l:3,si:'Lo mismo que ayer.'}]}]};
