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
 ex:[{v:'だ',s:'わたし',nb:'ねこ',f:6,con:'は',es:'Yo soy un gato'},{v:'ある',s:'さかな',d:'もり',es:'En el bosque hay pescado'},{v:'だ',s:'これ',nb:'みみ',f:6,con:'は',es:'Esto es una oreja'},{v:'ねる',s:'木',f:1,con:'は',es:'El árbol no duerme'},{v:'いる',s:'ねこ',f:1,con:'は',es:'El gato no está'}],
 base:['木','いる','ある','くる','ねる','もり'],
 fin:[
  {q:'¿Qué hay en el jardín, además del árbol y el gato?',r:['みみ が ある','さかな が ある','あめ が ある'],p:0,l:5,si:'Y las usa.'},
  {q:'Alguien dice que también es un gato. ¿Qué hay alrededor?',r:['木 が いる','ねこ が いる','さかな が ある'],p:1,l:6,si:'Gato, ninguno.'},
  {q:'El gato comió y no duerme. ¿Qué dice que es?',r:['わたし は 木 です','わたし は ねこ です','わたし は さかな です'],p:4,l:6,si:'Ya lo habías oído.'},
  {jp:'ねこ は にわ に いない',r:['El gato no está en el jardín','El gato está en el jardín','El gato no va al jardín'],pi:'Mira el final: いない. ¿Hay alguien o no?',si:'No estaba en el cuento. Y la leíste.'},
  {jp:'それ は ちいさい みみ です',r:['Eso es una oreja pequeña','Esto es una oreja pequeña','Eso es un árbol pequeño'],pi:'«それ» es lo que tiene cerca el otro.',si:'¿De quién será?'}],
 pts:[
 {t:'Alguien en el jardín',
  oye:{en:4,jp:'にわ に ねこ が いる',r:['En el jardín hay un gato', 'En el jardín hay un árbol', 'Viene un gato']},
  amb:{cama:{n:'grillos-noche',v:0.176,ci:0.15,cf:11.01},calla:{2:7.5,5:600},pausa:{3:1,5:0.8}},
  nota:'Lo que vas aprendiendo queda anotado en el diario.',fx:{1:'viene'},s:[['いる'],['にわ'],['ねこ','くる'],['わたし'],,['あなた','だれ'],['みみ','ある']],b:[
  {v:'いる',s:'木',es:'Hay un árbol',n:0,dice:['Sensei','No lo mires tanto. Se da cuenta.'],ini:['En japonés, la acción va al final.','Pega quién, «が» y la acción. Después, «Decir».']},
  {v:'いる',s:'木',d:'にわ',es:'En el jardín hay un árbol',n:0,ini:['El japonés usa partículas. Aquí las llamamos pegamentos.','Van detrás de su palabra: «が» dice quién; «に», dónde.']},
  {v:'くる',s:'ねこ',es:'Viene un gato',n:0,dice:['Neko','Tengo hambre. Es lo único que vine a decir.']},
  {v:'だ',s:'わたし',nb:'木',f:6,con:'は',es:'Yo soy un árbol',n:0,ini:['Para decir qué es algo: la cosa, «は», lo que es y «です» al final.']},
  {v:'だ',s:'わたし',nb:'ねこ',f:6,con:'は',es:'Yo soy un gato',n:0},
  {sal:['あなた','は','だれ'],es:'¿Tú quién eres?',n:0,dice:['Ki','Llevo aquí mucho tiempo. Nadie me lo había preguntado.']},
  {v:'ある',s:'みみ',es:'Hay orejas',n:0,dice:['Sensei','Los árboles no tienen orejas. Baja la voz.']}],
  pr:['にわ に 木 が いる|En el jardín hay un árbol','ねこ が くる|Viene un gato','—あなた は だれ？|¿Tú quién eres?','—わたし は 木 です|Yo soy un árbol','—わたし は ねこ です|Yo soy un gato','木 が いる 。みみ が ある|Hay un árbol. Hay orejas'],
  qs:[
  {q:'¿Quién viene?',r:['ねこ が くる','木 が くる','みみ が くる'],l:1,si:'Con hambre.'},
  {q:'¿Qué contesta el árbol?',r:['わたし は 木 です','わたし は ねこ です','あなた は だれ？'],l:3,si:'Eso dijo.'},
  {q:'Hay algo que no debería estar. ¿Qué es?',r:['みみ が ある','ねこ が いる','木 が いる'],l:5,si:'Oye todo.'}]},
 {t:'En el bosque hay',
  oye:{en:3,jp:'ねこ は にわ に いく',r:['El gato va al jardín', 'El gato va al bosque', 'El gato está en el jardín']},
  amb:{cama:{n:'viento-bosque',v:0.176,ci:0.15,cf:8.15},pausa:{4:1.6},ev:[{l:3,n:'madera-lejos',v:0.19,d:0.3,fin:1},{l:6,n:'madera-lejos',v:0.264,d:0.6,fin:1,r:0.92}]},
  fx:{2:'va'},s:[['さかな'],['もり'],['いく']],re:[
  {v:'だ',s:'あなた',nb:'ねこ',f:6,con:'は',es:'Tú eres un gato'}],b:[
  {sal:['さかな','は','ある'],es:'¿Hay pescado?',n:0},
  {v:'ある',s:'さかな',d:'もり',es:'En el bosque hay pescado',n:0,dice:['Ki','Hay mucho. Ve tranquilo.']},
  {v:'いく',s:'ねこ',d:'もり',con:'は',es:'El gato va al bosque',n:0,dice:['Sensei','Entró sin mirar atrás.']},
  {v:'だ',s:'わたし',nb:'ねこ',f:6,tb:1,con:'も',es:'Yo también soy un gato',n:0,dice:['Neko','¿También? No veo otro gato.'],ini:['«も» es «también». Se pega en el lugar de «は».']},
  {v:'いる',s:'ねこ',f:1,con:'は',es:'El gato no está',n:0,ini:['En japonés, el verbo mismo dice «no»: cambia su final.','Pega «いる», tócalo y elige «No».']}],
  pr:['—さかな は ある？|¿Hay pescado?','—もり に さかな が ある|En el bosque hay pescado','ねこ は もり に いく|El gato va al bosque','木 が いる 。木 が いる 。木 が いる|Hay un árbol. Hay otro. Hay otro','—あなた は だれ？|¿Tú quién eres?','—わたし も ねこ です|Yo también soy un gato','ねこ は いない 。木 が いる|No hay ningún gato. Hay un árbol'],
  qs:[
  {q:'¿Dónde hay pescado?',r:['もり に ある','にわ に ある','木 に ある'],l:1,si:'Eso le dijeron.'},
  {q:'¿Qué contesta alguien en el bosque?',r:['わたし も ねこ です','わたし は 木 です','わたし は さかな です'],l:5,si:'Lo dijo muy cerca.'},
  {q:'¿Qué ve el gato a su alrededor?',r:['木 が いる','ねこ が いる','さかな が ある'],l:6,si:'Entonces, ¿quién habló?'}]},
 {t:'Esto también',
  oye:{en:3,jp:'これ は みみ じゃないです',r:['Esto no es una oreja', 'Esto es una oreja', 'Esto no es un pescado']},
  amb:{cama:{n:'viento-bosque',v:0.12,ci:0.15,cf:8.15},calla:{2:600},pausa:{2:2},ev:[{l:1,n:'mosca',v:0.22,d:0.1,fin:1}]},
  s:[,['これ'],,,['それ','なに']],re:[
  {v:'ある',s:'みみ',d:'にわ',es:'En el jardín hay orejas'}],b:[
  {v:'いる',s:'ねこ',d:'もり',con:'は',es:'El gato está en el bosque',n:0,dice:['Sensei','Ahí no entra la luz. La voz, sí.']},
  {v:'だ',s:'これ',nb:'さかな',f:6,con:'は',es:'Esto es un pescado',n:0,dice:['Neko','Se movió.']},
  {v:'だ',s:'これ',nb:'さかな',f:7,con:'は',es:'Esto no es un pescado',n:0},
  {v:'だ',s:'これ',nb:'みみ',f:6,tb:1,con:'も',es:'Esto también es una oreja',n:0},
  {sal:['それ','は','なに'],es:'¿Qué es eso?',n:0},
  {v:'だ',s:'それ',nb:'みみ',f:6,con:'は',es:'Eso es una oreja',n:0}],
  pr:['ねこ は もり に いる|El gato está en el bosque','—これ は さかな？|¿Esto es un pescado?','—さかな じゃないです 。みみ です|No es un pescado. Es una oreja','—それ は なに？|¿Qué es eso?','—これ も みみ です 。これ も みみ です|Esto también es una oreja. Esto también'],
  qs:[
  {q:'¿Dónde está el gato?',r:['もり に いる','にわ に いる','木 に いる'],l:0,si:'Y ya no se ve la salida.'},
  {q:'El gato cree que encontró un pescado. ¿Qué es?',r:['みみ です','さかな です','木 です'],l:2,si:'Y no una sola.'}]},
 {t:'El árbol no duerme',
  oye:{en:3,jp:'もり に あめ が ふる',r:['En el bosque llueve','En el jardín llueve','En el bosque hay un árbol']},
  amb:{cama:{n:'lluvia-bosque',v:0.174,ci:0.15,cf:9.55},pausa:{4:3.2},ev:[{l:3,n:'aliento-dormido',v:0.24,d:0.2,fin:1,r:0.9}]},
  fx:{4:'arbol'},s:[['あめ','ふる'],['ねる']],re:[
  {v:'だ',s:'それ',nb:'さかな',f:6,con:'は',es:'Eso es un pescado'}],b:[
  {v:'ふる',s:'あめ',es:'Llueve',n:0,dice:['Sensei','Con la lluvia no se oyen los pasos.']},
  {v:'ねる',s:'ねこ',con:'は',es:'El gato duerme',n:0},
  {v:'ねる',s:'木',f:1,con:'は',es:'El árbol no duerme',n:0,dice:['Ki','Alguien tiene que quedarse mirando.']},
  {sal:['あなた','は','ねる'],es:'¿Tú vas a dormir?',n:0},
  {v:'ねる',s:'わたし',f:1,con:'は',es:'Yo no duermo',n:0},
  {v:'くる',s:'木',con:'が',es:'Viene un árbol',n:0}],
  pr:['あめ が ふる|Llueve','—あなた は ねる？|¿Tú vas a dormir?','—わたし は ねない|Yo no duermo','ねこ は ねる|El gato duerme','木 が くる|Viene un árbol'],
  qs:[
  {q:'¿Qué hace el gato?',r:['ねこ は ねる','ねこ は ねない','ねこ は いない'],l:3,si:'Es el único.'},
  {q:'¿Quién viene mientras el gato duerme?',r:['木 が くる','ねこ が くる','さかな が くる'],l:4,si:'Despacio, para no despertarlo.'}]},
 {t:'Muy amable',
  oye:{en:4,jp:'ねこ は たべない',r:['El gato no come', 'El gato come', 'El árbol no come']},
  amb:{cama:{n:'viento-bosque',v:0.12,ci:0.15,cf:8.15},calla:{4:600},pausa:{6:0.8},ev:[{l:6,n:'madera-cerca',v:0.26,d:0.5,fin:1,r:0.8}]},
  s:[,,['たべる']],re:[
  {v:'だ',s:'わたし',nb:'木',f:6,tb:1,con:'も',es:'Yo también soy un árbol'}],b:[
  {sal:['これ','は','なに'],es:'¿Qué es esto?',n:0,dice:['Neko','¿Es para mí?']},
  {v:'だ',s:'これ',nb:'さかな',f:6,con:'は',es:'Esto es un pescado',n:0,dice:['Sensei','Qué amable. No dijo quién es.']},
  {v:'たべる',s:'ねこ',con:'は',es:'El gato come',n:0},
  {v:'たべる',s:'木',f:1,con:'は',es:'El árbol no come',n:0,dice:['Sensei','Pero se queda a mirar.']},
  {v:'ねる',s:'ねこ',f:1,con:'は',es:'El gato no duerme',n:0},
  {v:'だ',s:'わたし',nb:'ねこ',f:7,con:'は',es:'Yo no soy un gato',n:0,dice:['Sensei','Es lo primero que dijo al llegar. Al revés.']}],
  pr:['さかな が ある|Hay un pescado','—これ は なに？|¿Qué es esto?','—さかな です|Es un pescado','ねこ は たべる|El gato come','ねこ は ねない|El gato no duerme','—あなた は ねこ？|¿Tú eres un gato?','—ねこ じゃないです 。わたし は 木 です|No soy un gato. Soy un árbol'],
  qs:[
  {q:'¿Qué hace el gato con el pescado?',r:['ねこ は たべる','ねこ は たべない','ねこ は ねる'],l:3,si:'Entero.'},
  {q:'¿Qué le pasa después?',r:['ねこ は ねない','ねこ は ねる','ねこ は いない'],l:4,si:'Ni esa noche ni las siguientes.'},
  {q:'¿Qué contestan al final?',r:['ねこ じゃないです','わたし は ねこ です','わたし は さかな です'],l:6,si:'Y es verdad.'}]},
 {t:'Otra vez el jardín',
  oye:{en:3,jp:'これ は ちいさい さかな です',r:['Esto es un pescado pequeño','Eso es un pescado pequeño','Esto es un árbol pequeño']},
  amb:{cama:{n:'grillos-noche',v:0.176,ci:0.15,cf:11.01,r:0.9},calla:{2:600},pausa:{3:1}},
  fx:{1:'viene'},s:[['ちいさい']],re:[
  {sal:['それ','は','なに'],es:'¿Qué es eso?'}],b:[
  {v:'いる',s:'木',d:'にわ',md:{木:{a:'ちいさい'}},es:'En el jardín hay un árbol pequeño',n:0,dice:['Sensei','Ayer no estaba.']},
  {v:'だ',s:'それ',nb:'木',f:6,con:'は',md:{木:{a:'ちいさい'}},es:'Eso es un árbol pequeño',n:0},
  {v:'くる',s:'ねこ',md:{ねこ:{a:'ちいさい'}},es:'Viene un gato pequeño',n:0,dice:['Sensei','Otro. También tiene hambre.']},
  {v:'ある',s:'さかな',md:{さかな:{a:'ちいさい'}},es:'Hay un pescado pequeño',n:0}],
  pr:['にわ に ちいさい 木 が いる 。みみ が ある|En el jardín hay un árbol pequeño. Hay orejas','ねこ が くる|Viene un gato','—あなた は だれ？|¿Tú quién eres?','—わたし は 木 です|Yo soy un árbol','—さかな は ある？|¿Hay pescado?','—もり に さかな が ある|En el bosque hay pescado'],
  qs:[
  {q:'¿Qué hay en el jardín?',r:['ちいさい 木 が いる','ちいさい さかな が ある','ちいさい ねこ が いる'],l:0,si:'Con orejas.'},
  {q:'¿Qué contesta el árbol pequeño?',r:['わたし は 木 です','わたし は ねこ です','わたし は さかな です'],l:3,si:'Lo mismo que contestó el otro.'},
  {q:'¿Adónde manda al otro gato?',r:['もり に さかな が ある','にわ に さかな が ある','木 に さかな が ある'],l:5,si:'Lo mismo oyó el primer gato.'}]}]};
