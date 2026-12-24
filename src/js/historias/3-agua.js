// ================= Tercer cuento: el agua =================
// Mizu ya vive en el diario como «みず»: aquí es quien protagoniza, no un yokai nuevo
CUENTOS.agua={t:'El agua que se iba siempre',k:'みず',muro:1,pasado:5,fila:3,tierra:'#4FA0BD',kgc:'#1F6F8C',apag:['#86BDCB','#71A9BA'],una:'#93B9C6',
 llega:['Mi tinta está seca. Anoche el frasco estaba lleno. Lo dejé tapado.','Escribe 水. Cuatro trazos. Apúrate, que siempre se está yendo. Y no la mires con sed.'],
 trazos:['Una gota.','Dos gotas. Bosteza.','Ya mira la puerta.',''],
 ya:[['Sensei','Mi tinta está seca. Anoche el frasco estaba lleno. Lo dejé tapado.'],['Sensei','A Mizu ya lo conoces: lo pintaste tú. Llegó, se lo bebieron un poco y se fue. Siempre lo vemos irse.'],['Mizu','Ah. ¿Me buscaban? Qué lástima. Justo me iba.']],
 kg:()=>'水',
 fig:(f,m)=>{if(m>=8)pone(f,'IE',45,38,54,33);else if(m>=6)pone(f,'AME',52,66,44,22);pone(f,'A1',4,31,74,44);if(m>=4)pone(f,'CAT',66,37,30,13,4)},
 mini:()=>'A1',
 pw:['みず','でんしゃ','のぼる','はやく','あつい','あめ','きた','いえ'],sk:['#BFE3EA','#FFE08A','#CFE38A','#CDBFE0','#F9BFA0','#A9C4DC','#A9D3C0','#8E87C2'],
 ar:[[['A1',10,8,80,82]],[['DEN',6,10,88,76]],[['Y1',2,8,64,78],['A1',54,46,42,46]],[['CAT',4,8,62,66],['A1',56,10,42,44]],[['F1',2,8,60,68],['A1',54,34,44,50]],[['AME',42,34,56,60],['A1',2,6,50,54]],[['NIWA',9,8,82,80]],[['IE',30,12,68,76],['A1',1,6,48,52]]],
 para:[['なにも','どこ','あさ'],['すき','ときどき','あした'],['うえ','した','かぜ','ふく'],['いっしょに','なか','たくさん'],['そら'],[],[],[]],
 ex:[{v:'いく',s:'みず',p:'でんしゃ',d:'うみ',he:1},{v:'おちる',s:'みず',d:'いえ'},{v:'はしる',s:'ねこ',a:'はやく'},{v:'かえる',s:'みず',con:'は',d:'いえ',f:4},{v:'のむ',s:'木',con:'は',o:'みず',f:1}],
 base:['みず'],
 fin:[
  {q:'El primer día, ¿quién prepara la comida?',r:['火','木','ねこ'],p:0,l:2,si:'Cocinó para alguien que no come.'},
  {q:'¿En qué se convierte el agua en el cielo?',r:['くも に なる','かぜ に なる','はな に なる'],p:5,l:0,si:'Hasta ahí le llegó la voz.'},
  {q:'¿Qué pasó la última noche?',r:['だれか が みず を のんだ','みず が でんしゃ に のった','みず が うみ に かえった'],p:7,l:9,si:'Todos dicen que durmieron.'},
  {jp:'はな は うみ に いきたくない',r:['La flor no quiere ir al mar','La flor quiere ir al mar','La flor no fue al mar'],pi:'«たい» es querer. Mira qué trae detrás.',si:'Allá no hay raíces.'},
  {jp:'木 は 、ねこ と かわ で みず を のんだ',r:['El árbol bebió agua en el río con el gato','El gato bebió agua en el río con el árbol','El árbol bebe agua en el río con el gato'],pi:'«は» dice de quién hablamos. El final, si ya pasó.',si:'El río amaneció más bajo.'}],
 pts:[
 {t:'Justo me iba',s:[,,['しずか','つめたい'],,['ゆっくり']],re:[
  {v:'あかるい',s:'ほのお',a:'とても',con:'は',es:'La llama es muy luminosa'},
  {v:'つくる',s:'ねこ',o:'なにも',f:1,con:'は',es:'El gato no prepara nada',ini:['«なにも» es «nada». Como «だれも», va sin pegamento y pide un «no».']},
  {v:'でる',s:'ねこ',o:'いえ',a:'あさ',es:'A la mañana, el gato sale de casa'}],b:[
  {v:'いる',s:'みず',dice:['Mizu','«Hay agua». Así me presentan siempre. Y después alguien dice: «qué sed».'],es:'Hay agua, y es alguien',n:0},
  {v:'くる',s:'みず',d:'いえ',a:'あさ',es:'A la mañana, el agua viene a casa',dice:['La casa','Pasa, siéntate. …¿Por qué cuentas los vasos?'],n:0},
  {v:'しずか',s:'みず',con:'は',dice:['Hi','¡¿POR QUÉ NO DICE NADA?! ¡¿QUÉ SABE?!'],es:'El agua está tranquila',n:1,ini:['«しずか» no termina en い. Cierra como un nombre: しずかだ, しずかじゃない.']},
  {v:'つめたい',s:'みず',con:'は',dice:['Neko','Metí una pata. Me la miró. No dijo nada. Yo tampoco.'],es:'El agua está fría',n:0},
  {v:'いく',s:'みず',a:'ゆっくり',con:'は',dice:['Mizu','No me estoy yendo. Me estoy escurriendo. Es distinto.'],es:'El agua se va despacio',n:1}],
  pr:['きょう の あさ 、いえ に みず が くる|Esta mañana viene el agua a la casa','みず は つめたい 。そして 、しずか だ|El agua es fría. Y es tranquila','火 は ごはん を つくる|El fuego prepara comida','でも 、みず は なにも たべない|Pero el agua no come nada','火 が いう 。「たべない？」|El fuego dice: «¿No comes?»','みず は なにも いわない|El agua no dice nada','みず は ゆっくり いえ を でる|El agua sale despacio de la casa','火 は みず を まつ|El fuego espera al agua'],
  qs:[
  {q:'¿Qué come el agua?',r:['なにも たべない','ごはん を たべる','たまご を たべる'],l:3,si:'El plato quedó servido.'},
  {q:'¿Cómo sale el agua de la casa?',r:['ゆっくり でる','すぐ でる','火 と でる'],l:6,si:'Nadie oyó la puerta.'},
  {q:'Al final, ¿qué hace el fuego?',r:['みず を まつ','ごはん を つくる','いえ を でる'],l:7,si:'Él dice que no la espera.'}]},
 {t:'Un boleto de ida',s:[['でんしゃ','えき'],['のる','おりる']],re:[
  {v:'いう',s:'だれも',f:1,ab:'でも',antes:'だれか が いる|Hay alguien',es:'Pero nadie lo dice'},
  {v:'くる',s:'ねこ',d:'いえ',a:'あした',es:'Mañana el gato viene a casa'},
  {v:'すき',s:'いえ',md:{いえ:{a:'くらい'}},es:'Me gusta la casa oscura',ini:['«すき» es «gustar». Lo que gusta lleva «が»; a quién le gusta, «は».','Si se entiende quién es, no hace falta decirlo.']}],b:[
  {v:'くる',s:'でんしゃ',d:'えき',a:'ときどき',es:'A veces el tren viene a la estación',dice:['El tren','Suban. El último vagón va vacío. Siempre. No miren el último vagón.'],n:0},
  {v:'のる',s:'みず',d:'でんしゃ',dice:['Mizu','¿A dónde va? Me da igual. Con que me aleje.'],es:'El agua se sube al tren',n:0},
  {v:'いく',s:'みず',p:'でんしゃ',ini:['El «で» que ya conoces tiene otro trabajo: también dice en qué viajas. En tren: でんしゃで.'],dice:['El tren','Ocupó un asiento. Y el de al lado. Y el piso. Miraba para atrás.'],es:'El agua va en tren',n:1},
  {k:'baja',op:[{v:'いく',s:'みず',d:'もり',he:1,dice:['Mori','¿Te quedas? Tenemos sed. Los tres. …Digo: hola.'],es:'El agua va hacia el bosque'},{v:'いく',s:'みず',d:'にわ',he:1,dice:['El jardín','¡Una visita! Hace días que no llueve. Qué bien te ves. Qué… fresca.'],es:'El agua va hacia el jardín'}],n:0,ini:['Un pegamento parecido a «に»: «へ». Dice hacia dónde: hacia el bosque, もりへ.','Se escribe «he», pero se dice «e».']},
  {v:'おりる',s:'みず',o:'でんしゃ',dice:['El tren','Subió pesada y bajó pesada. Las dos últimas veces no fue así. Yo no pregunto.'],es:'El agua se baja del tren',n:1},
  {v:'のむ',s:'木',o:'みず',dice:['Ki','Solo un sorbo. Bueno, dos. …No me mires así. Estaba ahí.'],es:'El árbol bebe agua',n:0}],
  pr:['ときどき 、えき に でんしゃ が くる|A veces viene un tren a la estación','みず は でんしゃ に のる|El agua se sube al tren','みず は でんしゃ が すき だ|Al agua le gusta el tren',{k:'baja',o:['みず は でんしゃ で もり へ いく|El agua va en tren hacia el bosque','みず は でんしゃ で にわ へ いく|El agua va en tren hacia el jardín']},'みず は でんしゃ を おりる|El agua se baja del tren','そこ に 木 が いる|Ahí está el árbol','木 は つめたい みず を のむ|El árbol bebe agua fría','木 が いう 。「おいしい 。あした も くる？」|El árbol dice: «Qué rica. ¿Mañana también vienes?»','みず は ちいさく なる|El agua se vuelve pequeña','木 は すこし おおきく なる|El árbol se vuelve un poco más grande'],
  qs:[
  {q:'¿Qué le gusta al agua?',r:['でんしゃ が すき','えき が すき','木 が すき'],l:2,si:'Le gusta lo que se va.'},
  {q:'¿Qué le pregunta el árbol al agua?',r:['あした も くる？','もう いく？','木 が すき？'],l:7,si:'No preguntó por cortesía.'},
  {q:'El árbol ya bebió. ¿Qué le pasa al agua?',r:['ちいさく なる','おおきく なる','でんしゃ に のる'],l:8,si:'Baja con menos de lo que subió.'}]},
 {t:'Arriba no llegan',s:[['なる'],['のぼる','おちる','ゆれる'],,,['はな','あう']],re:[
  {v:'おりる',s:'だれか',p:'えき',es:'Alguien se baja en la estación'},
  {v:'のる',s:'木',d:'でんしゃ',a:'きょう',con:'は',es:'Hoy el árbol se sube al tren'},
  {v:'ふく',s:'かぜ',md:{かぜ:{a:'つめたい'}},ab:'そのとき',antes:'でんしゃ が いく|El tren se va',es:'En ese momento sopla un viento frío'}],b:[
  {v:'なる',s:'みず',cu:'ちいさい',con:'は',dice:['Mizu','Siempre me voy con menos de lo que traje. ¿Nadie lo nota? Yo lo noto.'],es:'El agua se vuelve pequeña',n:0},
  {v:'のぼる',s:'みず',d:'うえ',po:{うえ:'木'},es:'El agua se sube a lo alto del árbol',dice:['Ki','¿Qué haces ahí arriba? Baja. …No te voy a hacer nada. Baja.'],n:0},
  {v:'ゆれる',s:'木',dice:['Ki','Yo no fui. Fue el viento. Yo solo lo aproveché.'],es:'El árbol se sacude',n:1},
  {v:'おちる',s:'みず',d:'した',es:'El agua se cae abajo',dice:['Mizu','Caerse es irse, pero hacia abajo. Y abajo siempre hay alguien.'],n:0},
  {v:'あう',s:'みず',d:'はな',dice:['La flor','Hola. Acércate más. No muerdo. …No tengo con qué.'],es:'El agua se encuentra con una flor',n:1,ini:['«あう» es encontrarse. Con quién, aquí, lleva «に»: はなに あう.']},
  {v:'のむ',s:'はな',o:'みず',tb:1,es:'La flor también bebe agua',con:'も',dice:['La flor','Con permiso. …Gracias. ¿Mañana vuelves?'],n:0}],
  pr:['みず は 木 の うえ に のぼる|El agua se sube a lo alto del árbol','うえ は しずか だ 。だれも いない|Arriba está tranquilo. No hay nadie','でも 、ときどき かぜ が ふく|Pero a veces sopla el viento','木 が ゆれる|El árbol se sacude','みず は した に おちる|El agua se cae abajo','した で 、みず は はな に あう|Abajo, el agua se encuentra con una flor','はな が いう 。「ともだち？」|La flor dice: «¿Amigas?»','はな も みず を のむ|La flor también bebe agua','みず は 、また ちいさく なる|El agua se vuelve pequeña otra vez','みず は なにも いわない|El agua no dice nada'],
  qs:[
  {q:'¿Quién más está arriba?',r:['だれも いない','ねこ が いる','はな が いる'],l:1,si:'Por eso subió.'},
  {q:'¿Con quién se encuentra el agua abajo?',r:['はな','ねこ','火'],l:5,si:'Dice que no muerde.'},
  {q:'¿Qué hace la flor?',r:['みず を のむ','みず を まつ','した に おちる'],l:7,si:'Primero preguntó si eran amigas.'}]},
 {t:'Agua en el agua',s:[['げんき'],['かわ','はしる','はやく']],re:[
  {v:'ゆれる',s:'いえ',md:{いえ:{a:'ふるい'}},es:'La casa vieja se sacude'},
  {v:'ある',s:'はな',d:'にわ',a:'たくさん',es:'En el jardín hay muchas flores'},
  {v:'いく',s:'木',d:'えき',he:1,a:'ゆっくり',es:'El árbol va despacio hacia la estación'}],b:[
  {v:'くる',s:'ねこ',md:{ねこ:{a:'げんき'}},dice:['Neko','Alguien dijo «agua» y salí corriendo. Todavía no sé si detrás o delante.'],es:'El gato enérgico viene',n:0},
  {v:'はいる',s:'みず',d:'なか',po:{なか:'かわ'},es:'El agua se mete adentro del río',dice:['Sensei','Se escondió en el río. Agua en el agua. Es muy buena idea. O muy mala.'],n:0},
  {v:'はしる',s:'ねこ',a:'いっしょに',tb:1,es:'El gato también corre, junto con ella',con:'も',dice:['Neko','No la persigo. Voy para el mismo lado, a la misma velocidad.'],n:1},
  {v:'いく',s:'みず',a:'はやく',con:'は',dice:['Mizu','No miro atrás. Atrás siempre hay alguien con un vaso.'],es:'El agua se va rápido',n:0},
  {v:'いる',s:'みず',f:1,con:'は',dice:['Sensei','Estaba ahí. Miré un segundo al gato, y ya no estaba.'],es:'El agua no está',n:1}],
  pr:['もり に かわ が ある|En el bosque hay un río','みず は かわ の なか に はいる|El agua se mete adentro del río','そこ に 、げんきな ねこ が くる|En eso viene el gato enérgico','みず は はやく いく|El agua se va rápido','ねこ も いっしょに はしる|El gato corre con ella','ねこ が いう 。「いっしょに いく」|El gato dice: «Voy contigo»','かわ に さかな が たくさん いる|En el río hay muchos peces','でも 、みず は 、もう いない|Pero el agua ya no está','ねこ が いう 。「みず？」|El gato dice: «¿Agua?»'],
  qs:[
  {q:'¿Dónde se mete el agua?',r:['かわ の なか','木 の うえ','いえ の なか'],l:1,si:'Agua en el agua. Búscala.'},
  {q:'¿Qué le dice el gato al agua?',r:['いっしょに いく','いっしょに ねる','もう いく？'],l:5,si:'Nadie lo invitó.'},
  {q:'¿Qué hay en el río?',r:['さかな が たくさん いる','はな が たくさん ある','ねこ が いる'],l:6,si:'Muchos ojos. Ninguno vio nada.'}]},
 {t:'Ninguna es ella',s:[['うみ','とおい','かえる']],re:[
  {v:'はしる',s:'木',a:'はやく',tb:1,es:'El árbol también corre rápido',con:'も'},
  {v:'くらい',s:'なか',po:{なか:'かわ'},con:'は',es:'Adentro del río está oscuro'},
  {v:'ねる',s:'ねこ',md:{ねこ:{a:'しずか'}},p:'うえ',es:'Un gato tranquilo duerme arriba'}],b:[
  {v:'とおい',s:'うみ',con:'は',dice:['Sensei','El río tarda tres días en llegar. Se queja todo el camino.'],es:'El mar está lejos',n:0},
  {v:'いく',s:'みず',d:'うみ',he:1,con:'は',dice:['Mizu','Llegué. Era todo agua. Levanté la mano, y nadie supo cuál era yo. Yo tampoco.'],es:'El agua va hacia el mar',n:0,ini:['Delante de un nombre, «たくさん» lleva «の»: たくさんの みず, mucha agua.']},
  {v:'かえる',s:'みず',d:'いえ',p:'でんしゃ',dice:['La casa','Volviste. …Estás más flaca. ¿Quién te hizo eso?'],es:'El agua vuelve a casa en tren',n:1},
  {v:'あつい',s:'火',con:'は',dice:['Hi','¡NO LA TOQUÉ! ¡SOLO LE DIJE BUENAS TARDES! …De cerca.'],es:'El fuego está caliente',n:0},
  {v:'のぼる',s:'みず',d:'そら',es:'El agua sube al cielo',dice:['Sensei','Se hizo vapor. Míralo. Ni para irse usa la puerta.'],n:1},
  {v:'しずか',s:'いえ',con:'は',dice:['La casa','Demasiado. …¿Mizu?'],es:'La casa está tranquila',n:0}],
  pr:['うみ は とおい|El mar está lejos','でも 、みず は うみ へ いく|Pero el agua va hacia el mar','うみ で 、みず は たくさん の みず に あう|En el mar, el agua se encuentra con mucha agua','うみ の みず は なにも いわない|El agua del mar no dice nada','みず は うみ が すき じゃない|Al agua no le gusta el mar','だから 、でんしゃ で いえ に かえる|Por eso vuelve a la casa en tren','でも 、いえ の 火 は とても あつい|Pero el fuego de la casa está muy caliente','みず は そら に のぼる|El agua sube al cielo','火 が いう 。「もう いく？」|El fuego dice: «¿Ya te vas?»','みず は 、もう いえ に いない|El agua ya no está en la casa'],
  qs:[
  {q:'¿Por qué el agua se va del mar?',r:['うみ が すき じゃない','うみ は とても つめたい','うみ に だれも いない'],l:4,si:'Allá nadie sabía cuál era ella.'},
  {q:'¿Cómo vuelve a la casa?',r:['でんしゃ で かえる','ゆっくり かえる','ねこ と かえる'],l:5,si:'El tren no hizo preguntas.'},
  {q:'¿Qué hace el agua cuando el fuego está muy caliente?',r:['そら に のぼる','かわ に はいる','うみ へ いく'],l:7,si:'No usó la puerta.'}]},
 {t:'Una voz abajo',s:[['くも']],re:[
  {v:'とおい',s:'えき',a:'とても',con:'は',es:'La estación está muy lejos'},
  {v:'たべる',s:'ねこ',con:'は',p:'うみ',o:'なにも',f:1,es:'En el mar, el gato no come nada'},
  {v:'かえる',s:'みんな',a:'いっしょに',es:'Todos vuelven juntos'}],b:[
  {v:'ある',s:'くも',dice:['Sensei','Hay una nube. Tiene cara de estar escondiéndose.'],es:'Hay una nube',n:0,ini:['Un nombre no cambia delante de «なる»: lleva «に». くもに なる, volverse nube.']},
  {v:'ねる',s:'みず',f:4,con:'は',fr:3,ini:['Hasta ahora contaste lo que pasa. Hoy vas a contar lo que alguien quiere. Eso termina en たい.','Pon la acción, toca su terminación y busca la fila Deseo. Si no quiere: たくない.','En el muro, quien desea va con «は».'],dice:['Mizu','Aquí no hay nadie. Nadie. Por fin puedo cerrar los ojos. …¿Oyeron eso?'],es:'El agua quiere dormir',n:0},
  {v:'のむ',s:'だれか',o:'みず',dice:['Sensei','Se oye beber, abajo. No es uno. Son muchos.'],es:'Alguien bebe agua',n:1},
  {v:'かえる',s:'みず',d:'いえ',f:4,con:'は',fr:3,ini:['Al hablar, lo que deseas suele llevar «が»: みずが のみたい, quiero beber agua.','Con «を» también se dice.'],dice:['Mizu','No lo digas tan fuerte. Tengo fama de irme.'],es:'El agua quiere volver a casa',n:0},
  {v:'いく',s:'みず',d:'した',f:5,con:'は',fr:3,es:'El agua no quiere ir abajo',dice:['Ame, la lluvia','¿Bajas? Yo te llevo. Pero no elijo dónde caemos. Nunca elegí.'],n:1},
  {k:'cae',op:[{v:'おちる',s:'みず',d:'いえ',dice:['La casa','Entró por la gotera. Corre. Métete aquí. No hagas ruido.'],es:'El agua se cae sobre la casa'},{v:'おちる',s:'みず',d:'にわ',dice:['El jardín','¡Volviste! …Shhh. No, no lo digo yo. Lo dicen las raíces.'],es:'El agua se cae sobre el jardín'}],n:0}],
  pr:['そら で 、みず は くも に なる|En el cielo, el agua se vuelve nube','くも は かぜ と いっしょに ゆっくり いく|La nube va despacio junto con el viento','うえ に は だれも いない|Arriba no hay nadie','みず は ねたい|El agua quiere dormir','でも 、した で だれか が いう|Pero abajo alguien dice','「みず が のみたい」|«Quiero beber agua»','みず は 、した に いきたくない|El agua no quiere ir abajo','でも 、いえ に かえりたい|Pero quiere volver a la casa','かぜ が ふく 。くも が ゆれる 。あめ が ふる|Sopla el viento. La nube se sacude. Llueve',{k:'cae',o:['そして 、みず は いえ に おちる|Y el agua se cae sobre la casa','そして 、みず は にわ に おちる|Y el agua se cae sobre el jardín']}],
  qs:[
  {q:'Arriba no hay nadie. ¿Qué quiere hacer el agua?',r:['ねたい','たべたい','でんしゃ に のりたい'],l:3,si:'No la dejaron.'},
  {q:'¿Qué dice la voz de abajo?',r:['みず が のみたい','みず に あいたい','いえ に かえりたい'],l:5,si:'No sonaba como una sola voz.'},
  {q:'¿Adónde quiere volver el agua?',r:['いえ に かえりたい','うみ に かえりたい','かわ に かえりたい'],l:7,si:'Justo donde tienen sed.'}]},
 {t:'La cuenta de la casa',re:[
  {v:'ある',s:'くも',d:'そら',es:'Hay una nube en el cielo'},
  {v:'たべる',s:'ねこ',o:'さかな',f:4,con:'は',fr:3,es:'El gato quiere comer pescado'},
  {v:'おちる',s:'はな',d:'かわ',a:'きのう',f:2,es:'Ayer la flor se cayó al río',fr:2}],b:[
  {v:'いく',s:'みず',p:'でんしゃ',f:2,con:'は',fr:2,dice:['La casa','Siete veces se fue. Y las siete, más chica que cuando llegó.'],es:'El agua se fue en tren',n:0},
  {v:'ちいさい',s:'みず',a:'とても',f:2,con:'は',fr:2,ini:['Las cualidades en い también tienen pasado: cambian い por かった. つめたい, つめたかった.'],dice:['La casa','Ocho veces vino. La última, por debajo de la puerta. ¿Quieren saber por qué se va? Mírense la boca.'],es:'El agua era muy pequeña',n:0},
  {v:'のむ',s:'木',o:'みず',f:1,con:'は',dice:['Ki','¿Era eso? ¿Era por mí? …Ya no tengo sed. Mentira. Pero me aguanto.'],es:'El árbol no bebe agua',n:1},
  {v:'あう',s:'みず',d:'火',f:4,con:'は',fr:3,dice:['Hi','¡¿CONMIGO?! ¡¿PARA QUÉ?! …Pónganle una silla. Lejos. Pero que me vea.'],es:'El agua quiere encontrarse con el fuego',n:0},
  {v:'のる',s:'みず',d:'でんしゃ',f:5,con:'は',fr:3,dice:['El tren','La esperé tres minutos. Para un tren, eso es una vida.'],es:'El agua no quiere subirse al tren',n:1},
  {v:'いる',s:'みず',d:'いえ',f:4,con:'は',fr:3,dice:['Mizu','Dije «estar». No «servir». …Gracias por entender la diferencia.'],es:'El agua quiere estar en casa',n:0}],
  pr:['きのう 、みず は いえ に かえった|Ayer el agua volvió a la casa','とても ちいさかった|Era muy pequeña','木 も はな も みず を たくさん のんだ|Tanto el árbol como la flor bebieron mucha agua','だから 、みず は いつも いえ を でた|Por eso el agua siempre se iba de la casa','みず が いう 。「ここ に いたい」|El agua dice: «Quiero estar aquí»','木 が いう 。「もう のまない」|El árbol dice: «Ya no bebo más»','はな も いう 。「あした も のまない」|La flor también dice: «Mañana tampoco bebo»','あさ 、えき に でんしゃ が くる|A la mañana viene el tren a la estación','でも 、みず は 、もう のりたくない|Pero el agua ya no quiere subirse','みんな と いっしょに いたい|Quiere estar junto con todos'],
  qs:[
  {q:'¿Cómo era el agua cuando volvió ayer?',r:['とても ちいさかった','とても おおきかった','とても つめたかった'],l:1,si:'Cabía en una cuchara.'},
  {q:'¿Por qué el agua siempre se iba?',r:['木 も はな も みず を のんだ','いえ は とても くらかった','火 が でんき を つけた'],l:2,si:'Nadie había hecho la cuenta.'},
  {q:'¿Qué dice el árbol?',r:['もう のまない','あした も のむ','みず が のみたい'],l:5,si:'Lo dijo con la boca seca.'}]},
 {t:'El vaso de la ventana',s:[,['コップ']],re:[
  {v:'とおい',s:'うみ',a:'とても',f:2,con:'は',fr:2,es:'El mar estaba muy lejos'},
  {v:'でる',s:'木',con:'は',o:'もり',f:5,es:'El árbol no quiere salir del bosque',fr:3},
  {v:'いる',s:'だれも',d:'うみ',wa:'には',f:1,es:'En el mar no hay nadie'}],b:[
  {v:'いる',s:'みず',d:'いえ',con:'は',dice:['La casa','Te guardé una cosa. Está en la ventana. No es para lo que tú crees.'],es:'El agua está en casa',n:0},
  {v:'はいる',s:'みず',d:'コップ',po:{コップ:'いえ'},dice:['La casa','Es una cama. Siempre fue una cama. Los demás lo usaban mal.'],es:'El agua entra al vaso de la casa',n:0},
  {v:'げんき',s:'みず',con:'は',dice:['Mizu','Dormí toda la noche. Conté mis gotas. Estaban todas. No sabía que se podía.'],es:'El agua está enérgica',n:1},
  {v:'ふく',s:'かぜ',a:'ときどき',es:'A veces sopla el viento',dice:['Ki','Ese ruido no soy yo. Es el viento. Hoy no bebí. Quiero que alguien lo anote.'],n:0},
  {k:'fin',op:[{v:'いく',s:'みず',a:'ゆっくり',dice:['La casa','Anda. La ventana queda abierta. Y tu cama, hecha.'],es:'El agua se va despacio'},{v:'ねる',s:'みず',p:'いえ',dice:['La casa','Shhh. Se durmió. Que nadie tenga sed.'],es:'El agua duerme en casa'}],n:0}],
  pr:['まど の そば に 、ふるい コップ が ある|Al lado de la ventana hay un vaso viejo','みず は コップ の なか に はいる|El agua se mete adentro del vaso','なか は とても しずか だ|Adentro está muy tranquilo','みず は コップ が すき だ|Al agua le gusta el vaso','ときどき かぜ が ふく 。はな が ゆれる|A veces sopla el viento. La flor se sacude','でも 、だれも みず を のまない|Pero nadie bebe el agua','みず は げんき だ 。もう ちいさくない|El agua está enérgica. Ya no es pequeña',{k:'fin',o:['みず は かわ へ いく 。そして 、また コップ に かえる|El agua va hacia el río. Y vuelve otra vez al vaso','みず は コップ で ねる|El agua duerme en el vaso']},'あさ 、みず は すこし ちいさく なった|A la mañana, el agua se volvió un poco más pequeña','だれか が みず を のんだ|Alguien bebió el agua'],
  qs:[
  {q:'¿Dónde está el vaso?',r:['まど の そば','だいどころ の なか','木 の した'],l:0,si:'Alguien lo dejó ahí a propósito.'},
  {q:'El agua ya está en el vaso. ¿Quién la bebe?',r:['だれも のまない','みんな が のむ','木 が のむ'],l:5,si:'Por ahora.'},
  {q:'A la mañana, ¿cómo está el agua?',r:['すこし ちいさく なった','すこし おおきく なった','もう いない'],l:8,si:'El vaso no tiene grietas.'}]}]};
