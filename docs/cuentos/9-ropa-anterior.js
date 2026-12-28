// ================= Noveno cuento: la ropa =================
CUENTOS.ropa={t:'La ropa que buscaba a quién ponerse',k:'\u2060ふく',muro:1,pasado:0,fila:5,tierra:'#B58A9B',kgc:'#2A1620',apag:['#A08A94','#8A727E'],una:'#BBA6AF',
 llega:['Alguien está parado en el jardín, con la espalda muy derecha. No te acerques por atrás. No tiene atrás. Tampoco tiene adelante.','Es ropa. Está vacía, está de pie y espera. Donde va la cabeza hay un gancho, y los botones están abrochados desde adentro.','Escribe 服. Imagina a alguien que levanta un brazo para probarse una manga. Ocho trazos. No preguntes de quién es la manga.'],
 trazos:['Un lado, de arriba abajo. Cuelga bien.','Se mueve una manga. Te está midiendo los hombros.','Ya casi. No te la pruebes.',''],
 kg:()=>'服',
 fig:(f,m)=>{pone(f,'FUKU',4,40,68,40);if(m>=3)pone(f,'KUTSU',64,40,34,13);if(m>=5)pone(f,'KASA',72,60,25,19)},
 mini:()=>'FUKU',
 pw:['\u2060ふく','ぼうし','くつ','かさ','ポケット','シャツ','木','ボタン'],sk:['#D9B7A0','#CDBFE0','#FFE08A','#BFE3F5','#3F4A86','#F6C9E8','#FFD27A','#C9D6F2'],
 ar:[[['FUKU',8,8,84,82]],[['Y1',2,8,50,64],['FUKU',46,8,54,66]],[['BOUSHI',4,34,58,56],['KUTSU',44,6,54,40]],[['Y1',18,8,66,82]],[['KASA',52,24,46,70],['KUTSU',2,8,60,42]],[['FUKU',24,10,74,78],['F1',2,6,34,46]],[['HI2',46,42,50,50],['FUKU',4,8,60,62]],[['IE',28,12,70,76],['FUKU',2,6,40,44]]],
 para:[['あき','くもり','ね','よ'],['くろ'],['くつした'],['はれ','てんき','さんまい','うわぎ','はれる'],[],[],['なつ'],[]],
 ex:[{v:'きる',s:'ねこ',con:'は',o:'セーター',f:11},{v:'かぶる',s:'ひと',o:'ぼうし',md:{ぼうし:{a:'くろい'}},f:10,po:{ひと:'おんな'}},{v:'あらう',s:'いえ',o:'シャツ',a:'にまい'},{v:'ぬぐ',s:'いぬ',con:'は',o:'くつ',f:13},{v:'\u2060あつい',s:'えき',con:'は',f:1}],
 base:['\u2060ふく'],
 fin:[
  {q:'Según el fuego, ¿quién lleva puesto a quién?',r:['\u2060ふく が 木 を \u2060きている','木 が \u2060ふく を \u2060きている','\u2060ふく が 火 を \u2060きている'],p:5,l:8,si:'El árbol le queda muy bien.'},
  {q:'Según el fuego, ¿qué hacía el árbol anoche?',r:['にわ を あるいていた','にわ で ねていた','まど を あけていた'],p:4,l:7,si:'El árbol dice que no.'},
  {q:'Al irse, ¿qué dice la ropa sobre el árbol?',r:['「あたたかかったです」','「さむかったです」','「おもかったです」'],p:6,l:8,si:'Ella también tenía frío.'},
  {jp:'ぼうし が ねこ を かぶっている',r:['El sombrero lleva puesto al gato','El gato lleva puesto el sombrero','El sombrero no lleva puesto al gato'],pi:'Mira los pegamentos: quién va con «が» y quién con «を».',si:'El gato todavía no lo sabe.'},
  {jp:'くろい くつ が 、にわ を あるいていた よ',r:['¡Unos zapatos negros estaban caminando por el jardín!','¡Unos zapatos negros están caminando por el jardín!','¡Unos zapatos negros no estaban caminando por el jardín!'],pi:'Mira lo que sigue a «て»: dice si pasa ahora o si ya pasó.',si:'Anoche. Las huellas van y no vuelven.'}],
 pts:[
 {t:'Alguien vino con el viento',s:[['すずしい'],,['くろい']],re:[
  {v:'あらう',s:'はは',o:'ナイフ',es:'Mi mamá lava el cuchillo'},
  {v:'あまい',s:'おちゃ',po:{おちゃ:'あき'},con:'は',es:'El té de otoño es dulce'},
  {v:'だ',s:'よる',nb:'くもり',con:'は',es:'La noche está nublada'}],b:[
  {sal:['にわ','は','すずしい','ね'],es:'El jardín está fresco, ¿no?',dice:['Hi','¡ESTÁ FRESCO, ¿NO?! …¿No? ¿Árbol? ¡DI QUE SÍ!'],n:0,ini:['Al hablar, la frase muchas veces cierra con «ね». Busca acuerdo: すずしい ね, está fresco, ¿no?']},
  {v:'くる',s:'\u2060ふく',d:'にわ',dice:['Ki','Venía por el camino, despacio. Yo pensé que era alguien. Todavía lo pienso.'],es:'Viene ropa al jardín',n:0},
  {v:'くろい',s:'\u2060ふく',con:'は',ini:['«ふく» ya era soplar. Este «ふく» es ropa. Suenan casi igual: los distinguen el kanji, 吹く y 服, y la frase.'],dice:['Ki','Y elegante. Tiene mangas. ¿Yo tengo brazos? A veces creo que sí.'],es:'La ropa es negra',n:1},
  {v:'みる',s:'火',o:'\u2060ふく',f:10,te:1,dice:['Hi','¡NO TIENE A NADIE ADENTRO! ¡ESTÁ PARADA! ¡¿QUIÉN LA PARA?!'],es:'El fuego está mirando la ropa',n:0},
  {sal:['木','は','さむい','よ'],es:'¡El árbol tiene frío!',dice:['Ki','Se me cayeron las hojas. Todas. Uno se siente un poco mirado.'],n:1,ini:['«よ» también cierra la frase. Cuenta algo que el otro no sabe: さむい よ, ¡tengo frío! No es gritar: es avisar.']}],
  pr:['あき だ 。きょう は くもり だ|Es otoño. Hoy está nublado','にわ の 木 は さむい|El árbol del jardín tiene frío','火 は だいどころ の まど から 木 を みている|El fuego está mirando al árbol desde la ventana de la cocina','火 が いう 。「きょう は すずしい ね」|El fuego dice: «Hoy está fresco, ¿no?»','木 が いう 。「とても さむい よ」|El árbol dice: «¡Tengo mucho frío!»','そのとき 、かぜ が ふいて 、くろい \u2060ふく が くる|En ese momento sopla el viento y viene ropa negra','\u2060ふく は 木 の まえ で とまる|La ropa se detiene delante del árbol','なか に は だれも いない|Adentro no hay nadie','でも 、\u2060ふく は たっている|Pero la ropa está de pie'],
  qs:[
  {q:'¿Cómo está el día?',r:['くもり だ','あめ が ふっている','ゆき が ふっている'],l:0,si:'El sol prefirió no mirar.'},
  {q:'¿Desde dónde mira el fuego al árbol?',r:['だいどころ の まど から','いえ の ドア から','テーブル の した から'],l:2,si:'Con vidrio de por medio.'},
  {q:'¿Quién hay adentro de la ropa?',r:['だれも いない','ひと が いる','ねこ が いる'],l:7,si:'Y aun así está de pie.'}]},
 {t:'Le queda muy bien',s:[['きる'],,['ボタン']],re:[
  {v:'すき',s:'くろ',a:'いちばん',es:'El negro es el que más me gusta',ini:['«くろい» dice cómo es algo. «くろ», sin い, es el color mismo: el negro.']},
  {sal:['もり','は','すずしい','よ'],es:'¡El bosque está fresco!'},
  {sal:['かわ','の','みず','は','つめたい','ね'],es:'El agua del río está fría, ¿no?',ini:['Si lo último es un nombre, «だ» se queda antes de «ね» y «よ»: くろ だ ね.']}],b:[
  {v:'きる',s:'木',o:'\u2060ふく',dice:['Ki','Solo un ratito. Hasta que venga el dueño. ¿Un dueño viene, no?'],es:'El árbol se pone la ropa',n:0},
  {v:'きる',s:'木',o:'\u2060ふく',f:10,con:'は',te:1,ini:['Con la ropa, «きて いる» casi nunca es «se está poniendo». Es que ya se la puso y la lleva.','Casi igual suena «vino y está aquí», de «くる». Si hay ropa con «を», es llevar.'],dice:['Ki','Me abrazó. Digo: me abrigó. Me abrigó.'],es:'El árbol lleva puesta la ropa',n:0},
  {v:'ある',s:'ボタン',d:'\u2060ふく',dice:['Ki','Uno se abrochó solo. Qué práctico.'],es:'En la ropa hay botones',n:1},
  {v:'きれい',s:'\u2060ふく',con:'は',dice:['Hi','¡TE QUEDA MUY BIEN! ¡PARECES OTRO! …Pareces otro.'],es:'La ropa es bonita',n:0},
  {v:'みる',s:'火',o:'にわ',f:10,te:1,dice:['Hi','No es que tenga miedo. Es que me gusta tener las ventanas cerradas. TODAS.'],es:'El fuego está mirando el jardín',n:1}],
  pr:['木 が きく 。「だれ の \u2060ふく ですか」|El árbol pregunta: «¿De quién es la ropa?»','だれも なにも いわない|Nadie dice nada','木 は とても さむい 。だから 、\u2060ふく を きる|El árbol tiene mucho frío. Por eso se pone la ropa','\u2060ふく に ボタン が みっつ ある|La ropa tiene tres botones','木 が いう 。「あたたかい よ」|El árbol dice: «¡Es abrigada!»','火 が いう 。「きれいな くろ だ ね」|El fuego dice: «Es un negro bonito, ¿no?»','よる 、火 は まど から にわ を みる|De noche, el fuego mira el jardín desde la ventana','くらい にわ に 、だれか が たっている|En el jardín oscuro hay alguien de pie','火 が いう 。「だれ？ 木 かな」|El fuego dice: «¿Quién es? ¿Será el árbol?»','木 は くろい \u2060ふく を \u2060きている|El árbol lleva puesta la ropa negra'],
  qs:[
  {q:'¿Cómo está el árbol antes de ponerse la ropa?',r:['とても さむい','もう さむくない','とても きれい'],l:2,si:'La ropa ya lo sabía.'},
  {q:'¿Cuántos botones tiene la ropa?',r:['みっつ ある','ふたつ ある','よっつ ある'],l:3,si:'Todos abrochados. Desde adentro.'},
  {q:'De noche, ¿qué hay en el jardín oscuro?',r:['だれか が たっている','だれか が あるいている','だれか が ねている'],l:7,si:'Con los hombros muy derechos.'}]},
 {t:'De la cabeza a los pies',s:[['ぼうし','あおい','きいろい'],,['くつ','はく','かぶる']],re:[
  {v:'ある',s:'ボタン',d:'\u2060ふく',md:{'\u2060ふく':{a:'その'}},con:'は',f:1,es:'En esa ropa no hay botones'},
  {v:'きる',s:'いもうと',o:'\u2060ふく',md:{'\u2060ふく':{a:'しろい'}},con:'は',f:10,te:1,es:'Mi hermanita lleva puesta ropa blanca'},
  {sal:['それ','は','ちがう','よ'],es:'¡No, eso no es así!',ini:['«ちがう» corrige: no, no es eso.']}],b:[
  {v:'ある',s:'ぼうし',d:'にわ',md:{ぼうし:{a:'あおい'}},dice:['Ki','Estaba ahí cuando abrí el ojo. Con el hueco para arriba. Esperando.'],es:'En el jardín hay un sombrero azul',n:0},
  {v:'ある',s:'ぼうし',d:'にわ',md:{ぼうし:{a:'きいろい'}},dice:['Hi','¡OTRO! ¡AMARILLO! ¡ELIGE UNO Y ENTRA!'],es:'En el jardín hay un sombrero amarillo',n:0},
  {k:'gorro',op:[{v:'かぶる',s:'木',o:'ぼうし',md:{ぼうし:{a:'あおい'}},dice:['Ki','Azul. Hace juego con el cielo. Y con la mano que me lo acomodó. ¿Qué mano?'],es:'El árbol se pone el sombrero azul'},{v:'かぶる',s:'木',o:'ぼうし',md:{ぼうし:{a:'きいろい'}},dice:['Ki','Amarillo. Se ve de lejos. No sé quién quiere que me vean de lejos.'],es:'El árbol se pone el sombrero amarillo'}],n:0,ini:['El verbo cambia según dónde va la ropa: かぶる, en la cabeza; きる, el torso o el cuerpo entero.','はく es para las piernas y los pies. En español, todo es «ponerse».']},
  {une:[{v:'はく',s:'木',con:'は',o:'くつした',f:20},{v:'はく',s:'木',o:'くつ'}],te:1,es:'El árbol se pone las medias y se pone los zapatos',dice:['Ki','Nunca tuve zapatos. Nunca fui a ningún lado. …¿Para qué son, entonces?'],n:0},
  {v:'わらう',s:'木',f:10,te:1,dice:['Ki','Me pidieron una dirección. ¡A mí! Le dije que derecho. No sé qué hay derecho.'],es:'El árbol se está riendo',n:1}],
  pr:['あさ 、にわ に ぼうし が ふたつ ある|A la mañana hay dos sombreros en el jardín',{k:'gorro',o:['木 は あおい ぼうし を かぶる|El árbol se pone el sombrero azul','木 は きいろい ぼうし を かぶる|El árbol se pone el sombrero amarillo']},'それから 、きいろい くつ が くる|Después vienen unos zapatos amarillos','火 が いう 。「あかい くつした も ある よ」|El fuego dice: «¡También hay medias rojas!»','木 は くつした を はいて 、くつ を はく|El árbol se pone las medias y se pone los zapatos','火 が いう 。「もう 、ひと だ ね」|El fuego dice: «Ya eres una persona, ¿no?»','木 が いう 。「ちがう 。木 だ よ」|El árbol dice: «No. ¡Soy un árbol!»','そのとき 、みち で ひと が いう|En ese momento, en el camino, una persona dice:','「すみません 。えき は どこ ですか」|«Disculpe. ¿Dónde está la estación?»','木 は すこし わらう|El árbol se ríe un poco'],
  qs:[
  {q:'A la mañana, ¿cuántos sombreros hay en el jardín?',r:['ふたつ ある','ひとつ ある','みっつ ある'],l:0,si:'Y una sola cabeza.'},
  {q:'¿Qué viene después?',r:['きいろい くつ','あおい くつ','くろい くつ'],l:2,si:'Vinieron caminando. Sin nadie.'},
  {q:'¿Qué contesta el árbol?',r:['「木 だ よ」','「ひと だ よ」','「\u2060ふく だ よ」'],l:6,si:'Lo dijo con los zapatos puestos.'}]},
 {t:'No hay viento',s:[['シャツ','いちまい'],['にまい','ズボン','セーター']],re:[
  {v:'はく',s:'はは',o:'くつした',md:{くつした:{a:'きいろい'}},es:'Mi mamá se pone unas medias amarillas'},
  {v:'ある',s:'ぼうし',d:'でんしゃ',md:{ぼうし:{a:'あおい'}},a:'ひとつ',es:'En el tren hay un sombrero azul'},
  {sal:['うみ','は','いい','てんき','だ'],es:'En el mar hace buen tiempo',ini:['«いい» es «bueno». Con «てんき», el tiempo: いい てんき, hace buen tiempo.']}],b:[
  {v:'ある',s:'シャツ',d:'木',a:'いちまい',ini:['Las cosas planas se cuentan con «まい»: いちまい, にまい, さんまい. Camisas, papeles y también platos.','Va en el mismo lugar que ひとつ.'],dice:['Ki','No es mía. Tiene mi nombre bordado. No es mía.'],es:'En el árbol hay una camisa',n:0},
  {v:'くる',s:'シャツ',d:'にわ',a:'にまい',dice:['Ki','Juntas. De la manga. Si me pongo una sola, la otra se queda mirando.'],es:'Vienen dos camisas al jardín',n:0},
  {une:[{v:'きる',s:'木',con:'は',o:'シャツ',f:20},{v:'はく',s:'木',o:'ズボン'}],te:1,dice:['Hi','¡¿DE DÓNDE SACASTE PIERNAS?!'],es:'El árbol se pone la camisa y se pone el pantalón',n:1},
  {une:[{v:'くろい',s:'セーター',con:'は',f:20},{v:'あたたかい',s:'セーター'}],pegada:2,te:1,ini:['Para unir dos cualidades, la primera cambia い por くて: くろくて あたたかい, negro y abrigado. La segunda ya está puesta.'],dice:['Ki','Pica un poco. Como si tuviera uñas.'],es:'El suéter es negro y abrigado',n:0},
  {v:'くる',s:'うわぎ',d:'にわ',a:'さんまい',es:'Vienen tres chaquetas al jardín',dice:['Hi','¡NO HAY VIENTO! ¡NO HAY VIENTO Y SIGUE VINIENDO!'],n:1}],
  pr:['きょう は くもり じゃない 。いい てんき だ|Hoy no está nublado. Hace buen tiempo','木 の うえ に 、あおい シャツ が いちまい ある|Sobre el árbol hay una camisa azul','それから 、また にまい くる|Después vienen dos más','木 は シャツ を さんまい \u2060きて 、ズボン を はく|El árbol se pone tres camisas y se pone un pantalón','セーター も 、くろい うわぎ も きる|También se pone un suéter y una chaqueta negra','火 が いう 。「\u2060ふく を たくさん \u2060きている ね」|El fuego dice: «Llevas mucha ropa puesta, ¿no?»','木 が いう 。「いい てんき だ ね 。もう さむくない よ」|El árbol dice: «Hace buen tiempo, ¿no? ¡Ya no tengo frío!»','そら は あおい 。かぜ は ふいていない|El cielo está azul. No está soplando el viento','でも 、うわぎ が また さんまい くる|Pero vienen tres chaquetas más'],
  qs:[
  {q:'¿Cuántas camisas se pone el árbol?',r:['さんまい','にまい','いちまい'],l:3,si:'La cuarta todavía viene en camino.'},
  {q:'¿Cómo es la chaqueta que se pone?',r:['くろい うわぎ','あおい うわぎ','きいろい うわぎ'],l:4,si:'Tan negra como la primera.'},
  {q:'No hay viento. ¿Qué viene igual?',r:['うわぎ が さんまい くる','シャツ が さんまい くる','うわぎ が にまい くる'],l:8,si:'Alguien está vaciando un ropero.'}]},
 {t:'Zapatos en la lluvia',s:[['かさ','さす']],re:[
  {v:'あらう',s:'はは',o:'セーター',a:'にまい',es:'Mi mamá lava dos suéteres'},
  {une:[{v:'きる',s:'ちち',con:'は',o:'うわぎ',f:20},{v:'かぶる',s:'ちち',o:'ぼうし'}],te:1,es:'Mi papá se pone la chaqueta y se pone el sombrero'},
  {v:'はれる',s:'そら',a:'あした',con:'は',es:'Mañana el cielo se despeja'}],b:[
  {v:'さす',s:'ひと',o:'かさ',f:10,te:1,dice:['Hi','Está en el jardín. No llama a la puerta. Solo camina. De una punta a la otra.'],es:'Una persona lleva abierto el paraguas',n:0},
  {v:'ふる',s:'あめ',f:15,te:1,fr:2,es:'Estaba lloviendo',dice:['Hi','Odio la lluvia. La odio de día. DE NOCHE LA ODIO MÁS.'],n:0,ini:['Lo que estaba pasando: «いる» se vuelve «いた». ふって いた, estaba lloviendo.']},
  {v:'あける',s:'火',o:'まど',f:2,fr:2,dice:['Hi','Un poquito. Lo que mide un ojo.'],es:'El fuego abrió la ventana',n:1},
  {v:'あるく',s:'木',f:16,con:'は',te:1,dice:['Ki','Dormí toda la noche. Soñé que iba al mar. Me duelen las raíces.'],es:'El árbol no estaba caminando',n:0,ini:['Y si no estaba pasando: «いなかった». あるいて いなかった, no estaba caminando.']},
  {v:'はいる',s:'みず',d:'くつ',f:10,te:1,dice:['Ki','Será el rocío. …¿El rocío tiene barro?'],es:'Hay agua adentro de los zapatos',n:1}],
  pr:['よる 、あめ が ふっている|De noche está lloviendo','にわ で 、くつ の おと が する|En el jardín se oye un ruido de zapatos','火 は まど を すこし あける|El fuego abre un poco la ventana','だれか が かさ を さして 、にわ を あるいている|Alguien camina por el jardín con un paraguas abierto','ぼうし を かぶって 、くろい \u2060ふく を \u2060きている|Tiene un sombrero en la cabeza y lleva puesta ropa negra','火 が きく 。「木？ だいじょうぶ？」|El fuego pregunta: «¿Árbol? ¿Estás bien?»','その ひと は とまる 。でも 、なにも いわない|Esa persona se detiene. Pero no dice nada','あさ は くもり だ 。火 が いう 。「きのう の よる 、にわ を あるいていた ね」|La mañana está nublada. El fuego dice: «Anoche estabas caminando por el jardín, ¿no?»','木 が いう 。「あるいていない 。木 だ よ」|El árbol dice: «No estuve caminando. ¡Soy un árbol!»','でも 、木 の くつ の なか に みず が ある|Pero adentro de los zapatos del árbol hay agua'],
  qs:[
  {q:'¿Qué se oye en el jardín?',r:['くつ の おと','ドア の おと','でんしゃ の おと'],l:1,si:'Pasos sin prisa.'},
  {q:'El fuego pregunta. ¿Qué dice esa persona?',r:['なにも いわない','「だいじょうぶ」','「木 だ よ」'],l:6,si:'Quizá no tiene con qué.'},
  {q:'¿Qué hay adentro de los zapatos del árbol?',r:['みず が ある','て が ある','なにも ない'],l:9,si:'Los zapatos sí se acuerdan.'}]},
 {t:'¿Quién lleva a quién?',s:[['ぬぐ'],,['ポケット']],re:[
  {v:'さす',s:'ひと',po:{ひと:'おんな'},o:'かさ',f:15,fr:2,te:1,es:'Una mujer llevaba abierto un paraguas'},
  {v:'かう',s:'おきゃくさん',o:'ズボン',a:'さんまい',es:'Un cliente compra tres pantalones'},
  {sal:['あおい','セーター','を','かう','です'],f:4,es:'Quiero comprar un suéter azul, con cortesía',fr:3,ini:['Un deseo, con cortesía: たい y, detrás, です. かいたいです, quiero comprar. El no: かいたくないです.']}],b:[
  {v:'ぬぐ',s:'木',o:'ぼうし',f:2,con:'は',fr:2,dice:['Ki','Listo. Afuera. …¿Por qué sigo teniendo sombra de sombrero?'],es:'El árbol se quitó el sombrero',n:0},
  {v:'ぬぐ',s:'木',o:'\u2060ふく',f:4,con:'は',fr:3,dice:['Ki','Disculpa, me la voy sacando. No es por ti. Bueno, es por ti.'],es:'El árbol quiere quitarse la ropa',n:0},
  {v:'ある',s:'て',d:'ポケット',dice:['Ki','Metí una rama en el bolsillo y me la estrecharon.'],es:'En el bolsillo hay una mano',n:1},
  {v:'きる',s:'\u2060ふく',o:'木',f:10,te:1,ini:['Mira los pegamentos. 木が ふくを きて いる: el árbol lleva la ropa. ふくが 木を きて いる: la ropa lleva al árbol.','El orden no lo dice. Quien lleva va con «が» o «は»; lo que lleva puesto, con «を».'],dice:['Hi','¡AL REVÉS! ¡ES AL REVÉS! ¡SIEMPRE FUE AL REVÉS!'],es:'La ropa lleva puesto al árbol',n:0},
  {v:'ぬぐ',s:'\u2060ふく',o:'木',f:5,con:'は',fr:3,dice:['La ropa','Es mi talla. Hace años que busco mi talla.'],es:'La ropa no quiere quitarse el árbol',n:1}],
  pr:['木 は ぼうし を ぬぐ 。でも 、また かぶっている|El árbol se quita el sombrero. Pero lo lleva puesto otra vez','くつ も ぬぐ 。でも 、また はいている|También se quita los zapatos. Pero los lleva puestos otra vez','ポケット の なか に 、て が ある|Adentro del bolsillo hay una mano','それ は 木 の て じゃない|Esa no es la mano del árbol','木 が きく 。「だれ ですか」|El árbol pregunta: «¿Quién es?»','\u2060ふく が いう 。「すみません 。さむい です」|La ropa dice: «Disculpe. Tengo frío»','木 が いう 。「\u2060ふく を ぬぎたいです」|El árbol dice: «Quiero quitarme la ropa»','\u2060ふく が いう 。「いいえ 。わたし は まだ 木 を ぬぎたくないです」|La ropa dice: «No. Yo todavía no quiero quitarme el árbol»','火 が いう 。「\u2060ふく が 木 を \u2060きている よ」|El fuego dice: «¡La ropa lleva puesto al árbol!»'],
  qs:[
  {q:'El árbol se quita el sombrero. ¿Y después?',r:['また かぶっている','また わらっている','また ねている'],l:0,si:'El sombrero opina distinto.'},
  {q:'¿Qué quiere el árbol?',r:['\u2060ふく を ぬぎたいです','いえ に かえりたいです','くつ を はきたいです'],l:6,si:'La ropa escuchó.'},
  {q:'¿Qué contesta la ropa?',r:['「まだ 木 を ぬぎたくないです」','「もう 木 を ぬぎたいです」','「まだ くつ を ぬぎたくないです」'],l:7,si:'Es su talla.'}]},
 {t:'La ropa se quita el árbol',s:[,['\u2060あつい']],re:[
  {v:'ねる',s:'ねこ',con:'は',f:16,es:'El gato no estaba durmiendo',te:1},
  {v:'いく',s:'木',h:'なつ',d:'うみ',he:1,con:'は',f:4,fr:3,es:'En verano, el árbol quiere ir al mar'},
  {sal:['シャツ','を','ありがとうございました'],es:'Muchas gracias por la camisa',ini:['«ありがとうございました» agradece, con cortesía, algo que ya terminó.']}],b:[
  {v:'よぶ',s:'火',o:'ひ',dice:['Hi','¡SOL! ¡SOL, POR FAVOR! …Sí, dije «por favor». NO SE LO CUENTES A NADIE.'],es:'El fuego llama al sol',n:0},
  {v:'\u2060あつい',s:'にわ',con:'は',ini:['También «あつい» son dos. 熱い: lo que está caliente si lo tocas. 暑い: el calor del día.'],dice:['Ki','Esto no es otoño. Me está saliendo una hoja de los nervios.'],es:'En el jardín hace calor',n:0},
  {k:'primero',op:[{v:'ぬぐ',s:'\u2060ふく',o:'ぼうし',dice:['La ropa','Permiso. Es solo un momento. No mire.'],es:'La ropa se quita el sombrero'},{v:'ぬぐ',s:'\u2060ふく',o:'くつ',dice:['La ropa','Permiso. Es solo un momento. No mire.'],es:'La ropa se quita los zapatos'}],n:0},
  {une:[{v:'ぬぐ',s:'\u2060ふく',con:'は',o:'木',f:20},{v:'でる',s:'\u2060ふく',de:'にわ',f:2}],te:1,fr:2,es:'La ropa se quitó el árbol y salió del jardín',dice:['Ki','Me dejó doblado. Con cuidado. Hacía mucho que nadie me doblaba.'],n:0},
  {v:'あたたかい',s:'木',con:'は',f:8,fr:5,es:'El árbol era abrigado, con cortesía',dice:['La ropa','Gracias. Era muy abrigado.'],n:1,ini:['El pasado cortés de una cualidad: かった y, detrás, です. あたたかかったです.']}],
  pr:['火 が おひさま を よぶ 。「おねがいします」|El fuego llama al sol: «Por favor»','そら が はれて 、にわ が \u2060あつく なる|El cielo se despeja y el jardín se pone caluroso','木 が いう 。「あき じゃないです 。なつ です ね」|El árbol dice: «No es otoño. Es verano, ¿no?»','\u2060ふく が いう 。「はい 。なつ は とても \u2060あつい です」|La ropa dice: «Sí. En verano hace mucho calor»',{k:'primero',o:['\u2060ふく は ぼうし を ぬぐ|La ropa se quita el sombrero','\u2060ふく は くつ を ぬぐ|La ropa se quita los zapatos']},'そして 、ゆっくり 木 を ぬぐ|Y despacio se quita el árbol','\u2060ふく は また ひとり で たっている|La ropa está otra vez de pie, sola','なか に は だれも いない|Adentro no hay nadie','\u2060ふく が いう 。「ありがとうございました 。あたたかかったです」|La ropa dice: «Muchas gracias. Era abrigado»','そして 、みち を あるいて 、とおく へ いく|Y caminando por el camino se va lejos'],
  qs:[
  {q:'Según el árbol, ¿en qué estación están?',r:['なつ です','あき です','ふゆ です'],l:2,si:'Las hojas ya no entienden nada.'},
  {q:'La ropa se quita el árbol. ¿Cómo lo hace?',r:['ゆっくり ぬぐ','すぐ ぬぐ','まいにち ぬぐ'],l:5,si:'Primero una rama. Después, la otra.'},
  {q:'¿Adónde se va la ropa?',r:['とおく へ','もり へ','うみ へ'],l:9,si:'Alguien más tendrá frío.'}]},
 {t:'Talla pequeña',re:[
  {sal:['うん','もう','だいじょうぶ'],es:'Sí, ya estoy bien (entre amigos)'},
  {v:'だ',s:'うみ',a:'きのう',nb:'はれ',con:'は',f:2,fr:2,es:'Ayer el mar estuvo despejado'},
  {v:'きれい',s:'あか',po:{あか:'火'},con:'は',es:'El rojo del fuego es bonito'}],b:[
  {v:'きる',s:'木',o:'\u2060ふく',f:11,con:'は',te:1,dice:['Ki','Tengo frío. Es mi frío. Lo extrañaba.'],es:'El árbol no lleva puesta la ropa',n:0},
  {k:'queda',op:[{v:'ある',s:'シャツ',d:'にわ',a:'いちまい',dice:['Ki','Me la dejó. Es un regalo. O una muestra.'],es:'En el jardín hay una camisa'},{v:'ある',s:'かさ',d:'にわ',a:'ひとつ',dice:['Ki','Se lo olvidó. Va a volver a buscarlo. …Va a volver.'],es:'En el jardín hay un paraguas'}],n:0},
  {v:'ならべる',s:'火',o:'パン',d:'テーブル',dice:['Hi','¡TODO NORMAL! ¡DESAYUNO NORMAL! ¡MESA NORMAL!'],es:'El fuego pone el pan en la mesa',n:1},
  {v:'ちいさい',s:'\u2060ふく',con:'は',md:{'\u2060ふく':{a:'この'}},dice:['Hi','Es de mi talla. YO NO TENGO TALLA.'],es:'Esta ropa es pequeña',n:0},
  {v:'ゆれる',s:'ポケット',f:10,te:1,dice:['Sensei','Hoy no hay viento. Yo no dije nada.'],es:'El bolsillo se está sacudiendo',n:1}],
  pr:['木 は もう \u2060ふく を \u2060きていない|El árbol ya no lleva puesta la ropa',{k:'queda',o:['にわ に シャツ が いちまい だけ ある|En el jardín hay solo una camisa','にわ に かさ が ひとつ だけ ある|En el jardín hay solo un paraguas']},'火 が いう 。「きょう も はれ だ ね 。でも 、もう すぐ ふゆ だ よ」|El fuego dice: «Hoy también está despejado, ¿no? Pero ¡pronto es invierno!»','木 が いう 。「うん 、さむい 。でも 、だいじょうぶ」|El árbol dice: «Sí, tengo frío. Pero estoy bien»','あさ 、火 は テーブル に パン を ならべる|A la mañana, el fuego pone el pan en la mesa','いす の うえ に 、ちいさい \u2060ふく が いちまい ある|Sobre la silla hay una prenda pequeña','くろ じゃない 。あか だ|No es negra. Es roja','かぜ は ふいていない|No está soplando el viento','でも 、ポケット が すこし ゆれている|Pero el bolsillo se está sacudiendo un poco'],
  qs:[
  {q:'Según el fuego, ¿qué llega pronto?',r:['もう すぐ ふゆ だ','もう すぐ はる だ','もう すぐ なつ だ'],l:2,si:'Buena época para la ropa.'},
  {q:'¿Dónde está la ropa pequeña?',r:['いす の うえ に','テーブル の うえ に','いす の した に'],l:5,si:'Vino a desayunar.'},
  {q:'No hay viento. ¿Qué pasa?',r:['ポケット が ゆれている','ぼうし が ゆれている','ボタン が ゆれている'],l:8,si:'Algo se acomoda ahí adentro.'}]}]};
