// ================= Quinto cuento: el perro =================
CUENTOS.perro={t:'El perro que llegaba tarde',k:'いぬ',muro:1,pasado:0,tierra:'#8791C6',kgc:'#1D2345',apag:['#7E88B4','#6B75A2'],una:'#A7AECF',
 llega:['Shhh. ¿Oyes esas patas? Vienen de la estación. Son cuatro. …Espera. Cuéntalas otra vez.','Es un perro, y es bueno. Sale a las seis y llega a las ocho. El camino es de diez minutos.','Escribe 犬. Es 大, «grande», con un punto arriba, justo detrás de la cabeza. No le digas que está ahí.'],
 trazos:['Una línea. Es el camino, de noche.','Ya tiene patas. Ya camina.','Listo. …No. Todavía falta el punto.',''],
 kg:()=>'犬',
 fig:(f,m)=>{pone(f,'INU',6,31,82,43);if(m>=5)pone(f,'TSUKI',64,72,28,16)},
 mini:()=>'INU',
 pw:['あるく','とまる','ばんごはん','しちじ','だれか','つく','うしろ','みんな'],sk:['#C5CBE6','#FFE08A','#F9BFA0','#A9D3C0','#CDBFE0','#3F4A86','#FFD27A','#8E87C2'],
 ar:[[['EKI',8,8,84,80]],[['INU',8,8,82,80]],[['CAT',4,8,54,68],['F1',56,8,42,52]],[['IE',12,8,78,82]],[['HANA',4,8,50,66],['Y1',52,8,46,54]],[['TSUKI',36,34,60,60],['IE',2,6,46,52]],[['INU',8,8,82,80]],[['IE',30,12,68,76],['INU',0,6,50,52]]],
 para:[['みち','おと','ぺた'],['こわい','ちょっと','じゅっぷん'],['そと'],['まえ','どうして','おなか'],['だいじょうぶ'],['ごろ'],[],[]],
 ex:[{v:'つく',s:'いぬ',h:'はちじ',d:'いえ'},{v:'とまる',s:'だれか',tb:1},{v:'はしる',s:'いぬ',a:'いま',f:10},{v:'あるく',s:'いぬ',de:'えき',a_:'いえ'},{v:'みる',s:'いぬ',con:'は',o:'うしろ',f:1}],
 base:['いぬ'],
 fin:[
  {q:'El perro descansa. ¿Y alguien, detrás?',r:['だれか も やすんでいる','だれか が はしっている','だれか が まだ あるいている'],p:2,l:8,si:'Las colas también se cansan.'},
  {q:'¿Por qué el perro no va directo a la casa?',r:['だれか も いえ に くる','ばんごはん は まだ はじまらない','いえ は とても とおい'],p:4,l:7,si:'La cuidaba de su propia cola.'},
  {q:'¿Qué pasa con el ruido al final?',r:['おと が とまる','おと は まだ とまらない','おと が ちいさく なる'],p:7,l:9,si:'Justo delante de la puerta.'},
  {jp:'ねこ は とけい の まえ で やすんでいる',r:['El gato está descansando delante del reloj','El gato está descansando detrás del reloj','El gato no está descansando delante del reloj'],pi:'Mira la palabra detrás de «の»: dice dónde.',si:'El reloj hace menos ruido, por respeto.'},
  {jp:'しっぽ は しちじ から はちじ まで ねた',r:['La cola durmió desde las siete hasta las ocho','La cola durmió desde las ocho hasta las siete','La cola duerme desde las siete hasta las ocho'],pi:'Cada pegamento va detrás de su hora. El final, si ya pasó.',si:'Una hora entera. El perro, ninguna.'}],
 pts:[
 {t:'Cuatro patas',s:[['ろくじ','しっぽ','ながい'],,['あるく','うしろ']],re:[
  {v:'ある',s:'みち',d:'もり',md:{みち:{a:'くらい'}},es:'En el bosque hay un camino oscuro'},
  {sal:['ぺた','ぺた','ねこ','が','くる'],es:'Paf, paf: viene el gato',ini:['«ぺた» es un sonido: un paso blando, o mojado.']},
  {v:'よむ',s:'ゆき',q:'ともだち',o:'てがみ',con:'は',f:8,fr:5,es:'La nieve leyó la carta con un amigo, con cortesía'}],b:[
  {v:'おりる',s:'いぬ',o:'でんしゃ',h:'ろくじ',ini:['La hora también lleva «に»: a las seis, ろくじに.'],dice:['El tren','Bajó uno. Yo conté uno. Pero la puerta tardó en cerrarse, como si bajaran dos.'],es:'El perro se baja del tren a las seis',n:0},
  {v:'ながい',s:'しっぽ',con:'は',po:{しっぽ:'いぬ'},dice:['Inu, el perro','Es de familia. Nunca la vi entera. ¿Por qué? ¿Tiene algo?'],es:'La cola del perro es larga',n:0},
  {v:'あるく',s:'いぬ',a:'ゆっくり',dice:['Sensei','Tac, tac, tac, tac. Cuatro patas. Cuéntalas conmigo.'],es:'El perro camina despacio',n:1},
  {v:'あるく',s:'だれか',o:'うしろ',ini:['«を» también marca por dónde caminas o corres: うしろを あるく, caminar por detrás.'],dice:['Sensei','Tac, tac, tac, tac. …Paf. Cinco.'],es:'Alguien camina detrás',n:0},
  {v:'する',s:'おと',p:'うしろ',es:'Atrás se oye un ruido',dice:['Inu, el perro','No hay nada. Y no voy a mirar, porque no hay nada.'],n:1,ini:['«おと が する»: se oye un ruido. «する» es hacer. Si no se oye nada: «しない».']}],
  pr:['ろくじ に 、いぬ が でんしゃ を おりる|A las seis, el perro se baja del tren','いぬ の しっぽ は とても ながい|La cola del perro es muy larga','よる の みち は くらい|El camino de noche está oscuro','いぬ は ゆっくり あるく|El perro camina despacio','うしろ で おと が する|Atrás se oye un ruido','「ぺた 、ぺた 、ぺた」|«Paf, paf, paf»','いぬ は きく 。「だれか いる？」|El perro pregunta: «¿Hay alguien?»','おと は 、もう しない|El ruido ya no se oye','でも 、いぬ は うしろ を みない|Pero el perro no mira atrás'],
  qs:[
  {q:'¿Cómo es la cola del perro?',r:['とても ながい','とても ちいさい','とても しろい'],l:1,si:'Y él nunca la vio entera.'},
  {q:'¿Qué pasa atrás?',r:['おと が する','かぜ が ふく','ねこ が くる'],l:4,si:'No es la cola. Eso dice él.'},
  {q:'¿Qué hace el perro al final?',r:['うしろ を みない','うしろ を みる','うしろ を あるく'],l:8,si:'Mirar sería admitir que hay algo.'}]},
 {t:'Si se para, se para',s:[['とまる'],,['いそぐ','なく']],re:[
  {sal:['ろくじ','じゅっぷん','に','でんしゃ','が','くる'],es:'El tren viene a las seis y diez',ini:['Los minutos van detrás de la hora: ろくじ じゅっぷん, las seis y diez.']},
  {sal:['ここ','で','まって'],es:'Espera aquí',ini:['«まって» sale de «まつ». Así, sola, se la dices a alguien de confianza: «espera».']},
  {v:'する',s:'おと',p:'だいどころ',es:'En la cocina se oye un ruido'}],b:[
  {v:'とまる',s:'いぬ',p:'みち',es:'El perro se para en el camino',dice:['Sensei','Tac, tac, tac, tac. Nada.'],n:0},
  {v:'とまる',s:'おと',con:'も',tb:1,es:'El ruido también se para',dice:['Sensei','…Paf. Y nada.'],n:0},
  {v:'いそぐ',s:'いぬ',a:'ちょっと',es:'El perro se apura un poco',dice:['Inu, el perro','No tengo miedo. Tengo prisa. Se parecen mucho.'],n:1},
  {v:'こわい',s:'みち',con:'は',md:{みち:{a:'くらい'}},es:'El camino oscuro da miedo',dice:['Sensei','Yo quería contar uno de gatos. Tú abriste este.'],n:0,ini:['«こわい» es «da miedo». Dicho a secas, es «tengo miedo».']},
  {v:'なく',s:'いぬ',dice:['Inu, el perro','¡Guau! …No contesta nadie. Eso es peor que si contestara.'],es:'El perro ladra',n:1},
  {v:'はしる',s:'だれか',o:'うしろ',dice:['La flor','Él pasó sin saludarme, y siempre saluda. Después pasó algo más. Eso tampoco saludó.'],es:'Alguien corre detrás',n:0}],
  pr:['ろくじ じゅっぷん に 、いぬ は みち で とまる|A las seis y diez, el perro se para en el camino','だれか も とまる|Alguien también se para','いぬ は ちょっと まつ 。だれか も まつ|El perro espera un poco. Alguien también espera','いぬ は いそぐ 。だれか も いそぐ|El perro se apura. Alguien también se apura','いぬ は はしる 。だれか も はしる|El perro corre. Alguien también corre','「ぺた 、ぺた 、ぺた」|«Paf, paf, paf»','いぬ は すこし なく|El perro ladra un poco','いぬ は いう 。「こわい」|El perro dice: «Tengo miedo»','うしろ で 、だれか が いう|Atrás, alguien dice','「まって」|«Espera»'],
  qs:[
  {q:'¿Dónde se para el perro?',r:['みち で','えき で','もり で'],l:0,si:'Justo donde no hay luz.'},
  {q:'¿Qué dice el perro?',r:['「こわい」','「さむい」','「だれ？」'],l:7,si:'Lo dijo bajito. Igual lo oyeron.'},
  {q:'¿Qué dice alguien, atrás?',r:['「まって」','「こわい」','「はやく」'],l:9,si:'Y lo pide con confianza.'}]},
 {t:'Lo que oye el gato',s:[['いま','ばんごはん'],,,['やすむ']],re:[
  {sal:['ねこ','は','ろくじ','はん','に','おきる'],es:'El gato se despierta a las seis y media',ini:['«はん» es «y media». También va detrás de la hora.']},
  {sal:['あした','ゆき','が','ふる','のかな'],es:'¿Nevará mañana?',ini:['«のかな», al final, es preguntarse algo a solas: «¿será que…?».']},
  {v:'こわい',s:'うみ',po:{うみ:'よる'},con:'は',a:'ちょっと',es:'El mar de noche da un poco de miedo'}],b:[
  {v:'はしる',s:'いぬ',a:'いま',f:10,te:1,ini:['«て» sale del pasado de la acción: た pasa a て, y だ pasa a で. はしった, はしって. のんだ, のんで.','En el muro, con «て» sola la frase no termina. Queda con la puerta abierta, y algo tiene que entrar.','Pega «いる» detrás: está pasando ahora. はしって いる, está corriendo. Si no: はしって いない.','«いま», ahora, va sin pegamento.'],dice:['Ki','Pasó corriendo. Le dije hola. Le dije hola también al que venía después. No me contestó.'],es:'Ahora el perro está corriendo',n:0},
  {v:'つくる',s:'火',o:'ばんごはん',f:10,te:1,dice:['Hi','¡NO ESTOY TEMBLANDO! ¡LAS LLAMAS SE MUEVEN ASÍ! …¿Qué fue eso?'],es:'El fuego está preparando la cena',n:0},
  {v:'ねる',s:'ねこ',f:11,con:'は',te:1,dice:['Neko','Oigo cuatro patas. Esas son de él. Y oigo otra cosa. Esa no sé de quién es.'],es:'El gato no está durmiendo',n:1},
  {k:'queda',op:[{v:'やすむ',s:'いぬ',p:'かわ',dice:['El río','Se escondió a mi lado, bajito. Le habría dicho que en el agua se refleja todo.'],es:'El perro descansa en el río'},{v:'やすむ',s:'いぬ',p:'もり',dice:['Mori','Se escondió entre nosotros. Nos contamos, para estar seguros. Sobraba uno.'],es:'El perro descansa en el bosque'}],n:0},
  {v:'まつ',s:'だれか',f:10,te:1,p:'そと',es:'Alguien está esperando afuera',dice:['Sensei','No se acerca. No se va. Espera. Es lo peor que puede hacer.'],n:1}],
  pr:['ろくじ はん に 、火 は ばんごはん を つくっている|A las seis y media, el fuego está preparando la cena','ねこ は まど の そば で みち を みている|Al lado de la ventana, el gato está mirando el camino','そと で おと が する|Afuera se oye un ruido','火 が きく 。「いぬ？」|El fuego pregunta: «¿El perro?»','ねこ が いう 。「いぬ じゃない」|El gato dice: «No es el perro»','火 が いう 。「こわい」|El fuego dice: «Tengo miedo»','いぬ は まだ いえ に かえらない|El perro todavía no vuelve a la casa',{k:'queda',o:['いぬ は かわ の そば で やすんでいる|El perro está descansando al lado del río','いぬ は もり で やすんでいる|El perro está descansando en el bosque']},'いぬ の うしろ で 、だれか も やすんでいる|Detrás del perro, alguien también está descansando','いぬ は いえ に かえる のかな|¿Volverá el perro a la casa?'],
  qs:[
  {q:'¿Qué está haciendo el fuego?',r:['ばんごはん を つくっている','ばんごはん を たべている','かわ で やすんでいる'],l:0,si:'Dice que no tiembla.'},
  {q:'¿Qué está mirando el gato?',r:['みち を みている','つき を みている','火 を みている'],l:1,si:'Y no parpadea.'},
  {q:'¿Qué dice el gato del ruido?',r:['「いぬ じゃない」','「いぬ だ」','「だれも いない」'],l:4,si:'El gato sabe contar patas.'}]},
 {t:'Las siete, siempre',s:[['とけい','しちじ','まいにち'],,['おそい','はじまる'],['まだ']],re:[
  {sal:['ねこ','は','おなか','が','すいた'],es:'El gato tiene hambre',ini:['«おなか» es la panza; «すいた», que se vació. Juntas: tener hambre.']},
  {sal:['どうして','ゆき','は','しろい','のかな'],es:'¿Por qué será blanca la nieve?',ini:['«どうして» es «por qué». Va antes de lo que preguntas.']},
  {v:'たべる',s:'木',o:'ばんごはん',p:'そと',con:'は',f:10,te:1,es:'El árbol está comiendo la cena afuera'}],b:[
  {v:'とまる',s:'とけい',h:'しちじ',a:'まいにち',dice:['El reloj','No estoy roto. A esta hora escucho, y no puedo hacer las dos cosas.'],es:'Todos los días el reloj se para a las siete',n:0,ini:['«まいにち» va sola, sin pegamento.']},
  {v:'いる',s:'ねこ',d:'まえ',po:{まえ:'とけい'},es:'El gato está delante del reloj',dice:['Neko','Se paró. Ayer también. No me gusta que él oiga algo que yo no oigo.'],n:0,ini:['«まえ» es delante. Se usa como «そば»: とけい の まえ, delante del reloj.']},
  {v:'おそい',s:'いぬ',con:'は',ini:['«おそい» es lento, y también que llega tarde.'],dice:['La casa','Sale a las seis. El camino es corto. Era corto, la última vez que lo miré.'],es:'El perro es lento',n:1},
  {v:'はじまる',s:'ばんごはん',a:'まだ',f:1,con:'は',dice:['La casa','Está servida. Nadie se sienta. Nadie dice por qué.'],es:'La cena todavía no empieza',n:0},
  {v:'つける',s:'いえ',o:'でんき',dice:['La casa','Las prendo todas. También la del pasillo. Nunca me gustó el pasillo.'],es:'La casa prende la luz',n:1}],
  pr:['とけい は まいにち しちじ に とまる|El reloj se para todos los días a las siete','ばんごはん は しちじ に はじまる|La cena empieza a las siete','どうして いぬ は おそい のかな|¿Por qué tardará el perro?','火 が いう 。「おなか が すいた」|El fuego dice: «Tengo hambre»','いえ が いう 。「いぬ は もう すぐ くる」|La casa dice: «El perro viene pronto»','いま 、しちじ じゅっぷん だ|Ahora son las siete y diez','いえ の まえ で おと が する 。「ぺた 、ぺた 、ぺた」|Delante de la casa se oye un ruido: «Paf, paf, paf»','ねこ は まど から みち を みる|El gato mira el camino desde la ventana','でも 、そと に だれも いない|Pero afuera no hay nadie','おと は まだ とまらない|El ruido todavía no se para'],
  qs:[
  {q:'¿A qué hora empieza siempre la cena?',r:['しちじ に','ろくじ に','しちじ じゅっぷん に'],l:1,si:'Hoy los platos esperan.'},
  {q:'¿Qué hay afuera?',r:['だれも いない','だれか が いる','いぬ が いる'],l:8,si:'Nadie que se deje ver.'},
  {q:'¿Y el ruido?',r:['まだ とまらない','もう とまった','もう しない'],l:9,si:'El reloj sí se paró.'}]},
 {t:'El camino de diez minutos',s:[,,,,['はちじ','おわる']],re:[
  {sal:['ねこ','は','もう','だいじょうぶ','だ'],es:'El gato ya está bien',ini:['«だいじょうぶ» es «está bien», «no pasa nada». También se pregunta: ¿estás bien?']},
  {v:'ある',s:'はな',d:'まえ',po:{まえ:'いえ'},es:'Delante de la casa hay una flor'},
  {v:'まつ',s:'ねこ',p:'そと',a:'じゅっぷん',con:'は',es:'El gato espera diez minutos afuera',ini:['Cuánto dura algo va sin «に»: じゅっぷん まつ, esperar diez minutos.']}],b:[
  {v:'あるく',s:'いぬ',de:'えき',a_:'いえ',ini:['«から» ya la conoces: desde. «まで» es hasta.','Sirven para los lugares y para las horas: えきから いえまで, ろくじから はちじまで.'],dice:['El tren','Son diez minutos. Él tarda dos horas. Nunca le pregunté. Ahora tampoco quiero.'],es:'El perro camina desde la estación hasta la casa',n:0},
  {v:'あう',s:'いぬ',d:'はな',a:'まいにち',dice:['La flor','Da toda la vuelta para pasar por aquí. Yo no quedo de paso a ninguna parte.'],es:'Todos los días el perro se encuentra con la flor',n:0},
  {k:'saluda',op:[{v:'はなす',s:'いぬ',q:'はな',dice:['La flor','Me dijo bajito que no podía ir derecho a la casa. Que algo iba a entrar con él.'],es:'El perro habla con la flor'},{v:'はなす',s:'いぬ',q:'木',dice:['Ki','Me dijo que a la casa no lo puede llevar. No me dijo a quién. Me preguntó cómo estaba yo.'],es:'El perro habla con el árbol'}],n:0},
  {v:'いる',s:'だれか',d:'うしろ',po:{うしろ:'木'},dice:['Ki','¿Detrás de mí? …¿AHORA?'],es:'Alguien está detrás del árbol',n:0},
  {v:'おわる',s:'みち',md:{みち:{a:'ながい'}},h:'はちじ',es:'El camino largo termina a las ocho',dice:['Sensei','Dos horas, todas las noches, para que eso se canse. Eso no se cansa.'],n:1}],
  pr:['えき から いえ まで じゅっぷん だ|De la estación a la casa son diez minutos','でも 、いぬ は ろくじ から はちじ まで あるく|Pero el perro camina desde las seis hasta las ocho','いま 、しちじ はん だ|Ahora son las siete y media',{k:'saluda',o:['はな が きく 。「だいじょうぶ？」|La flor pregunta: «¿Estás bien?»','木 が きく 。「だいじょうぶ？」|El árbol pregunta: «¿Estás bien?»']},'いぬ が いう 。「ちょっと こわい」|El perro dice: «Tengo un poco de miedo»','「まいにち 、うしろ に だれか いる」|«Todos los días hay alguien detrás»','いぬ は おなか が すいた 。いえ に かえりたい|El perro tiene hambre. Quiere volver a la casa','でも 、だれか も いえ に くる|Pero alguien también viene a la casa','だから 、いぬ は ながい みち を あるく|Por eso el perro camina por un camino largo','みち は まだ おわらない|El camino todavía no termina'],
  qs:[
  {q:'¿Cuánto camina el perro?',r:['ろくじ から はちじ まで','ろくじ から しちじ まで','しちじ から はちじ まで'],l:1,si:'Para un camino de diez minutos.'},
  {q:'¿Qué quiere el perro?',r:['いえ に かえりたい','みち で やすみたい','えき に いきたい'],l:6,si:'Pero no quiere llegar acompañado.'},
  {q:'¿Y el camino?',r:['まだ おわらない','もう おわった','もう ながくない'],l:9,si:'Hoy parece más largo que ayer.'}]},
 {t:'Delante de la puerta',s:[,,,['つく']],re:[
  {sal:['しちじ','ごろ','ともだち','が','くる'],es:'A eso de las siete viene un amigo',ini:['«ごろ» es «a eso de». Va detrás de la hora, y aquí no lleva «に».']},
  {v:'まつ',s:'木',a_:'はちじ',con:'は',es:'El árbol espera hasta las ocho'},
  {v:'おそい',s:'でんしゃ',a:'とても',con:'は',es:'El tren es muy lento'}],b:[
  {v:'のぼる',s:'つき',dice:['Tsuki, la luna','Desde aquí se ve el camino entero. Veo al perro. …No me preguntes qué más veo.'],es:'La luna sube',n:0},
  {v:'とまる',s:'とけい',f:10,con:'は',te:1,ini:['Si la acción dura un instante, cuenta cómo quedó. とまって いる no es «se está parando»: es «está parado».','Este «いる» solo ayuda a la acción. Por eso sirve también para las cosas. El reloj no es alguien. Creo.'],dice:['El reloj','Sigo en las siete. Sigo escuchando. Ya está muy cerca.'],es:'El reloj está parado',n:0},
  {v:'いそぐ',s:'いぬ',f:1,con:'は',dice:['Inu, el perro','Si corro, corre. Si me paro, se para. Estoy cansado. Hoy camino.'],es:'El perro no se apura',n:1},
  {v:'つく',s:'いぬ',d:'いえ',h:'はちじ',dice:['La casa','Le abrí antes de que tocara. Primero le conté las patas.'],es:'El perro llega a casa a las ocho',n:0},
  {v:'つく',s:'だれか',d:'いえ',con:'も',tb:1,dice:['Sensei','Perdón. Esto también pasó.'],es:'Alguien también llega a casa',n:1},
  {v:'なく',s:'いぬ',f:10,te:1,dice:['Hi','¡ENTRA! ¡ENTRA YA! …¡ESPERA! ¡TODAVÍA NO!'],es:'El perro está ladrando',n:0}],
  pr:['はちじ ごろ 、ながい みち が おわる|A eso de las ocho termina el camino largo','いぬ は いえ の まえ に つく|El perro llega delante de la casa','ねこ が いう 。「おそい」|El gato dice: «Qué tarde»','でも 、いぬ は まだ そと に いる|Pero el perro todavía está afuera','どうして いぬ は はいらない のかな|¿Por qué no entrará el perro?','いぬ が いう 。「ちょっと まって」|El perro dice: «Esperen un poco»','いぬ の うしろ で 、だれか も とまる|Detrás del perro, alguien también se para','いぬ は すこし なく|El perro ladra un poco','みんな は いぬ の うしろ を みる|Todos miran detrás del perro','火 が きく 。「だれ？」|El fuego pregunta: «¿Quién es?»'],
  qs:[
  {q:'¿Adónde llega el perro?',r:['いえ の まえ に','えき の まえ に','木 の まえ に'],l:1,si:'La puerta ya estaba abierta.'},
  {q:'¿Qué dice el gato?',r:['「おそい」','「こわい」','「だれ？」'],l:2,si:'Viniendo del gato, es cariño.'},
  {q:'¿Qué miran todos?',r:['いぬ の うしろ を','いぬ の め を','とけい を'],l:8,si:'Todos menos el perro.'}]},
 {t:'Mirar atrás',re:[
  {sal:['さかな','の','め','と','くち','は','おおきい'],es:'Los ojos y la boca del pez son grandes',ini:['Entre dos cosas, «と» es «y»: め と くち, ojos y boca.']},
  {v:'つく',s:'でんしゃ',d:'えき',es:'El tren llega a la estación'},
  {v:'はなす',s:'木',q:'つき',a:'いま',con:'は',f:10,te:1,es:'Ahora el árbol está hablando con la luna'}],b:[
  {v:'みる',s:'いぬ',o:'うしろ',dice:['Sensei','Yo cierro los ojos. Tú mira, y después me cuentas.'],es:'El perro mira atrás',n:0},
  {v:'いる',s:'しっぽ',d:'うしろ',po:{うしろ:'いぬ'},dice:['Sensei','«いる». No «ある»: «いる». Hay alguien. Siempre hubo alguien.'],es:'La cola está detrás del perro',n:0},
  {v:'みる',s:'しっぽ',o:'いぬ',f:10,te:1,dice:['Inu, el perro','Tienes un ojo. —Y dientes. —¿Desde cuándo? —Desde siempre. Nunca miraste.'],es:'La cola está mirando al perro',n:1},
  {v:'はなす',s:'しっぽ',q:'いぬ',dice:['La cola','Todos llegan a algún lado. Yo llego siempre un poquito después. Y corrías tanto…'],es:'La cola habla con el perro',n:0},
  {v:'はじまる',s:'ばんごはん',dice:['La casa','¡Dos platos! Uno alto y uno bajito. Y que alguien me explique lo del pasillo.'],es:'La cena empieza',n:1},
  {v:'たべる',s:'しっぽ',o:'ばんごはん',dice:['Hi','¡COME MÁS QUE ÉL! ¡Y VA TODO A LA MISMA PANZA!'],es:'La cola se come la cena',n:0}],
  pr:['いぬ は ゆっくり うしろ を みる|El perro mira despacio atrás','うしろ に 、ながい しっぽ が いる|Atrás está la cola larga','しっぽ に 、め と くち が ある|La cola tiene un ojo y una boca','うしろ の だれか は 、いぬ の しっぽ だった|El alguien de atrás era la cola del perro','いぬ が きく 。「どうして？」|El perro pregunta: «¿Por qué?»','しっぽ が いう 。「ひとり は こわい」|La cola dice: «Estar sola da miedo»','いぬ が きく 。「だいじょうぶ 、いっしょに たべる？」|El perro pregunta: «No pasa nada, ¿comemos juntos?»','しっぽ が いう 。「ちょっと おなか が すいた」|La cola dice: «Tengo un poco de hambre»','しっぽ も いえ に ついた|La cola también llegó a la casa','はちじ じゅっぷん ごろ 、ばんごはん が はじまる|A eso de las ocho y diez empieza la cena'],
  qs:[
  {q:'¿Quién era el de atrás?',r:['いぬ の しっぽ','いぬ の ともだち','ねこ の しっぽ'],l:3,si:'Venía con él desde siempre.'},
  {q:'Según la cola, ¿qué da miedo?',r:['ひとり は こわい','よる は こわい','いぬ は こわい'],l:5,si:'Por eso pedía que la esperaran.'},
  {q:'Esta noche, ¿a qué hora empieza la cena?',r:['はちじ じゅっぷん ごろ','しちじ じゅっぷん ごろ','はちじ はん ごろ'],l:9,si:'Con un plato más.'}]},
 {t:'Todos adentro',s:[,,['もう']],re:[
  {sal:['でんしゃ','は','いっぱい','だ'],es:'El tren está lleno'},
  {sal:['おやすみ','また','あした'],es:'Buenas noches, hasta mañana',ini:['«また あした», otra vez mañana: así se dice «hasta mañana».']},
  {v:'いそぐ',s:'しっぽ',con:'も',tb:1,es:'La cola también se apura'}],b:[
  {v:'おわる',s:'ばんごはん',f:2,fr:2,dice:['La casa','Dos platos limpios. Uno, lamido dos veces.'],es:'La cena terminó',n:0},
  {v:'やすむ',s:'しっぽ',f:10,te:1,dice:['La cola','Una noche entera sin correr. No sabía que existían.'],es:'La cola está descansando',n:0},
  {v:'とまる',s:'とけい',a:'もう',f:11,con:'は',te:1,dice:['El reloj','Tic. Tac. Ya no hay nada que escuchar. Qué alivio.'],es:'El reloj ya no está parado',n:1},
  {v:'ねる',s:'ねこ',f:10,te:1,dice:['Neko','Cuatro patas y una cola. Está todo contado. Ahora sí.'],es:'El gato está durmiendo',n:0},
  {k:'fin',op:[{v:'ねる',s:'いぬ',q:'しっぽ',dice:['La cola','Hoy llegamos al mismo tiempo.'],es:'El perro duerme con la cola'},{v:'みる',s:'いぬ',o:'うしろ',dice:['Inu, el perro','Es para darle las buenas noches. Ahora me gusta mirar.'],es:'El perro mira atrás'}],n:0},
  {v:'あるく',s:'だれか',f:10,te:1,dice:['Sensei','…Paf. …No. No oíste nada. Están todos adentro. Apaga la luz. O no la apagues.'],es:'Alguien está caminando',n:0}],
  pr:['はちじ はん ごろ 、ばんごはん が おわる|A eso de las ocho y media termina la cena','いぬ と しっぽ は 、おなか が いっぱい だ|El perro y la cola tienen la panza llena','とけい は 、もう とまっていない|El reloj ya no está parado','あした 、いぬ は おそく ならない|Mañana el perro no va a llegar tarde','ねこ が いう 。「だいじょうぶ 、おやすみ」|El gato dice: «No pasa nada, buenas noches»',{k:'fin',o:['いぬ は しっぽ と あさ まで ねる|El perro duerme con la cola hasta la mañana','いぬ は うしろ を みる 。そして 、しっぽ と あさ まで ねる|El perro mira atrás. Y duerme con la cola hasta la mañana']},'いま 、みんな は いえ の なか で ねている|Ahora todos están durmiendo adentro de la casa','いえ の まえ で おと が する 。「ぺた 、ぺた 、ぺた」|Delante de la casa se oye un ruido: «Paf, paf, paf»','だれか が まだ そと を あるいている|Alguien todavía está caminando afuera','そして 、おと が とまる|Y el ruido se para'],
  qs:[
  {q:'¿Cómo está el reloj?',r:['もう とまっていない','まだ とまっている','もう ない'],l:2,si:'Ya no tiene nada que escuchar.'},
  {q:'¿Dónde están durmiendo todos?',r:['いえ の なか で','いえ の まえ で','もり の なか で'],l:6,si:'Todos. La casa los contó.'},
  {q:'¿Quién está afuera todavía?',r:['だれか が あるいている','いぬ が あるいている','だれも いない'],l:8,si:'La cola duerme. No es ella.'}]}]};
