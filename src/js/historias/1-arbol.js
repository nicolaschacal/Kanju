// ================= El cuento: un hilo que ordena el muro =================
// n: frases libres antes de este momento (2 si falta) · dice: [quién, texto] al terminar
const CUENTOS={};let CU,NP,PARA,EXAMEN;
CUENTOS.arbol={t:'El árbol que no quería estar solo',k:'木',muro:1,
 llega:['Llegaste. Soy Sensei, maestro de los kanju.','Un kanju es algo que un día abrió los ojos. Un árbol, un paraguas, un plato. Están en todas partes.','Cada uno vive de su nombre. Pero los nombres se están borrando, y un kanju sin nombre se apaga.','Son muchos, y yo solo no alcanzo. Aprende sus palabras: con ellas, despiertan.','Este se apaga ahora mismo. Se llama 木, árbol. Escríbelo.'],
 trazos:['Ya tiene línea.','Volvió, pero sin color.','Falta un trazo.',''],tierra:'#93BE42',kgc:'#C46A00',apag:['#E2B03A','#D3A02C'],
 kg:m=>m>=6?'森':m>=5?'林':'木',
 fig:(f,m)=>{if(m>=6)pone(f,'Y3',0,34,88,48);else if(m>=5)pone(f,'Y2',2,34,82,44);else pone(f,'Y1',4,34,76,44);if(S.aw.includes('ねこ'))pone(f,'CAT',62,36,33,15,4);if(S.aw.includes('あめ')&&m<5)pone(f,'AME',52,68,44,22)},
 mini:m=>m>=6?'Y3':m>=5?'Y2':'Y1',
 pw:['き','ねこ','あめ','にわ','はやし','もり'],sk:['#FFE08A','#F59A6C','#8FC0D6','#FFE08A','#CFE38A','#A9D3C0'],
 ar:[[['Y1',12,8,76,80]],[['CAT',13,8,74,72]],[['AME',38,32,58,64],['Y1',2,5,50,56]],[['NIWA',9,8,82,80]],[['Y2',9,6,82,84]],[['Y3',5,6,90,86]]],
 para:[[],['ひとりで','いつも','もう'],['でも'],[],[],[]],
 ex:[{v:'たべる',s:'ねこ',o:'さかな'},{v:'のむ',s:'木',o:'みず',md:{木:{a:'ちいさい'}}},{v:'いる',s:'ねこ',d:'にわ'},{v:'ふる',s:'あめ',f:1},{v:'くる',s:'ねこ',f:1}],
 base:['木','ある','いる','くる','ねる','はやし','もり'],
 fin:[
  {q:'Cuando para la lluvia, ¿duerme el árbol?',r:['木 は ねない','木 は もう ねる','木 は いつも ねる'],p:2,l:5,si:'Alguien más bebía.'},
  {q:'¿Cómo es después el árbol pequeño?',r:['もう おおきい','いつも ちいさい','もう いない'],p:4,l:4,si:'Creció porque lo miraban.'},
  {q:'¿Qué hace el gato al final?',r:['ねこ は ねる','ねこ は もう いく','ねこ は さかな を たべる'],p:5,l:4,si:'Con un ojo abierto.'},
  {jp:'ねこ は にわ に いかない',r:['El gato no va al jardín','El gato va al jardín','El gato no está en el jardín'],pi:'Mira el final: ahí está el «no».',si:'No estaba en el cuento. Y la leíste.'},
  {jp:'ちいさい ねこ は 、いつも さかな を たべる',r:['El gato pequeño siempre come pescado','El gato siempre come un pescado pequeño','El gato pequeño ya no come pescado'],pi:'¿Delante de quién va «ちいさい»?',si:'Otro gato. Uno que no conoces.'}],
 pts:[
 {t:'Alguien despierta',s:[['いる'],['みず','ある'],['ねる']],nota:'Los corchetes 「 」 son como las comillas: dentro va lo que alguien dice.',b:[
  {v:'いる',s:'木',dice:['Ki','Hay un árbol. Ese soy yo. …¿Y no hay nadie más?'],es:'Hay un árbol',n:0,ini:['Toca las piezas en orden: primero quién, después «が» y al final qué pasa. Luego, «Decir».']},
  {v:'ある',s:'みず',dice:['Ki','Agua. El agua no conversa. Ya probé.'],es:'Hay agua',n:0},
  {v:'ねる',s:'木',dice:['Sensei','Duerme con el ojo a medio cerrar. No le gusta estar solo.'],es:'El árbol duerme',n:0}],
  pr:['木 が いる|Hay un árbol','みず が ある|Hay agua','「いる？」|«¿Hay alguien?»','木 が ねる|El árbol duerme'],
  qs:[
  {q:'¿Qué cosa hay?',r:['みず が ある','木 が いる','木 が ねる'],l:1,si:'Una cosa no te mira.'},
  {q:'¿Qué pregunta alguien?',r:['「いる？」','「ある？」','「ねる？」'],l:2,si:'Nadie contesta. Todavía.'}]},
 {t:'Viene un gato',s:[['ねこ','くる','さかな'],,['たべる','いく']],re:[
  {v:'いる',s:'木',a:'ひとりで',es:'El árbol está solo',ini:['Las tiras de papel no son kanju: dicen cómo pasa algo. «ひとりで» es «solo». «いつも» es «siempre».','Van antes de la acción y sin pegamento: ひとりで ねる, dormir solo.']},
  {v:'ねる',s:'木',a:'いつも',es:'El árbol siempre duerme'},
  {v:'ねる',s:'木',a:'ひとりで',es:'El árbol duerme solo'}],b:[
  {v:'くる',s:'ねこ',dice:['Ki','Un gato. Justo lo que no pedí. …¿Se queda?'],es:'El gato viene',n:0},
  {v:'ある',s:'さかな',dice:['Sensei','El pescado va con «ある»: ya es cena. Una silla, una piedra y él, todos «ある». Ninguno te mira.'],es:'Hay un pescado',n:0},
  {v:'たべる',s:'ねこ',o:'さかな',dice:['Sensei','Come rápido. Come mirando para atrás.'],es:'El gato se come el pescado',n:1},
  {v:'いく',s:'ねこ',a:'もう',con:'は',es:'El gato ya se va',dice:['Neko','No es por ti, árbol. Es por lo que tienes detrás.'],n:0,ini:['«は» dice de quién hablamos. Se lee «wa».','«もう» es «ya».']}],
  pr:['ねこ が くる|Viene un gato','ねこ は さかな を たべる|El gato se come un pescado','ねこ は いく|El gato se va','「もう いく？」|«¿Ya te vas?»','木 は 、いつも ひとりで いる|El árbol siempre está solo'],
  qs:[
  {q:'¿Quién come?',r:['ねこ が たべる','木 が たべる','さかな が たべる'],l:1,si:'No quedaron ni las espinas.'},
  {q:'¿Qué hace el gato después de comer?',r:['ねこ は いく','ねこ は ねる','ねこ は いつも いる'],l:2,si:'Sin mirar atrás.'},
  {q:'¿Qué pasa con el árbol al final?',r:['木 は いつも ひとりで いる','木 は もう ねる','木 は もう いく'],l:4,si:'Ya conoce esa parte.'}]},
 {t:'No para de llover',s:[['あめ','ふる'],['みず','のむ']],re:[
  {v:'たべる',s:'ねこ',o:'さかな',a:'いつも',con:'は',es:'El gato siempre come pescado'},
  {v:'ねる',s:'ねこ',a:'もう',con:'は',es:'El gato ya se va a dormir'},
  {v:'ねる',s:'木',a:'いつも',con:'は',ab:'でも',es:'Pero el árbol siempre duerme',ini:['«でも» es «pero». Se usa para objetar.']}],b:[
  {v:'ふる',s:'あめ',dice:['Sensei','Con la lluvia no se oye si alguien viene. Tampoco si alguien se va.'],es:'Llueve',n:0},
  {v:'のむ',s:'木',o:'みず',dice:['Ki','Qué rico. Bueno, ya. Ya está. …¿Alguien más está bebiendo? Se oyen dos.'],es:'El árbol bebe agua',n:0},
  {v:'くる',s:'ねこ',f:1,ini:['Hoy aprendes a decir que no. En japonés, el «no» no va suelto: va pegado al final.','Pon la acción y toca su terminación. る es que pasa. ない es que no pasa.','Ojo con «くる»: para decir que no, se vuelve こない. Es así de caprichoso.'],dice:['Ki','No lo estoy esperando. Miro el camino porque me gusta el camino.'],es:'El gato no viene',n:1},
  {v:'ふる',s:'あめ',f:1,dice:['Sensei','Paró. Y ahora, en el silencio, se oye beber. Ki ya terminó hace rato.'],es:'No llueve',n:0}],
  pr:['あめ が ふる|Llueve','木 は みず を のむ|El árbol bebe agua','でも 、ねこ は こない|Pero el gato no viene','「ねこ？」|«¿Gato?»','あめ は 、もう ふらない|Ya no llueve','でも 、木 は ねない|Pero el árbol no duerme'],
  qs:[
  {q:'¿Qué hace el árbol mientras llueve?',r:['みず を のむ','さかな を たべる','ひとりで ねる'],l:1,si:'Despacio. Como quien espera.'},
  {q:'¿Viene el gato?',r:['ねこ は こない','ねこ は くる','ねこ は もう いる'],l:2,si:'El camino sigue vacío.'},
  {q:'¿Sigue lloviendo?',r:['あめ は もう ふらない','あめ は ふる','あめ は いつも ふる'],l:4,si:'Ahora se oye todo.'}]},
 {t:'El jardín de al lado',s:[['にわ'],,['ちいさい']],re:[
  {v:'のむ',s:'ねこ',o:'みず',a:'もう',f:1,con:'は',es:'El gato ya no bebe agua',ini:['Con un «no», «もう» es «ya no»: もう こない, ya no viene.']},
  {v:'ふる',s:'あめ',a:'いつも',ab:'でも',con:'は',es:'Pero siempre llueve'},
  {v:'たべる',s:'木',o:'さかな',f:1,con:'は',es:'El árbol no come pescado'}],b:[
  {v:'いく',s:'木',d:'にわ',dice:['Sensei','Un árbol que camina, de noche. No mires los pies. No tiene.'],es:'El árbol va al jardín',n:0},
  {v:'いる',s:'ねこ',d:'にわ',dice:['Ki','¿ESTABAS AL LADO? ¿TODO ESTE TIEMPO? …¿Qué miras?'],es:'El gato está en el jardín',n:0},
  {v:'いる',s:'木',d:'にわ',md:{木:{a:'ちいさい'}},dice:['Neko','Eso miro. Ayer no estaba.'],es:'Hay un árbol pequeño en el jardín',n:1},
  {v:'ふる',s:'あめ',d:'にわ',dice:['Sensei','¿Viste eso? Abrió un ojo. Lo juro por mis plumas. Y lo cerró cuando lo miré.'],es:'Llueve en el jardín',n:0}],
  pr:['木 は にわ に いく|El árbol va al jardín','にわ に ねこ が いる|En el jardín está el gato','ねこ は 、さかな を たべない|El gato no come pescado','にわ に 、ちいさい 木 が いる|En el jardín hay un árbol pequeño','あめ が ふる|Llueve','ちいさい 木 は みず を のむ|El árbol pequeño bebe agua'],
  qs:[
  {q:'¿Qué hace el gato en el jardín?',r:['さかな を たべない','みず を のむ','さかな を たべる'],l:2,si:'Un gato sin hambre está mirando algo.'},
  {q:'Además del gato, ¿qué hay en el jardín?',r:['ちいさい 木 が いる','ちいさい さかな が いる','ちいさい ねこ が いる'],l:3,si:'Ayer no estaba.'},
  {q:'¿Qué hace el árbol pequeño?',r:['みず を のむ','さかな を たべる','もう ねる'],l:5,si:'Nadie le trajo agua.'}]},
 {t:'Otro árbol',s:[,['おおきい']],re:[
  {v:'いる',s:'ねこ',d:'にわ',a:'もう',f:1,con:'は',es:'El gato ya no está en el jardín'},
  {v:'のむ',s:'ねこ',o:'みず',md:{ねこ:{a:'ちいさい'}},es:'Un gato pequeño bebe agua'},
  {v:'ちいさい',s:'さかな',con:'は',ab:'でも',es:'Pero el pescado es pequeño',ini:['La misma tira también puede ir al final: ねこは ちいさい, el gato es pequeño. Ahí no hace falta ninguna acción.']}],b:[
  {v:'ある',s:'みず',d:'にわ',dice:['El arbolito','…¿Hola?'],es:'Hay agua en el jardín',n:0},
  {v:'だ',s:'木',nb:'ひとり',con:'は',md:{木:{a:'ちいさい'}},es:'El árbol pequeño está solo',dice:['Ki','Eras tú el que bebía anoche. …¿Solo? Yo no te pregunté nada. Yo también.'],n:0,ini:['Para decir qué es alguien, o que está solo, la palabra va al final con «だ»: ひとり だ.']},
  {v:'おおきい',s:'木',con:'は',dice:['El arbolito','Crecí. Es que me estabas mirando. Nunca me había mirado nadie.'],es:'El árbol es grande',n:1},
  {fus:['木','木','はやし'],n:1,pide:'Pega un árbol sobre el otro',tx:'',dice:['Hayashi','Ahora somos dos. Yo estoy de acuerdo. El otro no.']}],
  pr:['にわ に ちいさい 木 が いる|En el jardín hay un árbol pequeño','ちいさい 木 は 、いつも ひとり だ|El árbol pequeño siempre está solo','「ひとり？」|«¿Solo?»','木 は いかない|El árbol no se va','ちいさい 木 は 、もう おおきい|El árbol pequeño ya es grande','にわ に はやし が ある|En el jardín hay una arboleda'],
  qs:[
  {q:'¿Cómo está siempre el árbol pequeño?',r:['いつも ひとり だ','いつも おおきい','いつも ねる'],l:1,si:'Lo dijo sin que le preguntaran.'},
  {q:'¿Se va el otro árbol?',r:['木 は いかない','木 は もう いく','木 は もう いない'],l:3,si:'Esta vez alguien se queda.'},
  {q:'¿Qué hay al final en el jardín?',r:['はやし が ある','さかな が ある','ねこ が いる'],l:5,si:'Eran dos. Creo.'}]},
 {t:'El bosque',re:[
  {v:'おおきい',s:'さかな',con:'は',f:1,es:'El pescado no es grande',ini:['Las cualidades también dicen que no: «おおきい» suelta la い y se pone おおきくない. Toca su terminación.']},
  {v:'たべる',s:'ねこ',o:'さかな',con:'は',md:{さかな:{a:'おおきい'}},es:'El gato se come un pescado grande'},
  {v:'のむ',s:'木',o:'みず',a:'いつも',con:'は',es:'El árbol siempre bebe agua'}],b:[
  {v:'ちいさい',s:'木',f:1,con:'は',dice:['Sensei','Tengo cien años y ningún anteojo. Pero eso lo vi: creció mientras yo parpadeaba.'],es:'El árbol no es pequeño',n:0,ini:['Desde aquí yo lo veo chiquito. ¿No?']},
  {v:'だ',s:'はやし',nb:'ひとり',f:1,con:'は',es:'La arboleda no está sola',dice:['Sensei','Brotó uno más. Con este van tres. Yo no planté ninguno.'],n:0,ini:['El «no» de «だ» es «じゃない»: ひとり じゃない.']},
  {fus:['はやし','木','もり'],n:1,pide:'Pega el árbol sobre la arboleda',tx:'',dice:['Mori','Hablamos los tres a la vez. De noche, más bajito.']},
  {v:'いる',s:'ねこ',d:'もり',con:'は',dice:['Neko','Me quedo. Ya sé qué había detrás. Era otro que no quería estar solo.'],es:'El gato está en el bosque',n:0}],
  pr:['はやし は 、もう もり だ|La arboleda ya es un bosque','もり に ねこ が いる|En el bosque está el gato','あめ が ふる 。でも 、ねこ は いかない|Llueve. Pero el gato no se va','木 は 、もう ひとり じゃない|El árbol ya no está solo','ねこ は ねる|El gato duerme','もり に 、ちいさい 木 が いる|En el bosque hay un árbol pequeño'],
  qs:[
  {q:'Llueve. ¿Qué hace el gato?',r:['ねこ は いかない','ねこ は もう いく','ねこ は みず を のむ'],l:2,si:'Se moja, pero se queda.'},
  {q:'¿Cómo está ahora el árbol?',r:['もう ひとり じゃない','いつも ひとり だ','もう いない'],l:3,si:'Son tres. Por ahora.'},
  {q:'Además del gato, ¿qué hay en el bosque?',r:['ちいさい 木 が いる','ちいさい はやし が ある','おおきい さかな が ある'],l:5,si:'Todavía no crece.'}]}]};
