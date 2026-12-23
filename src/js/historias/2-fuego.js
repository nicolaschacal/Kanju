// ================= Segundo cuento: el fuego =================
// op: dos finales para el mismo momento; el que armes es el que pasa (S.el lo recuerda) · fr: filas de terminaciones que hacen falta
CUENTOS.fuego={t:'El fuego que gritaba',k:'火',muro:1,pasado:4,tierra:'#D9603F',kgc:'#A32A10',apag:['#DD7C5B','#C96747'],una:'#D99A83',
 kg:m=>m>=7?'炎':'火',
 fig:(f,m)=>{if(m>=2)pone(f,'IE',47,38,52,32);pone(f,m>=7?'F2':'F1',m>=7?2:4,31,m>=7?80:72,m>=7?45:43);if(m>=8)pone(f,'CAT',62,29,33,15,4)},
 mini:m=>m>=7?'F2':'F1',
 pw:['ひ','いえ','ごはん','おいしい','きのう','もり','ほのお','みんな'],sk:['#FFD27A','#BFD3E8','#FFE08A','#F9BFA0','#CDBFE0','#A9D3C0','#FFC65A','#8E87C2'],
 ar:[[['F1',12,8,76,82]],[['IE',10,8,80,80]],[['F1',2,8,58,64],['GOHAN',56,6,42,42]],[['GOHAN',14,8,72,74]],[['CAT',13,8,74,72]],[['Y3',4,8,74,74],['AME',58,46,42,48]],[['F2',8,6,84,86]],[['IE',30,12,68,76],['F2',2,5,48,54]]],
 para:[[],[],['そして'],[],['きのう'],['そこ'],[],['みんな']],
 ex:[{v:'つくる',s:'火',o:'ごはん',p:'いえ'},{v:'たべる',s:'ねこ',o:'さかな',f:2},{v:'おいしい',s:'ごはん',a:'とても'},{v:'いく',s:'ねこ',d:'もり',f:2},{v:'ふる',s:'あめ',f:2}],
 base:['火','ほのお'],
 pts:[
 {t:'Un metro de mal humor',s:[,['あかい','あつい']],b:[
  {v:'いる',s:'火',n:0,dice:['Hi','¡¿QUÉ?! ¡¿NUNCA VISTE UN FUEGO?!']},
  {v:'あかい',s:'火',con:'は',n:1,dice:['Hi','¡NO ESTOY ROJO! ¡ES MI COLOR!']},
  {v:'くる',s:'木',n:1,dice:['Ki','¡Hola, vecino! Vine a… uy. ¿No hace un poquito de calor?']},
  {v:'あつい',s:'火',con:'は',n:1,dice:['Fude','Ki ya no está. No sabía que los árboles corrían.']}],
  pr:['火 が いる|Hay un fuego','火 は あかい|El fuego es rojo','木 が くる|Viene el árbol','でも 、火 は あつい|Pero el fuego está caliente']},
 {t:'La casa sin nadie',s:[['いえ']],b:[
  {v:'ある',s:'いえ',n:0,dice:['Fude','Ahí no vive nadie. Pero a las siete, todas las noches, prende la luz.']},
  {v:'いく',s:'火',d:'いえ',con:'は',n:1,dice:['Hi','¡SOLO VINE A MIRAR! ¡YA ME VOY! ¡¿QUÉ HAY POR AQUÍ?!']},
  {v:'ふる',s:'あめ',d:'いえ',n:1,dice:['Hi','¡GOTERAS! ¡¿QUIÉN CONSTRUYÓ ES…? psss.']},
  {v:'ちいさい',s:'火',con:'は',n:1,dice:['La casa','Ven, quédate en la cocina. Ahí no gotea. Y si gotea, no se lo cuentes a nadie.']}],
  pr:['いえ が ある|Hay una casa','いえ は 、いつも ひとり だ|La casa siempre está sola','火 は いえ に いく|El fuego va a la casa','でも 、あめ が ふる|Pero llueve','火 は ちいさい|El fuego es pequeño']},
 {t:'No soy una cocina',s:[,['ごはん','つくる']],b:[
  {v:'くる',s:'ねこ',d:'いえ',n:1,dice:['Neko','Olí humo. El humo casi siempre termina en cena.']},
  {v:'つくる',s:'火',o:'ごはん',n:1,dice:['Hi','¡NO SOY UNA COCINA! …¡¿CON SAL O SIN SAL?!']},
  {v:'つくる',s:'火',o:'ごはん',p:'いえ',n:1,ini:['Llegó un pegamento nuevo: «で».','Si alguien solo está en un lugar, el lugar lleva «に». Si hace algo ahí, lleva «で».'],dice:['La casa','Hacía años que nadie ensuciaba esta cocina. Qué alegría.']},
  {k:'come',op:[{v:'たべる',s:'ねこ',o:'ごはん',dice:['Neko','Lo probé por seguridad. Falta probarlo cuatro veces más.']},{v:'たべる',s:'木',o:'ごはん',dice:['Ki','Volví. Como desde aquí. Desde la puerta. Con cuchara larga.']}],n:1,
   ini:['Esta vez no te pido nada. Hay dos caminos y eliges tú.','El que armes en el muro es el que pasa. Y así va a quedar en el cuento.']}],
  pr:['ねこ が いえ に くる|El gato viene a la casa','火 は いえ で ごはん を つくる|El fuego prepara comida en la casa',{k:'come',o:['そして 、ねこ が ごはん を たべる|Y el gato se come la comida','そして 、木 が ごはん を たべる|Y el árbol se come la comida']}]},
 {t:'Alguien dijo «rico»',s:[['おいしい','とても']],b:[
  {v:'おいしい',s:'ごはん',con:'は',n:1,dice:['Hi','¿Rico? ¿Dijeron «rico»? A mí solo me dicen «cuidado».']},
  {v:'おいしい',s:'ごはん',con:'は',a:'とても',n:1,dice:['Hi','…Tengo algo en el ojo. ¡HUMO! ¡ES HUMO!']},
  {v:'ちいさい',s:'火',con:'は',f:1,n:1,dice:['Hi','¡CRECÍ! ¡MIREN! ¡MEDIO CENTÍMETRO!']},
  {v:'ねる',s:'火',con:'は',n:1,dice:['La casa','Shhh. Es la primera noche que no grita.']}],
  pr:['ごはん は とても おいしい|La comida está muy rica','火 は 、もう ちいさくない|El fuego ya no es pequeño','火 は ねる|El fuego duerme']},
 {t:'Lo que pasó ayer',b:[
  {v:'ねる',s:'火',f:2,con:'は',n:0,fr:2,ini:['Es de mañana, y todo esto ya pasó. En japonés, lo que ya pasó termina en た.','Pon la acción y toca su terminación. Hay una fila nueva: Pasado.'],dice:['Hi','¿Yo? ¿Dormir? ¡YO DESCANSÉ LOS OJOS! ¡OCHO HORAS!']},
  {v:'たべる',s:'ねこ',o:'さかな',f:2,n:1,dice:['Hi','¡EL PESCADO! ¡ERA PARA EL DESAYUNO! ¡¿DÓNDE ESTÁ ESE GATO?!']},
  {v:'つくる',s:'火',o:'ごはん',f:2,n:1,ini:['Un aviso: algunos verbos tropiezan antes de la た. つくる dice つくった. いく, いった.'],dice:['Hi','Yo le cociné. Con sal. ¡CON SAL!']},
  {v:'いく',s:'ねこ',d:'もり',f:2,con:'は',n:1,dice:['Hi','Pues que se vaya. Me da igual. …¿Dijo a qué hora vuelve?']}],
  pr:['きのう 、火 は ごはん を つくった|Ayer el fuego preparó comida','でも 、ねこ は さかな を たべた|Pero el gato se comió el pescado','そして 、もり に いった|Y se fue al bosque']},
 {t:'Un fuego en el bosque',b:[
  {k:'busca',op:[{v:'いく',s:'火',d:'もり',dice:['Mori','Un fuego. En un bosque. ¿A nadie más le parece mala idea?']},{v:'いる',s:'火',d:'いえ',dice:['La casa','Puedes mirar por la ventana. Yo no digo nada.']}],n:1},
  {v:'ふる',s:'あめ',f:2,n:1,dice:['Ame, la lluvia','Perdón. Me dijeron que había un fuego suelto. ¿Eras tú? Ay. Perdón.']},
  {v:'ちいさい',s:'火',con:'は',n:1,dice:['Hi','estoy bien. no estoy gritando porque no quiero.']},
  {v:'くる',s:'木',n:1,dice:['Ki','Toma. Una rama. Es de las secas, no me duele. Bueno, un poco. Agárrala antes de que me arrepienta.']}],
  pr:[{k:'busca',o:['火 は もり に いく|El fuego va al bosque','火 は いえ に いる|El fuego está en la casa']},'でも 、ねこ が いない|Pero el gato no está','あめ が ふる|Llueve','火 は 、もう おおきくない|El fuego ya no es grande','そこ に 木 が くる|En eso viene el árbol']},
 {t:'Dos bocas',b:[
  {v:'いる',s:'火',md:{火:{a:'ちいさい'}},n:1,dice:['Hi','De la rama saltó otro. ¡¿Y TÚ QUIÉN ERES?! …Dice que también es yo.']},
  {fus:['火','火','ほのお'],n:1,pide:'Pega un fuego sobre el otro',tx:'',dice:['Honoo','¡AHORA GRITO CON DOS BOCAS!']},
  {v:'おおきい',s:'ほのお',con:'は',n:1,dice:['La casa','Hoy no hace falta que prenda la luz.']},
  {v:'くる',s:'ねこ',f:2,n:1,dice:['Neko','Vi la luz desde el bosque. Pensé: cena.']}],
  pr:['ほのお が いる|Hay una llama','ほのお は おおきい|La llama es grande','とても あかい|Es muy roja','ねこ が きた|Vino el gato']},
 {t:'A las siete',b:[
  {v:'つくる',s:'ほのお',con:'は',o:'ごはん',p:'いえ',n:1,dice:['Honoo','¡CON SAL! Sin sal. ¡CON SAL! Hoy decide la boca de la izquierda.']},
  {v:'たべる',s:'木',o:'ごはん',n:1,dice:['Ki','Hoy me siento a un metro. Mañana, no sé. Soy un árbol nuevo.']},
  {v:'あつい',s:'火',con:'は',f:1,n:1,dice:['Neko','Está tibio. Me quedo aquí. No es cariño, es temperatura.']},
  {k:'fin',op:[{v:'ねる',s:'火',dice:['La casa','Buenas noches. Mañana, a las siete.']},{v:'つくる',s:'火',o:'ごはん',dice:['Hi','¡¿QUIÉN QUIERE MÁS?! Digo… ¿quién quiere más?']}],n:1}],
  pr:['いえ に みんな が いる|En la casa están todos','ごはん を たべる|Comen','火 は 、もう あつくない|El fuego ya no está caliente','いえ は 、もう ひとり じゃない|La casa ya no está sola',{k:'fin',o:['そして 、火 は ねる|Y el fuego se duerme','そして 、火 は また ごはん を つくる|Y el fuego prepara comida otra vez']}]}]};

