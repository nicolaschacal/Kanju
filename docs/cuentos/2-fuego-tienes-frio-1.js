// ================= Segundo cuento: el fuego =================
// Quiere que sus amigos no pasen frío, y para dar calor come: la silla, la mesa, la casa. No sabe lo que hizo. Nadie lo dice. Las versiones anteriores están en docs/cuentos/2-fuego-*.js
CUENTOS.fuego={t:'¿Tienes frío?',k:'火',muro:1,tierra:'#D9603F',kgc:'#A32A10',apag:['#DD7C5B','#C96747'],una:'#D99A83',
 llega:['Este papel está tibio. Aquí vive alguien, y tiene amigos.','Se llama 火, fuego. Escríbelo.'],
 trazos:['Una chispa.','Otra chispa.','Ya da calor.',''],
 kg:()=>'火',
 fig:(f,m)=>{if(m<4)pone(f,'IE',47,38,52,32);pone(f,'F1',4,33,72,43);if(m<4)pone(f,'CAT',64,36,31,14,4)},
 mini:()=>'F1',
 pw:['いえ','ひ','つくえ','いえ','ひ','あめ'],sk:['#A9C4DC','#FFD27A','#FFC65A','#F0855A','#CDBFE0','#A9C4DC'],
 ar:[[['F1',33,28,34,40]],[['F1',22,18,56,62]],[['TSUKUE',12,16,76,64]],[['IE',10,8,80,80]],[['F1',8,8,84,84]],[['AME',42,40,54,54],['F1',12,8,34,36]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'さむい',s:'いえ',con:'は',es:'La casa está fría'},{v:'だ',s:'ここ',nb:'にわ',f:7,con:'は',es:'Este lugar no es el jardín'},{v:'だ',s:'これ',nb:'いえ',po:{いえ:'みんな'},f:6,con:'は',es:'Esta es la casa de todos'},{v:'たべる',s:'火',o:'いす',con:'は',es:'El fuego come la silla'},{v:'くる',s:'だれも',f:1,es:'No viene nadie'}],
 base:['火'],
 fin:[
  {q:'¿Qué come primero el fuego?',r:['いす を たべる','つくえ を たべる','いえ を たべる'],p:1,l:0,si:'Era la más chica.'},
  {q:'¿De quién era la casa?',r:['みんな の いえ です','ねこ の いえ です','さかな の いえ です'],p:3,l:0,si:'También suya.'},
  {q:'Al final, ¿quién viene?',r:['だれも こない','ねこ が くる','木 が くる'],p:5,l:2,si:'Él sigue preguntando.'},
  {jp:'ねこ は つくえ を たべない',r:['El gato no come la mesa','El gato come la mesa','La mesa no es del gato'],pi:'«を» va detrás de lo que se come. Y mira el final: ない.',si:'El fuego, sí.'},
  {jp:'これ は ねこ の つくえ です',r:['Esta es la mesa del gato','Este es el gato de la mesa','Esta no es la mesa del gato'],pi:'«の»: primero el dueño, después lo suyo.',si:'Era de todos, en realidad.'}],
 pts:[
 {t:'La casa fría',s:[['いえ'],,,['さむい']],re:[
  {v:'だ',s:'わたし',nb:'木',f:7,con:'は',es:'Yo no soy un árbol'}],b:[
  {v:'いる',s:'火',d:'いえ',es:'En la casa hay un fuego',n:0},
  {v:'ちいさい',s:'火',con:'は',es:'El fuego es pequeño',n:0,ini:['«ちいさい» también puede ir al final.','Ahí ya dice «es pequeño»: no necesita «です».'],dice:['Hi','Quepo en una mano. Nadie ha querido probar.']},
  {v:'いる',s:'木',tb:1,con:'も',es:'También está el árbol',n:0,dice:['Ki','Entré un día. Nadie me pidió que saliera.']},
  {v:'さむい',s:'いえ',con:'は',es:'La casa está fría',n:0},
  {sal:['ねこ','は','さむい'],es:'Gato, ¿tienes frío?',n:0,ini:['«さむい» sirve para un lugar frío y para quien tiene frío.']},
  {sal:['木','は','さむい'],es:'Árbol, ¿tienes frío?',n:0}],
  pr:['いえ に 火 が いる 。火 は ちいさい|En la casa hay un fuego. El fuego es pequeño','ねこ も いる 。木 も いる|También está el gato. También está el árbol','—ねこ は さむい？|Gato, ¿tienes frío?','—さむい|Tengo frío','—木 は さむい？|Árbol, ¿tienes frío?','—さむい|Tengo frío'],
  qs:[
  {q:'¿Quién está en la casa con el fuego?',r:['ねこ が いる','さかな が ある','だれ が いる'],l:1,si:'Y el árbol.'},
  {q:'¿Qué contesta el árbol?',r:['さむい','ちいさい','ねない'],l:5,si:'Tiembla hasta la última hoja.'}]},
 {t:'La silla',s:[['いす'],['おおきい']],re:[
  {v:'だ',s:'木',nb:'ねこ',f:7,con:'は',es:'El árbol no es un gato'}],b:[
  {v:'たべる',s:'火',o:'いす',con:'は',es:'El fuego come la silla',n:0,ini:['«を» es otro pegamento. Suena «o».','Va detrás de lo que comes: いすを たべる.'],dice:['Hi','Ya van a estar mejor.']},
  {v:'おおきい',s:'火',con:'は',es:'El fuego es grande',n:0},
  {v:'たべる',s:'ねこ',o:'いす',f:1,con:'は',es:'El gato no come la silla',n:0,dice:['Neko','Me sentaba ahí.']},
  {v:'たべる',s:'火',o:'さかな',f:1,con:'は',es:'El fuego no come el pescado',n:0},
  {v:'さむい',s:'わたし',tb:1,con:'も',es:'Yo también tengo frío',n:0,dice:['Ki','Todavía.']}],
  pr:['火 は いす を たべる|El fuego come la silla','火 は おおきい|El fuego es grande','—ねこ は さむい？|Gato, ¿tienes frío?','—さむい|Tengo frío','—木 は さむい？|Árbol, ¿tienes frío?','—さむい|Tengo frío'],
  qs:[
  {q:'¿Qué hace el fuego?',r:['いす を たべる','さかな を たべる','いえ を たべる'],l:0,si:'Lo hace por ellos.'},
  {q:'¿Cómo es ahora el fuego?',r:['火 は おおきい','火 は ちいさい','火 は さむい'],l:1,si:'Se esfuerza.'}]},
 {t:'La mesa',s:[['つくえ'],['そこ'],['ここ'],['\u2060あつい']],re:[
  {v:'たべる',s:'火',o:'いす',con:'は',es:'El fuego come la silla'}],b:[
  {v:'たべる',s:'火',o:'つくえ',con:'は',es:'El fuego come la mesa',n:0,dice:['Hi','Por ellos, lo que sea.']},
  {sal:['ねこ','は','そこ','に','いる'],es:'Gato, ¿estás ahí?',n:0,ini:['«そこ» es ahí, cerca de ti.','Empieza igual que «それ».']},
  {sal:['ここ','に','いる'],es:'Estoy aquí',n:0,ini:['«ここ» es aquí, cerca de mí. Como «これ».']},
  {sal:['ここ','は','\u2060あつい'],es:'Aquí hace calor',n:0,dice:['Neko','Por fin.']},
  {sal:['木','は','そこ','に','いる'],es:'Árbol, ¿estás ahí?',n:0},
  {sal:['ここ','も','\u2060あつい'],es:'Aquí también hace calor',n:0}],
  pr:['火 は つくえ を たべる|El fuego come la mesa','—ねこ は そこ に いる？|Gato, ¿estás ahí?','—ここ に いる 。ここ は \u2060あつい|Estoy aquí. Aquí hace calor','—木 は そこ に いる？|Árbol, ¿estás ahí?','—ここ に いる 。ここ も \u2060あつい|Estoy aquí. Aquí también hace calor'],
  qs:[
  {q:'¿Qué come ahora el fuego?',r:['つくえ を たべる','いす を たべる','さかな を たべる'],l:0,si:'La silla ya no estaba.'},
  {q:'¿Qué contesta el árbol?',r:['ここ も \u2060あつい','ここ は さむい','ここ は ちいさい'],l:4,si:'Ya nadie tiene frío.'}]},
 {t:'La casa de todos',s:[['みんな']],re:[
  {v:'だ',s:'ここ',nb:'にわ',f:7,con:'は',es:'Este lugar no es el jardín'}],b:[
  {v:'だ',s:'これ',nb:'いえ',po:{いえ:'みんな'},f:6,con:'は',es:'Esta es la casa de todos',n:0,ini:['«の» dice de quién es algo. Primero el dueño:','みんなの いえ, la casa de todos.']},
  {v:'だ',s:'これ',nb:'つくえ',po:{つくえ:'わたし'},f:6,con:'は',es:'Esta es mi mesa',n:0},
  {sal:['火','は','みんな','の','いえ','を','たべる'],es:'El fuego come la casa de todos',n:0},
  {sal:['ねこ','は','\u2060あつい'],es:'Gato, ¿tienes calor?',n:0},
  {sal:['木','は','\u2060あつい'],es:'Árbol, ¿tienes calor?',n:0}],
  pr:['火 は みんな の いえ を たべる|El fuego come la casa de todos','火 は おおきい|El fuego es grande','—ねこ は \u2060あつい？|Gato, ¿tienes calor?','—\u2060あつい|Tengo calor','—木 は \u2060あつい？|Árbol, ¿tienes calor?'],
  qs:[
  {q:'¿Qué come ahora el fuego?',r:['みんな の いえ を たべる','ねこ の いす を たべる','わたし の つくえ を たべる'],l:0,si:'Era lo que quedaba.'},
  {q:'¿Qué contesta el gato?',r:['\u2060あつい','さむい','ちいさい'],l:3,si:'Una sola palabra.'}]},
 {t:'El fuego espera',s:[['まつ'],,['だれも']],re:[
  {v:'だ',s:'これ',nb:'いす',po:{いす:'ねこ'},f:6,con:'は',es:'Esta es la silla del gato'}],b:[
  {v:'まつ',s:'火',o:'みんな',con:'は',es:'El fuego espera a todos',n:0,dice:['Hi','No tengo apuro.']},
  {sal:['木','は','そこ','に','いる'],es:'Árbol, ¿estás ahí?',n:0},
  {v:'いる',s:'だれも',f:1,es:'No hay nadie',n:0,ini:['«だれも» es «nadie». Va sin pegamento, y el verbo, en «No».']},
  {v:'ねる',s:'だれも',f:1,es:'Nadie duerme',n:0}],
  pr:['火 は みんな を まつ|El fuego espera a todos','—木 は そこ に いる？ ねこ は そこ に いる？|Árbol, ¿estás ahí? Gato, ¿estás ahí?','だれも いない|No hay nadie'],
  qs:[
  {q:'¿Qué hace el fuego?',r:['みんな を まつ','いす を たべる','つくえ を まつ'],l:0,si:'Tiene paciencia.'},
  {q:'¿Quién está ahí?',r:['だれも いない','ねこ が いる','木 が いる'],l:2,si:'Y él espera.'}]},
 {t:'Lluvia',re:[
  {v:'おおきい',s:'火',con:'は',es:'El fuego es grande'}],b:[
  {sal:['みんな','の','いえ','に','あめ','が','ふる'],es:'Llueve sobre la casa de todos',n:0,dice:['Sensei','Escribe despacio.']},
  {v:'ちいさい',s:'火',con:'は',es:'El fuego es pequeño',n:0},
  {v:'まつ',s:'火',o:'みんな',con:'は',es:'El fuego espera a todos',n:0},
  {v:'くる',s:'だれも',f:1,es:'No viene nadie',n:0}],
  pr:['みんな の いえ に あめ が ふる|Llueve sobre la casa de todos','火 は ちいさい|El fuego es pequeño','だれも こない|No viene nadie','—ねこ は さむい？ 木 は さむい？ わたし も さむい|Gato, ¿tienes frío? Árbol, ¿tienes frío? Yo también tengo frío'],
  qs:[
  {q:'Llueve. ¿Y el fuego?',r:['火 は ちいさい','火 は おおきい','火 は いない'],l:1,si:'Otra vez.'},
  {q:'¿Qué dice el fuego al final?',r:['わたし も さむい','わたし は \u2060あつい','わたし は ねない'],l:3,si:'Los entiende.'}]}]};
