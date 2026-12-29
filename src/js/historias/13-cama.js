// ================= Decimotercer cuento: la cama de al lado =================
// Lo cuenta Sensei. Desde el lunes, el estudiante lleva a alguien en la espalda; él cree que está en la otra cama. Nadie lo dice nunca: ni la lectura, ni Sensei, ni los personajes, ni las preguntas. La voz contesta siempre «yo también», y es verdad.
// El texto es del dueño: no se toca. «Espalda» se lee una sola vez, en la última escena. El narrador nunca dice que la voz venga de la otra cama. La clave sigue siendo «semana»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/13-semana-anterior.js
CUENTOS.semana={t:'La cama de al lado',k:'いしゃ',muro:1,fx:1,tierra:'#5F8A86',kgc:'#12302E',apag:['#7FA39F','#698C88'],una:'#9DBAB6',
 llega:['Es lunes. En el hospital hay una cama libre.','Se escribe 医者, médico. Escríbelo.'],
 trazos:['El techo del hospital.','Alguien llega.','Se acuesta.','La cama es larga.','Una pierna.','La otra.','Y se cierra la cortina.','Una raya.','Otra, que la cruza.','Un paso más.','El médico viene de lado.','Trae una caja.','La abre.','Mira adentro.','Y la cierra. Ya está.'],
 kg:()=>'医',
 fig:f=>{pone(f,'BYOSHITSU',4,30,62,50);pone(f,'ISHA',60,42,36,42)},
 mini:()=>'ISHA',
 pw:['いしゃ','カーテン','りんご','ゆき','かんごしさん','つき','びょうしつ','ベッド'],sk:['#BFE3EA','#6F7FB0','#F9BFA0','#BFC9F2','#CFE38A','#3F4A86','#CDBFE0','#FFE08A'],
 ar:[[['ISHA',10,8,80,82]],[['KATEN',8,10,84,78]],[['RINGO',12,12,76,76]],[['YUKI',8,8,84,82]],[['KANGO',8,8,84,82]],[['TSUKI',8,8,84,82]],[['BYOSHITSU',4,14,92,72]],[['BED',6,14,88,70]]],
 para:[[],[],[],[],[],[],[],[]],
 ex:[{v:'たべる',o:'りんご',sin:1,f:26,es:'Quiero comer una manzana, con cortesía'},{v:'ほしい',s:'コート',f:6,es:'Quiero un abrigo, con cortesía'},{v:'のむ',o:'おちゃ',a:'いっしょに',sin:1,ka:1,f:7,es:'¿No quieres que tomemos té juntos?'},{v:'しめる',o:'まど',sin:1,ka:1,f:24,es:'¿Cierro la ventana?'}],
 base:['いしゃ'],
 fin:[
  {q:'¿Cómo tiene que dormir el estudiante?',r:['よこ を むいて 、ねます','テーブル の した で ねます','いす で ねます'],p:0,l:2,si:'Órdenes del médico.'},
  {q:'¿Qué ven los dos el viernes?',r:['つき','ゆき','うみ'],p:5,l:4,si:'Estaba redonda.'},
  {q:'La enfermera contesta el domingo. ¿Quién hubo en la otra cama esta semana?',r:['だれも いませんでした','おとこのひと が いました'],p:7,l:3,si:'Está anotado.'},
  {jp:'にちようび に おばあさん に あいに いきます',r:['El domingo voy a ver a la abuela','El domingo viene la abuela','El domingo quiero ver a la abuela'],pi:'«に いきます» detrás de una acción: ir a hacer algo.',si:'Con manzanas.'},
  {jp:'あたらしい くつ が ほしい です',r:['Quiero unos zapatos nuevos','Compré unos zapatos nuevos','Los zapatos nuevos están caros'],pi:'«ほしい» es querer una cosa. «たい», querer hacer algo.',si:'Los de ahora aprietan.'}],
 pts:[
 {t:'Lunes',
  s:[['げつようび'],['おちる'],['おきる'],['からだ'],['むく'],,['ベッド','カーテン']],re:[
  {v:'つく',a:'もう',sin:1,f:8,es:'Ya llegué, con cortesía'}],b:[
  {v:'いく',s:'がくせい',d:'がっこう',h:'げつようび',con:'は',f:6,es:'El estudiante va a la escuela el lunes, con cortesía',n:0,ini:['Para decir cuándo, el día también lleva «に»: げつようびに, el lunes.']},
  {v:'おちる',s:'りんご',de:'テーブル',f:8,es:'La manzana se cayó de la mesa, con cortesía',n:0},
  {v:'おきる',s:'いもうと',h:'ろくじ',con:'は',f:6,es:'La hermana menor se despierta a las seis, con cortesía',n:0},
  {v:'いたい',s:'からだ',a:'とても',f:6,es:'Me duele mucho el cuerpo, con cortesía',n:0},
  {v:'むく',o:'よこ',sin:1,f:13,te:1,es:'Póngase de lado, por favor',n:0,ini:['«むく» es volverse hacia algún lado. «よこを むく», ponerse de lado.']},
  {v:'でる',s:'いしゃ',o:'みせ',con:'は',f:6,es:'El médico sale de la tienda, con cortesía',n:0,ini:['El lugar que se deja lleva «を»: みせを でます, sale de la tienda.']},
  {une:[{v:'あかい',s:'カーテン',con:'は',f:6},{v:'しろい',s:'ベッド',con:'は',f:6}],dos:1,es:'La cortina es roja, pero la cama es blanca, con cortesía',n:0},
  {v:'しまる',s:'カーテン',f:12,te:1,es:'La cortina está cerrada, con cortesía',n:0}],
  pr:['げつようび です 。がくせい が じてんしゃ から おちました|Es lunes. Un estudiante se cayó de la bicicleta','がくせい は びょういん の ベッド で おきます 。からだ が とても いたい です|El estudiante se despierta en una cama del hospital. Le duele mucho el cuerpo','—もう だいじょうぶ です 。でも 、よこ を むいて 、ねて ください|Ya está bien. Pero duerma de lado, por favor','いしゃ は へや を でます|El médico sale del cuarto','となり に ベッド が あります が 、カーテン が しまっています|Al lado hay una cama, pero la cortina está cerrada','がくせい は でんき を けします|El estudiante apaga la luz','—こんばんは|Buenas noches','だれか の こえ が します 。がくせい は カーテン を みます|Se oye la voz de alguien. El estudiante mira la cortina'],
  qs:[
  {q:'¿De dónde se cayó el estudiante?',r:['じてんしゃ','でんしゃ','いす'],l:0,si:'Iba muy rápido.'},
  {q:'¿Cómo está la cortina?',r:['しまっています','とても きれい です'],l:4,si:'Hasta abajo.'},
  {q:'Se oye una voz. ¿Qué hace él?',r:['カーテン を みます','でんき を けします','へや を でます'],l:7,si:'No se mueve ni un poco.'}]},
 {t:'De noche',
  s:[['せまい'],,,['ふたり'],['はなし'],['やさしい'],,['びょうしつ']],re:[
  {v:'むく',o:'よこ',s:'いぬ',con:'は',f:6,es:'El perro se pone de lado, con cortesía'}],b:[
  {v:'せまい',s:'だいどころ',con:'は',f:6,es:'La cocina es angosta, con cortesía',n:0},
  {une:[{v:'せまい',s:'へや',con:'が',f:6},{v:'あそぶ',p:'そと',sin:1,f:6}],por:1,es:'El cuarto es angosto, así que juego afuera, con cortesía',n:0},
  {v:'おきる',s:'おとうと',a:'まだ',con:'は',f:12,te:1,es:'El hermano menor todavía está despierto, con cortesía',n:0,ini:['«おきる» es despertarse. «おきて います», estar despierto.']},
  {v:'たべる',s:'ふたり',o:'にく',p:'しょくどう',con:'は',f:6,es:'Los dos comen carne en el comedor, con cortesía',n:0},
  {v:'する',o:'はなし',po:{はなし:'かぞく'},q:'おばあさん',sin:1,f:6,es:'Hablo de la familia con la abuela, con cortesía',n:0,ini:['«はなしを する» es hablar, charlar. De qué se habla va antes, con «の».']},
  {une:[{v:'やさしい',s:'おねえさん',con:'は',f:20},{v:'きれい',s:'おねえさん',f:6}],te:1,es:'La hermana mayor es amable y linda, con cortesía',n:0},
  {v:'きく',s:'がくせい',o:'みち',d:'おとこのひと',con:'は',f:6,es:'El estudiante le pregunta el camino al hombre, con cortesía',n:0,ini:['«きく» es escuchar. Con una persona y «に», es preguntarle a alguien.']},
  {v:'しずか',s:'びょうしつ',con:'は',f:6,es:'La habitación del hospital es tranquila, con cortesía',n:0}],
  pr:['よる です が 、がくせい は ねません 。ベッド が せまい です から|Es de noche, pero el estudiante no duerme, porque la cama es angosta','—まだ おきています か|¿Todavía está despierto?','—はい 。あなた も おきています か|Sí. ¿Usted también está despierto?','—はい 。ここ は とても せまい です|Sí. Aquí es muy angosto','ふたり は がっこう と かぞく の はなし を します|Los dos hablan de la escuela y de la familia','こえ は やさしくて 、がくせい に たくさん ききます|La voz es amable y le pregunta mucho al estudiante'],
  qs:[
  {q:'¿Por qué no duerme el estudiante?',r:['ベッド が せまい です から','へや が さむい です から'],l:0,si:'Ya es muy tarde.'},
  {q:'¿De qué hablan?',r:['がっこう と かぞく','みせ と ごはん','ねこ と いぬ'],l:4,si:'Hasta muy tarde.'},
  {q:'¿Cómo es la voz?',r:['やさしい です','おおきい です'],l:5,si:'Da gusto contarle cosas.'}]},
 {t:'Martes',
  s:[['かようび','あう'],['あいに'],['きょう'],['かいに'],,,,['びょうき']],re:[
  {v:'せまい',s:'ろうか',con:'は',f:6,es:'El pasillo es angosto, con cortesía'}],b:[
  {v:'あう',d:'ともだち',h:'かようび',sin:1,f:6,es:'El martes me encuentro con un amigo, con cortesía',n:0},
  {v:'くる',s:'おにいさん',a:'あいに',f:6,es:'El hermano mayor viene a verme, con cortesía',n:0,ini:['Para decir a qué vienes o a qué vas, la acción pierde «ます» y lleva «に»: あいます, あいに; あいに きます, viene a verme.']},
  {sal:['きょう','おばあさん','に','あいに','いく'],f:6,es:'Hoy voy a ver a la abuela, con cortesía',n:0},
  {v:'いく',d:'みせ',o:'にく',a:'かいに',sin:1,f:6,es:'Voy a la tienda a comprar carne, con cortesía',n:0},
  {v:'たべる',o:'たまご',sin:1,f:26,es:'Quiero comer huevo, con cortesía',n:0,ini:['Lo que quieres hacer: la acción pierde «ます» y lleva «たいです». たべます, たべたいです, quiero comer.','Solo se dice de uno mismo. Toca la terminación: está en la fila Deseo.']},
  {une:[{v:'のむ',o:'おちゃ',sin:1,f:8},{v:'のむ',a:'もっと',sin:1,f:26}],dos:1,es:'Bebí té, pero quiero beber más, con cortesía',n:0},
  {une:[{v:'もつ',s:'おかあさん',con:'は',o:'たまご',f:20},{v:'かえる',s:'おかあさん',d:'いえ',f:6}],te:1,es:'La mamá lleva huevos y vuelve a casa, con cortesía',n:0},
  {sal:['きょう','は','びょうき','です'],es:'Hoy estoy enfermo',n:0},
  {v:'たべる',a:'たくさん',sin:1,f:8,es:'Comí mucho, con cortesía',n:0}],
  pr:['かようび です 。おかあさん が りんご を もって 、あいに きます|Es martes. La mamá trae manzanas y viene a verlo','—みっつ たべました が 、もっと たべたい です|Comí tres, pero quiero comer más','—たくさん たべます ね|Comes mucho, ¿no?','おかあさん は わらいます|La mamá se ríe','よる です|Es de noche','—きょう は たくさん たべました|Hoy comí mucho','—わたし も たくさん たべました|Yo también comí mucho'],
  qs:[
  {q:'¿Qué trae la mamá?',r:['りんご','たまご','にく'],l:0,si:'Las más rojas del puesto.'},
  {q:'Comió tres. ¿Qué dice?',r:['もっと たべたい です','おなか が いたい です'],l:1,si:'Y eso que eran grandes.'},
  {q:'De noche, ¿quién dice que comió mucho?',r:['ふたり です','だれも いいません'],l:6,si:'La cena estaba rica.'}]},
 {t:'Miércoles',
  s:[['すいようび'],,['ほしい'],,,['くすり']],re:[
  {v:'のむ',o:'みず',sin:1,f:26,es:'Quiero beber agua, con cortesía'}],b:[
  {v:'ふる',s:'ゆき',h:'すいようび',f:8,es:'El miércoles nevó, con cortesía',n:0},
  {v:'ふる',s:'ゆき',a:'いま',f:12,te:1,es:'Ahora está nevando, con cortesía',n:0},
  {v:'ほしい',s:'コート',md:{コート:{a:'あたらしい'}},f:6,es:'Quiero un abrigo nuevo, con cortesía',n:0,ini:['«たい» es querer hacer algo. Para querer una cosa, «ほしいです», y la cosa lleva «が».']},
  {v:'きる',s:'おとうと',o:'セーター',con:'は',f:6,es:'El hermano menor se pone un suéter, con cortesía',n:0},
  {v:'いたい',s:'あし',a:'もう',f:7,es:'Ya no me duele la pierna, con cortesía',n:0,ini:['«もう» con un «no» es «ya no»: もう いたくないです.']},
  {v:'のむ',o:'くすり',sin:1,f:13,te:1,es:'Tome la medicina, por favor',n:0},
  {sal:['わたし','も','さむい'],f:7,es:'Yo tampoco tengo frío, con cortesía',n:0,ini:['«も» es «también». Con un «no» al final, es «tampoco».']}],
  pr:['すいようび です 。ゆき が ふっています 。とても さむい です|Es miércoles. Está nevando. Hace mucho frío','がくせい は セーター を きます|El estudiante se pone el suéter','—もう さむくない です|Ya no tengo frío','—わたし も さむくない です|Yo tampoco tengo frío'],
  qs:[
  {q:'¿Qué está pasando afuera?',r:['ゆき が ふっています','あめ が ふっています'],l:0,si:'Desde temprano.'},
  {q:'¿Qué se pone él?',r:['セーター','コート','くつした'],l:1,si:'Es de lana.'},
  {q:'¿Quién tiene frío ahora?',r:['だれも さむくない です','ふたり です'],l:3,si:'Afuera sigue nevando.'}]},
 {t:'Jueves',
  s:[['もくようび'],['かんごしさん'],['おふろ'],,,['せなか']],re:[
  {v:'ほしい',s:'りんご',f:6,es:'Quiero una manzana, con cortesía'}],b:[
  {v:'かう',o:'くすり',h:'もくようび',sin:1,f:6,es:'El jueves compro la medicina, con cortesía',n:0},
  {v:'はなす',s:'かんごしさん',a:'ゆっくり',con:'は',f:6,es:'La enfermera habla despacio, con cortesía',n:0},
  {v:'はいる',d:'おふろ',sin:1,ka:1,f:23,te:1,es:'¿Puedo bañarme?',n:0,ini:['En japonés, uno «entra» al baño: おふろに はいります, me baño.']},
  {sal:['まだ','です'],es:'Todavía no',n:0},
  {v:'ほしい',s:'くつした',md:{くつした:{a:'あかい'}},f:6,es:'Quiero unos calcetines rojos, con cortesía',n:0},
  {v:'くろい',s:'せなか',po:{せなか:'ねこ'},con:'は',f:6,es:'La espalda del gato es negra, con cortesía',n:0},
  {v:'みる',o:'しゃしん',sin:1,f:26,es:'Quiero ver las fotos, con cortesía',n:0},
  {une:[{v:'くる',s:'かんごしさん',con:'は',f:20},{v:'あける',s:'かんごしさん',o:'カーテン',f:6}],te:1,es:'La enfermera viene y abre la cortina, con cortesía',n:0}],
  pr:['もくようび です 。かんごしさん が きます|Es jueves. La enfermera viene','—もう おふろ に はいって も いい です か|¿Ya me puedo bañar?','—いいえ 。まだ です|No. Todavía no','かんごしさん は まど の そと を みます|La enfermera mira por la ventana'],
  qs:[
  {q:'¿Qué pregunta el estudiante?',r:['おふろ に はいって も いい です か','いえ に かえって も いい です か'],l:1,si:'Van cuatro días.'},
  {q:'¿Ya puede?',r:['まだ です','はい'],l:2,si:'Hay que tener paciencia.'},
  {q:'¿Qué mira la enfermera?',r:['まど の そと','がくせい の かお','テーブル の うえ'],l:3,si:'No pasa nadie.'}]},
 {t:'Viernes',
  s:[['きんようび'],['いっしょに'],['つき'],,['ほう'],,['みに']],re:[
  {v:'はいる',d:'おふろ',s:'いもうと',con:'は',f:6,es:'La hermana menor se baña, con cortesía'}],b:[
  {v:'たべる',o:'にく',h:'きんようび',sin:1,ka:1,f:7,es:'¿No quieres comer carne el viernes?',n:0,ini:['Parece un «no», pero invita: たべませんか, ¿no quieres comer?']},
  {v:'のむ',o:'おちゃ',a:'いっしょに',sin:1,ka:1,f:7,es:'¿No quieres que tomemos té juntos?',n:0},
  {une:[{v:'しろい',s:'つき',con:'は',f:20},{v:'まるい',s:'つき',f:6}],te:1,es:'La luna es blanca y redonda, con cortesía',n:0},
  {v:'みる',o:'うみ',de:'まど',sin:1,f:6,es:'Miro el mar desde la ventana, con cortesía',n:0},
  {v:'みる',s:'ねこ',o:'ほう',po:{ほう:'うみ'},con:'は',f:6,es:'El gato mira hacia el mar, con cortesía',n:0,ini:['«うみの ほう» es «el lado del mar»: hacia el mar.']},
  {v:'むく',o:'ほう',po:{ほう:'まど'},sin:1,f:13,te:1,es:'Vuélvase hacia la ventana, por favor',n:0},
  {v:'いく',o:'つき',a:'みに',sin:1,ka:1,f:7,es:'¿No quieres ir a ver la luna?',n:0}],
  pr:['きんようび です 。つき が とても きれい です|Es viernes. La luna está muy bonita','がくせい は まど から つき を みます|El estudiante mira la luna por la ventana','—わたし も つき を みたい です 。ドア の ほう を むいて ください|Yo también quiero ver la luna. Vuélvase hacia la puerta, por favor','がくせい は ドア の ほう を むきます|El estudiante se vuelve hacia la puerta','—ありがとうございます 。とても きれい です ね|Muchas gracias. Es muy bonita, ¿no?'],
  qs:[
  {q:'¿Desde dónde mira la luna el estudiante?',r:['まど','ドア','ベッド の した'],l:1,si:'Entra mucha luz.'},
  {q:'¿Qué quiere la voz?',r:['つき を みたい です','ドア を あけたい です'],l:2,si:'Hacía mucho que no la veía.'},
  {q:'¿Hacia dónde se vuelve él?',r:['ドア の ほう','まど の ほう'],l:3,si:'Es muy amable.'}]},
 {t:'Sábado',
  s:[['どようび'],,,['また']],re:[
  {v:'みる',o:'うみ',a:'いっしょに',sin:1,ka:1,f:7,es:'¿No quieres que miremos el mar juntos?'}],b:[
  {v:'いく',o:'くつ',a:'かいに',h:'どようび',sin:1,f:6,es:'El sábado voy a comprar zapatos, con cortesía',n:0},
  {v:'くる',s:'おばあさん',o:'いぬ',a:'みに',con:'は',f:6,es:'La abuela viene a ver al perro, con cortesía',n:0},
  {v:'あそぶ',a:'あした',sin:1,f:23,te:1,es:'Mañana puede jugar',n:0},
  {sal:['また','あした','くる'],f:6,es:'Mañana vengo otra vez, con cortesía',n:0},
  {sal:['まだ','その','ひと','の','かお','を','しる'],f:7,es:'Todavía no conozco la cara de esa persona, con cortesía',n:0,ini:['El «no» de しっています es しりません: no lo sé, no lo conozco.']},
  {v:'もつ',o:'かさ',sin:1,ka:1,f:24,es:'¿Le llevo el paraguas?',n:0,ini:['«ましょう» con «か» ofrece ayuda: もちましょうか, ¿lo llevo yo?']},
  {une:[{v:'わらう',s:'いしゃ',con:'は',f:20},{v:'でる',s:'いしゃ',o:'へや',f:6}],te:1,es:'El médico se ríe y sale del cuarto, con cortesía',n:0}],
  pr:['どようび です|Es sábado','—あした 、いえ に かえって も いい です|Mañana puede volver a casa','いしゃ は わらって 、へや を でます|El médico se ríe y sale del cuarto','よる 、がくせい は カーテン を みます|De noche, el estudiante mira la cortina','—あした かえります 。あなた の かお を みたい です|Mañana vuelvo a casa. Quiero ver su cara','—わたし も みたい です 。まだ あなた の かお を しりません|Yo también quiero. Todavía no conozco su cara'],
  qs:[
  {q:'¿Cuándo puede volver a casa?',r:['あした','きょう'],l:1,si:'Ya tiene todo listo.'},
  {q:'¿Qué quiere ver el estudiante?',r:['かお','つき','へや'],l:4,si:'Hablaron toda la semana.'},
  {q:'¿La voz conoce su cara?',r:['いいえ 。しりません','はい 。しっています'],l:5,si:'También tiene ganas.'}]},
 {t:'Domingo',
  s:[['にちようび'],,['こんしゅう'],,['うれしい'],,['\u2060おく']],re:[
  {v:'あける',o:'カーテン',sin:1,ka:1,f:24,es:'¿Abro la cortina?'}],b:[
  {v:'あそぶ',h:'にちようび',a:'いっしょに',sin:1,ka:1,f:7,es:'¿No quieres que juguemos juntos el domingo?',n:0},
  {v:'いる',s:'だれも',d:'だいどころ',wa:'には',f:7,es:'En la cocina no hay nadie, con cortesía',n:0,ini:['A «に» se le puede pegar «は» encima: だいどころには, en la cocina.']},
  {v:'いく',d:'がっこう',a:'こんしゅう',sin:1,f:9,es:'Esta semana no fui a la escuela, con cortesía',n:0},
  {v:'しめる',o:'まど',sin:1,ka:1,f:24,es:'¿Cierro la ventana?',n:0},
  {v:'うれしい',a:'とても',sin:1,f:6,es:'Estoy muy contento, con cortesía',n:0},
  {v:'する',s:'いもうと',o:'かお',md:{かお:{a:'うれしい'}},con:'は',f:12,te:1,es:'La hermana menor tiene cara de contenta, con cortesía',n:0,ini:['«うれしいです» lo dice quien está contento. De otra persona, se dice lo que se ve: うれしい かおを しています.']},
  {v:'\u2060おく',s:'おかあさん',o:'て',d:'テーブル',con:'は',f:6,es:'La mamá pone la mano en la mesa, con cortesía',n:0},
  {v:'とまる',s:'とけい',f:6,es:'El reloj se detiene, con cortesía',n:0}],
  pr:['にちようび です 。がくせい は カーテン を あけます|Es domingo. El estudiante abre la cortina','ベッド に は だれも いません|En la cama no hay nadie','—かんごしさん 、となり の ひと は どこ です か|Enfermera, ¿dónde está la persona de al lado?','—となり です か 。こんしゅう は だれも いませんでした|¿Al lado? Esta semana no hubo nadie','がくせい は いえ に かえります 。おかあさん は とても うれしい かお を しています|El estudiante vuelve a casa. La mamá tiene cara de estar muy contenta','おかあさん は がくせい の せなか に て を おきます|La mamá pone la mano en la espalda del estudiante','て が とまります 。おかあさん は なにも いいません|La mano se detiene. La mamá no dice nada','—はじめまして|Mucho gusto','やさしい こえ です|Es una voz amable'],
  qs:[
  {q:'¿Quién hay en la otra cama?',r:['だれも いません','いしゃ が います','おかあさん が います'],l:1,si:'Está bien tendida.'},
  {q:'¿Cómo recibe la mamá al estudiante?',r:['うれしい かお を しています','なにも みません'],l:4,si:'Lo extrañó toda la semana.'},
  {q:'¿Qué dice la mamá cuando la mano se detiene?',r:['なにも いいません','おやすみなさい','ありがとうございます'],l:6,si:'Se queda callada.'}]}]};
