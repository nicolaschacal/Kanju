// ================= El cuento: un hilo que ordena el muro =================
// n: frases libres antes de este momento (2 si falta) · dice: [quién, texto] al terminar
const CUENTOS={};let CU,NP,PARA,EXAMEN;
CUENTOS.arbol={t:'El árbol que no quería estar solo',k:'木',tierra:'#93BE42',kgc:'#C46A00',apag:['#E2B03A','#D3A02C'],
 kg:m=>m>=6?'森':m>=5?'林':'木',
 fig:(f,m)=>{if(m>=6)pone(f,'Y3',0,30,90,50);else if(m>=5)pone(f,'Y2',3,31,82,46);else pone(f,'Y1',4,32,76,46);if(S.aw.includes('ねこ'))pone(f,'CAT',61,29,34,15,4);if(S.aw.includes('あめ')&&m<5)pone(f,'AME',52,68,44,22)},
 mini:m=>m>=6?'Y3':m>=5?'Y2':'Y1',
 pw:['き','ねこ','あめ','にわ','はやし','もり'],sk:['#FFE08A','#F59A6C','#8FC0D6','#FFE08A','#CFE38A','#A9D3C0'],
 ar:[[['Y1',12,8,76,80]],[['CAT',13,8,74,72]],[['AME',38,32,58,64],['Y1',2,5,50,56]],[['NIWA',9,8,82,80]],[['Y2',9,6,82,84]],[['Y3',5,6,90,86]]],
 para:[['ひとり','いつも'],['でも','もう','また'],[],[],[],[]],// palabras que solo se leen: llegan con su párrafo
 ex:[{v:'たべる',s:'ねこ',o:'さかな'},{v:'のむ',s:'木',o:'みず',md:{木:{a:'ちいさい'}}},{v:'いる',s:'ねこ',d:'にわ'},{v:'ふる',s:'あめ',f:1},{v:'くる',s:'ねこ',f:1}],
 base:['木','ある','いる','くる','ねる','はやし','もり'],
 pts:[
 {t:'Alguien despierta',pr:['木 が いる|Hay un árbol','木 は 、いつも ひとり だ|El árbol siempre está solo']},
 {t:'Viene un gato',s:[['ねこ','さかな'],,['たべる','いく']],b:[
  {v:'くる',s:'ねこ',n:0,dice:['Ki','Un gato. Justo lo que no pedí. ¿Se queda?']},
  {v:'ある',s:'さかな',dice:['Fude','El pescado va con «ある»: ya es cena. Una silla, una piedra y él, todos «ある».']},
  {v:'たべる',s:'ねこ',o:'さかな'},
  {v:'いく',s:'ねこ',dice:['Ki','No, si yo estaba bien solo. Perfectamente. No estoy mirando el camino.']}],
  pr:['ねこ が くる|Viene un gato','さかな を たべる|Se come un pescado','でも 、もう いく|Pero ya se va','木 は 、また ひとり だ|El árbol está solo otra vez']},
 {t:'No para de llover',s:[['あめ','ふる'],['みず','のむ']],b:[
  {v:'ふる',s:'あめ',n:1},
  {v:'のむ',s:'木',o:'みず',dice:['Ki','Qué rico. Bueno, ya. Ya está. Gracias. ¡YA ESTÁ!']},
  {v:'くる',s:'ねこ',f:1,ini:['Hoy aprendes a decir que no. En japonés, el «no» no va suelto: va pegado al final.','Pon la acción y toca su terminación. る es que pasa. ない es que no pasa.','Ojo con «くる»: para decir que no, se vuelve こない. Es así de caprichoso.'],dice:['Ki','No lo estoy esperando. Miro el camino porque me gusta el camino.']},
  {v:'ふる',s:'あめ',f:1,dice:['Ame, la lluvia','Vengo, los riego, y así me pagan. Muy bonito.']}],
  pr:['あめ が ふる|Llueve','木 は みず を のむ|El árbol bebe agua','でも 、ねこ は こない|Pero el gato no viene']},
 {t:'El jardín de al lado',s:[['にわ'],,['ちいさい']],b:[
  {v:'いく',s:'木',d:'にわ',n:1,dice:['Fude','Un árbol que camina. A mí ya no me sorprende nada.']},
  {v:'いる',s:'ねこ',d:'にわ',dice:['Ki','¿ESTABA AL LADO? ¿TODO ESTE TIEMPO?']},
  {v:'ある',s:'木',d:'にわ',md:{木:{a:'ちいさい'}}},
  {v:'ふる',s:'あめ',d:'にわ',dice:['Fude','¿Viste eso? El arbolito abrió un ojo. Lo juro por mis tres pelos.']}],
  pr:['木 は にわ に いく|El árbol va al jardín','にわ に ねこ が いる|En el jardín está el gato','ちいさい 木 が ある|Hay un árbol pequeño','あめ が ふる|Llueve']},
 {t:'Otro árbol',s:[,['おおきい']],b:[
  {v:'いる',s:'木',d:'にわ',md:{木:{a:'ちいさい'}},n:1,ini:['Ayer dijiste «ある», porque el arbolito era una cosa. Hoy abrió un ojo.','¿Te acuerdas de cómo se dice que hay alguien, y no algo?'],dice:['El arbolito','…¿Hola?']},
  {v:'のむ',s:'木',con:'は',o:'みず',md:{木:{a:'ちいさい'}}},
  {v:'おおきい',s:'木',con:'は',dice:['El arbolito','Miren. Miren qué alto. ¿Están mirando?']},
  {fus:['木','木','はやし'],n:1,pide:'Pega un árbol sobre el otro',tx:'',dice:['Hayashi','Ahora somos dos. Yo estoy de acuerdo. El otro no.']}],
  pr:['にわ に ちいさい 木 が いる|En el jardín hay un árbol pequeño','みず を のむ|Bebe agua','もう おおきい|Ya es grande','にわ に はやし が ある|En el jardín hay una arboleda']},
 {t:'El bosque',b:[
  {v:'ちいさい',s:'木',f:1,n:1,con:'は',ini:['Desde aquí yo lo veo chiquito. ¿No? Los adjetivos también saben decir que no.','«ちいさい» suelta la い y se pone くない. Toca su terminación.'],dice:['Fude','Bueno, bueno. Tengo cien años y ningún anteojo.']},
  {v:'ふる',s:'あめ',d:'はやし',dice:['Fude','Brotó uno más. Con este van tres.']},
  {fus:['はやし','木','もり'],n:1,pide:'Pega el árbol sobre la arboleda',tx:'',dice:['Mori','Hablamos los tres a la vez. Te vas a acostumbrar.']},
  {v:'いる',s:'ねこ',d:'もり',con:'は',n:1,dice:['Ki','Que se quede. Pero solo porque llueve.']}],
  pr:['はやし は 、もう もり だ|La arboleda ya es un bosque','もり に ねこ が いる|En el bosque está el gato','あめ が ふる|Llueve','でも 、ねこ は いかない|Pero el gato no se va','木 は 、もう ひとり じゃない|El árbol ya no está solo']}]};
