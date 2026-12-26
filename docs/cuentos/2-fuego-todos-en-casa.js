// ================= Segundo cuento: el fuego =================
// Quemó la casa sin querer y no lo sabe. El cuento no lo dice nunca: se intuye al final. La versión anterior está en docs/cuentos/2-fuego-anterior.js
CUENTOS.fuego={t:'Todos están en casa',k:'火',muro:1,tierra:'#D9603F',kgc:'#A32A10',apag:['#DD7C5B','#C96747'],una:'#D99A83',
 llega:['Este papel está tibio. Aquí vive alguien, y es feliz.','Se llama 火, fuego. Escríbelo.'],
 trazos:['Una chispa.','Otra chispa.','Ya da calor.',''],
 kg:()=>'火',
 fig:(f,m)=>{if(m<4)pone(f,'IE',47,38,52,32);pone(f,'F1',4,33,72,43);if(m<4)pone(f,'CAT',64,36,31,14,4)},
 mini:()=>'F1',
 pw:['いえ','ねこ','ごはん','ひ','ごはん','あめ'],sk:['#FFD27A','#A9D3C0','#FFE08A','#FFC65A','#CDBFE0','#A9C4DC'],
 ar:[[['IE',10,8,80,80]],[['CAT',13,8,74,72]],[['GOHAN',14,8,72,74]],[['F1',6,6,88,88]],[['GOHAN',30,12,40,42]],[['AME',42,40,54,54],['F1',12,8,34,36]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'あかるい',s:'いえ',con:'は',es:'La casa es luminosa'},{v:'だ',s:'ここ',nb:'にわ',f:7,con:'は',es:'Este lugar no es el jardín'},{v:'だ',s:'これ',nb:'ごはん',po:{ごはん:'みんな'},f:6,con:'は',es:'Esta es la comida de todos'},{v:'つくる',s:'火',o:'ごはん',con:'は',es:'El fuego hace la comida'},{v:'たべる',s:'だれも',f:1,es:'Nadie come'}],
 base:['火'],
 fin:[
  {q:'¿De quién era la casa?',r:['みんな の いえ です','ねこ の いえ です','木 の いえ です'],p:2,l:4,si:'Lo dijo el fuego.'},
  {q:'El fuego espera a todos. ¿Quién come?',r:['だれも たべない','ねこ は たべる','みんな たべる'],p:4,l:1,si:'Se enfrió.'},
  {q:'Al final, ¿dónde llueve?',r:['ごはん に ふる','にわ に ふる','もり に ふる'],p:5,l:0,si:'Adentro.'},
  {jp:'木 は ねこ を まつ',r:['El árbol espera al gato','El gato espera al árbol','El árbol no espera al gato'],pi:'«を» va detrás de quien es esperado.',si:'Todavía.'},
  {jp:'ここ は わたし の いえ じゃないです',r:['Esta no es mi casa','Esta es mi casa','Esta es la casa de todos'],pi:'Mira el final: じゃないです. ¿Es, o no es?',si:'El fuego nunca diría eso.'}],
 pts:[
 {t:'La casa luminosa',s:[['いえ'],,,['あかるい'],['みんな']],re:[
  {v:'だ',s:'わたし',nb:'木',f:7,con:'は',es:'Yo no soy un árbol'}],b:[
  {v:'いる',s:'火',d:'いえ',es:'En la casa hay un fuego',n:0},
  {v:'ちいさい',s:'火',con:'は',es:'El fuego es pequeño',n:0,ini:['«ちいさい» también puede ir al final.','Ahí ya dice «es pequeño»: no necesita «です».'],dice:['Hi','Quepo en una mano. Nadie ha querido probar.']},
  {v:'いる',s:'木',tb:1,con:'も',es:'También está el árbol',n:0,dice:['Ki','Entré un día. Nadie me pidió que saliera.']},
  {v:'あかるい',s:'いえ',con:'は',es:'La casa es luminosa',n:0,dice:['Neko','Ahora se ve mi plato. Está vacío.']},
  {sal:['みんな','いる'],es:'¿Están todos?',n:0},
  {sal:['みんな','いえ','に','いる'],es:'Todos están en casa',n:0}],
  pr:['いえ に 火 が いる 。火 は ちいさい|En la casa hay un fuego. El fuego es pequeño','ねこ が いる 。木 も いる|Está el gato. También está el árbol','いえ は あかるい|La casa es luminosa','—みんな いる？|¿Están todos?','—みんな いえ に いる|Todos están en casa'],
  qs:[
  {q:'¿Cómo es el fuego?',r:['火 は ちいさい','火 は あかるい','火 は いない'],l:0,si:'Da la luz justa.'},
  {q:'¿Están todos?',r:['みんな いえ に いる','みんな にわ に いる','ねこ は いない'],l:4,si:'No falta nadie.'}]},
 {t:'Aquí y ahí',s:[,['そこ','くらい'],['ここ']],re:[
  {v:'だ',s:'木',nb:'ねこ',f:7,con:'は',es:'El árbol no es un gato'}],b:[
  {v:'いる',s:'ねこ',d:'にわ',con:'は',es:'El gato está en el jardín',n:0},
  {sal:['そこ','は','くらい'],es:'¿Ahí está oscuro?',n:0,ini:['«そこ» es ahí, cerca de ti.','Empieza igual que «それ».']},
  {sal:['ここ','は','くらい'],es:'Aquí está oscuro',n:0,ini:['«ここ» es aquí, cerca de mí. Como «これ».'],dice:['Neko','Veo perfectamente. Solo quería que preguntaras.']},
  {sal:['ここ','は','あかるい'],es:'Aquí hay luz',n:0},
  {v:'いる',s:'火',d:'ここ',con:'は',es:'El fuego está aquí',n:0},
  {v:'くる',s:'ねこ',d:'いえ',con:'は',es:'El gato viene a la casa',n:0,dice:['Hi','Le guardé el sitio. Siempre es el mismo.']}],
  pr:['ねこ は にわ に いる|El gato está en el jardín','—そこ は くらい？|¿Ahí está oscuro?','—ここ は くらい|Aquí está oscuro','—ここ は あかるい|Aquí hay luz','ねこ は いえ に くる|El gato viene a la casa'],
  qs:[
  {q:'¿Cómo está el jardín?',r:['にわ は くらい','にわ は あかるい','にわ は ちいさい'],l:2,si:'De noche, sí.'},
  {q:'¿Qué hace el gato al final?',r:['いえ に くる','もり に いく','にわ に くる'],l:4,si:'Va hacia la luz.'}]},
 {t:'La comida de todos',s:[['ごはん'],,,,,['おおきい']],re:[
  {v:'だ',s:'ここ',nb:'にわ',f:7,con:'は',es:'Este lugar no es el jardín'}],b:[
  {v:'ある',s:'ごはん',es:'Hay comida',n:0},
  {sal:['これ','は','だれ','の','ごはん'],es:'¿De quién es esta comida?',n:0,ini:['«の» dice de quién es algo. Primero el dueño:','だれの ごはん, la comida de quién.'],dice:['Neko','Pregunto por educación.']},
  {v:'だ',s:'これ',nb:'ごはん',po:{ごはん:'みんな'},f:6,con:'は',es:'Esta es la comida de todos',n:0},
  {sal:['ここ','は','だれ','の','いえ'],es:'¿De quién es esta casa?',n:0},
  {v:'だ',s:'ここ',nb:'いえ',po:{いえ:'みんな'},f:6,con:'は',es:'Esta es la casa de todos',n:0,dice:['Sensei','La casa es de todos. El mejor sitio es del gato.']},
  {v:'おおきい',s:'いえ',con:'は',es:'La casa es grande',n:0}],
  pr:['ごはん が ある|Hay comida','—これ は だれ の ごはん？|¿De quién es esta comida?','—みんな の ごはん です|Es la comida de todos','—ここ は だれ の いえ？|¿De quién es esta casa?','—みんな の いえ です|Es la casa de todos','ねこ は たべる 。木 も たべる|El gato come. El árbol también come'],
  qs:[
  {q:'¿De quién es la comida?',r:['みんな の ごはん です','ねこ の ごはん です','わたし の ごはん です'],l:2,si:'Alcanza para los tres.'},
  {q:'¿De quién es la casa?',r:['みんな の いえ です','木 の いえ です','わたし の いえ です'],l:4,si:'Lo dijo sin pensarlo.'}]},
 {t:'La cena',s:[['つくる'],['まつ'],,,['あつい']],re:[
  {v:'だ',s:'これ',nb:'ごはん',po:{ごはん:'わたし'},f:7,con:'は',es:'Esta no es mi comida'}],b:[
  {v:'つくる',s:'火',o:'ごはん',con:'は',es:'El fuego hace la comida',n:0,ini:['«を» es otro pegamento. Suena «o».','Va detrás de lo que comes, haces o esperas.'],dice:['Hi','Hoy quiero que salga rico.']},
  {v:'まつ',s:'ねこ',o:'ごはん',con:'は',es:'El gato espera la comida',n:0,dice:['Neko','Espero sentado. Es mi manera de ayudar.']},
  {v:'まつ',s:'木',tb:1,con:'も',es:'El árbol también espera',n:0},
  {v:'おおきい',s:'火',con:'は',es:'El fuego es grande',n:0},
  {sal:['ここ','は','あつい'],es:'Aquí hace calor',n:0}],
  pr:['火 は ごはん を つくる|El fuego hace la comida','ねこ は ごはん を まつ 。木 も まつ|El gato espera la comida. El árbol también espera','火 は おおきい|El fuego es grande','—ここ は あつい|Aquí hace calor','いえ は あかるい|La casa es luminosa'],
  qs:[
  {q:'¿Qué hace el fuego?',r:['ごはん を つくる','ごはん を まつ','ごはん を たべる'],l:0,si:'Para todos.'},
  {q:'¿Cómo es ahora el fuego?',r:['火 は おおきい','火 は ちいさい','火 は くらい'],l:2,si:'Se esforzó mucho.'},
  {q:'¿Cómo está la casa?',r:['いえ は あかるい','いえ は くらい','いえ は ちいさい'],l:4,si:'Se ve desde el bosque.'}]},
 {t:'La mesa puesta',s:[['だれも']],re:[
  {v:'つくる',s:'火',o:'ごはん',con:'は',es:'El fuego hace la comida'}],b:[
  {v:'たべる',s:'だれも',f:1,es:'Nadie come',n:0,ini:['«だれも» es «nadie». Va sin pegamento, y el verbo, en «No».'],dice:['Hi','Serví tres platos.']},
  {sal:['みんな','そこ','に','いる'],es:'¿Están todos ahí?',n:0,dice:['Sensei','Se enfría.']},
  {v:'まつ',s:'火',o:'みんな',con:'は',es:'El fuego espera a todos',n:0},
  {sal:['これ','は','木'],es:'¿Esto es un árbol?',n:0}],
  pr:['ごはん が ある|Hay comida','だれも たべない|Nadie come','—みんな そこ に いる？|¿Están todos ahí?','火 は みんな を まつ|El fuego espera a todos','—これ は 木？|¿Esto es un árbol?'],
  qs:[
  {q:'¿Quién come?',r:['だれも たべない','ねこ は たべる','木 は たべる'],l:1,si:'Y estaba rica.'},
  {q:'¿Qué hace el fuego?',r:['みんな を まつ','ごはん を たべる','にわ に いく'],l:3,si:'Tiene paciencia.'}]},
 {t:'Lluvia',re:[
  {v:'あつい',s:'いえ',con:'は',es:'La casa está caliente'}],b:[
  {v:'ふる',s:'あめ',d:'ごはん',es:'Llueve sobre la comida',n:0,dice:['Sensei','Escribe despacio.']},
  {v:'ちいさい',s:'火',con:'は',es:'El fuego es pequeño',n:0,dice:['Hi','Tengo un poco de frío.']},
  {v:'くらい',s:'いえ',con:'は',es:'La casa está oscura',n:0},
  {v:'くる',s:'だれも',f:1,es:'No viene nadie',n:0},
  {v:'だ',s:'ここ',nb:'いえ',po:{いえ:'みんな'},f:6,con:'は',es:'Esta es la casa de todos',n:0}],
  pr:['ごはん に あめ が ふる|Llueve sobre la comida','火 は ちいさい|El fuego es pequeño','いえ は くらい|La casa está oscura','だれも こない|No viene nadie','—みんな いる？ みんな いえ に いる|¿Están todos? Todos están en casa'],
  qs:[
  {q:'¿Y la casa?',r:['いえ は くらい','いえ は あかるい','いえ は あつい'],l:2,si:'Antes se veía desde el bosque.'},
  {q:'¿Quién viene?',r:['だれも こない','ねこ が くる','木 が くる'],l:3,si:'Él sigue esperando.'}]}]};
