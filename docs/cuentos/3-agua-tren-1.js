// ================= Tercer cuento: el tren =================
// La historia es del dueño: un tren que habla convence a la gente de que la lleva a su casa, y no la lleva. El anterior (el agua) está en docs/cuentos/3-agua-anterior.js. La clave sigue siendo «agua»: ahí está el avance guardado
CUENTOS.agua={t:'El tren que te lleva a casa',k:'こども',muro:1,tierra:'#4FA0BD',kgc:'#1F6F8C',apag:['#86BDCB','#71A9BA'],una:'#93B9C6',
 llega:['Es tarde. Este papel espera solo en la estación.','Se escribe 子, niño. Escríbelo.'],
 trazos:['La cabeza.','El cuerpo.',''],
 kg:()=>'子',
 fig:(f,m)=>{pone(f,'DEN',2,36,96,40);if(m<2)pone(f,'KO',34,60,32,18,3)},
 mini:()=>'DEN',
 pw:['えき','でんしゃ','うみ','おんなのひと','いえ','いぬ'],sk:['#8E87C2','#CFE38A','#BFE3EA','#F9BFA0','#A9C4DC','#8E87C2'],
 ar:[[['EKI',6,6,88,84]],[['DEN',6,10,88,76]],[['UMI',6,10,88,76]],[['ONNA',4,8,58,78],['CAT',54,24,42,56]],[['IE',12,8,78,80]],[['INU',4,24,46,56],['DEN',40,8,58,66]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'くる',s:'でんしゃ',d:'えき',es:'Un tren llega a la estación'},{v:'のる',s:'こども',d:'でんしゃ',con:'は',es:'El niño sube al tren'},{v:'だ',s:'いえ',po:{いえ:'わたし'},nb:'あそこ',f:6,con:'は',es:'Mi casa está allá'},{v:'だ',s:'あれ',nb:'いえ',po:{いえ:'わたし'},f:6,con:'は',es:'Aquella es mi casa'},{v:'とまる',s:'でんしゃ',con:'は',f:1,es:'El tren no se detiene'}],
 base:['こども'],
 fin:[
  {q:'¿Qué quería el niño?',r:['いえ に いく','うみ に いく','もり に いく'],p:0,l:4,si:'Nada más que eso.'},
  {q:'El niño ve su casa. ¿Qué hace el tren?',r:['とまらない','とまる','もり に いく'],p:4,l:3,si:'Sigue.'},
  {q:'¿Quién sube en la otra estación?',r:['いぬ が のる','ねこ が のる','おんなのひと が のる'],p:5,l:5,si:'También quería ir a su casa.'},
  {jp:'この でんしゃ は うみ に いく',r:['Este tren va al mar','Ese tren viene del mar','El mar está en este tren'],pi:'«この» va antes del nombre. «に» dice a dónde.',si:'Por el mar ya pasó.'},
  {jp:'いえ の なか に ねこ が いる',r:['Adentro de la casa hay un gato','Afuera de la casa hay un gato','La casa del gato está adentro'],pi:'«なか» es adentro. Primero el lugar, después «の».',si:'Ese sí llegó.'}],
 pts:[
 {t:'La estación',s:[['えき'],['よる'],['ほか'],['でんしゃ'],,['どこ']],re:[
  {v:'だ',s:'ここ',nb:'いえ',f:7,con:'は',es:'Este lugar no es una casa'}],b:[
  {v:'いる',s:'こども',d:'えき',es:'En la estación hay un niño',n:0},
  {sal:['よる','えき','に','こども','が','いる'],es:'De noche, en la estación hay un niño',n:0},
  {sal:['ほか','に','だれも','いる'],f:1,es:'No hay nadie más',n:0},
  {v:'くる',s:'でんしゃ',d:'えき',es:'Un tren llega a la estación',n:0},
  {v:'だ',s:'わたし',nb:'でんしゃ',f:6,con:'は',es:'Yo soy el tren',n:0,dice:['Densha','Para servirte.']},
  {sal:['どこ','に','いく'],es:'¿A dónde vas?',n:0,ini:['«どこ» pregunta el lugar: dónde.']},
  {sal:['わたし','の','いえ','に','いく'],es:'Voy a mi casa',n:0}],
  pr:['よる 、えき に こども が いる|De noche, en la estación hay un niño','ほか に だれも いない|No hay nadie más','でんしゃ が えき に くる|Un tren llega a la estación','—わたし は でんしゃ です 。どこ に いく？|Soy el tren. ¿A dónde vas?','—わたし の いえ に いく|Voy a mi casa'],
  qs:[
  {q:'¿Quién más está en la estación?',r:['だれも いない','ねこ が いる','いぬ が いる'],l:1,si:'A esa hora, nunca.'},
  {q:'¿A dónde va el niño?',r:['いえ に いく','もり に いく','にわ に いく'],l:4,si:'Es tarde.'}]},
 {t:'¿Subes?',s:[['この'],['のる'],['まど','そと','みる'],,,['いいえ']],re:[
  {sal:['どこ','に','いく'],es:'¿A dónde vas?'}],b:[
  {sal:['この','でんしゃ','は','あなた','の','いえ','に','いく'],es:'Este tren va a tu casa',n:0,ini:['«この» va antes de un nombre: この でんしゃ, este tren.','«これ» va solo.']},
  {v:'のる',s:'こども',d:'でんしゃ',con:'は',es:'El niño sube al tren',n:0,dice:['Densha','Cuidado con el escalón.']},
  {sal:['こども','は','まど','の','そと','を','みる'],es:'El niño mira afuera de la ventana',n:0,ini:['El mismo «の» de みんなの いえ sirve para un lugar:','まどの そと, el afuera de la ventana.']},
  {sal:['ここ','は','わたし','の','いえ'],es:'¿Esta es mi casa?',n:0},
  {v:'だ',s:'いえ',po:{いえ:'あなた'},nb:'ここ',f:7,con:'は',es:'Tu casa no es aquí',n:0},
  {sal:['いいえ','わたし','の','いえ','に','いく'],es:'No. Voy a mi casa',n:0}],
  pr:['—この でんしゃ は あなた の いえ に いく 。のる？|Este tren va a tu casa. ¿Subes?','こども は でんしゃ に のる|El niño sube al tren','こども は まど の そと を みる 。もり が ある|El niño mira afuera de la ventana. Hay un bosque','—ここ は わたし の いえ？|¿Esta es mi casa?','—いいえ 。あなた の いえ は ここ じゃないです|No. Tu casa no es aquí'],
  qs:[
  {q:'¿Qué hay afuera de la ventana?',r:['もり が ある','いえ が ある','えき が ある'],l:2,si:'Muy oscuro.'},
  {q:'¿A dónde va el tren, según el tren?',r:['あなた の いえ に いく','もり に いく','えき に いく'],l:0,si:'Eso dijo.'}]},
 {t:'El mar',s:[['うみ'],,,['なか'],['おんなのひと']],re:[
  {v:'のる',s:'わたし',d:'でんしゃ',con:'は',es:'Yo subo al tren'}],b:[
  {sal:['まど','の','そと','に','うみ','が','ある'],es:'Afuera de la ventana está el mar',n:0},
  {sal:['わたし','の','いえ','は','ここ'],es:'¿Mi casa está aquí?',n:0},
  {v:'だ',s:'いえ',po:{いえ:'あなた'},nb:'うみ',f:7,con:'は',es:'Tu casa no es el mar',n:0,dice:['Densha','Falta poco.']},
  {sal:['こども','は','でんしゃ','の','なか','を','みる'],es:'El niño mira adentro del tren',n:0},
  {sal:['でんしゃ','の','なか','に','おんなのひと','が','いる'],es:'Adentro del tren hay una mujer',n:0}],
  pr:['まど の そと に うみ が ある|Afuera de la ventana está el mar','—わたし の いえ は ここ？|¿Mi casa está aquí?','—いいえ 。あなた の いえ は ここ じゃないです|No. Tu casa no es aquí','こども は でんしゃ の なか を みる|El niño mira adentro del tren','おんなのひと が いる 。ねこ も いる|Hay una mujer. También hay un gato'],
  qs:[
  {q:'¿Qué hay ahora afuera?',r:['うみ が ある','もり が ある','えき が ある'],l:0,si:'El tren va por encima.'},
  {q:'¿Quién está adentro del tren?',r:['おんなのひと が いる','いぬ が いる','だれも いない'],l:4,si:'Hace rato que está ahí.'}]},
 {t:'Allá',s:[,['あそこ'],,,['その']],re:[
  {sal:['でんしゃ','の','なか','に','ねこ','が','いる'],es:'Adentro del tren hay un gato'}],b:[
  {sal:['あなた','の','いえ','は','どこ'],es:'¿Dónde está tu casa?',n:0},
  {v:'だ',s:'いえ',po:{いえ:'わたし'},nb:'あそこ',f:6,con:'は',es:'Mi casa está allá',n:0,ini:['«こ», cerca de mí. «そ», cerca de ti. «あ», lejos de los dos.','ここ, そこ, あそこ. Igual que これ y それ.']},
  {v:'だ',s:'いえ',po:{いえ:'わたし'},nb:'あそこ',f:6,tb:1,con:'も',es:'Mi casa también está allá',n:0},
  {sal:['みんな','まつ'],es:'Todos esperan',n:0},
  {sal:['その','でんしゃ','は','どこ','に','いく'],es:'¿A dónde va ese tren?',n:0}],
  pr:['—あなた の いえ は どこ？|¿Dónde está tu casa?','—わたし の いえ は あそこ です|Mi casa está allá','—わたし の いえ も あそこ です|Mi casa también está allá','みんな まつ|Todos esperan'],
  qs:[
  {q:'¿Dónde está la casa de la mujer?',r:['いえ は あそこ です','いえ は ここ です','いえ は うみ です'],l:1,si:'Señaló la ventana.'},
  {q:'¿Qué hacen todos?',r:['みんな まつ','みんな ねる','みんな たべる'],l:3,si:'Nadie baja.'}]},
 {t:'La casa',s:[,,['あれ'],['とまる']],re:[
  {sal:['その','でんしゃ','は','どこ','に','いく'],es:'¿A dónde va ese tren?'}],b:[
  {sal:['まど','の','そと','に','いえ','が','ある'],es:'Afuera de la ventana hay una casa',n:0},
  {sal:['いえ','の','まど','に','ちいさい','火','が','いる'],es:'En la ventana de la casa hay un fuego pequeño',n:0},
  {v:'だ',s:'あれ',nb:'いえ',po:{いえ:'わたし'},f:6,con:'は',es:'Aquella es mi casa',n:0,ini:['«あれ» es aquello: lejos de los dos, como あそこ.']},
  {v:'とまる',s:'でんしゃ',f:1,con:'は',es:'El tren no se detiene',n:0}],
  pr:['こども は まど の そと を みる 。いえ が ある|El niño mira afuera de la ventana. Hay una casa','いえ の まど に ちいさい 火 が いる|En la ventana de la casa hay un fuego pequeño','—あれ は わたし の いえ です|Aquella es mi casa','でんしゃ は とまらない|El tren no se detiene'],
  qs:[
  {q:'¿Qué hay en la ventana de la casa?',r:['火 が いる','ねこ が いる','だれも いない'],l:1,si:'Alguien lo espera despierto.'},
  {q:'¿Qué hace el tren?',r:['とまらない','とまる','まつ'],l:3,si:'Ni más despacio.'}]},
 {t:'Otra estación',s:[,,['こんばんは']],re:[
  {v:'だ',s:'あれ',nb:'もり',f:7,con:'は',es:'Aquello no es el bosque'}],b:[
  {v:'とまる',s:'でんしゃ',d:'えき',con:'は',es:'El tren se detiene en la estación',n:0},
  {v:'いる',s:'いぬ',d:'えき',es:'En la estación hay un perro',n:0},
  {sal:['こんばんは'],es:'Buenas noches',n:0},
  {v:'のる',s:'いぬ',d:'でんしゃ',con:'は',es:'El perro sube al tren',n:0,dice:['Densha','Cuidado con el escalón.']},
  {v:'いる',s:'おんなのひと',tb:1,con:'も',es:'También hay una mujer',n:0}],
  pr:['でんしゃ が えき に くる 。えき に いぬ が いる|El tren llega a una estación. En la estación hay un perro','—こんばんは 。わたし は でんしゃ です|Buenas noches. Soy el tren','_あなた の いえ は どこ？|¿Dónde está tu casa?','—わたし の いえ は あそこ です|Mi casa está allá','—この でんしゃ は あなた の いえ に いく 。のる？|Este tren va a tu casa. ¿Subes?','いぬ は でんしゃ に のる 。でんしゃ の なか を みる|El perro sube al tren. Mira adentro del tren','こども が いる 。おんなのひと も いる 。ねこ も いる|Hay un niño. También hay una mujer. También hay un gato','—あなた の いえ は どこ？|¿Dónde está tu casa?','—わたし の いえ は あそこ です|Mi casa está allá','—あそこ です|Allá','—あそこ です|Allá','みんな まつ|Todos esperan'],
  qs:[
  {q:'¿Quién espera en la estación?',r:['いぬ が いる','こども が いる','ねこ が いる'],l:0,si:'Solo.'},
  {q:'¿Quién está adentro del tren?',r:['こども が いる','だれも いない','さかな が いる'],l:6,si:'Todavía.'}]}]};
