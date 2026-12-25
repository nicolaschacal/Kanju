// ================= Cuarto cuento: la nieve =================
// Palabras nuevas: さむい とける やま みる つき きれい ひ(日) · por fusión: あかり(明かり) · solo para leer: よる あさ
// Forma nueva: cortesía (f 6 y 7), porque Yuki habla así
CUENTOS.nieve={t:'Alguien con frío',k:'ゆき',muro:1,cortes:1,pasado:99,fila:4,una:'#D3E2EC',
 llega:['¿Oyes? Alguien golpea la puerta. Muy bajito, como pidiendo perdón por golpear. Hace una hora que golpea.','Se le está borrando el nombre. Escribe 雪. Son once trazos: tiene mucha ropa puesta. No le des la mano.'],
 trazos:['Un copo. No hay nubes.','Refrescó. ¿Tú abriste la ventana?','Se está poniendo la bufanda. Se queda.',''],
 ya:[['Sensei','¿Oyes? Alguien golpea la puerta. Muy bajito, como pidiendo perdón por golpear. Hace una hora que golpea.'],['Sensei','Es Yuki. La pintaste tú. Pero hasta hoy solo la habíamos visto caer.'],['Yuki','Buenas noches. Si molesto, me derrito. Es un chiste. Más o menos.']],
 tierra:'#EAF3FA',kgc:'#6F93B8',apag:['#A9C1D6','#93AEC6'],
 kg:m=>m>=8?'明':'雪',
 fig:(f,m)=>{if(m>=3)pone(f,'YAMA',34,34,66,42);if(m>=4&&m<8)pone(f,'TSUKI',58,68,30,17);if(m>=8)pone(f,'AKARI',52,64,40,23);pone(f,'YUKI',4,31,64,40)},
 mini:m=>m>=8?'AKARI':'YUKI',
 pw:['ゆき','とける','やま','つき','ひ','あさ','みず','あかり','よる'],
 sk:['#C9DCEC','#F9BFA0','#BFD3C4','#3F4A86','#FFD27A','#FFC65A','#8FC0D6','#FFE9A8','#2C3160'],
 ar:[[['YUKI',14,10,72,76]],[['F1',42,8,56,64],['YUKI',3,8,40,48]],[['YAMA',6,8,88,82]],[['TSUKI',18,14,64,72]],[['YUKI',5,8,54,60],['A1',54,8,42,50]],[['HI2',14,10,72,78]],[['TSUKI',10,40,42,50],['YUKI',46,8,44,46]],[['AKARI',8,8,84,82]],[['YAMA',26,8,72,70],['YUKI',4,8,40,46]]],
 para:[['ふゆ','よる','ちかく'],['それから','とおく'],['いちばん','はじめて'],['ひかり'],['おひさま','かぞく','はる'],[],['まだ'],[],[]],
 ex:[{v:'さむい',s:'ゆき',con:'は',f:6},{v:'かく',s:'ゆき',o:'てがみ',f:6},{v:'はなす',s:'ゆき',q:'つき',f:6},{v:'のぼる',s:'ゆき',d:'やま',f:6,tb:1},{v:'とける',s:'ゆき',con:'は',f:7}],
 base:['ゆき','あかり'],
 fin:[
  {q:'¿Qué dice la montaña al ver a la nieve?',r:['「また？」','「だれ ですか」','「はじめて です」'],p:2,l:7,si:'La montaña sí se acuerda.'},
  {q:'¿A quién quería ver la nieve?',r:['おひさま に あいたい','つき に あいたい','みず に あいたい'],p:4,l:0,si:'Justo a quien no podía.'},
  {q:'¿Cómo está la nieve al final?',r:['もう ひとり じゃないです','まだ ひとり です','もう さむくないです'],p:8,l:3,si:'Frío sí tiene, todavía.'},
  {jp:'火 は 、まど の そば で ゆき を まちました',r:['El fuego esperó a la nieve al lado de la ventana','La nieve esperó al fuego al lado de la ventana','El fuego espera a la nieve al lado de la ventana'],pi:'«を» marca a quién se espera. El final, si ya pasó.',si:'Toda la noche. Sin acercarse.'},
  {jp:'だれ が やま に いきました か',r:['¿Quién fue a la montaña?','¿Quién va a la montaña?','¿Quién vino de la montaña?'],pi:'El verbo es «いく», y ya pasó.',si:'Buena pregunta. Hay huellas de ida.'}],
 pts:[
 {t:'Una visita educada',s:[,,['しろい','さむい']],re:[
  {v:'つめたい',s:'みず',po:{みず:'コップ'},con:'は',es:'El agua del vaso está fría'},
  {v:'ゆれる',s:'はな',p:'にわ',es:'La flor se sacude en el jardín'},
  {v:'おりる',s:'ねこ',o:'でんしゃ',con:'は',f:5,fr:3,es:'El gato no quiere bajarse del tren'}],b:[
  {v:'ふる',s:'ゆき',h:'ふゆ',es:'En invierno nieva',dice:['Ame, la lluvia','A mí no me miren. Yo estoy aquí sentada. Eso no lo mandé yo.'],n:0,ini:['«に» también dice cuándo: ふゆに, en invierno. «よる» suele ir sola.']},
  {v:'いる',s:'ゆき',f:6,fr:4,d:'ちかく',po:{ちかく:'いえ'},es:'Cerca de la casa hay nieve, y es alguien, con cortesía',dice:['Yuki','Buenas noches. Perdón por la hora. ¿Podría pasar? Hace mucho que golpeo.'],ini:['¿Oyes cómo habla? Yuki es muy educada. Pide permiso hasta para caer.','Para hablar así, cambia el final: acciones en ます, cualidades en です. El no: ません. Lo que ya pasó: ました.','No cambia lo que pasa, sino cómo tratas a quien te escucha. Desde aquí, todo el cuento va así.'],n:0},
  {v:'しろい',s:'ゆき',f:6,con:'は',fr:4,dice:['Yuki','Es lo único que tenía limpio.'],es:'La nieve es blanca, con cortesía',n:1},
  {v:'さむい',s:'ゆき',f:6,con:'は',fr:4,ini:['«さむい» es el frío que alguien siente, o el del tiempo.','No es «つめたい», como el agua: ese es el frío de lo que tocas.'],dice:['Yuki','Un poquito. Desde que nací. No se preocupen. No cierren con llave, por favor.'],es:'La nieve tiene frío, con cortesía',n:0},
  {v:'くる',s:'火',f:6,fr:4,a:'よる',es:'El fuego viene de noche, con cortesía',dice:['Hi','¡YO LO ARREGLO! ¡UN ABRAZO Y YA ESTÁ! ¡¿QUIÉN ES?!'],n:1}],
  pr:['ふゆ の よる は さむいです|La noche de invierno es fría','いえ の ちかく に 、だれか います|Cerca de la casa hay alguien','しろいです 。とても ちいさいです|Es blanco. Es muy pequeño','だれか が いいます 。「さむいです」|Alguien dice: «Tengo frío»','いえ は まど を あけます|La casa abre la ventana','ゆき が います|Está la nieve','ゆき は いつも さむいです|La nieve siempre tiene frío','でも 、まど の そば で まちます|Pero espera al lado de la ventana','そこ に 、火 が きます|En eso viene el fuego'],
  qs:[
  {q:'¿Dónde espera la nieve?',r:['まど の そば で','だいどころ で','にわ で'],l:7,si:'La ventana sigue abierta.'},
  {q:'¿Cómo es lo que hay cerca de la casa?',r:['とても ちいさいです','とても おおきいです','とても あかるいです'],l:2,si:'Lo pequeño también golpea la puerta.'},
  {q:'¿Quién viene al final?',r:['火 が きます','ねこ が きます','木 が きます'],l:8,si:'Con los brazos abiertos.'}]},
 {t:'La puerta del refrigerador',s:[['とける'],,['れいぞうこ','あたたかい']],re:[
  {v:'くる',s:'くも',d:'ちかく',md:{くも:{a:'しろい'}},f:6,fr:4,es:'Una nube blanca viene cerca, con cortesía'},
  {v:'さむい',s:'よる',po:{よる:'もり'},con:'は',f:6,fr:4,es:'La noche del bosque es fría, con cortesía'},
  {v:'かえる',s:'さかな',d:'かわ',a:'また',con:'は',f:6,fr:4,es:'El pez vuelve otra vez al río, con cortesía'}],b:[
  {v:'とける',s:'ゆき',f:6,fr:4,dice:['Yuki','No es nada. Era solo un hombro. Tengo otro.'],es:'La nieve se derrite, con cortesía',n:0},
  {v:'いく',s:'火',f:6,fr:4,d:'とおく',he:1,es:'El fuego se va lejos, con cortesía',dice:['Hi','¡YO SOLO QUERÍA…! …Perdón. Voy a estar ahí. Lejos. Cuidándote de mí.'],n:0},
  {v:'あたたかい',s:'いえ',f:6,con:'は',fr:4,dice:['La casa','Gracias. …Ah. No era un elogio. Era un problema.'],es:'La casa está cálida, con cortesía',n:1},
  {v:'ねる',s:'ゆき',p:'れいぞうこ',f:6,con:'は',fr:4,ab:'それから',antes:'ゆき が いえ に はいります|La nieve entra a la casa',es:'Después, la nieve duerme en el refrigerador, con cortesía',dice:['La casa','Cerró la puerta desde adentro. No sabía que se podía.'],n:0,ini:['«それから» es «después»: lo que viene detrás de la frase de antes.']},
  {v:'ねる',s:'ねこ',f:7,con:'は',fr:4,dice:['Neko','Se oye algo en el refrigerador. Repite siempre lo mismo. Muy bajito.'],es:'El gato no duerme, con cortesía',n:1}],
  pr:['火 は とても あついです|El fuego está muy caliente','ゆき は すこし とけます|La nieve se derrite un poco','だから 、火 は とおく へ いきます|Por eso el fuego se va lejos','それから 、ゆき は いえ に はいります|Después, la nieve entra a la casa','でも 、いえ は あたたかいです|Pero la casa está cálida','ゆき が いいます 。「とけます」|La nieve dice: «Me derrito»','ゆき は れいぞうこ で ねます|La nieve duerme en el refrigerador','よる 、れいぞうこ の なか で 、ゆき が いいます|De noche, adentro del refrigerador, la nieve dice','「あいたい」|«Quiero verlo»'],
  qs:[
  {q:'¿Adónde se va el fuego?',r:['とおく へ','もり へ','にわ へ'],l:2,si:'Para cuidarla de él.'},
  {q:'¿Dónde duerme la nieve?',r:['れいぞうこ で','だいどころ で','まど の そば で'],l:6,si:'Cerró desde adentro.'},
  {q:'¿Qué dice la nieve de noche?',r:['「あいたい」','「ねたい」','「かえりたい」'],l:8,si:'No dice a quién.'}]},
 {t:'¿Otra vez?',s:[['やま','たかい'],,,,['みる']],re:[
  {v:'はいる',s:'さかな',d:'れいぞうこ',con:'は',f:7,fr:4,es:'El pescado no entra en el refrigerador, con cortesía'},
  {v:'すき',s:'ごはん',md:{ごはん:{a:'あたたかい'}},f:6,es:'Me gusta la comida caliente, con cortesía',fr:4},
  {v:'おちる',s:'はな',h:'ふゆ',md:{はな:{a:'しろい'}},f:6,fr:4,es:'La flor blanca se cae en invierno, con cortesía'}],b:[
  {v:'だ',s:'ここ',f:6,fr:4,nb:'やま',con:'は',es:'Aquí es la montaña, con cortesía',dice:['Yama, la montaña','…Sí.'],n:0,ini:['Un nombre también puede ser cortés: だ se vuelve です. やまです, es una montaña.']},
  {v:'たかい',s:'やま',f:6,fr:4,a:'いちばん',es:'La montaña es la más alta, con cortesía',dice:['Yama, la montaña','…Lo bastante. Desde aquí se ve llegar a todos.'],n:0,ini:['«いちばん» es «el que más». Va antes de la cualidad: いちばん たかい.']},
  {k:'sube',op:[{v:'のぼる',s:'ねこ',d:'やま',f:6,fr:4,dice:['Neko','Subo contigo. No es por ti. Es que quiero saber qué buscas.'],es:'El gato sube a la montaña, con cortesía'},{v:'のぼる',s:'木',d:'やま',f:6,fr:4,dice:['Ki','Subo contigo. Los árboles no subimos montañas. Que conste que tengo un poco de miedo.'],es:'El árbol sube a la montaña, con cortesía'}],n:0},
  {v:'のぼる',s:'ゆき',d:'やま',f:6,con:'も',tb:1,fr:4,a:'はじめて',es:'La nieve también sube a la montaña por primera vez, con cortesía',dice:['Yuki','Es muy bonito. Nunca había estado aquí. …¿Por qué hay huellas mías?'],n:0},
  {v:'みる',s:'やま',o:'ゆき',f:6,con:'は',fr:4,dice:['Yama, la montaña','…Otra vez tú.'],es:'La montaña mira la nieve, con cortesía',n:1}],
  pr:['いえ の ちかく に 、たかい やま が あります|Cerca de la casa hay una montaña alta','ふゆ の やま は しろいです|La montaña en invierno es blanca','やま が いちばん さむいです|La montaña es donde hace más frío',{k:'sube',o:['ねこ が やま に のぼります|El gato sube a la montaña','木 が やま に のぼります|El árbol sube a la montaña']},'それから 、ゆき も のぼります|Después sube también la nieve','ゆき が いいます 。「はじめて です」|La nieve dice: «Es la primera vez»','やま は ゆき を みます|La montaña mira la nieve','やま が いいます 。「また？」|La montaña dice: «¿Otra vez?»','ゆき は とおく の そら を みます|La nieve mira el cielo lejano'],
  qs:[
  {q:'¿Qué dice la nieve en la montaña?',r:['「はじめて です」','「とても さむいです」','「とても たかいです」'],l:5,si:'La montaña no opina lo mismo.'},
  {q:'¿Qué mira la nieve?',r:['とおく の そら を','いえ の まど を','もり の 木 を'],l:8,si:'Busca a alguien ahí arriba.'},
  {q:'¿Dónde está la montaña?',r:['いえ の ちかく に','もり の なか に','うみ の そば に'],l:0,si:'Siempre estuvo ahí.'}]},
 {t:'Lo que calla la luna',s:[['つき','きれい'],,,['はなす','きく']],re:[
  {v:'たかい',s:'木',p:'もり',a:'いちばん',con:'は',f:6,fr:4,es:'El árbol es el más alto del bosque, con cortesía',ini:['Dónde gana lo dice «で»: もりで いちばん たかい, el más alto del bosque.']},
  {v:'みる',s:'ねこ',o:'うみ',a:'はじめて',con:'は',f:6,fr:4,es:'El gato ve el mar por primera vez, con cortesía'},
  {v:'のぼる',s:'だれ',d:'やま',ka:1,f:6,fr:4,es:'¿Quién sube a la montaña?, con cortesía',ini:['Para preguntar con cortesía, pega «か» al final. Si «だれ», quién, hace algo, va con «が», no con «は».']}],b:[
  {v:'のぼる',s:'つき',f:6,fr:4,dice:['Tsuki, la luna','No se levanten. Paso, ilumino un rato y me voy.'],es:'La luna sube, con cortesía',n:0},
  {v:'きれい',s:'ひかり',f:6,con:'は',fr:4,po:{ひかり:'つき'},es:'La luz de la luna es bonita, con cortesía',dice:['Tsuki, la luna','Gracias. Pero la luz no es mía. …No dije nada. Olvídenlo.'],ini:['Cuidado: «きれい» parece de la familia de おおきい, porque termina en い. No es.','Es de la familia de しずか: para pegarse a alguien pide un «な».'],n:0},
  {v:'みる',s:'つき',o:'ゆき',f:6,con:'は',fr:4,ka:1,es:'¿La luna mira la nieve?, con cortesía',dice:['Yuki','Disculpe la hora. Usted ve todo desde ahí. ¿No me ha visto antes?'],n:1},
  {v:'はなす',s:'ゆき',q:'つき',f:6,con:'は',fr:4,dice:['Tsuki, la luna','Todos los inviernos, querida. Todos los inviernos me preguntas lo mismo.'],es:'La nieve habla con la luna, con cortesía',n:0},
  {v:'きく',s:'ゆき',d:'つき',f:6,con:'は',fr:4,dice:['Yuki','La luz. ¿De quién es la luz?'],es:'La nieve le pregunta a la luna, con cortesía',n:1,ini:['«に» también dice a quién: つきに きく, preguntarle a la luna.']},
  {v:'しずか',s:'つき',f:6,con:'は',fr:4,dice:['Sensei','No contestó. Se tapó con una nube. Las lunas hacen eso cuando no quieren mentir.'],es:'La luna está tranquila, con cortesía',n:0}],
  pr:['よる 、つき が たかい やま の うえ に のぼります|De noche, la luna sube por encima de la montaña alta','つき は そら で いちばん あかるいです|La luna es la más luminosa del cielo','そして 、とても きれいです|Y es muy bonita','ゆき は はじめて つき と はなします|La nieve habla con la luna por primera vez','ゆき が ききます 。「だれ の ひかり ですか」|La nieve pregunta: «¿De quién es la luz?»','つき は なにも いいません|La luna no dice nada','それから 、とおく に いきます|Después se va lejos','よる の そら は くらいです|El cielo de noche está oscuro','ゆき は また いいます 。「あいたい」|La nieve vuelve a decir: «Quiero verlo»'],
  qs:[
  {q:'¿Qué contesta la luna?',r:['なにも いいません','「つき の ひかり です」','「ゆき の ひかり です」'],l:5,si:'Callar también es contestar.'},
  {q:'¿Qué hace la luna después?',r:['とおく に いきます','やま で ねます','いえ に はいります'],l:6,si:'Y se lleva la luz.'}]},
 {t:'A quien no se puede ver',s:[['ひ'],,['てがみ','かく']],re:[
  {v:'とおい',s:'おひさま',a:'とても',con:'は',f:6,fr:4,es:'El sol está muy lejos, con cortesía',ini:['«おひさま» es el sol, como se les dice a los niños.']},
  {v:'はなす',s:'だれ',q:'つき',ka:1,f:6,fr:4,es:'¿Quién habla con la luna?, con cortesía'},
  {v:'ある',s:'はな',d:'やま',md:{はな:{a:'きれい'}},f:6,fr:4,es:'En la montaña hay flores bonitas, con cortesía'}],b:[
  {v:'みる',s:'ゆき',o:'ひ',f:4,con:'は',fr:3,ini:['«ひ» es el sol. Y sí: suena casi igual que el fuego.','Escritos no se confunden: el sol es 日 y el fuego es 火. De oído, se adivina por lo demás.'],dice:['Hi','¿ひ? ¡ESE SOY YO! ¡¿ME BUSCAS A MÍ?! …Ah. El otro. El otro es peor.'],es:'La nieve quiere ver el sol',n:0},
  {v:'とける',s:'かぞく',po:{かぞく:'ゆき'},h:'はる',con:'は',f:8,fr:5,es:'En primavera, la familia de la nieve se derritió, con cortesía',dice:['Yuki','Mi familia lo miró. Todos a la vez, una mañana. Yo llegué tarde.'],n:0},
  {v:'かく',s:'ゆき',o:'てがみ',f:6,con:'は',fr:4,dice:['Yuki','«Estimado señor sol: usted no me conoce. Quizás sea mejor así.»'],es:'La nieve escribe una carta, con cortesía',n:1,ini:['Su carta empieza con «はじめまして», mucho gusto. Suena a はじめて: se dice la primera vez que ves a alguien.']},
  {v:'くる',s:'みず',f:6,fr:4,de:'うみ',es:'El agua viene desde el mar, con cortesía',dice:['Mizu','Llegamos. Venimos muchos. …¿No nos reconoces? Cambiamos un poco.'],n:0,ini:['«から» dice desde dónde: うみから, desde el mar.']},
  {v:'だ',s:'かぞく',f:6,con:'は',fr:4,po:{かぞく:'ゆき'},nb:'みず',es:'La familia de la nieve es agua, con cortesía',dice:['Mizu','No duele. Uno se estira. Después se sube, y después se baja. Ya vas a ver.'],n:1},
  {v:'きく',s:'ゆき',d:'みず',f:6,con:'は',fr:4,dice:['Mizu','¿Que si se vuelve? Siempre. Lo que no siempre se trae es la memoria.'],es:'La nieve le pregunta al agua, con cortesía',n:0}],
  pr:['ゆき が いいます 。「おひさま に あいたい」|La nieve dice: «Quiero encontrarme con el sol»','でも 、おひさま は とても あついです|Pero el sol está muy caliente','はる に 、ゆき の かぞく は みんな とけました|En primavera, toda la familia de la nieve se derritió','だから 、ゆき は てがみ を かきます|Por eso la nieve escribe una carta','「おひさま 、はじめまして」|«Señor sol, mucho gusto»','うみ から 、みず が きます|Desde el mar viene el agua','みず も ゆき の かぞく です|El agua también es familia de la nieve','ゆき が ききます 。「とけますか」|La nieve pregunta: «¿Me derrito?»','みず が いいます 。「とけます 。でも 、また ゆき に なります」|El agua dice: «Te derrites. Pero otra vez te vuelves nieve»','あした 、ゆき は おひさま に あいます|Mañana la nieve se encuentra con el sol'],
  qs:[
  {q:'¿Qué le pasó a la familia de la nieve?',r:['はる に とけました','ふゆ に とけました','やま に いきました'],l:2,si:'Todos, la misma primavera.'},
  {q:'¿De dónde viene el agua?',r:['うみ から','かわ から','やま から'],l:5,si:'Un viaje largo. Llegó cambiada.'},
  {q:'Según el agua, ¿qué pasa después de derretirse?',r:['また ゆき に なります','くも に なります','もう かえりません'],l:8,si:'El agua ya hizo ese viaje.'}]},
 {t:'La primera mañana',s:[,['おきる'],,,,['よむ']],re:[
  {v:'かえる',s:'ねこ',de:'もり',con:'は',f:8,fr:5,es:'El gato volvió del bosque, con cortesía'},
  {v:'あたたかい',s:'やま',po:{やま:'はる'},con:'は',f:6,fr:4,es:'La montaña en primavera es cálida, con cortesía'},
  {v:'ねる',s:'火',p:'とおく',ab:'それから',antes:'火 が ごはん を つくります|El fuego prepara la comida',con:'は',f:6,fr:4,es:'Después, el fuego duerme lejos, con cortesía'}],b:[
  {k:'espera',op:[{v:'いる',s:'ゆき',d:'やま',f:6,fr:4,dice:['Yama, la montaña','…Aquí es donde llega primero. …Siempre eliges aquí.'],es:'La nieve está en la montaña, con cortesía'},{v:'いる',s:'ゆき',d:'いえ',f:6,fr:4,dice:['La casa','Te corrí la cortina. Dos dedos. ¿Estás segura? Tres dedos ya no se puede cerrar.'],es:'La nieve está en casa, con cortesía'}],n:0},
  {v:'おきる',s:'ねこ',f:6,fr:4,dice:['Neko','Hay demasiado silencio. El refrigerador está abierto.'],es:'El gato se despierta, con cortesía',n:0},
  {v:'のぼる',s:'ひ',f:6,fr:4,dice:['Nichi, el sol','¡Buenos días a todos! ¿Hola? ¿Por qué cierran los ojos? ¿Por qué cierran siempre los ojos?'],es:'El sol sube, con cortesía',n:1},
  {v:'みる',s:'ゆき',o:'ひ',f:6,con:'は',fr:4,dice:['Yuki','Es muy… ay. Es mucho más… ay. Valió la pena. Ay.'],es:'La nieve mira el sol, con cortesía',n:0},
  {v:'とける',s:'ゆき',f:6,fr:4,dice:['Nichi, el sol','¡No, no, no! ¡Perdón! Siempre me pasa. Por eso nunca tengo visitas.'],es:'La nieve se derrite, con cortesía',n:1},
  {v:'よむ',s:'ひ',o:'てがみ',f:6,po:{てがみ:'ゆき'},fr:4,dice:['Nichi, el sol','«Estimado señor sol»… Ya tengo una igual. Tengo muchas iguales. …¿Todas son tuyas?'],es:'El sol lee la carta de la nieve, con cortesía',n:0}],
  pr:[{k:'espera',o:['ゆき は やま に います|La nieve está en la montaña','ゆき は いえ に います|La nieve está en la casa']},'ふゆ の あさ です 。みんな が おきます|Es una mañana de invierno. Todos se despiertan','おひさま が のぼります|El sol sale','ゆき は はじめて おひさま を みます|La nieve ve el sol por primera vez','ひかり は とても あたたかいです|La luz es muy cálida','ゆき が いいます 。「きれいです」|La nieve dice: «Es bonito»','そして 、とけます|Y se derrite','ゆき は 、もう いません|La nieve ya no está','そこ に てがみ が あります|Ahí hay una carta','おひさま は てがみ を よみます|El sol lee la carta'],
  qs:[
  {q:'¿Qué dice la nieve al ver el sol?',r:['「きれいです」','「あついです」','「とおいです」'],l:5,si:'Fue lo último que dijo.'},
  {q:'La nieve ya no está. ¿Qué hay ahí?',r:['てがみ が あります','みず が あります','なにも ありません'],l:8,si:'El papel no se derrite.'},
  {q:'¿Quién lee la carta?',r:['おひさま が よみます','ねこ が よみます','つき が よみます'],l:9,si:'La recibió un poco tarde.'}]},
 {t:'Lo que cabe en un vaso',s:[,['かす']],re:[
  {v:'おきる',s:'ねこ',a:'まいばん',con:'は',f:6,fr:4,es:'El gato se despierta todas las noches, con cortesía'},
  {v:'よむ',s:'木',o:'てがみ',a:'ゆっくり',con:'は',f:6,fr:4,es:'El árbol lee una carta despacio, con cortesía'},
  {v:'みる',s:'はな',o:'おひさま',con:'は',f:6,fr:4,es:'La flor mira el sol, con cortesía'}],b:[
  {v:'ちいさい',s:'ゆき',f:6,con:'は',fr:4,a:'まだ',es:'La nieve todavía es pequeña, con cortesía',dice:['Yuki','Estoy bien. Queda lo importante. Es muy poquito, pero es lo importante.'],n:0,ini:['«まだ» es «todavía». Va sin pegamento.']},
  {v:'かす',s:'あめ',o:'くも',d:'ゆき',f:6,fr:4,dice:['Ame, la lluvia','Siempre vuelve por aquí. Le tengo guardada la mejor.'],es:'La lluvia le presta una nube a la nieve, con cortesía',n:0},
  {v:'ちいさい',s:'ゆき',f:7,fr:4,con:'は',a:'もう',es:'La nieve ya no es pequeña, con cortesía',dice:['Ame, la lluvia','Le bajé la temperatura yo misma, a soplidos. Ya le tomé la mano.'],n:1,ini:['El no cortés de una cualidad: くない y, detrás, です. ちいさくないです.']},
  {v:'くる',s:'つき',f:6,con:'も',tb:1,fr:4,dice:['Tsuki, la luna','Perdón por callarme. Me da vergüenza. ¿De verdad no lo adivinas?'],es:'La luna también viene, con cortesía',n:0},
  {v:'みる',s:'つき',o:'ひ',f:6,con:'は',fr:4,dice:['Tsuki, la luna','La luz es de él. Todas las noches me la presta, para que alguien pueda mirarlo sin quemarse.'],es:'La luna mira el sol, con cortesía',n:1},
  {v:'かく',s:'ひ',o:'てがみ',f:6,fr:4,dice:['Nichi, el sol','«Querida nieve: perdón por lo de ayer.» …¿Queda muy caluroso?'],es:'El sol escribe una carta, con cortesía',n:0}],
  pr:['コップ の なか に 、ちいさい ゆき が います|Adentro del vaso está la nieve, pequeña','ゆき は まだ います|La nieve todavía está','あめ も ゆき の かぞく です|La lluvia también es familia de la nieve','あめ が ゆき に くも を かします|La lluvia le presta una nube a la nieve','よる 、ゆき が たくさん ふります|De noche nieva mucho','ゆき は 、もう ちいさくないです|La nieve ya no es pequeña','それから 、つき が ちかく に きます|Después, la luna viene cerca','つき が いいます 。「おひさま の ひかり です」|La luna dice: «Es la luz del sol»','おひさま は まいばん つき に ひかり を かします|El sol le presta luz a la luna todas las noches','ゆき は 、まいばん おひさま の ひかり を みました|La nieve vio la luz del sol todas las noches'],
  qs:[
  {q:'¿Dónde está la nieve?',r:['コップ の なか に','れいぞうこ の なか に','いえ の ちかく に'],l:0,si:'Queda muy poca.'},
  {q:'¿Qué le presta la lluvia a la nieve?',r:['くも を かします','コップ を かします','ひかり を かします'],l:3,si:'Nadie pregunta cuándo se devuelve.'},
  {q:'¿Qué luz es, según la luna?',r:['おひさま の ひかり です','ゆき の ひかり です','火 の ひかり です'],l:7,si:'La nieve ya la conocía.'}]},
 {t:'Una hora para los dos',re:[
  {v:'かす',s:'ねこ',o:'さかな',con:'は',f:7,fr:4,es:'El gato no presta el pescado, con cortesía'},
  {v:'つめたい',s:'かぜ',a:'もう',con:'は',f:7,fr:4,es:'El viento ya no está frío, con cortesía'},
  {v:'いる',d:'ここ',a:'まだ',ka:1,sin:1,f:6,fr:4,es:'¿Todavía estás aquí?, con cortesía'}],b:[
  {fus:['ひ','つき','あかり'],n:1,pide:'Pega el sol sobre la luna',tx:'',dice:['Akari','Hay una hora en que estamos los dos en el cielo. Dura poco. Ven, rápido, despacito.']},
  {v:'みる',s:'ゆき',o:'あかり',f:6,con:'は',fr:4,dice:['Yuki','…Es él. Lo vi todas las noches, y nadie me dijo que era él.'],es:'La nieve mira la luz, con cortesía',n:0,ini:['«もう すぐ», juntas, es «pronto».']},
  {v:'とける',s:'ゆき',f:7,con:'は',fr:4,dice:['Nichi, el sol','¿Me está mirando? ¿Me está mirando y sigue ahí? No se muevan. Nadie se mueva.'],es:'La nieve no se derrite, con cortesía',n:1},
  {v:'はなす',s:'ゆき',q:'ひ',f:6,con:'は',fr:4,dice:['Yuki','Mucho gusto. …Perdón. —No, perdón yo. —No, por favor, perdón yo.'],es:'La nieve habla con el sol, con cortesía',n:0},
  {v:'きれい',s:'ゆき',a:'とても',f:6,con:'は',fr:4,dice:['Nichi, el sol','Voy a acordarme yo. Por los dos. Todos los inviernos.'],es:'La nieve es muy bonita, con cortesía',n:1}],
  pr:['まだ よる です 。でも 、もう すぐ あさ です|Todavía es de noche. Pero pronto es la mañana','おひさま が とおく で おきます|El sol se despierta a lo lejos','つき も まだ そら に います|La luna también está todavía en el cielo','つき と おひさま は 、あかり に なります|La luna y el sol se vuelven una luz','ゆき は あかり を みます|La nieve mira la luz','でも 、とけません|Pero no se derrite','ゆき は おひさま の てがみ を よみます|La nieve lee la carta del sol','それから 、おひさま と はなします|Después habla con el sol','おひさま が いいます 。「はじめまして」|El sol dice: «Mucho gusto»','いちばん きれいな あさ です|Es la mañana más bonita'],
  qs:[
  {q:'¿Dónde se despierta el sol?',r:['とおく で','いえ の ちかく で','やま の うえ で'],l:1,si:'Esta vez guarda distancia.'},
  {q:'La nieve mira la luz. ¿Qué le pasa?',r:['とけません','すこし とけます','もう いません'],l:5,si:'Que nadie se mueva.'},
  {q:'¿De quién es la carta que lee la nieve?',r:['おひさま の てがみ です','つき の てがみ です','みず の てがみ です'],l:6,si:'Alguien le contestó.'}]},
 {t:'Buenas noches',re:[
  {v:'とおい',s:'あかり',a:'まだ',con:'は',f:6,fr:4,es:'La luz todavía está lejos, con cortesía'},
  {v:'きれい',s:'ひかり',po:{ひかり:'うみ'},con:'は',f:6,fr:4,es:'La luz del mar es bonita, con cortesía'},
  {v:'はなす',s:'だれか',p:'ここ',f:8,fr:5,es:'Alguien habló aquí, con cortesía'}],b:[
  {v:'みる',s:'火',o:'ゆき',f:6,con:'は',fr:4,dice:['Hi','Desde aquí. Tres metros. Esto también es un abrazo, ¿no? ¡¿NO?!'],es:'El fuego mira la nieve, con cortesía',n:0},
  {v:'さむい',s:'ゆき',f:6,con:'は',fr:4,dice:['Yuki','Sí, todavía. Pero ya no lo digo para que me abran. Lo digo para que se acerquen un poquito.'],es:'La nieve tiene frío, con cortesía',n:0},
  {v:'くる',s:'ひ',f:6,con:'も',tb:1,fr:4,dice:['Nichi, el sol','Vengo con lentes oscuros. Son para ustedes. Repártanlos.'],es:'El sol también viene, con cortesía',n:1},
  {v:'だ',s:'ゆき',f:7,fr:4,con:'は',a:'もう',nb:'ひとり',es:'La nieve ya no está sola, con cortesía',dice:['Neko','Le dije que si se olvida, yo le cuento. Tengo buena memoria para lo que me debe comida.'],n:0,ini:['Lo mismo con un nombre: じゃない y, detrás, です. ひとりじゃないです, no está sola.']},
  {k:'duerme',op:[{v:'ねる',s:'ゆき',p:'やま',f:6,fr:4,dice:['Yama, la montaña','…Buenas noches. Hasta la próxima primera vez.'],es:'La nieve duerme en la montaña, con cortesía'},{v:'ねる',s:'ゆき',p:'いえ',f:6,fr:4,dice:['La casa','El refrigerador es tuyo. Le puse tu nombre, por si acaso.'],es:'La nieve duerme en casa, con cortesía'}],n:0}],
  pr:['ふゆ の よる です 。みんな が います|Es una noche de invierno. Están todos','火 は とおく で ゆき を みます|El fuego mira la nieve desde lejos','ゆき は 、まだ さむいです|La nieve todavía tiene frío','でも 、もう ひとり じゃないです|Pero ya no está sola',{k:'duerme',o:['ゆき は やま で ねます|La nieve duerme en la montaña','ゆき は いえ で ねます|La nieve duerme en casa']},'もう すぐ はる です|Pronto es primavera','でも 、ゆき は また きます|Pero la nieve va a venir otra vez','あさ 、いえ に てがみ が あります|A la mañana hay una carta en la casa','てがみ は しろいです 。とても つめたいです|La carta es blanca. Está muy fría','だれ の てがみ ですか|¿De quién es la carta?'],
  qs:[
  {q:'¿Desde dónde mira el fuego a la nieve?',r:['とおく で','まど の そば で','ゆき の ちかく で'],l:1,si:'Tres metros. Los midió.'},
  {q:'Pronto es primavera. ¿Y la nieve?',r:['また きます','もう きません','まだ ここ に います'],l:6,si:'Dirá que es la primera vez.'},
  {q:'¿Cómo está la carta?',r:['とても つめたいです','とても あたたかいです','とても ふるいです'],l:8,si:'Acaba de llegar.'}]}]};
