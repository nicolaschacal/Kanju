// ================= El cuento: un hilo que ordena el muro =================
// n: frases libres antes de este momento (2 si falta) · dice: [quién, texto] al terminar
const CUENTOS={};let CU,NP,PARA,EXAMEN;
CUENTOS.arbol={t:'El árbol que no quería estar solo',k:'木',tierra:'#93BE42',kgc:'#C46A00',apag:['#E2B03A','#D3A02C'],
 kg:m=>m>=6?'森':m>=5?'林':'木',
 fig:(f,m)=>{if(m>=6)pone(f,'Y3',0,34,88,48);else if(m>=5)pone(f,'Y2',2,34,82,44);else pone(f,'Y1',4,34,76,44);if(S.aw.includes('ねこ'))pone(f,'CAT',62,36,33,15,4);if(S.aw.includes('あめ')&&m<5)pone(f,'AME',52,68,44,22)},
 mini:m=>m>=6?'Y3':m>=5?'Y2':'Y1',
 pw:['き','ねこ','あめ','にわ','はやし','もり'],sk:['#FFE08A','#F59A6C','#8FC0D6','#FFE08A','#CFE38A','#A9D3C0'],
 ar:[[['Y1',12,8,76,80]],[['CAT',13,8,74,72]],[['AME',38,32,58,64],['Y1',2,5,50,56]],[['NIWA',9,8,82,80]],[['Y2',9,6,82,84]],[['Y3',5,6,90,86]]],
 para:[['ひとり','いつも'],['でも','もう','また'],[],[],[],[]],
 ex:[{v:'たべる',s:'ねこ',o:'さかな'},{v:'のむ',s:'木',o:'みず',md:{木:{a:'ちいさい'}}},{v:'いる',s:'ねこ',d:'にわ'},{v:'ふる',s:'あめ',f:1},{v:'くる',s:'ねこ',f:1}],
 base:['木','ある','いる','くる','ねる','はやし','もり'],
 pts:[
 {t:'Alguien despierta',
  pr:['木 が ある|Hay un árbol','木 が いる|Hay un árbol, y es alguien','木 は 、いつも ひとり だ|El árbol siempre está solo','木 は ねる|El árbol duerme']},
 {t:'Viene un gato',s:[['ねこ','くる','さかな'],,['たべる','いく']],b:[
  {v:'くる',s:'ねこ',dice:['Ki','Un gato. Justo lo que no pedí. …¿Se queda?'],es:'El gato viene',n:0},
  {v:'ある',s:'さかな',dice:['Sensei','El pescado va con «ある»: ya es cena. Una silla, una piedra y él, todos «ある». Ninguno te mira.'],es:'Hay un pescado',n:0},
  {v:'たべる',s:'ねこ',o:'さかな',dice:['Sensei','Come rápido. Come mirando para atrás.'],es:'El gato se come el pescado',n:1},
  {v:'いく',s:'ねこ',dice:['Neko','No es por ti, árbol. Es por lo que tienes detrás.'],es:'El gato se va',n:0}],
  pr:['ねこ が くる|Viene un gato','ねこ は さかな を たべる|El gato se come un pescado','でも 、ねこ は いく|Pero el gato se va','「もう いく？」|«¿Ya te vas?»','木 は 、また ひとり だ|El árbol está solo otra vez']},
 {t:'No para de llover',s:[['あめ','ふる'],['みず','のむ']],b:[
  {v:'ふる',s:'あめ',dice:['Sensei','Con la lluvia no se oye si alguien viene. Tampoco si alguien se va.'],es:'Llueve',n:0},
  {v:'のむ',s:'木',o:'みず',dice:['Ki','Qué rico. Bueno, ya. Ya está. …¿Alguien más está bebiendo? Se oyen dos.'],es:'El árbol bebe agua',n:0},
  {v:'くる',s:'ねこ',f:1,ini:['Hoy aprendes a decir que no. En japonés, el «no» no va suelto: va pegado al final.','Pon la acción y toca su terminación. る es que pasa. ない es que no pasa.','Ojo con «くる»: para decir que no, se vuelve こない. Es así de caprichoso.'],dice:['Ki','No lo estoy esperando. Miro el camino porque me gusta el camino.'],es:'El gato no viene',n:1},
  {v:'ふる',s:'あめ',f:1,dice:['Sensei','Paró. Y ahora, en el silencio, se oye beber. Ki ya terminó hace rato.'],es:'No llueve',n:0}],
  pr:['あめ が ふる|Llueve','木 は みず を のむ|El árbol bebe agua','でも 、ねこ は こない|Pero el gato no viene','「ねこ？」|«¿Gato?»','あめ は 、もう ふらない|Ya no llueve','でも 、木 は ねない|Pero el árbol no duerme']},
 {t:'El jardín de al lado',s:[['にわ'],,['ちいさい']],b:[
  {v:'いく',s:'木',d:'にわ',dice:['Sensei','Un árbol que camina, de noche. No mires los pies. No tiene.'],es:'El árbol va al jardín',n:0},
  {v:'いる',s:'ねこ',d:'にわ',dice:['Ki','¿ESTABAS AL LADO? ¿TODO ESTE TIEMPO? …¿Qué miras?'],es:'El gato está en el jardín',n:0},
  {v:'ある',s:'木',d:'にわ',md:{木:{a:'ちいさい'}},dice:['Neko','Eso miro. Ayer no estaba.'],es:'Hay un árbol pequeño en el jardín',n:1},
  {v:'ふる',s:'あめ',d:'にわ',dice:['Sensei','¿Viste eso? Abrió un ojo. Lo juro por mis plumas. Y lo cerró cuando lo miré.'],es:'Llueve en el jardín',n:0}],
  pr:['木 は にわ に いく|El árbol va al jardín','にわ に ねこ が いる|En el jardín está el gato','ねこ は 、さかな を たべない|El gato no come pescado','にわ に 、ちいさい 木 が ある|En el jardín hay un árbol pequeño','あめ が ふる|Llueve','ちいさい 木 は みず を のむ|El árbol pequeño bebe agua']},
 {t:'Otro árbol',s:[,['おおきい']],b:[
  {v:'いる',s:'木',d:'にわ',md:{木:{a:'ちいさい'}},ini:['Ayer dijiste «ある»: era un árbol como cualquiera. Hoy abrió un ojo, y no lo cerró.','¿Te acuerdas de cómo se dice que hay alguien, y no algo?'],dice:['El arbolito','…¿Hola?'],es:'En el jardín está el árbol pequeño',n:0},
  {v:'のむ',s:'木',o:'みず',con:'は',md:{木:{a:'ちいさい'}},dice:['Ki','Eras tú. Lo de anoche. …Bebes haciendo mucho ruido, ¿sabes?'],es:'El árbol pequeño bebe agua',n:0},
  {v:'おおきい',s:'木',con:'は',dice:['El arbolito','Crecí. Es que me estabas mirando. Nunca me había mirado nadie.'],es:'El árbol es grande',n:1},
  {fus:['木','木','はやし'],n:1,pide:'Pega un árbol sobre el otro',tx:'',dice:['Hayashi','Ahora somos dos. Yo estoy de acuerdo. El otro no.']}],
  pr:['にわ に ちいさい 木 が いる|En el jardín hay un árbol pequeño, y es alguien','ちいさい 木 は 、いつも ひとり だ|El árbol pequeño siempre está solo','「ひとり？」|«¿Solo?»','木 は いかない|El árbol no se va','ちいさい 木 は 、もう おおきい|El árbol pequeño ya es grande','にわ に はやし が ある|En el jardín hay una arboleda']},
 {t:'El bosque',b:[
  {v:'ちいさい',s:'木',f:1,con:'は',ini:['Desde aquí yo lo veo chiquito. ¿No? Los adjetivos también saben decir que no.','«ちいさい» suelta la い y se pone くない. Toca su terminación.'],dice:['Sensei','Tengo cien años y ningún anteojo. Pero eso lo vi: creció mientras yo parpadeaba.'],es:'El árbol no es pequeño',n:0},
  {v:'ふる',s:'あめ',d:'はやし',dice:['Sensei','Brotó uno más. Con este van tres. Yo no planté ninguno.'],es:'Llueve en la arboleda',n:0},
  {fus:['はやし','木','もり'],n:1,pide:'Pega el árbol sobre la arboleda',tx:'',dice:['Mori','Hablamos los tres a la vez. De noche, más bajito.']},
  {v:'いる',s:'ねこ',d:'もり',con:'は',dice:['Neko','Me quedo. Ya sé qué había detrás. Era otro que no quería estar solo.'],es:'El gato está en el bosque',n:0}],
  pr:['はやし は 、もう もり だ|La arboleda ya es un bosque','もり に ねこ が いる|En el bosque está el gato','あめ が ふる 。でも 、ねこ は いかない|Llueve. Pero el gato no se va','木 は 、もう ひとり じゃない|El árbol ya no está solo','ねこ は ねる|El gato duerme','もり に 、また ちいさい 木 が ある|En el bosque hay otra vez un árbol pequeño']}]};
