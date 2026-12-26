// ================= El cuento: un hilo que ordena el muro =================
// n: frases libres antes de este momento (2 si falta) · dice: [quién, texto] al terminar
const CUENTOS={};let CU,NP,PARA,EXAMEN;
CUENTOS.arbol={t:'El árbol tiene orejas',k:'木',muro:1,fx:1,
 llega:['Llegaste. Soy Sensei, maestro de los kanju.','Un kanju es algo que un día abrió los ojos. Un árbol, un paraguas, un plato. Están en todas partes.','Cada uno vive de su nombre. Pero los nombres se están borrando, y un kanju sin nombre se apaga.','Son muchos, y yo solo no alcanzo. Aprende sus palabras: con ellas, despiertan.','Este se apaga ahora mismo. Se llama 木, árbol. Escríbelo.'],
 trazos:['Ya tiene línea.','Volvió, pero sin color.','Falta un trazo.',''],tierra:'#93BE42',kgc:'#C46A00',apag:['#E2B03A','#D3A02C'],
 kg:()=>'木',
 fig:(f,m)=>{pone(f,'Y1',4,34,76,44);if(S.aw.includes('ねこ'))pone(f,'CAT',62,36,33,15,4);if(S.aw.includes('あめ')&&m<5)pone(f,'AME',52,68,44,22)},
 mini:()=>'Y1',
 pw:['き','もり','みみ','あめ','さかな','き'],sk:['#FFE08A','#A9D3C0','#F59A6C','#8FC0D6','#CFE38A','#FFE08A'],
 ar:[[['Y1',12,8,76,80]],[['Y3',5,6,90,86]],[['MIMI',16,8,68,80]],[['AME',38,32,58,64],['Y1',2,5,50,56]],[['FISHK',6,14,88,66]],[['Y1',28,8,44,44]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'だ',s:'わたし',nb:'ねこ',con:'は',es:'Yo soy un gato'},{v:'ある',s:'さかな',d:'もり',es:'En el bosque hay pescado'},{v:'だ',s:'これ',nb:'みみ',f:1,con:'は',es:'Esto no es una oreja'},{v:'ねる',s:'木',f:1,con:'は',es:'El árbol no duerme'},{v:'くる',s:'ねこ',f:1,con:'は',es:'El gato no viene'}],
 base:['木','いる','ある','くる','ねる','もり'],
 fin:[
  {q:'¿Quién tiene orejas?',r:['木 に みみ が ある','さかな に みみ が ある','あめ に みみ が ある'],p:0,l:5,si:'Y las usa.'},
  {q:'Alguien dice que también es un gato. ¿Quién está ahí?',r:['木 が いる','ねこ が いる','さかな が ある'],p:1,l:6,si:'No se le veía la cara.'},
  {q:'Después de comer, ¿qué dice el gato?',r:['わたし は もう ねこ じゃない','わたし は ねこ だ','わたし は さかな だ'],p:4,l:5,si:'Lo dijo bajito.'},
  {jp:'ねこ は もう にわ に いない',r:['El gato ya no está en el jardín','El gato ya está en el jardín','El gato ya no va al jardín'],pi:'Mira el final: いない. ¿Hay alguien o no?',si:'No estaba en el cuento. Y la leíste.'},
  {jp:'これ は ちいさい みみ です',r:['Esto es una oreja pequeña','Esto no es una oreja pequeña','Esto es un árbol pequeño'],pi:'«ちいさい» va delante de lo que describe.',si:'¿De quién será?'}],
 pts:[
 {t:'Alguien en el jardín',amb:'grillos',fx:{1:'viene',5:'oye'},s:[['いる'],['にわ'],['ねこ','くる'],['わたし'],,,['あなた','だれ'],['みみ','ある']],b:[
  {v:'いる',s:'木',es:'Hay un árbol',n:0,dice:['Sensei','No lo mires tanto. Se da cuenta.'],ini:['Toca las piezas en orden: primero quién, después «が» y al final qué pasa. Luego, «Decir».']},
  {v:'いる',s:'木',d:'にわ',es:'En el jardín hay un árbol',n:0,ini:['El lugar va delante, con «に». Después, quién hay.']},
  {v:'くる',s:'ねこ',es:'Viene un gato',n:0,dice:['Neko','Tengo hambre. Es lo único que vine a decir.']},
  {v:'だ',s:'わたし',nb:'木',con:'は',es:'Yo soy un árbol',n:0,ini:['«A は B だ» es «A es B». «は» dice de quién hablamos. Se lee «wa».','Primero de quién hablas, después qué es, y «だ» al final.']},
  {v:'だ',s:'わたし',nb:'木',f:6,con:'は',es:'Yo soy un árbol, con cortesía',n:0,ini:['Con cortesía, «だ» se vuelve «です». Pega «だ», tócalo y elige la fila Cortés.','«です» es el que más vas a oír: se usa con quien no conoces. «だ» es para la gente de confianza, y así hablan casi todos en este cuento.']},
  {v:'だ',s:'わたし',nb:'ねこ',con:'は',es:'Yo soy un gato',n:0},
  {sal:['あなた','は','だれ'],es:'¿Tú quién eres?',n:0,dice:['Ki','Llevo aquí mucho tiempo. Nadie me lo había preguntado.'],ini:['«あなた» es «tú». En la vida real se usa poco: mejor el nombre.','Al preguntar, el «だ» se cae. Basta con subir el tono al final.']},
  {v:'ある',s:'みみ',d:'ねこ',es:'En el gato hay orejas',n:0,ini:['En japonés, «el gato tiene orejas» se dice «en el gato hay orejas».','El gato va con «に», como el jardín: ねこに みみが ある.']},
  {v:'ある',s:'みみ',d:'木',es:'El árbol tiene orejas',n:0,dice:['Sensei','Los árboles no tienen orejas. Baja la voz.']}],
  pr:['にわ に 木 が いる|En el jardín hay un árbol','ねこ が くる|Viene un gato','—あなた は だれ？|¿Tú quién eres?','—わたし は 木 だ|Yo soy un árbol','—わたし は ねこ だ|Yo soy un gato','木 に みみ が ある|El árbol tiene orejas'],
  qs:[
  {q:'¿Quién viene?',r:['ねこ が くる','木 が くる','みみ が くる'],l:1,si:'Con hambre.'},
  {q:'¿Qué contesta el árbol?',r:['わたし は 木 だ','わたし は ねこ だ','あなた は だれ？'],l:3,si:'Eso dijo.'},
  {q:'¿Qué hay en el árbol?',r:['みみ が ある','ねこ が いる','にわ が ある'],l:5,si:'Oye todo.'}]},
 {t:'En el bosque hay',amb:'viento',fx:{2:'va',3:'cruje',6:'madera'},s:[['さかな'],['もり'],['いく']],re:[
  {v:'くる',s:'木',es:'Viene un árbol'},
  {v:'いる',s:'ねこ',d:'にわ',es:'En el jardín hay un gato'},
  {v:'だ',s:'あなた',nb:'ねこ',f:6,con:'は',es:'Tú eres un gato, con cortesía'}],b:[
  {sal:['さかな','は','ある'],es:'¿Hay pescado?',n:0,ini:['Un pescado que se come es una cosa: «ある». Uno que nada, «いる».']},
  {v:'ある',s:'さかな',d:'もり',es:'En el bosque hay pescado',n:0,dice:['Ki','Hay mucho. Ve tranquilo.']},
  {v:'いく',s:'ねこ',d:'もり',con:'は',es:'El gato va al bosque',n:0,dice:['Sensei','Entró sin mirar atrás.'],ini:['Con «いく», «に» dice adónde va alguien.','«が» presenta a alguien nuevo. Al gato ya lo conoces: ahora va con «は».']},
  {v:'だ',s:'わたし',nb:'ねこ',tb:1,con:'も',es:'Yo también soy un gato',n:0,dice:['Neko','¿También? No veo otro gato.'],ini:['«も» es «también». Va en el lugar de «は».']},
  {v:'いる',s:'ねこ',f:1,con:'は',es:'El gato no está',n:0,ini:['En japonés, el «no» va pegado al final. Toca la terminación de «いる»: る es que sí, ない es que no.']},
  {v:'ある',s:'さかな',f:1,con:'は',ab:'でも',es:'Pero no hay pescado',n:0,ini:['«でも» es «pero». Abre la frase.','«ある» es caprichoso: para decir que no, cambia entero. Queda «ない».']}],
  pr:['—さかな は ある？|¿Hay pescado?','—もり に さかな が ある|En el bosque hay pescado','ねこ は もり に いく|El gato va al bosque','木 が いる 。木 が いる 。木 が いる|Hay un árbol. Hay otro. Hay otro','—あなた は だれ？|¿Tú quién eres?','—わたし も ねこ だ|Yo también soy un gato','でも 、ねこ は いない 。木 が いる|Pero no hay ningún gato. Hay un árbol'],
  qs:[
  {q:'¿Dónde hay pescado?',r:['もり に ある','にわ に ある','木 に ある'],l:1,si:'Eso le dijeron.'},
  {q:'¿Qué contesta alguien en el bosque?',r:['わたし も ねこ だ','わたし は 木 だ','わたし は さかな だ'],l:5,si:'Lo dijo muy cerca.'},
  {q:'¿Quién está ahí de verdad?',r:['木 が いる','ねこ が いる','さかな が ある'],l:6,si:'Entonces, ¿quién habló?'}]},
 {t:'Esto no es',amb:'viento',fx:{3:'oye'},nota:'Si ya se sabe de qué hablan, no lo repiten.',s:[['これ'],,,,,['くらい']],re:[
  {v:'だ',s:'わたし',nb:'木',tb:1,con:'も',f:6,es:'Yo también soy un árbol, con cortesía'},
  {v:'いる',s:'木',d:'もり',es:'En el bosque hay un árbol'},
  {v:'いく',s:'木',d:'にわ',con:'は',es:'El árbol va al jardín'}],b:[
  {v:'だ',s:'これ',nb:'さかな',con:'は',es:'Esto es un pescado',n:0,ini:['«これ» es «esto»: lo que tienes cerca.']},
  {v:'だ',s:'これ',nb:'さかな',f:1,con:'は',es:'Esto no es un pescado',n:0,dice:['Neko','Se movió.'],ini:['El «no» de «だ» es «じゃない». Toca «だ» y elige la columna No.']},
  {v:'だ',s:'これ',nb:'みみ',tb:1,con:'も',es:'Esto también es una oreja',n:0},
  {v:'だ',s:'わたし',nb:'木',f:1,con:'は',es:'Yo no soy un árbol',n:0},
  {v:'だ',s:'あなた',nb:'ねこ',f:1,con:'は',es:'Tú no eres un gato',n:0,dice:['Neko','Soy un gato. ¿Quién dice que no?']},
  {v:'くらい',s:'もり',con:'は',es:'El bosque es oscuro',n:0,dice:['Sensei','Aquí no entra la luz. La voz, sí.'],ini:['Las tiras de papel dicen cómo es algo. Al final de la frase van solas, sin «だ».']}],
  pr:['もり は くらい|El bosque es oscuro','—これ は さかな？|¿Esto es un pescado?','—さかな じゃない 。みみ だ|No es un pescado. Es una oreja','—これ も みみ だ 。これ も みみ だ|Esto también es una oreja. Esto también'],
  qs:[
  {q:'¿Cómo es el bosque?',r:['もり は くらい','もり は ねこ だ','もり は さかな だ'],l:0,si:'No se ve quién contesta.'},
  {q:'¿Qué es lo que encuentra el gato?',r:['みみ だ','さかな だ','木 だ'],l:2,si:'Y no una sola.'}]},
 {t:'Nadie duerme',amb:'lluvia',fx:{4:'arbol'},s:[['あめ','ふる'],['ねる'],,['もう']],re:[
  {v:'いる',s:'ねこ',f:1,con:'は',ab:'でも',es:'Pero el gato no está'},
  {v:'だ',s:'これ',nb:'木',f:1,con:'は',es:'Esto no es un árbol'},
  {v:'いる',s:'ねこ',d:'もり',f:1,con:'は',es:'El gato no está en el bosque'}],b:[
  {v:'ふる',s:'あめ',es:'Llueve',n:0,dice:['Sensei','Con la lluvia no se oyen los pasos.']},
  {v:'ねる',s:'ねこ',con:'は',es:'El gato duerme',n:0},
  {v:'ねる',s:'木',f:1,con:'は',es:'El árbol no duerme',n:0,dice:['Ki','Alguien tiene que quedarse mirando.']},
  {v:'ねる',s:'わたし',a:'もう',f:1,con:'は',es:'Yo ya no duermo',n:0,ini:['«もう» es «ya». Con un «no», es «ya no». Va antes de lo que cambió, sin pegamento.']},
  {sal:['あなた','も','ねる'],es:'¿Tú también duermes?',n:0},
  {v:'くる',s:'ねこ',f:1,con:'は',es:'El gato no viene',n:0,dice:['Sensei','Lo llaman desde el jardín. No contesta.'],ini:['Ojo con «くる»: para decir que no, se vuelve こない.']},
  {v:'くる',s:'木',con:'が',es:'Viene un árbol',n:0}],
  pr:['あめ が ふる|Llueve','—あなた も ねる？|¿Tú también duermes?','—わたし は もう ねない|Yo ya no duermo','ねこ は ねる|El gato duerme','木 が くる|Viene un árbol'],
  qs:[
  {q:'¿Qué hace el gato?',r:['ねこ は ねる','ねこ は ねない','ねこ は いない'],l:3,si:'Es el único.'},
  {q:'¿Quién viene mientras el gato duerme?',r:['木 が くる','ねこ が くる','さかな が くる'],l:4,si:'Despacio, para no despertarlo.'}]},
 {t:'Muy amable',amb:'viento',fx:{3:'come',5:'madera'},s:[['おおきい'],['たべる']],re:[
  {v:'だ',s:'あなた',nb:'ねこ',tb:1,con:'も',es:'Tú también eres un gato'},
  {v:'ふる',s:'あめ',d:'もり',es:'Llueve en el bosque'},
  {v:'くらい',s:'にわ',f:1,con:'は',es:'El jardín no es oscuro',ini:['«くらい» también dice que no: la い se vuelve くない. くらくない.']}],b:[
  {v:'ある',s:'さかな',md:{さかな:{a:'おおきい'}},es:'Hay un pescado grande',n:0,dice:['Neko','¿Es para mí?']},
  {v:'たべる',s:'ねこ',con:'は',es:'El gato come',n:0},
  {v:'たべる',s:'木',f:1,con:'は',es:'El árbol no come',n:0,dice:['Ki','No, gracias. Come tú.']},
  {v:'だ',s:'これ',nb:'さかな',f:6,con:'は',es:'Esto es un pescado, con cortesía',n:0,dice:['Sensei','Qué amable. No dijo quién es.']},
  {v:'だ',s:'わたし',nb:'木',f:6,con:'は',es:'Yo soy un árbol, con cortesía',n:0},
  {v:'たべる',s:'ねこ',f:6,con:'は',es:'El gato come, con cortesía',n:0,ini:['Las acciones también tienen su forma cortés: terminan en «ます».','Toca la terminación. Hay una fila nueva: Cortés.']},
  {v:'ねる',s:'ねこ',a:'もう',f:1,con:'は',es:'El gato ya no duerme',n:0},
  {v:'だ',s:'わたし',nb:'ねこ',a:'もう',f:1,con:'は',es:'Yo ya no soy un gato',n:0}],
  pr:['おおきい さかな が ある|Hay un pescado grande','—これ は さかな？|¿Esto es un pescado?','—さかな です|Es un pescado','ねこ は たべる|El gato come','ねこ は もう ねない|El gato ya no duerme','—わたし は もう ねこ じゃない|Yo ya no soy un gato'],
  qs:[
  {q:'¿Qué hace el gato con el pescado?',r:['ねこ は たべる','ねこ は たべない','ねこ は ねる'],l:3,si:'Entero.'},
  {q:'¿Qué le pasa después?',r:['もう ねない','もう たべる','もう こない'],l:4,si:'Ni esa noche ni las siguientes.'},
  {q:'¿Qué dice al final?',r:['わたし は もう ねこ じゃない','わたし は ねこ だ','わたし は さかな だ'],l:5,si:'Y nadie se sorprende.'}]},
 {t:'Otra vez el jardín',amb:'grillos',fx:{1:'oye',2:'viene'},s:[['ちいさい']],re:[
  {v:'いく',s:'ねこ',d:'もり',f:6,con:'は',es:'El gato va al bosque, con cortesía'},
  {v:'ふる',s:'あめ',f:6,es:'Llueve, con cortesía'},
  {v:'ある',s:'みみ',d:'木',f:6,es:'El árbol tiene orejas, con cortesía'}],b:[
  {v:'いる',s:'木',d:'にわ',md:{木:{a:'ちいさい'}},es:'En el jardín hay un árbol pequeño',n:0,dice:['Sensei','Ayer no estaba.']},
  {v:'だ',s:'わたし',nb:'ねこ',f:7,con:'は',es:'Yo no soy un gato, con cortesía',n:0,dice:['Sensei','Nadie se lo había preguntado.'],ini:['Con cortesía, el «no» termina en «ません»: じゃありません, たべません.']},
  {v:'だ',s:'わたし',nb:'ねこ',a:'もう',f:7,con:'は',es:'Yo ya no soy un gato, con cortesía',n:0},
  {v:'ある',s:'さかな',f:7,con:'は',es:'No hay pescado, con cortesía',n:0},
  {v:'ある',s:'さかな',d:'もり',f:6,es:'En el bosque hay pescado, con cortesía',n:0,dice:['El arbolito','Más adentro. Siempre un poco más adentro.']},
  {v:'ねる',s:'わたし',f:7,con:'は',es:'Yo no duermo, con cortesía',n:0},
  {v:'くる',s:'ねこ',f:6,md:{ねこ:{a:'ちいさい'}},es:'Viene un gato pequeño, con cortesía',n:0,dice:['Sensei','Otro. También tiene hambre.'],ini:['«くる», con cortesía, es きます.']}],
  pr:['にわ に ちいさい 木 が いる|En el jardín hay un árbol pequeño','木 に みみ が ある|El árbol tiene orejas','ねこ が くる|Viene un gato','—あなた は ねこ？|¿Tú eres un gato?','—わたし は ねこ じゃありません 。木 です|Yo no soy un gato. Soy un árbol','—さかな は ある？|¿Hay pescado?','—もり に さかな が あります|En el bosque hay pescado'],
  qs:[
  {q:'¿Qué hay en el jardín?',r:['ちいさい 木 が いる','おおきい 木 が いる','おおきい さかな が ある'],l:0,si:'Con orejas.'},
  {q:'¿Qué contesta el árbol pequeño?',r:['わたし は 木 です','わたし は ねこ です','わたし は さかな です'],l:4,si:'Lo mismo que contestó el otro.'},
  {q:'¿Adónde manda al otro gato?',r:['もり に さかな が あります','にわ に さかな が あります','さかな は ありません'],l:6,si:'A él también se lo dijeron.'}]}]};
