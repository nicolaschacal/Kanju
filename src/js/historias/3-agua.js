// ================= Tercer cuento: el tren =================
// Un tren que habla dice «voy a casa». Todos creen que a la suya. Entra en el mar: la casa era la del tren. Nadie lo explica. Las versiones anteriores están en docs/cuentos/3-agua-*.js. La clave sigue siendo «agua»: ahí está el avance guardado
CUENTOS.agua={t:'El tren que te lleva a casa',k:'こども',muro:1,tierra:'#4FA0BD',kgc:'#1F6F8C',apag:['#86BDCB','#71A9BA'],una:'#93B9C6',
 llega:['Es tarde. Este papel espera solo en la estación.','Se escribe 子, niño. Escríbelo.'],
 trazos:['La cabeza.','El cuerpo.',''],
 kg:()=>'子',
 fig:(f,m)=>{pone(f,'DEN',2,36,96,40);if(m<2)pone(f,'KO',34,60,32,18,3)},
 mini:()=>'DEN',
 pw:['えき','もり','いえ','うみ','さかな','でんしゃ'],sk:['#8E87C2','#CFE38A','#BFE3EA','#F9BFA0','#A9C4DC','#8E87C2'],
 ar:[[['EKI',6,6,88,84]],[['Y3',5,6,90,86]],[['IE',12,8,78,80]],[['UMI',6,10,88,76]],[['FISHK',6,14,88,66]],[['DEN',6,10,88,76]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'くる',s:'でんしゃ',d:'えき',es:'Un tren llega a la estación'},{v:'のる',s:'こども',d:'でんしゃ',con:'は',es:'El niño sube al tren'},{v:'だ',s:'いえ',po:{いえ:'わたし'},nb:'あそこ',f:6,con:'は',es:'Mi casa está allá'},{v:'だ',s:'あれ',nb:'いえ',po:{いえ:'わたし'},f:6,con:'は',es:'Aquella es mi casa'},{v:'とまる',s:'でんしゃ',con:'は',f:1,es:'El tren no se detiene'}],
 base:['こども'],
 fin:[
  {q:'El niño ve su casa. ¿Qué hace el tren?',r:['とまらない','とまる','もり に いく'],p:2,l:4,si:'Ni más despacio.'},
  {q:'¿A dónde va el tren, según el tren?',r:['いえ に いく','うみ に いく','もり に いく'],p:3,l:3,si:'Lo dijo desde el principio.'},
  {q:'Al final, ¿quién contesta?',r:['わたし は でんしゃ です','わたし は こども です','わたし は さかな です'],p:5,l:3,si:'Ya se había presentado.'},
  {jp:'この でんしゃ は うみ に いく',r:['Este tren va al mar','Ese tren viene del mar','El mar está en este tren'],pi:'«この» va antes del nombre. «に» dice a dónde.',si:'Y todos van adentro.'},
  {jp:'いえ の なか に ねこ が いる',r:['Adentro de la casa hay un gato','Afuera de la casa hay un gato','La casa del gato está adentro'],pi:'«なか» es adentro. Primero el lugar, después «の».',si:'Otro gato.'}],
 pts:[
 {t:'La estación',
  amb:{cama:{n:'viento-bosque',v:0.17,ci:0.15,cf:8.15},calla:{2:600},pausa:{3:4.4},ev:[{l:2,n:'tren-llega',v:0.36,d:0.1,fin:1},{l:5,n:'tren-sale',v:0.32,d:0.3,fin:1}]},
  s:[['えき','よる'],['おんなのひと'],['でんしゃ'],['こんばんは'],,['この'],['のる']],re:[
  {v:'だ',s:'ここ',nb:'いえ',f:7,con:'は',es:'Este lugar no es una casa'}],b:[
  {sal:['よる','えき','に','こども','が','いる'],es:'De noche, en la estación hay un niño',n:0},
  {v:'いる',s:'おんなのひと',tb:1,con:'も',es:'También hay una mujer',n:0},
  {v:'くる',s:'でんしゃ',d:'えき',es:'Un tren llega a la estación',n:0},
  {sal:['こんばんは'],es:'Buenas noches',n:0},
  {v:'だ',s:'わたし',nb:'でんしゃ',f:6,con:'は',es:'Yo soy el tren',n:0,dice:['Densha','Para servirte.']},
  {sal:['この','でんしゃ','は','いえ','に','いく'],es:'Este tren va a casa',n:0,ini:['«この» va antes de un nombre: この でんしゃ, este tren.','«これ» va solo.']},
  {sal:['みんな','でんしゃ','に','のる'],es:'Todos suben al tren',n:0,dice:['Densha','Cuidado con el escalón.']}],
  pr:['よる 、えき に こども が いる|De noche, en la estación hay un niño','おんなのひと も いる 。ねこ も いる|También hay una mujer. También hay un gato','でんしゃ が えき に くる|Un tren llega a la estación','—こんばんは 。わたし は でんしゃ です|Buenas noches. Soy el tren','_この でんしゃ は いえ に いく 。のる？|Este tren va a casa. ¿Suben?','みんな でんしゃ に のる|Todos suben al tren'],
  qs:[
  {q:'¿A dónde va el tren?',r:['いえ に いく','もり に いく','にわ に いく'],l:4,si:'Todos querían ir a casa.'},
  {q:'¿Quién sube?',r:['みんな のる','さかな が のる','木 が のる'],l:5,si:'Era tarde y hacía frío.'}]},
 {t:'El bosque',
  amb:{cama:{n:'tren-dentro',v:0.2,ci:0.15,cf:8.55}},
  s:[['まど','そと','みる'],,['どこ'],['あそこ']],re:[
  {v:'のる',s:'こども',d:'でんしゃ',con:'は',es:'El niño sube al tren'}],b:[
  {sal:['こども','は','まど','の','そと','を','みる'],es:'El niño mira afuera de la ventana',n:0,ini:['El mismo «の» de みんなの いえ sirve para un lugar:','まどの そと, el afuera de la ventana.']},
  {sal:['まど','の','そと','に','もり','が','ある'],es:'Afuera de la ventana hay un bosque',n:0},
  {sal:['わたし','の','いえ','は','どこ'],es:'¿Dónde está mi casa?',n:0},
  {v:'だ',s:'いえ',nb:'あそこ',f:6,con:'は',es:'La casa está allá',n:0,ini:['«どこ» pregunta dónde. Se contesta con tres lugares:','ここ, aquí. そこ, ahí, cerca de ti. あそこ, allá, lejos de los dos.'],dice:['Densha','Siempre se llega.']},
  {sal:['わたし','の','いえ','も','あそこ'],es:'¿Mi casa también está allá?',n:0}],
  pr:['こども は まど の そと を みる 。もり が ある|El niño mira afuera de la ventana. Hay un bosque','—わたし の いえ は どこ？|¿Dónde está mi casa?','—いえ は あそこ です|La casa está allá','おんなのひと も まど の そと を みる|La mujer también mira afuera de la ventana','—わたし の いえ も あそこ？|¿Mi casa también está allá?','—いえ は あそこ です|La casa está allá'],
  qs:[
  {q:'¿Qué hay afuera de la ventana?',r:['もり が ある','うみ が ある','えき が ある'],l:0,si:'Muy oscuro.'},
  {q:'¿Qué contesta el tren?',r:['いえ は あそこ です','いえ は ここ です','いえ は もり です'],l:2,si:'A los dos, lo mismo.'}]},
 {t:'La casa',
  amb:{cama:{n:'tren-dentro',v:0.2,ci:0.15,cf:8.55},calla:{3:3.4},pausa:{3:0.7,4:1.2}},
  s:[,['なか'],['あれ'],,['とまる']],re:[
  {sal:['ねこ','は','どこ'],es:'¿Dónde está el gato?'}],b:[
  {sal:['まど','の','そと','に','いえ','が','ある'],es:'Afuera de la ventana hay una casa',n:0},
  {sal:['いえ','の','なか','に','ちいさい','火','が','いる'],es:'Adentro de la casa hay un fuego pequeño',n:0},
  {v:'だ',s:'あれ',nb:'いえ',po:{いえ:'わたし'},f:6,con:'は',es:'Aquella es mi casa',n:0,ini:['«あれ» es aquello: lejos de los dos, como あそこ.']},
  {sal:['こども','は','いえ','を','みる'],es:'El niño mira la casa',n:0},
  {v:'とまる',s:'でんしゃ',f:1,con:'は',es:'El tren no se detiene',n:0}],
  pr:['まど の そと に いえ が ある|Afuera de la ventana hay una casa','いえ の なか に ちいさい 火 が いる|Adentro de la casa hay un fuego pequeño','こども は いえ を みる|El niño mira la casa','—あれ は わたし の いえ です|Aquella es mi casa','でんしゃ は とまらない|El tren no se detiene'],
  qs:[
  {q:'¿Qué hay adentro de la casa?',r:['火 が いる','ねこ が いる','だれも いない'],l:1,si:'Alguien lo espera despierto.'},
  {q:'¿Qué hace el tren?',r:['とまらない','とまる','えき に いく'],l:4,si:'La casa ya quedó atrás.'}]},
 {t:'El mar',
  amb:{cama:{n:'tren-mar',v:0.21,ci:0.15,cf:7.75},calla:{4:600},ev:[{l:4,n:'tren-hunde',v:0.38,d:0.1,fin:1}]},
  s:[['うみ']],re:[
  {v:'だ',s:'あれ',nb:'もり',f:7,con:'は',es:'Aquello no es el bosque'}],b:[
  {sal:['まど','の','そと','に','うみ','が','ある'],es:'Afuera de la ventana está el mar',n:0},
  {v:'だ',s:'いえ',po:{いえ:'わたし'},nb:'あそこ',f:7,con:'は',es:'Mi casa no está allá',n:0},
  {sal:['この','でんしゃ','は','どこ','に','いく'],es:'¿A dónde va este tren?',n:0},
  {v:'いく',s:'でんしゃ',d:'いえ',con:'は',es:'El tren va a casa',n:0,dice:['Densha','Ya falta poco.']},
  {sal:['でんしゃ','は','うみ','の','なか','に','いく'],es:'El tren va adentro del mar',n:0}],
  pr:['まど の そと に うみ が ある|Afuera de la ventana está el mar','—わたし の いえ は あそこ じゃないです|Mi casa no está allá','—この でんしゃ は どこ に いく？|¿A dónde va este tren?','—いえ に いく|A casa','でんしゃ は うみ の なか に いく|El tren va adentro del mar'],
  qs:[
  {q:'¿Qué hay ahora afuera?',r:['うみ が ある','もり が ある','えき が ある'],l:0,si:'No se ve la otra orilla.'},
  {q:'¿A dónde va el tren al final?',r:['うみ の なか に いく','もり の なか に いく','えき に いく'],l:4,si:'Sin frenar.'}]},
 {t:'Adentro del mar',
  amb:{cama:{n:'bajo-agua',v:0.22,ci:0.15,cf:7.75},pausa:{0:4,2:2.4},ev:[{l:1,n:'metal-hondo',v:0.3,d:0.2,fin:1}]},
  nota:'«その さかな» es «ese pez»: el que acabas de ver.',s:[,['その']],re:[
  {sal:['こども','は','うみ','を','みる'],es:'El niño mira el mar'}],b:[
  {sal:['まど','の','そと','に','おおきい','さかな','が','いる'],es:'Afuera de la ventana hay un pez grande',n:0,ini:['El pescado del bosque iba con «ある»: era comida.','Este va con «いる».']},
  {sal:['その','さかな','は','こども','を','みる'],es:'Ese pez mira al niño',n:0},
  {sal:['でんしゃ','の','なか','は','さむい'],es:'Adentro del tren hace frío',n:0},
  {v:'ねる',s:'おんなのひと',con:'は',es:'La mujer duerme',n:0},
  {v:'ねる',s:'ねこ',tb:1,con:'も',es:'El gato también duerme',n:0},
  {v:'ねる',s:'こども',f:1,con:'は',es:'El niño no duerme',n:0}],
  pr:['まど の そと に おおきい さかな が いる|Afuera de la ventana hay un pez grande','その さかな は こども を みる|Ese pez mira al niño','でんしゃ の なか は さむい|Adentro del tren hace frío','おんなのひと は ねる 。ねこ も ねる|La mujer duerme. El gato también duerme','こども は ねない|El niño no duerme'],
  qs:[
  {q:'¿Qué hay afuera de la ventana?',r:['おおきい さかな が いる','ちいさい さかな が いる','おおきい いえ が ある'],l:0,si:'Más grande que la ventana.'},
  {q:'¿Quién no duerme?',r:['こども は ねない','ねこ は ねない','おんなのひと は ねない'],l:4,si:'Es el único.'}]},
 {t:'La llegada',
  amb:{cama:{n:'bajo-agua',v:0.22,ci:0.15,cf:7.75},calla:{0:600},pausa:{1:3.2,2:1.8,4:0.8},ev:[{l:0,n:'tren-para',v:0.36,d:0.1,fin:1},{l:1,n:'gota',v:0.3,d:0.5,fin:1},{l:4,n:'gota',v:0.26,d:1.4,fin:1,r:0.85}]},
  s:[,,['いいえ']],re:[
  {sal:['その','でんしゃ','は','どこ','に','いく'],es:'¿A dónde va ese tren?'}],b:[
  {v:'とまる',s:'でんしゃ',con:'は',es:'El tren se detiene',n:0},
  {sal:['まど','の','そと','に','だれも','いる'],f:1,es:'Afuera de la ventana no hay nadie',n:0},
  {sal:['いいえ'],es:'No',n:0},
  {v:'いる',s:'さかな',f:1,tb:1,con:'も',es:'El pez tampoco está',n:0},
  {v:'だ',s:'ここ',nb:'いえ',po:{いえ:'わたし'},f:6,con:'は',es:'Esta es mi casa',n:0}],
  pr:['でんしゃ は とまる|El tren se detiene','まど の そと に だれも いない 。さかな も いない|Afuera de la ventana no hay nadie. El pez tampoco está','—ここ は わたし の いえ？|¿Esta es mi casa?','—いいえ 。わたし は でんしゃ です|No. Soy el tren','_ここ は わたし の いえ です|Esta es mi casa'],
  qs:[
  {q:'¿Quién está afuera de la ventana?',r:['だれも いない','さかな が いる','ねこ が いる'],l:1,si:'Ni siquiera el pez.'},
  {q:'¿Qué dice el tren?',r:['ここ は わたし の いえ です','ここ は あなた の いえ です','ここ は えき です'],l:4,si:'Llegó.'}]}]};
