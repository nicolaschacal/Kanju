// ================= Decimotercer cuento: la semana =================
// Es el primero que une dos frases en el muro: {une:[mitad con f:20, mitad]} y pegada:1|2 si una ya viene puesta
CUENTOS.semana={t:'La semana sin domingo',k:'にちようび',muro:1,pasado:0,fila:5,cortes:1,tierra:'#C4785E',kgc:'#5A1A10',apag:['#C98F7C','#B57A66'],una:'#E3B6A6',
 llega:['En la cocina cuelga un calendario. Nadie lo mira: están todos apurados. Pregúntales qué día fue ayer. Te van a decir que sábado. Hoy es lunes.','Entre los dos hay un agujero del tamaño de un día. Acerca la oreja. Ahí adentro alguien bosteza.','Escribe 日曜日. El sol sale en el primer kanji y se pone en el último. El del medio tiene dieciocho trazos. Con razón está cansado.'],
 trazos:['Un sol chiquito. Acaba de abrir un ojo.','Esta es la parte larga. Falta casi toda la semana.','Otra vez el sol. Ya se está poniendo.',''],
 kg:()=>'日',
 fig:(f,m)=>{pone(f,'NICHIYO',10,38,68,42);if(m>=5)pone(f,'DEN',66,38,32,18)},
 mini:()=>'NICHIYO',
 pw:['しごと','カレンダー','どようび','はたらく','でんしゃ','いす','ばんごはん','ななつ'],sk:['#BFD3EE','#F4E2B0','#3F4A86','#8C9AB8','#A9D3C0','#F2B98F','#FFD98A','#CDBFE0'],
 ar:[[['SHIGOTO',4,8,50,74],['GETSU',54,12,42,58]],[['KAYO',3,30,34,54],['SUIYO',33,10,34,56],['MOKUYO',63,30,36,54]],[['DOYO',4,8,48,72],['GETSU',54,34,42,56]],[['V疲0',4,8,48,76],['V働0',48,8,50,56]],[['DEN',4,8,92,62],['KAYO',36,62,28,36]],[['NICHIYO',10,8,80,80]],[['NICHIYO',4,8,62,72],['OCHA',62,8,34,46]],[['DOYO',4,30,44,62],['NICHIYO',42,8,56,66]]],
 para:[['なんようび'],['せんしゅう'],[],['まいしゅう'],[],['ひる'],['らいしゅう','いちにち'],[]],
 ex:[{v:'いそがしい',s:'ちち',con:'は',f:6,es:'Mi papá está ocupado, con cortesía'},{v:'あらう',s:'はは',con:'は',o:'くつ',h:'もくようび',f:6,es:'Mi mamá lava los zapatos el jueves, con cortesía'},{v:'はたらく',s:'はは',con:'も',f:12,es:'Mi mamá también está trabajando, con cortesía',tb:1},{une:[{v:'かう',s:'ちち',con:'は',o:'さかな',f:20},{v:'かえる',d:'いえ',f:6,s:'ちち'}],es:'Mi papá compra pescado y vuelve a casa, con cortesía'},{une:[{v:'のむ',s:'はは',con:'は',o:'おちゃ',f:20},{v:'やすむ',f:6,s:'はは'}],es:'Mi mamá toma té y descansa, con cortesía'}],
 base:['にちようび'],
 fin:[
  {q:'¿En qué estación llueve?',r:['すいようび の えき','かようび の えき','きんようび の えき'],p:4,l:3,si:'Nadie llevaba paraguas.'},
  {q:'Todos descansan el domingo. ¿Qué hacía él?',r:['まいしゅう はたらきました','まいしゅう やすみました','まいしゅう あそびました'],p:5,l:4,si:'Alguien tenía que sostenerlo.'},
  {q:'Alguien pregunta por la cena. ¿Qué dice?',r:['「しちじ から ですか」','「はちじ から ですか」','「しちじ まで ですか」'],p:7,l:8,si:'Trajo su propio plato.'},
  {jp:'あに は きんようび に つかれて 、にちようび まで ねました',r:['Mi hermano mayor se cansó el viernes y durmió hasta el domingo','Mi hermano mayor durmió hasta el viernes y se cansó el domingo','Mi hermano mayor se cansó el viernes y duerme desde el domingo'],pi:'Lee las mitades en orden. «まで» es «hasta».',si:'Del sábado no se acuerda.'},
  {jp:'はは は こんしゅう 、どようび も はたらきます',r:['Esta semana mi mamá trabaja también el sábado','La semana que viene mi mamá trabaja también el sábado','Esta semana mi mamá no trabaja el sábado'],pi:'Mira qué semana es y qué se suma con «も».',si:'El lunes no notó la diferencia.'}],
 pts:[
 {t:'Ayer fue sábado',s:[['げつようび','しごと'],,['まいあさ'],['いそがしい','どようび']],re:[
  {sal:['あした','は','なんようび','です','か'],es:'¿Qué día de la semana es mañana?'},
  {v:'くる',s:'てがみ',de:'がいこく',po:{てがみ:'えいご'},f:6,fr:4,es:'Una carta en inglés viene de un país extranjero, con cortesía'},
  {v:'ながい',s:'はなし',con:'は',po:{はなし:'せんせい'},f:6,fr:4,es:'La charla del profesor es larga, con cortesía'}],b:[
  {v:'おきる',s:'ちち',con:'は',h:'しちじ',f:6,es:'Mi papá se despierta a las siete, con cortesía',dice:['El papá','Cinco minutos más. …No. Ya son cinco minutos menos.'],n:0},
  {v:'いく',s:'ちち',con:'は',d:'しごと',f:6,es:'Mi papá va al trabajo, con cortesía',dice:['El papá','¿Las llaves? En la mano. ¿El bolso? En la otra mano. ¿La puerta? Con la frente.'],n:0},
  {une:[{v:'おきる',s:'ちち',con:'は',h:'しちじ',f:20},{v:'いく',d:'しごと',f:6,s:'ちち'}],pegada:1,ini:['Esta vez la que ya está pegada es la primera mitad. Arma la segunda.'],es:'Mi papá se despierta a las siete y va al trabajo, con cortesía',dice:['Sensei','Son las dos frases de antes, pegadas. Él también las vive pegadas.'],n:0,te:1},
  {v:'いそがしい',s:'はは',con:'は',a:'まいあさ',f:6,es:'Mi mamá está ocupada todas las mañanas, con cortesía',fr:4,dice:['La mamá','¿Cómo estás? Bien, ¿y tú? Bien. Listo, ya hablamos.'],n:1,ini:['«まいあさ», cada mañana, va sola, como «まいばん».']},
  {v:'はじまる',s:'がっこう',con:'は',h:'げつようび',f:6,ini:['El día de la semana lleva «に», como la hora: げつようびに, el lunes.'],es:'La escuela empieza el lunes, con cortesía',dice:['El hermano','El lunes empieza todo. Nunca vi que algo terminara un lunes.'],n:0},
  {v:'ねる',s:'いもうと',con:'は',h:'どようび',f:8,es:'Mi hermanita se durmió el sábado, con cortesía',dice:['La hermanita','Cerré los ojos el sábado. Los abrí y era lunes. No me dio tiempo ni de soñar.'],n:1}],
  pr:['きょう は げつようび です|Hoy es lunes','ちち は まいあさ しちじ に おきて 、しごと に いきます|Mi papá se despierta todas las mañanas a las siete y va al trabajo','はは は あさごはん を つくって 、しごと に いきます|Mi mamá prepara el desayuno y va al trabajo','あに と わたし は パン を たべて 、がっこう へ いそぎます|Mi hermano mayor y yo comemos pan y nos apuramos hacia la escuela','みんな 、とても いそがしいです|Todos están muy ocupados','いもうと が ききます 。「きのう は なんようび だった ？」|Mi hermanita pregunta: «¿Qué día de la semana fue ayer?»','はは が いいます 。「どようび だった よ」|Mi mamá dice: «¡Fue sábado!»','いもうと が いいます 。「でも 、きょう は げつようび だ よ」|Mi hermanita dice: «¡Pero hoy es lunes!»','だれも こたえません|Nadie responde'],
  qs:[
  {q:'¿Qué hace la mamá antes de ir al trabajo?',r:['あさごはん を つくります','パン を たべます','でんき を けします'],l:2,si:'Lo hizo sin mirar.'},
  {q:'¿Quién pregunta qué día fue ayer?',r:['いもうと','はは','わたし'],l:5,si:'La única que no corría.'},
  {q:'Al final, ¿quién le responde a la hermanita?',r:['だれも こたえません','はは が こたえます','あに が こたえます'],l:8,si:'El calendario tampoco.'}]},
 {t:'Seis',s:[['カレンダー'],['かようび','すいようび'],,['もくようび','きんようび']],re:[
  {v:'やすむ',s:'ちち',con:'は',a:'せんしゅう',f:8,fr:5,es:'Mi papá descansó la semana pasada, con cortesía',ini:['Las semanas van sin «に»: せんしゅう やすみました, descansó la semana pasada.']},
  {v:'いそがしい',s:'あに',con:'は',f:7,fr:4,es:'Mi hermano mayor no está ocupado, con cortesía'},
  {v:'かく',s:'いもうと',con:'は',p:'ひらがな',o:'なまえ',f:6,fr:4,es:'Mi hermanita escribe el nombre en hiragana, con cortesía'}],b:[
  {v:'ある',s:'カレンダー',d:'だいどころ',f:6,ini:['Cada día de la semana tiene dueño: 月 la luna, 火 el fuego, 水 el agua, 木 el árbol, 金 el oro y el dinero, 土 la tierra, 日 el sol.'],es:'En la cocina hay un calendario, con cortesía',dice:['Sensei','De esos que nadie mira. Este sí mira.'],n:0},
  {v:'かりる',s:'あに',con:'は',o:'ほん',h:'かようび',f:6,ini:['En el nombre del día cambian de sonido: 火 solo es «ひ»; el martes es «か». Lo que sigue, «ようび», no cambia nunca.'],es:'Mi hermano mayor toma prestado un libro el martes, con cortesía',dice:['Hi','¡EL MARTES ES MÍO! ¡LO DICE AHÍ: 火! ¡Y QUE NO ME ACERQUE EL LIBRO!'],n:0},
  {v:'あらう',s:'はは',con:'は',o:'\u2060ふく',h:'すいようび',f:6,es:'Mi mamá lava la ropa el miércoles, con cortesía',dice:['Mizu','El miércoles es mío. 水. Me dieron el del medio. Ya voy.'],n:1},
  {v:'あそぶ',s:'いもうと',con:'は',p:'こうえん',h:'もくようび',f:6,es:'Mi hermanita juega en el parque el jueves, con cortesía',dice:['Ki','El jueves es mío. 木. Vienen a treparse. Me molesta muchísimo. ¿Ya vienen?'],n:0},
  {v:'かう',s:'ちち',con:'は',o:'りんご',h:'きんようび',f:6,es:'Mi papá compra manzanas el viernes, con cortesía',dice:['El oro','El viernes es mío. 金. Por la mañana soy un lingote. Por la noche, unas monedas.'],n:1},
  {v:'ある',s:'にちようび',con:'は',d:'カレンダー',f:7,es:'El domingo no está en el calendario, con cortesía',dice:['La hermanita','Después del sábado hay un agujero. Metí el dedo. Hace frío ahí adentro.'],n:0}],
  pr:['だいどころ に カレンダー が あります|En la cocina hay un calendario','いもうと は カレンダー を みて 、かぞえます|Mi hermanita mira el calendario y cuenta','「げつようび 、かようび 、すいようび 、もくようび 、きんようび 、どようび」|«Lunes, martes, miércoles, jueves, viernes, sábado»','「むっつ だけ」|«Solo seis»','わたし が ききます 。「にちようび は ？」|Yo pregunto: «¿Y el domingo?»','ちち が いいます 。「にちようび ？ なに 、それ」|Mi papá dice: «¿Domingo? ¿Qué es eso?»','どようび の よこ に 、くろい ところ が あります|Al lado del sábado hay un lugar negro','かぜ は ふいていません 。でも 、カレンダー は すこし ゆれています|No está soplando el viento. Pero el calendario se está sacudiendo un poco','せんしゅう も 、にちようび は ありませんでした|La semana pasada tampoco hubo domingo'],
  qs:[
  {q:'¿Cuántos días cuenta la hermanita?',r:['むっつ','ななつ','いつつ'],l:3,si:'Contó con los dedos. Dos veces.'},
  {q:'¿Qué hay al lado del sábado?',r:['くろい ところ','しろい ところ','ちいさい しゃしん'],l:6,si:'No es tinta.'},
  {q:'El calendario se está sacudiendo. ¿Y el viento?',r:['ふいていません','すこし ふいています','とおく で ふいています'],l:7,si:'Se mueve desde atrás.'}]},
 {t:'La coma',re:[
  {v:'かう',s:'はは',con:'は',o:'カレンダー',h:'きんようび',f:8,fr:5,es:'Mi mamá compró un calendario el viernes, con cortesía'},
  {v:'ねる',s:'あに',h:'くじ',con:'は',f:6,fr:4,es:'Mi hermano mayor se duerme a las nueve, con cortesía'},
  {sal:['みんな','で','うみ','へ','いく'],f:6,es:'Vamos todos juntos hacia el mar, con cortesía',fr:4,ini:['«みんなで» es «todos juntos». Se arma igual que «ひとりで».']}],b:[
  {v:'つくる',s:'はは',con:'は',o:'ばんごはん',f:6,es:'Mi mamá prepara la cena, con cortesía',dice:['La mamá','¡A comer! …Ya llamé tres veces. A la cuarta como sola.'],n:0},
  {v:'けす',s:'ちち',con:'は',o:'でんき',f:6,es:'Mi papá apaga la luz, con cortesía',dice:['El papá','A dormir. Mañana es… A dormir.'],n:0},
  {une:[{v:'ねる',s:'いもうと',con:'は',h:'どようび',f:20},{v:'おきる',h:'げつようび',f:6,s:'いもうと'}],pegada:2,ini:['Cada mitad puede llevar su propio día o su propia hora.'],es:'Mi hermanita se duerme el sábado y se despierta el lunes, con cortesía',dice:['Sensei','Entre las dos mitades hay una coma. Por ahí se cayó un día entero.'],n:0,te:1},
  {v:'ゆれる',s:'カレンダー',f:6,es:'El calendario se sacude, con cortesía',dice:['Sensei','No hay ninguna ventana abierta. Fui a ver. Dos veces.'],n:1},
  {v:'いそぐ',s:'あに',con:'も',a:'まいあさ',f:6,es:'Todas las mañanas mi hermano mayor también se apura, con cortesía',dice:['El hermano','¿Por qué corro? Porque corren todos. ¿Por qué corren todos? Pregúntaselo a uno que esté quieto.'],tb:1,n:0}],
  pr:['どようび の よる です 。みんな で ばんごはん を たべます|Es sábado por la noche. Cenamos todos juntos','わたし が いいます 。「あした は にちようび だ ね」|Yo digo: «Mañana es domingo, ¿no?»','だれも なにも いいません|Nadie dice nada','ちち は とけい を みて 、でんき を けします|Mi papá mira el reloj y apaga la luz','わたし は どようび の くじ に ねて 、げつようび の しちじ に おきます|Me duermo el sábado a las nueve y me despierto el lunes a las siete','はは が いいます 。「はやく 。がっこう が はじまる よ」|Mi mamá dice: «Rápido. ¡Empieza la escuela!»','みんな 、もう いそいでいます|Todos se están apurando ya','カレンダー の くろい ところ は 、すこし おおきく なりました|El lugar negro del calendario se volvió un poco más grande'],
  qs:[
  {q:'Después de mirar el reloj, ¿qué hace el papá?',r:['でんき を けします','とけい を けします','しごと に いきます'],l:3,si:'Justo a tiempo. ¿Para qué?'},
  {q:'Me duermo el sábado. ¿Cuándo me despierto?',r:['げつようび の しちじ に','にちようび の しちじ に','げつようび の くじ に'],l:4,si:'Dormí de un tirón. Demasiado.'},
  {q:'¿Qué le pasó al lugar negro?',r:['すこし おおきく なりました','すこし ちいさく なりました','もう ありません'],l:7,si:'Come mientras duermen.'}]},
 {t:'Falta otro',s:[['はたらく'],,['つかれる','こんしゅう']],re:[
  {v:'あそぶ',s:'いもうと',con:'は',p:'こうえん',a:'まいしゅう',f:6,fr:4,es:'Mi hermanita juega en el parque todas las semanas, con cortesía'},
  {une:[{v:'けす',s:'いもうと',con:'は',o:'でんき',f:20},{v:'ねる',s:'いもうと',f:6}],te:1,fr:4,es:'Mi hermanita apaga la luz y se duerme, con cortesía'},
  {v:'なくす',s:'ちち',con:'は',o:'かさ',f:8,fr:5,es:'Mi papá perdió el paraguas, con cortesía'}],b:[
  {v:'はたらく',s:'ちち',con:'は',a_:'はちじ',f:6,ini:['しごと es el trabajo. はたらく es trabajar.'],es:'Mi papá trabaja hasta las ocho, con cortesía',dice:['El papá','Una hora más y termino. Lo mismo dije hace una hora.'],n:0},
  {une:[{v:'かえる',s:'あに',con:'は',d:'いえ',f:20},{v:'よむ',o:'ほん',f:6,s:'あに'}],ini:['Cuidado con el orden: si inviertes las mitades, primero lee y después vuelve.'],es:'Mi hermano mayor vuelve a casa y lee un libro, con cortesía',dice:['El hermano','Es la misma página de ayer. Creo que ayer también era la misma.'],n:0,te:1},
  {v:'つかれる',s:'はは',con:'は',a:'こんしゅう',f:12,te:1,es:'Mi mamá está cansada esta semana, con cortesía',dice:['La mamá','No estoy cansada. ¿Por qué hay seis de ustedes?'],ini:['つかれて いる: está cansado, y le dura. Cuando uno se queja, suele decir «つかれた».','La primera mitad también puede contar por qué: つかれて、ねて いる, se cansó y está durmiendo.'],n:1},
  {v:'ある',s:'どようび',con:'も',d:'カレンダー',f:7,es:'El sábado tampoco está en el calendario, con cortesía',dice:['La hermanita','Cinco. El agujero come hacia atrás.'],tb:1,n:0},
  {une:[{v:'ねる',s:'いもうと',con:'は',h:'きんようび',f:20},{v:'おきる',h:'げつようび',f:6,s:'いもうと'}],es:'Mi hermanita se duerme el viernes y se despierta el lunes, con cortesía',dice:['Sensei','La coma está más ancha. Me asomé. No se ve el fondo.'],n:0,te:1},
  {v:'ある',s:'かみ',d:'カレンダー',f:6,es:'En el calendario hay un papel, con cortesía',dice:['La hermanita','Es letra muy chiquita. De alguien muy educado, o de alguien que ya no podía más.'],n:1}],
  pr:['こんしゅう も 、みんな まいあさ いそがしいです|Esta semana también todos están ocupados todas las mañanas','あに は がっこう から かえって 、しゅくだい を します|Mi hermano mayor vuelve de la escuela y hace la tarea','ちち は よる まで はたらいて 、はちじ に かえります|Mi papá trabaja hasta la noche y vuelve a las ocho','はは は つかれて 、いす で ねています|Mi mamá se cansó y está durmiendo en la silla','いもうと が ききます 。「きょう は なんようび ？」|Mi hermanita pregunta: «¿Qué día de la semana es hoy?»','きんようび です 。カレンダー に 、もう どようび も ありません|Es viernes. En el calendario ya tampoco está el sábado','わたし は きんようび の くじ に ねて 、げつようび の しちじ に おきます|Me duermo el viernes a las nueve y me despierto el lunes a las siete','くろい ところ に 、ちいさい かみ が あります|En el lugar negro hay un papel pequeño','「まいしゅう 、ひとり で はたらきました 。つかれました 。こんしゅう は やすみます」|«Todas las semanas trabajé solo. Me cansé. Esta semana descanso»','なまえ も あります 。「にちようび」|También hay un nombre: «Domingo»'],
  qs:[
  {q:'¿A qué hora vuelve el papá?',r:['はちじ に','しちじ に','くじ に'],l:2,si:'Nadie lo oyó entrar.'},
  {q:'¿Qué día falta ahora en el calendario?',r:['どようび','きんようび','げつようび'],l:5,si:'Quedan cinco.'},
  {q:'¿Qué nombre hay en el papel?',r:['にちようび','どようび','いもうと'],l:9,si:'Firmó. Qué educado.'}]},
 {t:'El tren de la semana',re:[
  {v:'はたらく',s:'はは',a:'こんしゅう',con:'は',f:14,es:'Mi mamá no está trabajando esta semana, con cortesía',te:1},
  {une:[{v:'つかれる',s:'いぬ',con:'は',f:20},{v:'ねる',s:'いぬ',f:12}],te:1,fr:4,es:'El perro se cansó y está durmiendo, con cortesía'},
  {v:'あう',s:'あに',con:'は',d:'ともだち',h:'かようび',f:6,fr:4,es:'Mi hermano mayor se encuentra con un amigo el martes, con cortesía'}],b:[
  {une:[{v:'いく',s:'あに',con:'は',d:'えき',f:20},{v:'のる',d:'でんしゃ',f:6,s:'あに'}],es:'Mi hermano mayor va a la estación y se sube al tren, con cortesía',dice:['El tren','¿Adónde van? —Al domingo. —Por ahí paso. No paro, pero paso.'],n:0,te:1},
  {v:'\u2060あつい',s:'えき',con:'は',f:6,es:'En la estación del martes hace calor, con cortesía',dice:['Hi','¡BIENVENIDOS AL MARTES! ¡NO SE APOYEN EN NADA!'],po:{えき:'かようび'},n:0},
  {v:'ふる',s:'あめ',d:'えき',f:6,es:'Llueve en la estación del miércoles, con cortesía',dice:['Mizu','Aquí llueve siempre. Nadie se queja. Bueno, sí. Pero mojados.'],po:{えき:'すいようび'},n:1},
  {v:'いる',s:'木',d:'えき',f:6,es:'En la estación del jueves está el árbol, con cortesía',dice:['Ki','Hoy soy el jefe de estación. Me pusieron una gorra. No la pedí. Me queda bien.'],po:{えき:'もくようび'},n:0},
  {v:'おりる',s:'だれも',p:'えき',wa:'では',f:7,fr:4,po:{えき:'にちようび'},es:'En la estación del domingo no se baja nadie, con cortesía',dice:['El tren','Hace tres semanas que ahí no baja nadie. Tampoco sube nadie. …Miren. En la silla.'],n:1,ini:['«では» destaca el lugar, igual que «には»: en esa estación, nadie. En otras, quizá sí.']}],
  pr:['あに と いもうと と わたし は 、にちようび を さがし に いきます|Mi hermano mayor, mi hermanita y yo vamos a buscar el domingo','えき へ いって 、でんしゃ に のります|Vamos hacia la estación y nos subimos al tren','かようび の えき は とても \u2060あついです|En la estación del martes hace mucho calor','すいようび の えき で は 、あめ が ふっています|En la estación del miércoles está lloviendo','もくようび の えき に は 、木 が たくさん あります|En la estación del jueves hay muchos árboles','きんようび の えき で は 、みんな が おかね を かぞえています|En la estación del viernes todos están contando dinero','どようび の えき は くらくて 、だれも いません|La estación del sábado está oscura y no hay nadie','でんしゃ は にちようび の えき に とまりません|El tren no para en la estación del domingo','でも 、まど から えき を みます 。だれか が いす に すわっています|Pero miramos la estación desde la ventana. Alguien está sentado en una silla','げつようび の えき で おりて 、にちようび の えき まで あるきます|Nos bajamos en la estación del lunes y caminamos hasta la estación del domingo'],
  qs:[
  {q:'¿Qué buscamos?',r:['にちようび','どようび','カレンダー'],l:0,si:'Nadie sabe qué cara tiene.'},
  {q:'¿Qué hay en la estación del jueves?',r:['木 が たくさん あります','おかね が たくさん あります','だれも いません'],l:4,si:'Miran pasar el tren.'},
  {q:'Desde la ventana vemos a alguien. ¿Qué hace?',r:['いす に すわっています','いす で ねています','みち を あるいています'],l:8,si:'No saludó.'}]},
 {t:'Alguien en la silla',re:[
  {v:'たべる',s:'いもうと',con:'は',o:'パン',h:'ひる',f:6,fr:4,es:'Mi hermanita come pan al mediodía, con cortesía',ini:['«ひる» es el mediodía. Con «に» dice cuándo, igual que un día o una hora.']},
  {une:[{v:'ながい',s:'でんしゃ',con:'は',f:20},{v:'おそい',s:'でんしゃ',f:6}],es:'El tren es largo y lento, con cortesía'},
  {v:'とまる',s:'でんしゃ',con:'は',d:'えき',md:{えき:{a:'ちいさい'}},f:7,fr:4,es:'El tren no para en la estación pequeña, con cortesía'}],b:[
  {v:'すわる',s:'にちようび',con:'は',d:'いす',f:12,ini:['Aquí el domingo es alguien: está sentado, se cansa. «にちようびに» es otra cosa: el día en que pasa algo.'],es:'El domingo está sentado en la silla, con cortesía',dice:['El domingo','Disculpen que no me levante. No es mala educación. Es que no puedo.'],n:0,te:1},
  {v:'つかれる',s:'にちようび',con:'は',f:12,es:'El domingo está cansado, con cortesía',dice:['El domingo','El domingo descansan todos. ¿Y quién creen que lo sostiene?'],n:0,te:1},
  {une:[{v:'はたらく',s:'にちようび',con:'は',f:20},{v:'かえる',d:'いえ',f:6,s:'にちようび'}],es:'El domingo trabaja y vuelve a casa, con cortesía',dice:['El domingo','Abro la puerta y digo «ya llegué». Me contesto yo. Con otra voz, para variar.'],n:0,te:1},
  {v:'たべる',s:'にちようび',con:'は',o:'ばんごはん',f:6,es:'El domingo se come la cena, con cortesía',dice:['El domingo','Pongo dos platos. Uno es para mirar.'],n:1},
  {k:'invita',op:[{v:'よぶ',s:'いもうと',con:'は',o:'にちようび',f:6,es:'Mi hermanita llama al domingo, con cortesía',dice:['La hermanita','¡Domingo! ¡Hay arroz! ¡Y te toca la silla que no cojea!']},{v:'もつ',s:'あに',con:'は',o:'かばん',f:6,es:'Mi hermano mayor agarra el bolso, con cortesía',dice:['El hermano','Pesa muchísimo. —Son las horas. —¿Todas? —Las veinticuatro.']}],n:0}],
  pr:['にちようび の えき は とても しずか です|La estación del domingo está muy tranquila','いす の ひと は おおきくて 、まるいです 。あかい ぼうし を かぶっています|La persona de la silla es grande y redonda. Lleva puesto un sombrero rojo','わたし が ききます 。「あのう 、おなまえ は にちようび ですか」|Yo pregunto: «Este… ¿se llama usted Domingo?»','「はい 、にちようび です 。せんしゅう も やすみました 。でも 、まだ つかれています」|«Sí, soy el domingo. La semana pasada también descansé. Pero todavía estoy cansado»','「にちようび は 、みんな やすみます 。でも 、わたし は まいしゅう はたらきました」|«El domingo todos descansan. Pero yo trabajé todas las semanas»','「よる 、ひとり で かえって 、ひとり で たべます」|«De noche vuelvo solo y como solo»','いもうと が ききます 。「ひる も ひとり ？」|Mi hermanita pregunta: «¿Al mediodía también estás solo?»','「はい 、ひる も ひとり です」|«Sí, al mediodía también estoy solo»',{k:'invita',o:['いもうと が にちようび を よびます 。「いっしょに たべましょう」|Mi hermanita llama al domingo: «Comamos juntos»','あに が にちようび の かばん を もちます 。「いっしょに たべましょう」|Mi hermano mayor agarra el bolso del domingo: «Comamos juntos»']},'にちようび は すこし まって 、ゆっくり たちます|El domingo espera un poco y se pone de pie despacio'],
  qs:[
  {q:'¿Qué lleva puesto la persona de la silla?',r:['あかい ぼうし','くろい ぼうし','あかい くつ'],l:1,si:'Rojo, como en los calendarios.'},
  {q:'¿Qué hizo la semana pasada la persona de la silla?',r:['やすみました','でかけました','たくさん たべました'],l:3,si:'No le alcanzó.'},
  {q:'¿Con quién come al mediodía?',r:['ひとり で','みんな で','ともだち と'],l:7,si:'Pone dos platos igual.'}]},
 {t:'No hacer nada',re:[
  {v:'やすむ',s:'せんせい',con:'は',a:'らいしゅう',f:6,fr:4,es:'El profesor descansa la semana que viene, con cortesía'},
  {une:[{v:'はたらく',s:'あに',con:'は',a:'いちにち',f:20},{v:'つかれる',s:'あに',f:8}],te:1,fr:5,es:'Mi hermano mayor trabajó un día entero y se cansó, con cortesía',ini:['«いちにち» es un día entero. Va sin pegamento, antes de la acción.']},
  {v:'やすむ',p:'にわ',sin:1,ka:1,f:23,es:'¿Puedo descansar en el jardín?, con cortesía',te:1}],b:[
  {v:'つく',s:'にちようび',con:'は',d:'いえ',h:'しちじ',f:6,es:'El domingo llega a casa a las siete, con cortesía',dice:['El domingo','Traje veinticuatro horas. No sabía qué se trae.'],n:0},
  {v:'すわる',s:'にちようび',con:'は',d:'いす',f:6,es:'El domingo se sienta en la silla, con cortesía',dice:['La mamá','Esa silla no era de nadie. Ahora sí.'],n:0},
  {une:[{v:'たべる',s:'にちようび',con:'は',o:'ばんごはん',f:20},{v:'ねる',f:6,s:'にちようび'}],es:'El domingo se come la cena y se duerme, con cortesía',dice:['El papá','Shhh. Que nadie haga nada. …Nadie está haciendo nada. Qué cosa tan rara.'],n:0,te:1},
  {v:'はたらく',s:'ちち',con:'は',f:7,es:'Mi papá no trabaja, con cortesía',dice:['El papá','Me puse la corbata. Me la quité. Me la puse. …Me la quité.'],n:1},
  {v:'とまる',s:'とけい',con:'は',f:12,es:'El reloj está parado, con cortesía',dice:['El reloj','Nadie me estaba mirando. Aproveché.'],n:0,te:1}],
  pr:['しちじ に 、みんな で いえ に つきます|A las siete llegamos todos juntos a casa','はは は ばんごはん を つくって 、まっています|Mi mamá preparó la cena y está esperando','にちようび は て を あらって 、いす に すわります|El domingo se lava las manos y se sienta en la silla','みんな が いいます 。「いただきます」|Todos dicen: «Gracias por la comida»','にちようび は たくさん たべて 、すぐ ねます|El domingo come mucho y se duerme enseguida','あさ に なります 。きょう は にちようび です|Llega la mañana. Hoy es domingo','ちち は しごと に いきません 。ひる まで ねています|Mi papá no va al trabajo. Duerme hasta el mediodía','はは は おちゃ を のんで 、にわ を みています|Mi mamá toma té y está mirando el jardín','とても ながい いちにち です 。だれも とけい を みません|Es un día muy largo. Nadie mira el reloj','よる 、にちようび が いいます 。「ごちそうさまでした 。らいしゅう も きます」|De noche, el domingo dice: «Gracias, estuvo muy rico. La semana que viene también vengo»'],
  qs:[
  {q:'¿Qué hace el domingo antes de sentarse?',r:['て を あらいます','おちゃ を のみます','でんき を けします'],l:2,si:'El agua salió gris.'},
  {q:'¿Hasta cuándo duerme el papá?',r:['ひる まで','あさ まで','よる まで'],l:6,si:'Nadie lo despierta. Nadie se atreve.'},
  {q:'De noche, ¿qué dice el domingo?',r:['「らいしゅう も きます」','「あした も きます」','「もう きません」'],l:9,si:'No dijo si viene solo.'}]},
 {t:'Ocho',re:[
  {v:'ねる',s:'いもうと',p:'がっこう',wa:'では',con:'は',f:7,fr:4,es:'En la escuela, mi hermanita no duerme, con cortesía'},
  {v:'かえる',s:'りゅうがくせい',con:'は',a:'らいしゅう',f:6,fr:4,es:'El estudiante extranjero vuelve la semana que viene, con cortesía'},
  {sal:['これ','は','なん','かな'],es:'¿Qué será esto?'}],b:[
  {v:'いる',s:'にちようび',con:'は',d:'カレンダー',f:6,es:'El domingo está en el calendario, con cortesía',dice:['Sensei','«いる», no «ある». Es alguien. Tiene los pies en una palangana.'],n:0},
  {une:[{v:'ねる',s:'いもうと',con:'は',h:'どようび',f:20},{v:'おきる',h:'にちようび',f:6,s:'いもうと'}],es:'Mi hermanita se duerme el sábado y se despierta el domingo, con cortesía',dice:['La hermanita','¡Es domingo! …¡Sigue siendo domingo! …¡TODAVÍA es domingo!'],n:0,te:1},
  {v:'いく',s:'ちち',con:'は',d:'しごと',h:'げつようび',f:6,es:'Mi papá va al trabajo el lunes, con cortesía',dice:['El papá','Lunes. Pero de los buenos.'],n:1},
  {v:'みる',s:'いもうと',con:'は',o:'カレンダー',f:6,es:'Mi hermanita mira el calendario, con cortesía',dice:['La hermanita','Siete. …No. Ocho. Al último no lo conozco.'],n:0},
  {v:'まつ',s:'だれか',o:'ばんごはん',f:12,es:'Alguien está esperando la cena, con cortesía',dice:['Alguien','Disculpen. Me dijeron que aquí invitan a los días.'],n:1,te:1}],
  pr:['げつようび です 。ちち は しちじ に おきて 、しごと に いきます|Es lunes. Mi papá se despierta a las siete y va al trabajo','みんな 、また いそがしいです 。でも 、カレンダー の くろい ところ は 、もう ありません|Todos están ocupados otra vez. Pero el lugar negro del calendario ya no está','わたし は どようび の くじ に ねて 、にちようび の はちじ に おきます|Me duermo el sábado a las nueve y me despierto el domingo a las ocho','にちようび は まいしゅう いえ に きて 、いちにち やすみます|El domingo viene a casa todas las semanas y descansa un día entero','どようび の よる 、いもうと は また カレンダー を みて 、かぞえます|El sábado por la noche, mi hermanita mira otra vez el calendario y cuenta','「こんしゅう は ななつ 。らいしゅう は やっつ ある よ」|«Esta semana, siete. ¡La semana que viene hay ocho!»','にちようび の よこ に 、しろい ところ が あります 。なまえ は ありません|Al lado del domingo hay un lugar blanco. No tiene nombre','そのとき 、ドア の そと で だれか が いいます 。「すみません」|En ese momento, afuera de la puerta alguien dice: «Disculpen»','「わたし も きました 。ばんごはん は しちじ から ですか」|«Yo también vine. ¿La cena es desde las siete?»','なんようび かな|¿Qué día de la semana será?'],
  qs:[
  {q:'¿Cuándo me despierto ahora?',r:['にちようび の はちじ に','にちようび の くじ に','げつようび の はちじ に'],l:2,si:'Esta vez había un día.'},
  {q:'La semana que viene, ¿cuántos días hay?',r:['やっつ','ななつ','むっつ'],l:5,si:'Ese calendario ya estaba impreso.'},
  {q:'¿Qué hay al lado del domingo?',r:['しろい ところ','くろい ところ','ちいさい かみ'],l:6,si:'Blanco. Por ahora.'}]}]};
