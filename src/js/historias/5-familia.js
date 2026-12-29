// ================= Quinto cuento: la familia =================
// Lo cuenta Sensei, desde afuera. La familia sigue con sus días y el hermano menor está en todas partes: cada cosa tiene una respuesta corriente. Se sospecha recién con las fotos, y nadie lo dice: ni la lectura, ni Sensei, ni el gato, ni las preguntas.
// Empieza y termina con la misma frase. La clave sigue siendo «perro»: ahí está el avance guardado. Los anteriores están en docs/cuentos (5-perro-anterior.js y 5-familia-contada-por-ella.js)
CUENTOS.perro={t:'Mi familia',k:'おかあさん',muro:1,fx:1,tierra:'#C98A6E',kgc:'#7A3B2A',apag:['#CDB0A4','#B8998B'],una:'#D9B7A8',
 llega:['Este papel huele a comida recién hecha.','Se escribe 母, mamá. Escríbelo.'],
 trazos:['Un brazo.','El otro. Ya te abraza.','Una gota de leche. Y otra.',''],
 kg:()=>'母',
 // Portada: la familia y la casa detrás, siempre completa
 fig:f=>{pone(f,'IE',30,47,68,41);pone(f,'KAZOKU',3,25,82,46)},
 mini:()=>'OKAASAN',
 pw:['おねえさん','さら','おとうと','おとうさん','おばあさん','しゃしん'],sk:['#F9BFA0','#BFE3EA','#CFE38A','#8E87C2','#FFE08A','#F6D9C6'],
 ar:[[['ONEESAN',10,6,80,88]],[['DAIDOKORO',6,8,88,84]],[['OTOUTO',12,6,76,88]],[['OTOUSAN',10,6,80,88]],[['OBAASAN',8,8,84,84]],[['SHASHIN',12,8,76,82]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'つくる',s:'おかあさん',o:'ごはん',p:'だいどころ',con:'は',es:'Mamá prepara la comida en la cocina'},{v:'たべる',s:'おにいさん',o:'ごはん',q:'いもうと',con:'は',es:'El hermano mayor come con la hermana menor'},{v:'さがす',s:'おねえさん',o:'おとうと',f:8,con:'は',es:'La hermana mayor buscó al hermano menor, con cortesía'},{v:'こたえる',s:'おとうと',f:9,con:'は',es:'El hermano menor no respondió, con cortesía'},{v:'いく',d:'にわ',he:1,f:24,sin:1,es:'Vamos al jardín'}],
 base:['おかあさん'],
 fin:[
  {q:'Ayer alguien se escondió. ¿Quién buscó?',r:['おねえさん','おとうさん','おばあさん'],p:2,l:2,si:'Por toda la casa.'},
  {q:'De noche, ¿qué hace papá en el cuarto?',r:['いす で まつ','ごはん を つくる','ドア を しめる'],p:3,l:3,si:'Como ayer.'},
  {q:'Alguien abre la puerta. ¿Qué dice mamá?',r:['おかえり','おやすみ','おはよう'],p:5,l:7,si:'Siempre lo dice.'},
  {jp:'きのう 、おねえさん は いもうと と にわ で あそびました',r:['Ayer la hermana mayor jugó con la menor en el jardín','Ayer la hermana mayor no jugó con la menor','Hoy la hermana mayor juega con la menor en la cocina'],pi:'«ました»: ya pasó. «と», con quién. «で», dónde.',si:'Se oían las risas.'},
  {jp:'おとうさん は へや に いませんでした 。だいどころ で まちました',r:['Papá no estaba en el cuarto. Esperó en la cocina','Papá estaba en el cuarto. No esperó','Papá no estaba en la cocina. Esperó en el cuarto'],pi:'«に» dice dónde estaba. «で», dónde esperó.',si:'Con la luz prendida.'}],
 pts:[
 {t:'La casa',
  amb:{cama:{n:'reloj',v:0.037,ci:0.35,cf:4.364},pausa:{3:1.2,4:0.4},ev:[{l:2,n:'puerta',v:0.1,d:0.1,fin:1},{l:2,n:'pisada1',v:0.07,d:0.7,fin:1},{l:2,n:'pisada3',v:0.09,d:1.15,fin:1},{l:2,n:'pisada2',v:0.1,d:1.6,fin:1}]},
  s:[['きょうだい'],['だいどころ'],['つくる'],,['おねえさん','ドア'],['おとうと'],['ただいま'],['おかえり']],re:[
  {v:'ある',s:'テーブル',d:'いえ',es:'En la casa hay una mesa'}],b:[
  {v:'だ',s:'これ',nb:'いえ',po:{いえ:'きょうだい'},f:6,con:'は',es:'Esta es la casa de los hermanos',n:0},
  {v:'いる',s:'おかあさん',d:'だいどころ',con:'は',es:'Mamá está en la cocina',n:0,dice:['Neko','Huele a pescado. Me gusta esta casa.']},
  {v:'つくる',s:'おかあさん',o:'ごはん',con:'は',es:'Mamá prepara la comida',n:0},
  {v:'つくる',s:'おかあさん',o:'ごはん',p:'だいどころ',con:'は',es:'Mamá prepara la comida en la cocina',n:0,ini:['«で» dice dónde haces algo.','«に», en cambio, dice dónde está alguien o algo. Mamá está: だいどころに. Mamá cocina: だいどころで.']},
  {v:'あける',s:'おねえさん',o:'ドア',es:'La hermana mayor abre la puerta',n:0},
  {sal:['おとうと','も','いる'],es:'También está el hermano menor',n:0},
  {sal:['ただいま'],es:'Ya llegué',n:0},
  {sal:['おかえり'],es:'Qué bueno que volviste',n:0,dice:['Sensei','Se dice en todas las casas. Siempre en ese orden.']}],
  pr:['これ は きょうだい の いえ です|Esta es la casa de los hermanos','おかあさん は だいどころ で ごはん を つくる|Mamá prepara la comida en la cocina','おねえさん が ドア を あける 。おとうと も いる|La hermana mayor abre la puerta. También está el hermano menor','—ただいま|Ya llegué','—ただいま|Ya llegué','—おかえり|Qué bueno que volviste'],
  qs:[
  {q:'¿Dónde prepara mamá la comida?',r:['だいどころ で つくる','にわ で つくる','えき で つくる'],l:1,si:'Se huele desde afuera.'},
  {q:'¿Quién abre la puerta?',r:['おねえさん','おとうと','おかあさん'],l:2,si:'Tiene la llave.'},
  {q:'Alguien vuelve a casa. ¿Qué le contestan?',r:['おかえり','こんばんは','いいえ'],l:5,si:'Eso es una casa.'}]},
 {t:'La mañana',
  amb:{cama:{n:'pajaros',v:0.045,ci:0.15,cf:4.9},pausa:{4:0.5},ev:[{l:5,n:'madera-lejos',v:0.2,d:0.1,fin:1}]},
  s:[['さら'],['\u2060おく'],['おにいさん','いもうと'],['となり'],['おはよう'],['しめる']],re:[
  {v:'たべる',s:'おねえさん',o:'ごはん',p:'だいどころ',con:'は',es:'La hermana mayor come en la cocina'}],b:[
  {sal:['みんな','の','さら','が','ある'],es:'Están los platos de todos',n:0},
  {v:'\u2060おく',s:'おかあさん',o:'さら',d:'テーブル',con:'は',es:'Mamá pone los platos en la mesa',n:0,ini:['Con «\u2060おく», «に» dice dónde queda la cosa: テーブルに.']},
  {v:'たべる',s:'おにいさん',o:'ごはん',q:'いもうと',con:'は',es:'El hermano mayor come con la hermana menor',n:0,ini:['«と» dice con quién. Va detrás de esa persona: いもうとと, con la hermana menor.','Son dos «と»: la primera es parte de la palabra; la segunda, el pegamento.'],dice:['Neko','Se le cayó un poquito. Gracias.']},
  {v:'いる',s:'おとうと',d:'となり',po:{となり:'おかあさん'},con:'は',es:'El hermano menor está al lado de mamá',n:0},
  {sal:['おはよう','おかあさん'],es:'Buenos días, mamá',n:0},
  {v:'しめる',s:'おかあさん',o:'まど',con:'は',es:'Mamá cierra la ventana',n:0}],
  pr:['おかあさん は テーブル に さら を \u2060おく 。みんな の さら が ある|Mamá pone los platos en la mesa. Están los platos de todos','おにいさん は いもうと と ごはん を たべる|El hermano mayor come con la hermana menor','おとうと は おかあさん の となり に いる|El hermano menor está al lado de mamá','—おはよう 、おかあさん|Buenos días, mamá','—さむい|Qué frío','おかあさん は まど を しめる|Mamá cierra la ventana'],
  qs:[
  {q:'¿Qué pone mamá en la mesa?',r:['さら を \u2060おく','くつ を \u2060おく','いす を \u2060おく'],l:0,si:'Uno por uno.'},
  {q:'¿Con quién come el hermano mayor?',r:['いもうと と たべる','おかあさん と たべる','ねこ と たべる'],l:1,si:'Ella come despacio.'},
  {q:'Hace frío. ¿Qué hace mamá?',r:['まど を しめる','まど を あける','ドア を あける'],l:5,si:'Enseguida.'}]},
 {t:'El juego',
  amb:{cama:{n:'viento-bosque',v:0.14,ci:0.15,cf:8.15},calla:{3:600},pausa:{3:0.4,4:1.9,5:0.7},ev:[{l:1,n:'madera-lejos',v:0.2,d:0.3,fin:1},{l:4,n:'madera-lejos',v:0.16,d:0.6,fin:1}]},
  s:[['あそぶ'],['きのう'],['へや','かくれる']],re:[
  {v:'あける',s:'いもうと',o:'まど',f:6,con:'は',es:'La hermana menor abre la ventana, con cortesía'}],b:[
  {v:'あそぶ',s:'きょうだい',p:'いえ',f:6,con:'は',es:'Los hermanos juegan en la casa, con cortesía',n:0},
  {v:'あそぶ',s:'きょうだい',p:'いえ',a:'きのう',f:8,con:'は',es:'Ayer los hermanos jugaron en la casa, con cortesía',n:0,ini:['Si ya pasó, «ます» cambia a «ました»: あそびます, あそびました.','Toca el verbo y elige «Cortés, pasado».']},
  {v:'かくれる',s:'おとうと',d:'へや',f:8,con:'は',es:'El hermano menor se escondió en el cuarto, con cortesía',n:0,ini:['Uno se esconde en un lugar con «に», no con «で»: へやに かくれる. Es porque ahí se queda.'],dice:['Neko','Yo sé dónde. No digo nada.']},
  {v:'さがす',s:'おねえさん',o:'おとうと',p:'にわ',f:8,con:'は',es:'La hermana mayor buscó al hermano menor en el jardín, con cortesía',n:0},
  {v:'こたえる',s:'おとうと',f:9,con:'は',es:'El hermano menor no respondió, con cortesía',n:0,ini:['Si no pasó, «ません» lleva «でした» detrás: こたえません, こたえませんでした.']},
  {v:'さがす',s:'おねえさん',o:'おとうと',p:'だいどころ',f:8,con:'は',es:'La hermana mayor buscó al hermano menor en la cocina, con cortesía',n:0},
  {v:'みる',s:'いもうと',o:'おとうと',f:8,es:'La hermana menor miró al hermano menor, con cortesía',n:0}],
  pr:['きのう 、きょうだい は いえ で あそびました|Ayer los hermanos jugaron en la casa','おとうと は へや に かくれました|El hermano menor se escondió en el cuarto','おねえさん は にわ で おとうと を さがしました 。だいどころ で さがしました|La hermana mayor buscó al hermano menor en el jardín. Buscó en la cocina','—どこ？|¿Dónde estás?','おとうと は こたえませんでした|El hermano menor no respondió','いもうと が おとうと を みました|La hermana menor miró al hermano menor'],
  qs:[
  {q:'¿Dónde se escondió el hermano menor?',r:['へや に かくれました','にわ に かくれました','だいどころ に かくれました'],l:1,si:'Es bueno para eso.'},
  {q:'La hermana mayor pregunta. ¿Qué hizo él?',r:['こたえませんでした','こたえました','いきました'],l:4,si:'Así es el juego.'},
  {q:'¿Quién lo miró?',r:['いもうと が みました','おねえさん が みました','おにいさん が みました'],l:5,si:'Le guardó el secreto.'}]},
 {t:'La luz',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{3:1},ev:[{l:0,n:'madera-lejos',v:0.16,d:0.1,fin:1}]},
  s:[['おとうさん'],['つける'],['おやすみ']],re:[
  {v:'あそぶ',s:'いもうと',p:'へや',a:'きのう',f:8,con:'は',es:'Ayer la hermana menor jugó en el cuarto, con cortesía'}],b:[
  {v:'くる',s:'おとうさん',d:'へや',po:{へや:'おとうと'},es:'Papá viene al cuarto del hermano menor',n:0},
  {v:'つける',s:'おとうさん',o:'あかり',con:'は',es:'Papá prende la luz',n:0},
  {sal:['おやすみ','おとうさん'],es:'Buenas noches, papá',n:0},
  {v:'まつ',s:'おとうさん',p:'いす',con:'は',es:'Papá espera en la silla',n:0},
  {sal:['おとうさん','は','きのう','も','まつ'],f:8,es:'Papá esperó también ayer, con cortesía',n:0},
  {v:'ねる',s:'いもうと',a:'きのう',f:9,con:'は',es:'Ayer la hermana menor no durmió, con cortesía',n:0,dice:['Neko','Me tiró de la cola toda la noche.']}],
  pr:['よる 、おとうさん が おとうと の へや に くる 。あかり を つける|De noche, papá viene al cuarto del hermano menor. Prende la luz','—おやすみ|Buenas noches','—おやすみ 、おとうさん|Buenas noches, papá','おとうさん は いす で まつ 。おとうと は ねる|Papá espera en la silla. El hermano menor duerme','おとうさん は きのう も まちました|Papá esperó también ayer'],
  qs:[
  {q:'¿Quién prende la luz?',r:['おとうさん','おかあさん','おにいさん'],l:0,si:'Todas las noches.'},
  {q:'¿Quién duerme?',r:['おとうと が ねる','おとうさん が ねる','だれも ねない'],l:3,si:'Con la luz prendida.'},
  {q:'¿Qué hizo papá ayer?',r:['まちました','まちませんでした','あそびました'],l:4,si:'En la misma silla.'}]},
 {t:'La abuela',
  amb:{cama:{n:'viento-bosque',v:0.14,ci:0.15,cf:8.15},pausa:{1:1.6},ev:[{l:0,n:'puerta',v:0.1,d:0.05,fin:1}]},
  s:[['おばあさん']],re:[
  {v:'さがす',s:'おにいさん',o:'くつ',a:'きのう',f:9,con:'は',es:'Ayer el hermano mayor no buscó los zapatos, con cortesía'}],b:[
  {v:'いる',s:'おばあさん',d:'そと',po:{そと:'ドア'},con:'は',es:'La abuela está afuera de la puerta',n:0},
  {v:'いく',d:'にわ',he:1,sin:1,f:24,es:'Vamos al jardín',n:0,ini:['Con «ましょう» invitas a alguien: いきましょう, vamos. Ocupa el lugar de «ます».','Pégalo detrás de la acción. No hace falta decir quién.']},
  {v:'いく',s:'おとうと',f:7,con:'は',es:'El hermano menor no va, con cortesía',n:0},
  {sal:['ごはん','を','まつ'],f:6,es:'Espero la comida, con cortesía',n:0},
  {v:'まつ',sin:1,f:24,es:'Esperemos',n:0,dice:['Neko','Yo también espero la comida.']},
  {v:'まつ',s:'おばあさん',q:'おとうと',con:'は',es:'La abuela espera con el hermano menor',n:0}],
  pr:['おばあさん は ドア の そと に いる 。おとうと が ドア を あける|La abuela está afuera de la puerta. El hermano menor abre la puerta','—にわ へ いきましょう|Vamos al jardín','—いいえ 。いきません 。ごはん を まちます|No. No voy. Espero la comida','—はい 。まちましょう|Sí. Esperemos','おばあさん は おとうと と まつ|La abuela espera con el hermano menor'],
  qs:[
  {q:'¿Adónde quiere ir la abuela?',r:['にわ へ いく','えき へ いく','やま へ いく'],l:1,si:'Hace buen tiempo.'},
  {q:'Él no quiere ir. ¿Qué dice que espera?',r:['ごはん','でんしゃ','おにいさん'],l:2,si:'Mamá cocina muy bien.'},
  {q:'¿Qué hace la abuela al final?',r:['おとうと と まつ','にわ へ いく','いえ に かえる'],l:4,si:'No tiene prisa.'}]},
 {t:'Las fotos',
  amb:{cama:{n:'reloj',v:0.037,ci:0.35,cf:4.364},calla:{3:600},pausa:{3:1.2,4:1.4,5:1.8,6:1.4,7:2.4,8:2.4},ev:[{l:4,n:'puerta',v:0.1,d:0.1,fin:1}]},
  s:[['しゃしん'],['かぞく'],['はな']],re:[
  {v:'たべる',o:'ごはん',sin:1,f:24,es:'Comamos la comida'}],b:[
  {v:'ある',s:'しゃしん',d:'だいどころ',es:'En la cocina hay fotos',n:0},
  {sal:['かぞく','の','しゃしん','が','ある'],es:'Hay fotos de la familia',n:0},
  {v:'\u2060おく',s:'おかあさん',o:'はな',d:'だいどころ',con:'は',es:'Mamá pone flores en la cocina',n:0},
  {v:'いく',s:'おとうと',d:'にわ',he:1,q:'おばあさん',con:'は',es:'El hermano menor va al jardín con la abuela',n:0},
  {sal:['いえ','の','なか','を','みる'],es:'Él mira adentro de la casa',n:0},
  {sal:['この','しゃしん','の','なか','に','おばあさん','が','いる'],es:'En esta foto está la abuela',n:0},
  {sal:['となり','の','しゃしん','は','ちいさい'],es:'La foto de al lado es pequeña',n:0},
  {sal:['テーブル','に','おとうと','の','さら','が','ある'],es:'En la mesa está el plato del hermano menor',n:0,dice:['Neko','Lleno.']},
  {v:'みる',s:'おかあさん',o:'ドア',con:'は',es:'Mamá mira la puerta',n:0}],
  pr:['おとうと は おばあさん と にわ へ いく 。いえ の なか を みる|El hermano menor va al jardín con la abuela. Mira adentro de la casa','おかあさん は だいどころ に はな を \u2060おく 。そこ に しゃしん が ある|Mamá pone flores en la cocina. Ahí hay fotos','この しゃしん の なか に おばあさん が いる|En esta foto está la abuela','となり の しゃしん の なか に おとうと が いる|En la foto de al lado está el hermano menor','テーブル に おとうと の さら が ある 。おとうと は ドア を あける|En la mesa está el plato del hermano menor. Él abre la puerta','—ただいま|Ya llegué','おかあさん は ドア を みる|Mamá mira la puerta','—おかえり|Qué bueno que volviste','これ は きょうだい の いえ です|Esta es la casa de los hermanos'],
  qs:[
  {q:'¿Qué pone mamá en la cocina?',r:['はな を \u2060おく','いす を \u2060おく','くつ を \u2060おく'],l:1,si:'Las eligió en el jardín.'},
  {q:'¿Quién está en la foto de al lado?',r:['おとうと が いる','いもうと が いる','だれも いない'],l:3,si:'Salió bien.'},
  {q:'¿Qué hay en la mesa?',r:['おとうと の さら','おとうと の くつ','みず'],l:4,si:'Como siempre.'}]}]};
