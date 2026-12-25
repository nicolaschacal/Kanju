// ================= Segundo cuento: el fuego =================
// op: dos finales para el mismo momento; el que armes es el que pasa (S.el lo recuerda) · fr: filas de terminaciones que hacen falta
CUENTOS.fuego={t:'El fuego que gritaba',k:'火',muro:1,pasado:4,tierra:'#D9603F',kgc:'#A32A10',apag:['#DD7C5B','#C96747'],una:'#D99A83',
 llega:['¿Ves mi frasco? Vacío. La tinta se hace con hollín, y el hollín, con fuego. Pero esta noche algo ya está ardiendo por ahí. No sé dónde.','Escribe 火. Cuatro trazos. Si grita, es normal. Si se queda callado, apártate.'],
 trazos:['Una chispa.','Otra chispa. No la hiciste tú.','Ya mira para todos lados.',''],
 kg:m=>m>=7?'炎':'火',
 fig:(f,m)=>{if(m>=2)pone(f,'IE',47,38,52,32);pone(f,m>=7?'F2':'F1',m>=7?2:4,33,m>=7?80:72,m>=7?45:43);if(m>=8)pone(f,'CAT',64,36,31,14,4)},
 mini:m=>m>=7?'F2':'F1',
 pw:['ひ','いえ','ごはん','おいしい','きのう','もり','ほのお','みんな'],sk:['#FFD27A','#BFD3E8','#FFE08A','#F9BFA0','#CDBFE0','#A9D3C0','#FFC65A','#8E87C2'],
 ar:[[['F1',12,8,76,82]],[['IE',10,8,80,80]],[['F1',2,8,58,64],['GOHAN',56,6,42,42]],[['GOHAN',14,8,72,74]],[['CAT',13,8,74,72]],[['Y3',4,8,74,74],['AME',58,46,42,48]],[['F2',8,6,84,86]],[['IE',30,12,68,76],['F2',2,5,48,54]]],
 para:[['ともだち','いう','そこ','そして'],['だれも','まいばん','また','すぐ','なる'],['め','きょう','すこし'],['だから'],['きのう','そば','そのとき'],['ここ'],[],['みんな']],
 ex:[{v:'つくる',s:'火',o:'ごはん',p:'だいどころ'},{v:'あける',s:'だれか',o:'まど',f:2},{v:'はいる',s:'火',d:'いえ'},{v:'たべる',s:'だれか',o:'ごはん',po:{ごはん:'ねこ'}},{v:'でる',s:'ねこ',o:'いえ',f:2}],
 base:['火','ほのお'],
 fin:[
  {q:'¿La casa se ilumina una sola noche?',r:['まいばん あかるく なる','きょう あかるく なる','きのう あかるく なった'],p:1,l:8,si:'Desde lejos parecía habitada.'},
  {q:'¿Cómo estaba antes el fuego pequeño?',r:['いつも ひとり だった','木 の ともだち だった','ねこ の ともだち だった'],p:6,l:4,si:'Por eso robaba comida.'},
  {q:'¿Quién habla al lado de la ventana?',r:['ねこ が いう','いえ が いう','ほのお が いう'],p:7,l:8,si:'Otra vez. Y en la casa están todos.'},
  {jp:'ねこ は だいどころ で たまご を たべた',r:['El gato se comió el huevo en la cocina','El gato se come el huevo en la cocina','El gato no se comió el huevo en la cocina'],pi:'El final dice si ya pasó.',si:'Con razón no quedaba ninguno.'},
  {jp:'きのう 、ともだち が いえ に きた 。でも 、もう いない',r:['Ayer vino un amigo a la casa. Pero ya no está','Ayer vino un amigo a la casa. Pero todavía no se va','Hoy viene un amigo a la casa. Pero ya no hay nadie'],pi:'Empieza por el día: «きのう».',si:'Cerró la puerta al salir. Eso espero.'}],
 pts:[
 {t:'Un metro de mal humor',s:[,['あかい','あかるい'],,,['あつい','まつ']],re:[
  {v:'いる',s:'ねこ',d:'もり',a:'もう',f:1,con:'は',es:'El gato ya no está en el bosque'},
  {v:'だ',s:'さかな',nb:'ともだち',f:1,con:'は',es:'El pescado no es un amigo'},
  {v:'くる',s:'ともだち',f:1,ab:'でも',con:'は',es:'Pero el amigo no viene',antes:'ねこ が くる|El gato viene'}],b:[
  {v:'いう',s:'火',es:'El fuego dice',dice:['Hi','¡¿QUÉ?! ¡¿NUNCA VISTE UN FUEGO?!'],n:0,ini:['En estos cuentos, lo que alguien dice viene después de «いう», entre 「 」.']},
  {v:'あかい',s:'火',con:'は',dice:['Hi','¡NO ESTOY ROJO! ¡ES MI COLOR!'],es:'El fuego es rojo',n:0},
  {v:'あかるい',s:'火',con:'は',ab:'そして',es:'Y el fuego es luminoso',dice:['Hi','¡ALUMBRO! ¡Y NO ME GUSTA LO QUE SE VE! …¿Quién anda ahí?'],n:1,ini:['«そして» suma algo más: «y». Une dos frases, igual que «でも».']},
  {v:'くる',s:'木',d:'そこ',es:'Ahí viene el árbol',dice:['Ki','Hola, vecino. Vine a… uy. ¿No hace un poquito de calor?'],n:0,ini:['«そこ» es «ahí». Es un lugar: lleva «に».']},
  {v:'あつい',s:'火',con:'は',dice:['Sensei','Ki ya no está. No sabía que los árboles corrían.'],es:'El fuego está caliente',n:1},
  {v:'まつ',s:'火',o:'木',con:'は',dice:['Hi','¡NO LO ESTOY ESPERANDO! ¡ESTOY PARADO AQUÍ, SOLO, DE NOCHE, PORQUE QUIERO!'],es:'El fuego espera al árbol',n:0}],
  pr:['火 が いる|Hay un fuego, y es alguien','火 は あかい 。そして 、あかるい|El fuego es rojo. Y es luminoso','ともだち が いない|No tiene amigos','そこ に 木 が くる|Ahí viene el árbol','でも 、火 は あつい|Pero el fuego está caliente','木 は 、もう いく|El árbol ya se va','火 が いう 。「もう いく？」|El fuego dice: «¿Ya te vas?»','火 は 木 を まつ|El fuego espera al árbol','でも 、木 は こない|Pero el árbol no viene','そして 、あめ が ふる|Y llueve'],
  qs:[
  {q:'¿Tiene amigos el fuego?',r:['ともだち が いない','ともだち が いる','ともだち が くる'],l:2,si:'Lo grita, para que no se note.'},
  {q:'El árbol se va. ¿Qué hace el fuego?',r:['木 を まつ','みず を のむ','もう ねる'],l:7,si:'Dice que no. Pero mira el camino.'},
  {q:'¿Vuelve el árbol?',r:['木 は こない','木 は いつも くる','木 は もう いる'],l:8,si:'Y entonces llueve.'}]},
 {t:'La casa sin nadie',s:[['いえ','ふるい','くらい'],,['はいる','でんき','つける']],re:[
  {v:'まつ',s:'木',o:'ともだち',a:'まいばん',con:'は',es:'El árbol espera al amigo todas las noches',ini:['«まいばん» va sin pegamento. «きょう» y «きのう», también.']},
  {v:'ある',s:'木',d:'そこ',md:{木:{a:'あかい'}},es:'Ahí hay un árbol rojo'},
  {v:'ねる',s:'ねこ',a:'また',ab:'そして',con:'は',es:'Y el gato duerme otra vez',antes:'ねこ は さかな を たべる|El gato come pescado'}],b:[
  {v:'ある',s:'いえ',md:{いえ:{a:'ふるい'}},dice:['Sensei','Ahí no vive nadie. Eso dicen. Pero todas las noches, desde lejos, se ve una luz.'],es:'Hay una casa vieja',n:0},
  {v:'くらい',s:'いえ',con:'は',dice:['La casa','Estoy durmiendo. Con el ojo abierto, sí. Es una costumbre.'],es:'La casa está oscura',n:0},
  {v:'はいる',s:'火',d:'いえ',a:'すぐ',con:'は',es:'El fuego entra enseguida a la casa',dice:['Hi','¡SOLO VINE A SECARME! ¡YA ME VOY! …¿Quién dejó la puerta abierta?'],n:1},
  {v:'なる',s:'火',cu:'ちいさい',con:'は',es:'El fuego se vuelve pequeño',dice:['Hi','¡GOTERAS! ¡¿QUIÉN CONSTRUYÓ ES…? psss.'],ini:['Cuando algo cambia, la い se vuelve く y va con なる: ちいさく なる, volverse pequeño.'],n:0},
  {v:'つける',s:'火',o:'でんき',f:1,con:'は',dice:['Hi','¡YO NO TOQUÉ NADA! ¡NI TENGO MANOS! …Entonces, ¿por qué se ve todo?'],es:'El fuego no prende la luz',n:1},
  {v:'つける',s:'だれも',o:'でんき',f:1,es:'Nadie prende la luz',dice:['La casa','Yo tampoco. …No me preguntes más. Prometí no decir nada.'],n:0,ini:['«だれも» va sin pegamento y la acción dice que no. Las dos juntas: nadie.']}],
  pr:['ふるい いえ が ある|Hay una casa vieja','いえ は くらい 。だれも いない|La casa está oscura. No hay nadie','火 は すぐ いえ に はいる|El fuego entra enseguida a la casa','でも 、いえ に あめ が ふる|Pero en la casa llueve','火 は ちいさく なる|El fuego se vuelve pequeño','そして 、いえ が あかるく なる|Y la casa se ilumina','火 は でんき を つけない|El fuego no prende la luz','火 が いう 。「いる？」|El fuego dice: «¿Hay alguien?»','まいばん 、いえ は あかるく なる|Todas las noches la casa se ilumina','でも 、だれも いない|Pero no hay nadie'],
  qs:[
  {q:'¿Cómo es la casa?',r:['ふるい いえ','ちいさい いえ','あかい いえ'],l:0,si:'Más vieja que quien la cuenta.'},
  {q:'¿Qué le pasa al fuego dentro de la casa?',r:['ちいさく なる','おおきく なる','あかるく なる'],l:4,si:'Hay goteras. Justo encima.'},
  {q:'La casa se ilumina. ¿Fue el fuego?',r:['でんき を つけない','でんき を つける','もう いない'],l:6,si:'Entonces fue otro.'}]},
 {t:'Un ojo en la cocina',s:[,['だいどころ','だれか'],['ごはん','つくる','たまご']],re:[
  {v:'なる',s:'もり',cu:'くらい',a:'すぐ',con:'は',es:'El bosque se oscurece enseguida'},
  {v:'ある',s:'さかな',a:'もう',f:1,es:'Ya no hay pescado',ini:['El «no» de «ある» no se parece a nada: es «ない», a secas.']},
  {v:'ある',s:'め',d:'木',md:{め:{a:'おおきい'}},es:'En el árbol hay un ojo grande'}],b:[
  {v:'くる',s:'ねこ',d:'いえ',a:'きょう',es:'Hoy el gato viene a casa',dice:['Neko','Olí humo. El humo casi siempre termina en cena. Casi.'],n:0},
  {v:'いる',s:'だれか',d:'だいどころ',dice:['Neko','No soy yo. Yo estoy aquí, contigo. …¿Verdad?'],es:'Alguien está en la cocina',n:0},
  {v:'つくる',s:'火',o:'ごはん',dice:['Hi','¡SI HAY ALGUIEN, QUE COMA! ¡Y SI NO HAY NADIE, MEJOR! …¡¿CON SAL O SIN SAL?!'],es:'El fuego prepara comida',n:1},
  {v:'つくる',s:'火',o:'ごはん',p:'だいどころ',ini:['Llegó un pegamento nuevo: «で».','Si alguien solo está en un lugar, el lugar lleva «に». Si hace algo ahí, lleva «で».'],dice:['La casa','Hacía años que nadie cocinaba aquí. Bueno. Casi nadie.'],es:'El fuego prepara comida en la cocina',n:0},
  {v:'ある',s:'たまご',d:'だいどころ',tb:1,es:'También hay un huevo en la cocina',con:'も',dice:['Neko','Había dos. Los conté. Siempre cuento los huevos.'],n:1,ini:['«も» quiere decir «también». Va detrás de lo que se suma, en lugar de «が», «は» o «を». Con un «no», es «tampoco».']},
  {k:'come',op:[{v:'たべる',s:'ねこ',o:'ごはん',a:'すこし',es:'El gato come un poco de comida',dice:['Neko','Como de espaldas a la pared. Me siento más tranquilo.']},{v:'たべる',s:'木',o:'ごはん',a:'すこし',es:'El árbol come un poco de comida',dice:['Ki','Volví. Como desde la puerta, con cuchara larga. …¿Y ese quién es?']}],n:0,ini:['Esta vez no te pido nada. Hay dos caminos y eliges tú.','El que armes en el muro es el que pasa. Y así va a quedar en el cuento.']}],
  pr:['きょう 、ねこ が いえ に くる|Hoy viene el gato a la casa','火 は ふるい だいどころ で ごはん を つくる|El fuego prepara comida en la cocina vieja','そこ に 、たまご が ある|Ahí hay un huevo',{k:'come',o:['ねこ は すこし たべる|El gato come un poco','木 は すこし たべる|El árbol come un poco']},'だいどころ は くらい|La cocina está oscura','そこ に 、あかい め が ある|Ahí hay un ojo rojo','ねこ が いう 。「だれか いる」|El gato dice: «Hay alguien»','火 は すぐ だいどころ に はいる|El fuego entra enseguida a la cocina','でも 、もう だれも いない|Pero ya no hay nadie','そして 、たまご も ない|Y tampoco está el huevo'],
  qs:[
  {q:'¿Qué hay en la cocina oscura?',r:['あかい め が ある','おおきい め が ある','あかい たまご が ある'],l:5,si:'Uno solo. No parpadea.'},
  {q:'¿Quién dice que hay alguien?',r:['ねこ が いう','火 が いう','木 が いう'],l:6,si:'Los gatos no se equivocan en eso.'},
  {q:'Al final, ¿qué pasa con el huevo?',r:['たまご も ない','たまご が また ある','たまご は ふるい'],l:9,si:'Se fue con quien miraba.'}]},
 {t:'Alguien dijo «rico»',s:[['おいしい','とても']],re:[
  {v:'ねる',s:'だれか',p:'もり',es:'Alguien duerme en el bosque'},
  {v:'たべる',s:'木',o:'たまご',a:'すこし',con:'は',es:'El árbol come un poco de huevo'},
  {v:'のむ',s:'ともだち',o:'みず',tb:1,es:'El amigo también bebe agua',con:'も'}],b:[
  {v:'おいしい',s:'ごはん',con:'は',dice:['Hi','¡CLARO QUE ESTÁ RICA! …Un momento. ¿Quién dijo eso?'],es:'La comida está rica',n:0},
  {v:'おいしい',s:'ごはん',a:'とても',con:'は',dice:['Neko','No fui yo. Yo tengo la boca llena.'],es:'La comida está muy rica',n:0},
  {v:'つくる',s:'火',o:'ごはん',po:{ごはん:'ねこ'},ini:['Otro pegamento: «の». Une dos palabras: primero el dueño, después lo suyo.','ねこのごはん: la comida del gato. Al revés que en español.'],dice:['Hi','¡ESTE ES EL PLATO DEL GATO! ¡Y NO LO PIERDAN DE VISTA!'],es:'El fuego prepara la comida del gato',n:1},
  {v:'たべる',s:'だれか',o:'ごはん',po:{ごはん:'ねこ'},dice:['Neko','Lo estaba mirando. Yo siempre miro el plato. Parpadeé una vez.'],es:'Alguien se come la comida del gato',n:0},
  {v:'ねる',s:'火',f:1,con:'は',ab:'だから',es:'Por eso el fuego no duerme',dice:['Hi','¡HOY HAGO GUARDIA YO! ¡TODA LA NOCHE! ¡CON LOS DOS OJOS!'],n:1,ini:['«だから» es «por eso». Une lo que pasa con la frase de antes, que es el motivo.']}],
  pr:['きょう の ごはん は とても おいしい|La comida de hoy está muy rica','火 は ねこ の ごはん も つくる|El fuego prepara también la comida del gato','でも 、ねこ は すこし まつ|Pero el gato espera un poco','そして 、だいどころ が くらく なる|Y la cocina se oscurece','そこ に 、また あかい め が ある|Ahí está otra vez el ojo rojo','ねこ の ごはん が 、もう ない|La comida del gato ya no está','だれか が いう 。「おいしい」|Alguien dice: «Qué rico»','火 が いう 。「だれか いる？」|El fuego dice: «¿Hay alguien?»','でも 、だれも いない|Pero no hay nadie','だから 、火 は ねない|Por eso el fuego no duerme'],
  qs:[
  {q:'¿Qué comida ya no está?',r:['ねこ の ごはん','火 の ごはん','木 の ごはん'],l:5,si:'El plato quedó limpio.'},
  {q:'¿Quién dice «おいしい»?',r:['だれか が いう','ねこ が いう','火 が いう'],l:6,si:'La voz venía de abajo.'},
  {q:'¿Qué hace el fuego esa noche?',r:['火 は ねない','火 は すぐ ねる','火 は もう いく'],l:9,si:'Eso dice él.'}]},
 {t:'Lo que pasó anoche',s:[,,['まど','あける','でる']],re:[
  {v:'たべる',s:'ねこ',a:'すぐ',con:'は',ab:'だから',es:'Por eso el gato come enseguida',antes:'ごはん は おいしい|La comida está rica'},
  {v:'いる',s:'だれも',d:'そば',po:{そば:'いえ'},f:1,es:'No hay nadie al lado de la casa',ini:['«そば», al lado, se usa como un lugar. Antes va de qué: いえ の そば, al lado de la casa.']},
  {v:'なる',s:'だいどころ',cu:'くらい',ab:'そのとき',es:'En ese momento, la cocina se oscurece',antes:'火 が ごはん を つくる|El fuego prepara comida',ini:['«そのとき» es «en ese momento»: el de la frase de antes.']}],b:[
  {v:'ねる',s:'火',f:2,con:'は',fr:2,a:'きのう',es:'Ayer el fuego durmió',dice:['Hi','¿Yo? ¿Dormir? ¡DESCANSÉ LOS OJOS! ¡UN SEGUNDO! ¡OCHO HORAS!'],ini:['Es de mañana, y todo esto ya pasó. En japonés, lo que ya pasó termina en た.','Pon la acción y toca su terminación. Hay una fila nueva: Pasado.'],n:0},
  {v:'たべる',s:'だれか',o:'さかな',f:2,fr:2,dice:['Neko','Por primera vez en mi vida, no fui yo. Odio cómo suena.'],es:'Alguien se comió el pescado',n:0},
  {v:'あける',s:'だれか',o:'まど',f:2,fr:2,dice:['La casa','Hacía calor. Digo… no sé quién fue.'],es:'Alguien abrió la ventana',n:1},
  {v:'つくる',s:'だれか',o:'たまご',f:2,fr:2,ini:['Un aviso: algunos verbos tropiezan antes de la た. つくる dice つくった. いく, いった. A veces suena だ: のむ, のんだ.'],dice:['Hi','¡YO NO FUI! ¡Y ESTÁ MEJOR QUE LOS MÍOS!'],es:'Alguien preparó un huevo',n:0},
  {v:'でる',s:'ねこ',o:'いえ',f:2,con:'は',fr:2,dice:['Sensei','Por la ventana. La puerta estaba abierta. No quiso pasar por la cocina.'],es:'El gato salió de la casa',n:1,ini:['Con «でる», «を» marca de dónde sales: いえを でる.']},
  {v:'いく',s:'ねこ',d:'もり',f:2,con:'は',fr:2,dice:['Hi','¡PUES QUE SE VAYA! …¿Dijo a qué hora vuelve? No quiero estar solo con eso.'],es:'El gato fue al bosque',n:0}],
  pr:['きのう 、火 は まど の そば で ねた|Ayer el fuego durmió al lado de la ventana','だれか が まど を あけた|Alguien abrió la ventana','だれか が ねこ の さかな を たべた|Alguien se comió el pescado del gato','だいどころ に 、たまご が あった|En la cocina había un huevo','たまご は とても あつい|El huevo está muy caliente','でも 、だいどころ に だれも いない|Pero en la cocina no hay nadie','火 が いう 。「きのう 、だれか いた？」|El fuego dice: «Ayer, ¿había alguien?»','ねこ が いう 。「もう いく」|El gato dice: «Ya me voy»','ねこ は いえ を でた 。すぐ もり に いった|El gato salió de la casa. Se fue enseguida al bosque'],
  qs:[
  {q:'¿Dónde durmió el fuego?',r:['まど の そば で ねた','だいどころ で ねた','もり で ねた'],l:0,si:'La ventana estaba cerrada. Antes.'},
  {q:'¿Qué comió alguien?',r:['ねこ の さかな','ねこ の たまご','火 の ごはん'],l:2,si:'Y dejó algo a cambio.'},
  {q:'¿Adónde fue el gato?',r:['もり に いった','にわ に いった','だいどころ に いった'],l:8,si:'No dijo cuándo vuelve.'}]},
 {t:'La casa no está oscura',re:[
  {v:'でる',s:'木',o:'もり',a:'きのう',f:2,fr:2,con:'は',es:'El árbol salió ayer del bosque'},
  {v:'あける',s:'だれも',o:'まど',f:1,es:'Nadie abre la ventana'},
  {v:'ある',s:'ごはん',d:'ここ',md:{ごはん:{a:'あつい'}},es:'Aquí hay comida caliente',ini:['«ここ» es «aquí». También es un lugar: lleva «に».']}],b:[
  {k:'busca',op:[{v:'いく',s:'火',d:'もり',dice:['Mori','Un fuego. En un bosque. ¿Buscas al gato? Está arriba. Más arriba. No baja.'],es:'El fuego va al bosque'},{v:'いる',s:'火',d:'いえ',dice:['La casa','Quédate, quédate. No estás solo. …Digo, en general.'],es:'El fuego está en casa'}],n:0},
  {v:'ふる',s:'あめ',d:'いえ',f:2,fr:2,es:'También llovió en la casa',wa:'にも',dice:['Ame, la lluvia','Perdón. Me dijeron que había un fuego suelto. ¿Eras tú? …¿Y el otro?'],n:0,ini:['Si lo que se suma es un lugar, «も» va detrás de «に»: いえ に も, también en la casa.']},
  {v:'なる',s:'火',cu:'ちいさい',a:'すこし',con:'は',es:'El fuego se vuelve un poco más pequeño',dice:['Hi','estoy bien. no estoy gritando porque no quiero.'],n:1},
  {v:'くる',s:'木',dice:['Ki','Toma. Una rama. Es de las secas, no me duele. Bueno, un poco. Agárrala antes de que me arrepienta.'],es:'El árbol viene',n:0},
  {v:'まつ',s:'だれか',p:'だいどころ',ab:'でも',antes:'木 が くる|El árbol viene',es:'Pero alguien espera en la cocina',dice:['Sensei','No se va. No sale. Todas las noches, a oscuras, esperando. ¿Qué espera?'],n:1}],
  pr:[{k:'busca',o:['火 は もり に いく|El fuego va al bosque','火 は いえ に いる|El fuego está en la casa']},'きょう も あめ が ふる|Hoy también llueve','火 は すこし ちいさく なる|El fuego se vuelve un poco más pequeño','そのとき 、木 が くる|En ese momento viene el árbol','木 が いう 。「たべる？」|El árbol dice: «¿Comes?»','火 は すこし おおきく なる|El fuego se vuelve un poco más grande','木 は 火 の ともだち だ|El árbol es amigo del fuego','でも 、いえ の だいどころ は あかるい|Pero la cocina de la casa está iluminada','だれか が まど を あける|Alguien abre la ventana','火 は ここ に いる|El fuego está aquí'],
  qs:[
  {q:'¿Quién viene mientras llueve?',r:['木 が くる','ねこ が くる','だれも こない'],l:3,si:'Trae una rama. Es suya.'},
  {q:'¿Qué es el árbol para el fuego?',r:['火 の ともだち だ','火 の ごはん だ','火 の いえ だ'],l:6,si:'Las dos cosas, un poco.'},
  {q:'¿Quién abre la ventana?',r:['だれか が あける','火 が あける','木 が あける'],l:8,si:'Desde adentro.'}]},
 {t:'Dos bocas',re:[
  {v:'ある',s:'まど',d:'だいどころ',es:'En la cocina también hay una ventana',wa:'にも'},
  {v:'だ',s:'さかな',nb:'ごはん',con:'は',es:'El pescado es la comida'},
  {v:'おおきい',s:'さかな',a:'とても',con:'は',ab:'でも',es:'Pero el pescado es muy grande',antes:'ねこ は ちいさい|El gato es pequeño'}],b:[
  {v:'はいる',s:'火',d:'だいどころ',con:'は',dice:['Hi','¡SAL DE AHÍ! ¡NO TENGO MIEDO! ¡TENGO… tengo un poco de miedo!'],es:'El fuego entra a la cocina',n:0},
  {v:'いる',s:'火',d:'だいどころ',md:{火:{a:'ちいさい'}},dice:['El otro','…no grites, por favor. me apago.'],es:'En la cocina hay un fuego pequeño, y es alguien',n:0},
  {fus:['火','火','ほのお'],n:1,pide:'Pega un fuego sobre el otro',tx:'',dice:['Honoo','¡AHORA GRITO CON DOS BOCAS! ¡yo no grito! ¡YO SÍ!']},
  {v:'おおきい',s:'ほのお',con:'は',dice:['La casa','Me pidió que no dijera nada. Era muy tímido. Yo soy una tumba. Digo, una casa.'],es:'La llama es grande',n:0},
  {v:'だ',s:'火',nb:'ひとり',f:2,con:'は',fr:2,md:{火:{a:'ちいさい'}},es:'El fuego pequeño estaba solo',dice:['Sensei','Mira la cocina ahora. No había ningún monstruo. Había un plato lavado.'],n:1,ini:['El pasado de «だ» es «だった»: ひとり だった.']},
  {v:'くる',s:'ねこ',q:'木',f:2,fr:2,es:'El gato vino con el árbol',dice:['Neko','Vi la luz desde el bosque. Pensé: cena. ¿Así que fuiste tú? …Buen huevo.'],n:0,ini:['Un pegamento para dos: «と». Quiere decir «con». Va detrás de la compañía.']}],
  pr:['くらい だいどころ に 、あかい め が ある|En la cocina oscura hay un ojo rojo','火 が いう 。「だれか いる？」|El fuego dice: «¿Hay alguien?»','そこ に 、ちいさい 火 が いる|Ahí hay un fuego pequeño, y es alguien','でんき じゃない 。火 だ|No es una luz eléctrica. Es un fuego','ちいさい 火 は 、いつも ひとり だった|El fuego pequeño estaba siempre solo','だから 、まいばん だれか を まった|Por eso, todas las noches esperó a alguien','きのう の たまご も 、ちいさい 火 が つくった|El huevo de ayer también lo preparó el fuego pequeño','ちいさい 火 が いう 。「ごはん は いつも おいしい」|El fuego pequeño dice: «La comida siempre está rica»','ちいさい 火 は 、もう ちいさくない 。ほのお だ|El fuego pequeño ya no es pequeño. Es una llama','いえ は とても あかるい|La casa está muy iluminada'],
  qs:[
  {q:'¿Qué brilla en la cocina?',r:['火 だ','でんき だ','ねこ の め だ'],l:3,si:'Era otro como él.'},
  {q:'¿Quién preparó el huevo de ayer?',r:['ちいさい 火 が つくった','ねこ が つくった','いえ が つくった'],l:6,si:'Cocina en voz baja.'},
  {q:'¿Qué hizo todas las noches el fuego pequeño?',r:['だれか を まった','いえ を でた','ねこ を まった'],l:5,si:'Nadie le contestó.'}]},
 {t:'La mesa puesta',re:[
  {v:'くる',s:'ともだち',q:'ねこ',f:2,es:'El amigo vino con el gato',fr:2},
  {v:'だ',s:'もり',nb:'にわ',f:2,fr:2,con:'は',es:'El bosque era un jardín'},
  {v:'おおきい',s:'め',po:{め:'ねこ'},con:'は',es:'Los ojos del gato son grandes'}],b:[
  {v:'つくる',s:'ほのお',o:'ごはん',p:'だいどころ',con:'は',po:{ごはん:'みんな'},es:'La llama prepara la comida de todos en la cocina',dice:['Honoo','¡CON SAL! sin sal. ¡CON SAL! Hoy decide la boca de la izquierda.'],n:0},
  {v:'いる',s:'木',d:'そば',po:{そば:'火'},con:'は',es:'El árbol está al lado del fuego',dice:['Ki','Hoy me siento a un metro. Mañana, no sé. Soy un árbol nuevo.'],n:0},
  {v:'いく',s:'ねこ',d:'もり',wa:'には',f:1,con:'は',es:'Al bosque, el gato no va',dice:['Neko','Está tibio. Me quedo aquí. No es cariño, es temperatura.'],n:1,ini:['«に は» destaca el lugar: もり に は いかない, al bosque, no va.']},
  {v:'つける',s:'いえ',o:'でんき',f:2,fr:2,dice:['La casa','Esta sí la prendí yo. Con la punta del techo. Quería verlos a todos.'],es:'La casa prendió la luz',n:0},
  {k:'fin',op:[{v:'ねる',s:'火',dice:['La casa','Duerman. Yo dejo el ojo abierto. Ahora por gusto.'],es:'El fuego duerme'},{v:'つくる',s:'火',o:'ごはん',dice:['Hi','¡¿QUIÉN QUIERE MÁS?! Digo… ¿quién quiere más?'],es:'El fuego prepara comida'}],n:0}],
  pr:['いえ に みんな が いる|En la casa están todos','みんな は ほのお の ごはん を たべる|Todos comen la comida de la llama','たまご も ある 。とても おいしい|También hay huevos. Están muy ricos','火 は 、もう あつくない|El fuego ya no está caliente','だから 、ねこ は 火 の そば に いる|Por eso el gato está al lado del fuego','みんな は 火 の ともだち だ|Todos son amigos del fuego','いえ は 、もう ひとり じゃない|La casa ya no está sola',{k:'fin',o:['そして 、火 は ねる|Y el fuego se duerme','そして 、火 は また ごはん を つくる|Y el fuego prepara comida otra vez']},'まど の そば で 、ねこ が いう 。「だれか いる」|Al lado de la ventana, el gato dice: «Hay alguien»','くらい もり に 、あかい め が ある|En el bosque oscuro hay un ojo rojo'],
  qs:[
  {q:'¿Cómo está ahora el fuego?',r:['もう あつくない','とても あつい','また ちいさい'],l:3,si:'Ya se puede estar cerca.'},
  {q:'Al final, ¿de quién se dice «もう ひとり じゃない»?',r:['いえ','木','ねこ'],l:6,si:'Tenía hambre de gente.'},
  {q:'¿Qué hay en el bosque?',r:['あかい め が ある','ちいさい 火 が いる','だれも いない'],l:9,si:'Y en la casa están todos.'}]}]};
