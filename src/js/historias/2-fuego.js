// ================= Segundo cuento: el fuego =================
// Quiere que sus amigos no pasen frío, y para dar calor come: la silla, la mesa, la casa. No sabe lo que hizo. Nadie lo dice. Las versiones anteriores están en docs/cuentos/2-fuego-*.js
CUENTOS.fuego={t:'¿Tienes frío?',k:'火',muro:1,tierra:'#D9603F',kgc:'#A32A10',apag:['#DD7C5B','#C96747'],una:'#D99A83',
 llega:['Este papel está tibio. Aquí vive alguien, y tiene amigos.','Se llama 火, fuego. Escríbelo.'],
 trazos:['Una chispa.','Otra chispa.','Ya da calor.',''],
 kg:()=>'火',
 // La portada va siempre completa: están todos, también al terminar (pedido del dueño)
 fig:f=>{pone(f,'IE',42,46,56,36);pone(f,'F1',2,37,70,42);pone(f,'INU',52,25,45,25);pone(f,'CAT',7,26,36,16,-3)},
 mini:()=>'F1',
 pw:['いえ','いぬ','いす','テーブル','いえ','あめ'],sk:['#FFE08A','#A9C4DC','#FFD27A','#FFC65A','#F0855A','#A9C4DC'],
 ar:[[['IE',10,8,80,80]],[['CAT',6,8,52,62],['INU',46,8,50,58]],[['ISU',18,8,64,78]],[['TEBURU',9,14,82,64]],[['F1',8,8,84,84]],[['AME',42,40,54,54],['F1',12,8,34,36]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'だ',s:'ここ',nb:'いえ',po:{いえ:'みんな'},f:6,con:'は',es:'Esta es la casa de todos'},{v:'さむい',s:'いえ',con:'は',es:'La casa está fría'},{v:'たべる',s:'火',o:'いす',con:'は',es:'El fuego come la silla'},{v:'おおきい',s:'火',con:'は',es:'El fuego es grande'},{v:'くる',s:'だれも',f:1,es:'No viene nadie'}],
 base:['火'],
 fin:[
  {q:'¿De quién era la casa?',r:['みんな の いえ です','ねこ の いえ です','いぬ の いえ です'],p:0,l:3,si:'También suya.'},
  {q:'¿Qué come primero el fuego?',r:['いす を たべる','テーブル を たべる','いえ を たべる'],p:2,l:0,si:'Era lo que había más cerca.'},
  {q:'Al final, ¿quién viene?',r:['だれも こない','ねこ が くる','いぬ が くる'],p:5,l:3,si:'Él sigue preguntando.'},
  {jp:'ねこ は テーブル を たべない',r:['El gato no come la mesa','El gato come la mesa','La mesa no es del gato'],pi:'«を» va detrás de lo que se come. Y mira el final: ない.',si:'Le gustaba dormir debajo.'},
  {jp:'これ は ねこ の いす です',r:['Esta es la silla del gato','Este es el gato de la silla','Esta no es la silla del gato'],pi:'«の»: primero el dueño, después lo suyo.',si:'Ahí se sentaba.'}],
 pts:[
 {t:'La casa de todos',
  amb:{cama:{n:'fuego-chico',v:0.18,ci:0.15,cf:8.75},calla:{3:4},pausa:{3:0.8}},
  s:[['いえ'],['いぬ'],['ここ','みんな']],re:[
  {v:'だ',s:'わたし',nb:'ねこ',f:7,con:'は',es:'Yo no soy un gato'}],b:[
  {v:'いる',s:'火',d:'いえ',es:'En la casa hay un fuego',n:0,dice:['Hi','Quepo en una mano. Nadie ha querido probar.']},
  {v:'いる',s:'いぬ',tb:1,con:'も',es:'También está el perro',n:0},
  {v:'だ',s:'ここ',nb:'いえ',po:{いえ:'みんな'},f:6,con:'は',es:'Esta es la casa de todos',n:0,ini:['«の» dice de quién es algo. Primero el dueño:','みんなの いえ, la casa de todos.']},
  {sal:['みんな','の','いえ','に','火','が','いる'],es:'En la casa de todos hay un fuego',n:0},
  {v:'だ',s:'これ',nb:'さかな',po:{さかな:'ねこ'},f:6,con:'は',es:'Este es el pescado del gato',n:0,dice:['Neko','No se toca.']}],
  pr:['みんな の いえ に 火 が いる|En la casa de todos hay un fuego','ねこ も いる|También está el gato','いぬ も いる|También está el perro','—ここ は みんな の いえ です|Esta es la casa de todos'],
  qs:[
  {q:'¿De quién es la casa?',r:['みんな の いえ です','ねこ の いえ です','わたし の いえ です'],l:3,si:'Y entran todos.'},
  {q:'¿Quién más está en la casa?',r:['いぬ が いる','木 が いる','さかな が ある'],l:2,si:'Duerme cerca del fuego.'}]},
 {t:'Una noche fría',
  amb:{cama:{n:'viento-bosque',v:0.18,ci:0.15,cf:8.15},calla:{6:600},pausa:{6:0.8}},
  s:[,['さむい'],,,,['あたたかい']],re:[
  {v:'だ',s:'ここ',nb:'にわ',f:7,con:'は',es:'Aquí no es el jardín'}],b:[
  {v:'ちいさい',s:'火',con:'は',es:'El fuego es pequeño',n:0,ini:['«ちいさい» también puede ir al final.','Ahí ya dice «es pequeño»: no necesita «です».']},
  {v:'さむい',s:'いえ',con:'は',es:'La casa está fría',n:0,ini:['«さむい» sirve para un lugar frío y para quien tiene frío.']},
  {sal:['ねこ','は','さむい'],es:'Gato, ¿tienes frío?',n:0},
  {sal:['いぬ','は','さむい'],es:'Perro, ¿tienes frío?',n:0},
  {v:'さむい',s:'わたし',tb:1,con:'も',es:'Yo también tengo frío',n:0,dice:['Neko','Pero yo lo dije primero.']},
  {v:'あたたかい',s:'わたし',con:'は',es:'Yo soy cálido',n:0,dice:['Hi','Para eso estoy.']}],
  pr:['火 は ちいさい|El fuego es pequeño','いえ は さむい|La casa está fría','—ねこ は さむい？|Gato, ¿tienes frío?','—さむい|Tengo frío','—いぬ は さむい？|Perro, ¿tienes frío?','—さむい|Tengo frío','—わたし は あたたかい|Yo soy cálido'],
  qs:[
  {q:'¿Cómo está la casa?',r:['いえ は さむい','いえ は あたたかい','いえ は ちいさい'],l:1,si:'Es invierno.'},
  {q:'¿Qué dice el fuego de sí mismo?',r:['わたし は あたたかい','わたし は さむい','わたし は ねない'],l:6,si:'Y quiere compartirlo.'}]},
 {t:'La silla',
  amb:{cama:{n:'fuego-chico',v:0.2,ci:0.15,cf:8.75,r:0.94},pausa:{1:1.2},ev:[{l:0,n:'madera-cerca',v:0.2,d:0.2,fin:1,r:0.9},{l:0,n:'arde-silla',v:0.3,d:0.4,fin:1}]},
  s:[['いす'],['おおきい']],re:[
  {v:'だ',s:'ここ',nb:'いえ',po:{いえ:'みんな'},f:6,con:'は',es:'Esta es la casa de todos'}],b:[
  {v:'たべる',s:'火',o:'いす',con:'は',es:'El fuego come la silla',n:0,ini:['«を» es otro pegamento. Suena «o».','Va detrás de lo que comes: いすを たべる.'],dice:['Hi','Ya van a estar mejor.']},
  {v:'おおきい',s:'火',con:'は',es:'El fuego es grande',n:0},
  {v:'たべる',s:'ねこ',o:'いす',f:1,con:'は',es:'El gato no come la silla',n:0,dice:['Neko','Me sentaba ahí. No importa.']},
  {v:'あたたかい',s:'いえ',con:'は',es:'La casa está cálida',n:0},
  {sal:['ここ','も','あたたかい'],es:'Aquí también está cálido',n:0}],
  pr:['火 は いす を たべる|El fuego come la silla','火 は おおきい|El fuego es grande','—ねこ は さむい？|Gato, ¿tienes frío?','—あたたかい|Estoy calentito','—いぬ は さむい？|Perro, ¿tienes frío?','—あたたかい|Estoy calentito'],
  qs:[
  {q:'¿Qué hace el fuego?',r:['いす を たべる','さかな を たべる','いえ を たべる'],l:0,si:'Lo hace por ellos.'},
  {q:'¿Qué contesta el perro?',r:['あたたかい','さむい','ちいさい'],l:5,si:'Ya nadie tiene frío.'}]},
 {t:'La mesa',
  amb:{cama:{n:'fuego-grande',v:0.18,ci:0.15,cf:9.5},calla:{3:600},pausa:{1:1.2,3:0.6},ev:[{l:0,n:'arde-mesa',v:0.36,d:0.1,fin:1}]},
  s:[['テーブル'],,['そこ'],,['\u2060あつい']],re:[
  {v:'たべる',s:'火',o:'いす',con:'は',es:'El fuego come la silla'}],b:[
  {v:'たべる',s:'火',o:'テーブル',con:'は',es:'El fuego come la mesa',n:0,dice:['Hi','Por ellos, lo que sea.']},
  {v:'たべる',s:'いぬ',o:'テーブル',f:1,con:'は',es:'El perro no come la mesa',n:0},
  {sal:['ねこ','は','そこ','に','いる'],es:'Gato, ¿estás ahí?',n:0,ini:['«そこ» es ahí, cerca de ti. «ここ», aquí, cerca de mí.','Igual que «それ» y «これ».']},
  {sal:['ここ','に','いる'],es:'Estoy aquí',n:0},
  {sal:['ここ','は','\u2060あつい'],es:'Aquí hace calor',n:0},
  {sal:['いぬ','は','そこ','に','いる'],es:'Perro, ¿estás ahí?',n:0}],
  pr:['火 は テーブル を たべる|El fuego come la mesa','—ねこ は そこ に いる？|Gato, ¿estás ahí?','—ここ に いる 。ここ は \u2060あつい|Estoy aquí. Aquí hace calor','—いぬ は そこ に いる？|Perro, ¿estás ahí?'],
  qs:[
  {q:'¿Qué come ahora el fuego?',r:['テーブル を たべる','いす を たべる','さかな を たべる'],l:0,si:'La silla ya no estaba.'},
  {q:'¿Qué contesta el gato?',r:['ここ は \u2060あつい','ここ は さむい','ここ は ちいさい'],l:2,si:'Siempre contesta primero.'}]},
 {t:'El fuego pregunta',
  amb:{cama:{n:'fuego-grande',v:0.21,ci:0.15,cf:9.5,r:0.92},calla:{2:600},pausa:{1:2.4,2:2.5},ev:[{l:0,n:'arde-casa',v:0.42,d:0.1,fin:1}]},
  s:[,['だれも'],,['まつ']],re:[
  {v:'たべる',s:'火',o:'テーブル',con:'は',es:'El fuego come la mesa'}],b:[
  {sal:['火','は','みんな','の','いえ','を','たべる'],es:'El fuego come la casa de todos',n:0},
  {v:'いる',s:'だれも',f:1,es:'No hay nadie',n:0,ini:['«だれも» es «nadie». Va sin pegamento, y el verbo, en «No».']},
  {sal:['いえ','は','\u2060あつい'],es:'En la casa hace calor',n:0},
  {v:'まつ',s:'火',o:'いぬ',con:'は',es:'El fuego espera al perro',n:0,dice:['Hi','Ya contestará.']},
  {sal:['いぬ','は','そこ','に','いる'],es:'Perro, ¿estás ahí?',n:0}],
  pr:['火 は みんな の いえ を たべる|El fuego come la casa de todos','—ねこ は さむい？|Gato, ¿tienes frío?','だれも いない|No hay nadie'],
  qs:[
  {q:'¿Qué come ahora el fuego?',r:['みんな の いえ を たべる','ねこ の いす を たべる','みんな の テーブル を たべる'],l:0,si:'Quiere que nadie pase frío.'},
  {q:'¿Quién está ahí?',r:['だれも いない','ねこ が いる','いぬ が いる'],l:2,si:'Habrán salido.'}]},
 {t:'Lluvia',
  amb:{cama:{n:'lluvia-bosque',v:0.17,ci:0.15,cf:9.55},calla:{6:600},pausa:{2:1.3,4:1.2,6:1.5},ev:[{l:1,n:'brasa',v:0.24,d:0.2,fin:1},{l:6,n:'brasa',v:0.2,d:0.9,fin:1,r:0.85}]},
  re:[
  {v:'おおきい',s:'火',con:'は',es:'El fuego es grande'}],b:[
  {sal:['みんな','の','いえ','に','あめ','が','ふる'],es:'Llueve sobre la casa de todos',n:0,dice:['Sensei','Escribe despacio.']},
  {v:'ちいさい',s:'火',con:'は',es:'El fuego es pequeño',n:0},
  {v:'まつ',s:'火',o:'みんな',con:'は',es:'El fuego espera a todos',n:0},
  {v:'くる',s:'だれも',f:1,es:'No viene nadie',n:0}],
  pr:['みんな の いえ に あめ が ふる|Llueve sobre la casa de todos','火 は ちいさい|El fuego es pequeño','火 は みんな を まつ|El fuego espera a todos','だれも こない|No viene nadie','—ねこ は さむい？|Gato, ¿tienes frío?','_いぬ は さむい？|Perro, ¿tienes frío?','_わたし も さむい|Yo también tengo frío'],
  qs:[
  {q:'Llueve. ¿Y el fuego?',r:['火 は ちいさい','火 は おおきい','火 は いない'],l:1,si:'Otra vez.'},
  {q:'¿Qué dice el fuego al final?',r:['わたし も さむい','わたし は あたたかい','わたし は ねない'],l:6,si:'Los entiende.'}]}]};
