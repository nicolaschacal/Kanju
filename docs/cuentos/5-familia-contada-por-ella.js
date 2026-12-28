// ================= Quinto cuento: la familia =================
// Lo cuenta una niña. Su familia la quiere y cada cosa que dice tiene una respuesta corriente. Se sospecha recién con las fotos, y nadie lo dice: ni la lectura, ni Sensei, ni las preguntas.
// «Yo» no lleva dibujo: se ve a toda la familia menos a ella. La clave sigue siendo «perro»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/5-perro-anterior.js
CUENTOS.perro={t:'Mi familia',k:'おかあさん',muro:1,fx:1,tierra:'#C98A6E',kgc:'#7A3B2A',apag:['#CDB0A4','#B8998B'],una:'#D9B7A8',
 llega:['Este papel huele a comida recién hecha.','Se escribe 母, mamá. Escríbelo.'],
 trazos:['Un brazo.','El otro. Ya te abraza.','Una gota de leche. Y otra.',''],
 kg:()=>'母',
 // Portada: la familia y la casa detrás, siempre completa
 fig:f=>{pone(f,'IE',30,47,68,41);pone(f,'KAZOKU',3,25,82,46)},
 mini:()=>'OKAASAN',
 pw:['だいどころ','まど','へや','あかり','ドア','しゃしん'],sk:['#F9BFA0','#BFE3EA','#CFE38A','#8E87C2','#FFE08A','#F6D9C6'],
 ar:[[['DAIDOKORO',6,8,88,84]],[['MADO',14,8,72,84]],[['HEYA',6,8,88,84]],[['OTOUSAN',10,6,80,88]],[['DOA',14,6,72,88]],[['SHASHIN',12,8,76,82]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'つくる',s:'おかあさん',o:'ごはん',p:'だいどころ',con:'は',es:'Mamá prepara la comida en la cocina'},{v:'たべる',s:'おにいさん',o:'ごはん',q:'いもうと',con:'は',es:'Mi hermano mayor come con mi hermana menor'},{v:'さがす',s:'おにいさん',o:'わたし',f:8,con:'は',es:'Mi hermano mayor me buscó, con cortesía'},{v:'ねる',s:'おとうさん',f:9,con:'は',es:'Papá no durmió, con cortesía'},{v:'いく',d:'にわ',he:1,f:24,sin:1,es:'Vamos al jardín'}],
 base:['おかあさん'],
 fin:[
  {q:'Ayer alguien se escondió. ¿Quién buscó?',r:['おにいさん','おとうさん','おばあさん'],p:2,l:1,si:'Por toda la casa.'},
  {q:'De noche, ¿qué hace papá en el cuarto?',r:['いす で まつ','ごはん を つくる','ドア を しめる'],p:3,l:3,si:'Como ayer.'},
  {q:'Alguien abre la puerta. ¿Qué dice mamá?',r:['おかえり','おやすみ','おはよう'],p:5,l:7,si:'Siempre lo dice.'},
  {jp:'きのう 、おかあさん は いもうと と にわ で あそびました',r:['Ayer mamá jugó con mi hermana menor en el jardín','Ayer mamá no jugó con mi hermana menor','Hoy mamá juega con mi hermana menor en la cocina'],pi:'«ました»: ya pasó. «と», con quién. «で», dónde.',si:'Se oían las risas.'},
  {jp:'おとうさん は へや に いません 。だいどころ で まちました',r:['Papá no está en el cuarto. Esperó en la cocina','Papá está en el cuarto. No esperó','Papá no está en la cocina. Esperó en el cuarto'],pi:'«に» dice dónde está. «で», dónde esperó.',si:'Con la luz encendida.'}],
 pts:[
 {t:'Mi casa',
  s:[['かぞく'],['だいどころ'],['つくる'],,['おばあさん'],['おにいさん','ドア'],['ただいま'],['おかえり']],re:[
  {v:'だ',s:'ここ',nb:'いえ',po:{いえ:'わたし'},f:6,con:'は',es:'Aquí es mi casa'}],b:[
  {v:'いる',s:'かぞく',d:'いえ',es:'En la casa está mi familia',n:0},
  {v:'いる',s:'おかあさん',d:'だいどころ',con:'は',es:'Mamá está en la cocina',n:0,dice:['Neko','Huele a pescado. Me gusta esta casa.']},
  {v:'つくる',s:'おかあさん',o:'ごはん',con:'は',es:'Mamá prepara la comida',n:0},
  {v:'つくる',s:'おかあさん',o:'ごはん',p:'だいどころ',con:'は',es:'Mamá prepara la comida en la cocina',n:0,ini:['«で» dice dónde haces algo.','«に», en cambio, dice dónde está alguien o algo. Mamá está: だいどころに. Mamá cocina: だいどころで.']},
  {v:'みる',s:'おばあさん',o:'にわ',con:'は',es:'La abuela mira el jardín',n:0},
  {v:'あける',s:'おにいさん',o:'ドア',es:'Mi hermano mayor abre la puerta',n:0},
  {sal:['ただいま'],es:'Ya llegué',n:0},
  {sal:['おかえり'],es:'Qué bueno que volviste',n:0,dice:['Sensei','Se dice en todas las casas. Siempre en ese orden.']}],
  pr:['ここ は わたし の いえ です 。かぞく が いる|Aquí es mi casa. Está mi familia','おかあさん は だいどころ で ごはん を つくる|Mamá prepara la comida en la cocina','おばあさん は にわ を みる|La abuela mira el jardín','おにいさん が ドア を あける|Mi hermano mayor abre la puerta','—ただいま|Ya llegué','—おかえり|Qué bueno que volviste'],
  qs:[
  {q:'¿Dónde prepara mamá la comida?',r:['だいどころ で つくる','にわ で つくる','えき で つくる'],l:1,si:'Se huele desde afuera.'},
  {q:'¿Quién mira el jardín?',r:['おばあさん','おにいさん','おかあさん'],l:2,si:'Le gusta.'},
  {q:'Alguien vuelve a casa. ¿Qué le contestan?',r:['おかえり','こんばんは','いいえ'],l:5,si:'Eso es una casa.'}]},
 {t:'La ventana',
  s:[['さら'],['\u2060おく'],['おはよう'],['しめる'],['いもうと'],['しゃしん']],re:[
  {v:'たべる',s:'かぞく',o:'ごはん',p:'だいどころ',con:'は',es:'Mi familia come en la cocina'}],b:[
  {sal:['みんな','の','さら','が','ある'],es:'Están los platos de todos',n:0},
  {v:'\u2060おく',s:'おかあさん',o:'さら',d:'テーブル',con:'は',es:'Mamá pone los platos en la mesa',n:0,ini:['Con «\u2060おく», «に» dice dónde queda la cosa: テーブルに.']},
  {sal:['おはよう','おかあさん'],es:'Buenos días, mamá',n:0},
  {v:'しめる',s:'おかあさん',o:'まど',con:'は',es:'Mamá cierra la ventana',n:0},
  {v:'たべる',s:'おにいさん',o:'ごはん',q:'いもうと',con:'は',es:'Mi hermano mayor come con mi hermana menor',n:0,ini:['«と» dice con quién. Va detrás de esa persona: いもうとと, con mi hermana menor.','Son dos «と»: la primera es parte de la palabra; la segunda, el pegamento.'],dice:['Neko','Se le cayó un poquito. Gracias.']},
  {v:'ある',s:'しゃしん',d:'だいどころ',es:'En la cocina hay fotos',n:0}],
  pr:['おかあさん は テーブル に さら を \u2060おく 。みんな の さら が ある|Mamá pone los platos en la mesa. Están los platos de todos','—おはよう 、おかあさん|Buenos días, mamá','おかあさん は まど を あける|Mamá abre la ventana','—さむい|Tengo frío','おかあさん は まど を しめる|Mamá cierra la ventana','おにいさん は いもうと と ごはん を たべる 。だいどころ に しゃしん が ある|Mi hermano mayor come con mi hermana menor. En la cocina hay fotos'],
  qs:[
  {q:'¿Qué pone mamá en la mesa?',r:['さら を \u2060おく','くつ を \u2060おく','しゃしん を \u2060おく'],l:0,si:'Uno por uno.'},
  {q:'La niña tiene frío. ¿Qué hace mamá entonces?',r:['まど を しめる','まど を あける','ドア を あける'],l:4,si:'Enseguida.'},
  {q:'¿Con quién come el hermano mayor?',r:['いもうと と たべる','おかあさん と たべる','ねこ と たべる'],l:5,si:'Ella come despacio.'}]},
 {t:'Ayer',nota:'Uno se esconde en un lugar con «に», no con «で»: へやに かくれる. Es porque ahí se queda.',
  s:[['あそぶ','きょうだい'],['きのう'],['へや','かくれる']],re:[
  {v:'あける',s:'いもうと',o:'まど',f:6,con:'は',es:'Mi hermana menor abre la ventana, con cortesía'}],b:[
  {v:'あそぶ',s:'わたし',q:'きょうだい',f:6,con:'は',es:'Yo juego con mis hermanos, con cortesía',n:0},
  {v:'あそぶ',s:'わたし',q:'きょうだい',a:'きのう',f:8,con:'は',es:'Ayer yo jugué con mis hermanos, con cortesía',n:0,ini:['Si ya pasó, «ます» cambia a «ました»: あそびます, あそびました.','Toca el verbo y elige «Cortés, pasado».']},
  {v:'かくれる',s:'わたし',d:'へや',f:8,con:'は',es:'Yo me escondí en el cuarto, con cortesía',n:0,dice:['Neko','Yo sé dónde. No digo nada.']},
  {v:'さがす',s:'おにいさん',o:'わたし',p:'にわ',f:8,con:'は',es:'Mi hermano mayor me buscó en el jardín, con cortesía',n:0},
  {v:'こたえる',s:'わたし',f:9,con:'は',es:'Yo no contesté, con cortesía',n:0,ini:['Si no pasó, «ません» lleva «でした» detrás: こたえません, こたえませんでした.']},
  {v:'さがす',s:'おにいさん',o:'わたし',p:'だいどころ',f:8,con:'は',es:'Mi hermano mayor me buscó en la cocina, con cortesía',n:0},
  {v:'みる',s:'いもうと',o:'わたし',f:8,es:'Mi hermana menor me miró, con cortesía',n:0}],
  pr:['きのう 、わたし は きょうだい と あそびました 。へや に かくれました|Ayer jugué con mis hermanos. Me escondí en el cuarto','おにいさん は にわ で わたし を さがしました 。だいどころ で さがしました|Mi hermano mayor me buscó en el jardín. Buscó en la cocina','—どこ？|¿Dónde estás?','わたし は こたえませんでした|No contesté','いもうと が わたし を みました|Mi hermana menor me miró'],
  qs:[
  {q:'¿Dónde se escondió la niña?',r:['へや に かくれました','にわ に かくれました','だいどころ に かくれました'],l:0,si:'Es buena para eso.'},
  {q:'El hermano pregunta. ¿Qué hizo ella?',r:['こたえませんでした','こたえました','いきました'],l:3,si:'Así es el juego.'},
  {q:'¿Quién la miró?',r:['いもうと が みました','おにいさん が みました','おとうさん が みました'],l:4,si:'Le guardó el secreto.'}]},
 {t:'La luz',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{3:1}},
  s:[['おとうさん'],['つける'],['おやすみ']],re:[
  {v:'あそぶ',s:'いもうと',p:'へや',a:'きのう',f:8,con:'は',es:'Ayer mi hermana menor jugó en el cuarto, con cortesía'}],b:[
  {v:'くる',s:'おとうさん',d:'へや',po:{へや:'わたし'},es:'Papá viene a mi cuarto',n:0},
  {v:'つける',s:'おとうさん',o:'あかり',con:'は',es:'Papá enciende la luz',n:0},
  {sal:['おやすみ','おとうさん'],es:'Buenas noches, papá',n:0},
  {v:'まつ',s:'おとうさん',p:'いす',con:'は',es:'Papá espera en la silla',n:0},
  {sal:['おとうさん','は','きのう','も','まつ'],f:8,es:'Papá también esperó ayer, con cortesía',n:0},
  {v:'ねる',s:'いもうと',a:'きのう',f:9,con:'は',es:'Ayer mi hermana menor no durmió, con cortesía',n:0,dice:['Neko','Me tiró de la cola toda la noche.']}],
  pr:['よる 、おとうさん が わたし の へや に くる 。あかり を つける|De noche, papá viene a mi cuarto. Enciende la luz','—おやすみ|Buenas noches','—おやすみ 、おとうさん|Buenas noches, papá','おとうさん は いす で まつ 。わたし は ねる|Papá espera en la silla. Yo duermo','おとうさん は きのう も まちました|Papá también esperó ayer'],
  qs:[
  {q:'¿Quién enciende la luz?',r:['おとうさん','おかあさん','おにいさん'],l:0,si:'Todas las noches.'},
  {q:'¿Quién duerme?',r:['わたし が ねる','おとうさん が ねる','だれも ねない'],l:3,si:'Con la luz encendida.'},
  {q:'¿Qué hizo papá ayer?',r:['まちました','まちませんでした','あそびました'],l:4,si:'En la misma silla.'}]},
 {t:'La abuela',
  s:[],re:[
  {v:'つくる',s:'おばあさん',o:'ごはん',a:'きのう',f:9,con:'は',es:'Ayer la abuela no preparó la comida, con cortesía'}],b:[
  {v:'いる',s:'おばあさん',d:'そと',po:{そと:'ドア'},con:'は',es:'La abuela está afuera de la puerta',n:0},
  {v:'いく',d:'にわ',he:1,sin:1,f:24,es:'Vamos al jardín',n:0,ini:['Con «ましょう» invitas a alguien: いきましょう, vamos. Ocupa el lugar de «ます».','Pégalo detrás de la acción. No hace falta decir quién.']},
  {v:'いく',s:'わたし',f:7,con:'は',es:'Yo no voy, con cortesía',n:0},
  {sal:['ごはん','を','まつ'],f:6,es:'Espero la comida, con cortesía',n:0},
  {v:'まつ',sin:1,f:24,es:'Esperemos',n:0,dice:['Neko','Yo también espero la comida.']},
  {v:'まつ',s:'おばあさん',q:'わたし',con:'は',es:'La abuela espera conmigo',n:0}],
  pr:['おばあさん は ドア の そと に いる|La abuela está afuera de la puerta','—にわ へ いきましょう|Vamos al jardín','—いいえ 。いきません 。ごはん を まちます|No. No voy. Espero la comida','—はい 。まちましょう|Sí. Esperemos','おばあさん は わたし と まつ|La abuela espera conmigo'],
  qs:[
  {q:'¿Adónde quiere ir la abuela?',r:['にわ へ いく','えき へ いく','やま へ いく'],l:1,si:'Hace buen tiempo.'},
  {q:'La niña no quiere ir. ¿Qué dice que espera?',r:['ごはん','でんしゃ','おにいさん'],l:2,si:'Mamá cocina muy bien.'},
  {q:'¿Qué hace la abuela al final?',r:['わたし と まつ','ひとり で いく','いえ に かえる'],l:4,si:'No tiene apuro.'}]},
 {t:'Las fotos',
  amb:{calla:{3:600},pausa:{3:1.2,4:1.4,5:1.2,6:1.4,7:2.4}},
  s:[['はな'],['となり']],re:[
  {v:'たべる',o:'ごはん',sin:1,f:24,es:'Comamos la comida'}],b:[
  {v:'\u2060おく',s:'おかあさん',o:'はな',d:'だいどころ',con:'は',es:'Mamá pone flores en la cocina',n:0},
  {sal:['となり','の','しゃしん','は','ちいさい'],es:'La foto de al lado es pequeña',n:0},
  {v:'いく',s:'わたし',d:'にわ',he:1,q:'おばあさん',con:'は',es:'Yo voy al jardín con la abuela',n:0},
  {sal:['いえ','の','なか','を','みる'],es:'Miro adentro de la casa',n:0},
  {sal:['この','しゃしん','の','なか','に','おばあさん','が','いる'],es:'En esta foto está la abuela',n:0},
  {sal:['テーブル','に','わたし','の','さら','が','ある'],es:'En la mesa está mi plato',n:0,dice:['Neko','Lleno.']},
  {v:'みる',s:'おかあさん',o:'ドア',con:'は',es:'Mamá mira la puerta',n:0}],
  pr:['わたし は おばあさん と にわ へ いく 。いえ の なか を みる|Voy al jardín con la abuela. Miro adentro de la casa','おかあさん は だいどころ に はな を \u2060おく 。そこ に しゃしん が ある|Mamá pone flores en la cocina. Ahí hay fotos','この しゃしん の なか に おばあさん が いる|En esta foto está la abuela','となり の しゃしん の なか に わたし が いる|En la foto de al lado estoy yo','テーブル に わたし の さら が ある 。わたし は ドア を あける|En la mesa está mi plato. Abro la puerta','—ただいま|Ya llegué','おかあさん は ドア を みる|Mamá mira la puerta','—おかえり|Qué bueno que volviste'],
  qs:[
  {q:'¿Qué pone mamá en la cocina?',r:['はな を \u2060おく','さら を \u2060おく','くつ を \u2060おく'],l:1,si:'Las eligió en el jardín.'},
  {q:'¿Quién está en la foto de al lado?',r:['わたし が いる','いもうと が いる','だれも いない'],l:3,si:'Salió linda.'},
  {q:'¿Qué hay en la mesa?',r:['わたし の さら','わたし の くつ','しゃしん'],l:4,si:'Como siempre.'}]}]};
