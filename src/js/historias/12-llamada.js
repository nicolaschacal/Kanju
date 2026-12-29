// ================= Duodécimo cuento: ¿Puedo entrar? =================
// Lo cuenta Sensei. La voz del teléfono nunca miente y nunca contesta quién es; no entra sin permiso. En la parte 7 no dice que sea el policía: dice «ya llegué». Los dos paraguas dicen que entró. Nadie lo explica: ni la lectura, ni Sensei, ni los personajes, ni las preguntas.
// El texto es del dueño: no se toca. No decir nunca si el primer paraguas está adentro o afuera. La clave sigue siendo «voz»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/12-voz-anterior.js
CUENTOS.voz={t:'¿Puedo entrar?',k:'まち',muro:1,fx:1,tierra:'#5E6A94',kgc:'#12182E',apag:['#7C86A8','#667094'],una:'#9AA3C2',
 llega:['Es de noche en la ciudad. En una casa suena el teléfono.','Se escribe 町, ciudad. Escríbelo.'],
 trazos:['Una casa.','La pared.','Una calle.','Otra calle.','Todo cerrado.','Un camino que llega.','Y alguien que dobla. Ya está.'],
 kg:()=>'町',
 fig:f=>{pone(f,'DENWA',4,30,46,40);pone(f,'GENKAN',46,30,50,48)},
 mini:()=>'DENWA',
 pw:['でんわ','かさ','びょういん','よこ','まえ','かぎ','げんかん','はし'],sk:['#BFC9F2','#FFE08A','#CFE38A','#F9BFA0','#BFE3EA','#CDBFE0','#6F7FB0','#F6C9E8'],
 ar:[[['DENWA',8,10,84,76]],[['KASA',14,8,72,84]],[['BYOIN',8,8,84,84]],[['YOKO',6,12,88,74]],[['MAE',10,8,80,82]],[['KAGI',12,8,76,84]],[['GENKAN',8,8,84,84]],[['HASHI',6,14,88,70]]],
 para:[[],[],[],[],[],[],[],[]],
 ex:[{v:'はいる',sin:1,ka:1,f:23,es:'¿Puedo entrar?'},{v:'でる',d:'そと',sin:1,f:25,es:'No puede salir'},{une:[{v:'たべる',s:'おんなのひと',con:'は',o:'ごはん',f:20},{v:'ねる',s:'おんなのひと',f:6}],tras:1,es:'Después de comer la comida, la mujer se duerme, con cortesía'},{v:'つく',a:'もう',sin:1,f:8,es:'Ya llegué, con cortesía'}],
 base:['まち'],
 fin:[
  {q:'La primera vez que llama, ¿dónde está la voz?',r:['えき','びょういん','こうばん'],p:1,l:2,si:'De ahí a la casa hay un buen rato.'},
  {q:'¿Quién le dice a la mujer que no puede salir?',r:['こうばん の ひと','となり の ひと'],p:5,l:2,si:'Era un buen consejo.'},
  {q:'Al final, ¿cuántos paraguas hay al lado de la puerta?',r:['ふたつ','ひとつ','みっつ'],p:7,l:5,si:'Los contó dos veces.'},
  {jp:'ここ で たべて は いけません',r:['Aquí no se puede comer','Aquí se puede comer','Aquí no come nadie'],pi:'«ては いけません» prohíbe. «てもいいです» da permiso.',si:'Ni un pan.'},
  {jp:'ほん を よんで から 、ねます',r:['Después de leer un libro, me duermo','Leo un libro porque no me duermo','Después de dormir, leo un libro'],pi:'«から» detrás de «て» es «después de». Lo que va primero, pasa primero.',si:'Un capítulo más y ya.'}],
 pts:[
 {t:'El teléfono',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{1:0.8,2:0.8,3:0.8,4:1,5:1.6}},
  s:[['バス'],['しごと','おわる'],,['はし','わたる'],['とおい'],,['でんわ','\u2060なる']],re:[
  {v:'かえる',s:'おんなのひと',d:'いえ',con:'は',f:6,es:'La mujer vuelve a casa, con cortesía'}],b:[
  {v:'いく',s:'バス',d:'まち',con:'は',f:6,es:'El autobús va a la ciudad, con cortesía',n:0},
  {v:'おわる',s:'しごと',f:8,es:'Terminó el trabajo, con cortesía',n:0},
  {v:'のる',s:'おんなのひと',d:'バス',f:6,es:'La mujer se sube al autobús, con cortesía',n:0},
  {v:'わたる',s:'バス',o:'はし',con:'は',f:6,es:'El autobús cruza el puente, con cortesía',n:0,ini:['El lugar que se cruza lleva «を»: はしを わたります.']},
  {v:'とおい',s:'かいしゃ',de:'いえ',con:'は',f:6,es:'La oficina está lejos de casa, con cortesía',n:0,ini:['Lejos de dónde: el lugar desde el que se mide lleva «から».']},
  {v:'とおい',s:'いえ',de:'まち',con:'は',f:6,es:'La casa está lejos de la ciudad, con cortesía',n:0},
  {v:'\u2060なる',s:'でんわ',f:6,es:'Suena el teléfono, con cortesía',n:0}],
  pr:['よる です 。しごと が おわりました|Es de noche. Terminó el trabajo','おんなのひと が バス に のります|Una mujer se sube al autobús','バス は はし を わたります|El autobús cruza el puente','いえ は まち から とおい です|La casa está lejos de la ciudad','おんなのひと は いえ に かえります|La mujer vuelve a casa','でんわ が なります|Suena el teléfono'],
  qs:[
  {q:'¿Qué cruza el autobús?',r:['はし','まち','えき'],l:2,si:'Abajo no se ve el agua.'},
  {q:'¿Cómo está la casa?',r:['まち から とおい です','うみ から とおい です'],l:3,si:'Es la última parada.'},
  {q:'¿Qué pasa cuando la mujer vuelve a casa?',r:['でんわ が なります','しごと が おわります'],l:5,si:'Todavía tiene el abrigo puesto.'}]},
 {t:'El paraguas',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:0.8,2:0.8,3:0.8,4:0.8}},
  s:[['もしもし'],,,['いま','ぎんこう'],['もいい'],,['みち','しる']],re:[
  {v:'わたる',s:'おんなのひと',o:'はし',con:'は',f:6,es:'La mujer cruza el puente, con cortesía'}],b:[
  {sal:['もしもし'],es:'¿Hola? (por teléfono)',n:0,ini:['«もしもし» es el «hola» del teléfono. Cara a cara no se usa.']},
  {v:'ある',s:'かさ',d:'ここ',f:6,es:'Aquí hay un paraguas, con cortesía',n:0},
  {sal:['あなた','の','かさ','です','か'],es:'¿Es su paraguas?',n:0},
  {v:'いる',a:'いま',d:'ぎんこう',sin:1,f:6,es:'Ahora estoy en el banco, con cortesía',n:0,ini:['Aquí no se nombra a nadie: quien habla es «yo», y no hace falta decirlo.']},
  {v:'すわる',d:'ここ',sin:1,ka:1,f:23,te:1,es:'¿Puedo sentarme aquí?',n:0,ini:['Para pedir permiso, la acción va en «て» y detrás, «もいいですか»: すわっても いいですか, ¿puedo sentarme?']},
  {v:'いく',d:'ぎんこう',sin:1,ka:1,f:23,te:1,es:'¿Puedo ir al banco?',n:0},
  {v:'しる',o:'みち',sin:1,ka:1,f:12,te:1,es:'¿Sabe el camino?, con cortesía',n:0,ini:['Lo que ya sabes va con «て います»: しっています, lo sé.']},
  {v:'しる',sin:1,f:12,te:1,es:'Lo sé, con cortesía',n:0}],
  pr:['—もしもし 。ここ に かさ が あります 。あなた の かさ です|¿Hola? Aquí hay un paraguas. Es su paraguas','—わたし の かさ です か|¿Mi paraguas?','—はい 。いま 、えき に います 。いえ に いって も いい です か|Sí. Ahora estoy en la estación. ¿Puedo ir a su casa?','—はい 。ありがとうございます 。みち を しっています か|Sí. Muchas gracias. ¿Sabe el camino?','—はい 。しっています|Sí. Lo sé'],
  qs:[
  {q:'¿Qué hay en la estación?',r:['かさ','ほん','ぼうし'],l:0,si:'Está muy bien cuidado.'},
  {q:'¿Qué pide la voz?',r:['いえ に いって も いい です か','ここ に すわって も いい です か'],l:2,si:'Es muy educada.'},
  {q:'¿La voz sabe el camino?',r:['はい','いいえ'],l:4,si:'No preguntó la dirección.'}]},
 {t:'Caminando',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:1.4,2:0.8,3:0.8,4:0.8,5:1.2}},
  s:[['びょういん'],['タクシー'],['あるく'],['あるいて'],['ちかい'],['もう']],re:[
  {v:'いる',a:'いま',d:'えき',sin:1,f:6,es:'Ahora estoy en la estación, con cortesía'}],b:[
  {sal:['びょういん','の','まえ','に','いる'],f:6,es:'Estoy delante del hospital, con cortesía',n:0},
  {v:'くる',p:'タクシー',sin:1,ka:1,f:6,es:'¿Viene en taxi?, con cortesía',n:0},
  {v:'あるく',s:'がくせい',o:'まち',con:'は',f:6,es:'El estudiante camina por la ciudad, con cortesía',n:0,ini:['El lugar por donde se camina también lleva «を».']},
  {v:'いく',a:'あるいて',sin:1,f:6,es:'Voy caminando, con cortesía',n:0,ini:['En taxi es タクシーで. Caminando es «あるいて», sin «で»: ya es una acción.']},
  {v:'ちかい',s:'びょういん',de:'えき',con:'は',f:6,es:'El hospital está cerca de la estación, con cortesía',n:0},
  {v:'たべる',o:'ごはん',a:'もう',sin:1,f:8,es:'Ya comí la comida, con cortesía',n:0,ini:['«もう» es «ya»: もう たべました, ya comí.']},
  {v:'ちかい',a:'もう',sin:1,f:6,es:'Ya estoy cerca, con cortesía',n:0}],
  pr:['おんなのひと は ごはん を たべます 。でんわ が なります|La mujer come. Suena el teléfono','—いま 、びょういん の まえ に います|Ahora estoy delante del hospital','—タクシー で きます か|¿Viene en taxi?','—いいえ 。あるいて いきます|No. Voy caminando','—とおい です|Está lejos','—いいえ 。もう ちかい です|No. Ya estoy cerca'],
  qs:[
  {q:'¿Dónde está la voz?',r:['びょういん の まえ','ぎんこう の まえ','えき の まえ'],l:1,si:'Hay una sola ventana con luz.'},
  {q:'¿Cómo viene?',r:['あるいて いきます','タクシー で いきます','バス で いきます'],l:3,si:'A buen paso.'},
  {q:'La mujer dice que está lejos. ¿Qué contesta la voz?',r:['もう ちかい です','とおい です'],l:5,si:'Colgó sin despedirse.'}]},
 {t:'Al lado de la puerta',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:1.4,2:1.2,3:1.6}},
  s:[['よこ'],['こうばん'],,,['げんかん']],re:[
  {v:'かえる',a:'あるいて',sin:1,f:6,es:'Vuelvo caminando, con cortesía'}],b:[
  {sal:['ドア','の','よこ','に','かさ','が','ある'],f:6,es:'Al lado de la puerta hay un paraguas, con cortesía',n:0,ini:['«よこ» funciona como «まえ» y «うえ»: ドアの よこに, al lado de la puerta.']},
  {sal:['こうばん','は','えき','の','よこ','に','ある'],f:6,es:'La comisaría está al lado de la estación, con cortesía',n:0},
  {une:[{v:'たべる',s:'おんなのひと',con:'は',o:'ごはん',f:20},{v:'ねる',s:'おんなのひと',f:6}],tras:1,pegada:1,te:1,es:'Después de comer la comida, la mujer se duerme, con cortesía',n:0,ini:['«て» con «から» detrás es «después de»: たべてから, después de comer.','No es el «から» de «porque»: ese va detrás de «です» o «ます».']},
  {une:[{v:'よむ',s:'おんなのひと',con:'は',o:'ほん',f:20},{v:'ねる',s:'おんなのひと',f:6}],tras:1,te:1,es:'Después de leer un libro, la mujer se duerme, con cortesía',n:0},
  {v:'いく',s:'おんなのひと',d:'げんかん',con:'は',f:6,es:'La mujer va a la entrada, con cortesía',n:0},
  {une:[{v:'たべる',s:'おんなのひと',con:'は',o:'ごはん',f:20},{v:'いく',s:'おんなのひと',d:'げんかん',f:6}],tras:1,te:1,es:'Después de comer la comida, la mujer va a la entrada, con cortesía',n:0},
  {sal:['おんなのひと','の','かさ','です'],es:'Es el paraguas de la mujer',n:0}],
  pr:['おんなのひと は ごはん を たべて から 、げんかん に いきます|Después de comer, la mujer va a la entrada','ドア の よこ に かさ が あります|Al lado de la puerta hay un paraguas','おんなのひと の かさ です|Es el paraguas de la mujer','でんわ が なります|Suena el teléfono'],
  qs:[
  {q:'¿Cuándo va la mujer a la entrada?',r:['ごはん を たべて から','ほん を よんで から','ごはん を つくって から'],l:0,si:'Los platos quedaron en la mesa.'},
  {q:'¿Dónde está el paraguas?',r:['ドア の よこ','テーブル の した','ドア の うえ'],l:1,si:'Bien derecho.'},
  {q:'¿De quién es?',r:['おんなのひと の かさ です','おとこのひと の かさ です'],l:2,si:'Lo reconoce enseguida.'}]},
 {t:'Delante de la casa',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:0.9,2:0.9,3:1.2,4:1.6,5:0.9}},
  s:[,['どなた'],,['くるま'],['はいけません'],,,['あぶない']],re:[
  {sal:['おとこのひと','は','ぎんこう','の','よこ','に','いる'],f:6,es:'El hombre está al lado del banco, con cortesía'}],b:[
  {v:'わたる',o:'はし',a:'もう',sin:1,f:8,es:'Ya crucé el puente, con cortesía',n:0},
  {sal:['どなた','です','か'],es:'¿Quién es usted?',n:0,ini:['«どなた» es «quién», con más respeto que «だれ».']},
  {sal:['わたし','の','かさ','は','いえ','に','ある'],f:6,es:'Mi paraguas está en casa, con cortesía',n:0},
  {v:'のる',d:'くるま',sin:1,ka:1,f:23,te:1,es:'¿Puedo subirme al auto?',n:0},
  {v:'たべる',p:'としょかん',sin:1,f:25,te:1,es:'No se puede comer en la biblioteca',n:0,ini:['Para prohibir, la acción va en «て» y detrás, «は いけません»: たべては いけません, no se puede comer.']},
  {v:'はいる',sin:1,ka:1,f:23,te:1,es:'¿Puedo entrar?',n:0},
  {v:'はいる',sin:1,f:25,te:1,es:'No puede entrar',n:0},
  {une:[{v:'あぶない',sin:1,f:6},{v:'はいる',sin:1,f:25}],por:1,te:1,es:'Es peligroso, así que no se puede entrar',n:0}],
  pr:['—もう はし を わたりました|Ya crucé el puente','—わたし の かさ は いえ に あります|Mi paraguas está en mi casa','—はい 。ドア の よこ に あります|Sí. Está al lado de la puerta','—どなた です か|¿Quién es usted?','—いま 、いえ の まえ に います 。はいって も いい です か|Ahora estoy delante de su casa. ¿Puedo entrar?','—いいえ 。はいって は いけません|No. No puede entrar'],
  qs:[
  {q:'¿Qué cruzó ya la voz?',r:['はし','まち','えき'],l:0,si:'Más rápido que el autobús.'},
  {q:'La mujer pregunta quién es. ¿Qué contesta la voz?',r:['いま 、いえ の まえ に います','いま 、えき に います'],l:4,si:'Preguntó una cosa y le contestaron otra.'},
  {q:'¿La voz puede entrar?',r:['いいえ 。はいって は いけません','はい 。はいって も いい です'],l:5,si:'Nadie toca la puerta.'}]},
 {t:'La comisaría',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},calla:{4:600},pausa:{1:0.9,2:0.4,3:1.4,4:1.8}},
  s:[,['おまわりさん','すぐ'],,,['かぎ','かける']],re:[
  {v:'あける',o:'まど',sin:1,f:25,te:1,es:'No se puede abrir la ventana'}],b:[
  {v:'する',s:'おんなのひと',o:'でんわ',d:'こうばん',con:'は',f:6,es:'La mujer llama a la comisaría, con cortesía',n:0,ini:['Llamar por teléfono es でんわを する. A quien llamas lleva «に».']},
  {v:'いく',s:'おまわりさん',a:'すぐ',f:6,es:'El policía va enseguida, con cortesía',n:0},
  {v:'まつ',p:'いえ',sin:1,f:13,te:1,es:'Espere en su casa, por favor',n:0},
  {v:'でる',d:'そと',sin:1,f:25,te:1,es:'No puede salir',n:0},
  {v:'かける',s:'おんなのひと',o:'かぎ',con:'は',f:6,es:'La mujer cierra con llave, con cortesía',n:0,ini:['«しめる» es solo cerrar. Con llave es かぎを かける.']},
  {une:[{v:'かける',s:'おんなのひと',con:'は',o:'かぎ',f:20},{v:'けす',s:'おんなのひと',o:'でんき',f:6}],tras:1,te:1,es:'Después de cerrar con llave, la mujer apaga la luz, con cortesía',n:0},
  {v:'ある',s:'かぎ',po:{かぎ:'くるま'},d:'げんかん',con:'は',f:6,es:'La llave del auto está en la entrada, con cortesía',n:0}],
  pr:['おんなのひと は こうばん に でんわ を します|La mujer llama a la comisaría','—おまわりさん が すぐ いきます|Un policía va enseguida','_いえ で まって ください 。そと に でて は いけません|Espere en su casa. No puede salir','おんなのひと は かぎ を かけて から 、でんき を けします|Después de cerrar con llave, la mujer apaga la luz','しずか です|Está tranquilo'],
  qs:[
  {q:'¿Quién va enseguida?',r:['おまわりさん','おとこのひと','おかあさん'],l:1,si:'Eso dijeron.'},
  {q:'¿Qué no puede hacer la mujer?',r:['そと に でて は いけません','でんき を けして は いけません'],l:2,si:'Tampoco tenía ganas.'},
  {q:'¿Cuándo apaga la luz?',r:['かぎ を かけて から','ほん を よんで から','おちゃ を のんで から'],l:3,si:'Queda solo la luz de la calle.'}]},
 {t:'¿Puedo entrar?',
  amb:{pausa:{1:1.2,2:1.4,3:1.2}},
  s:[['つく'],['こうえん'],['じてんしゃ'],['まだ']],re:[
  {une:[{v:'のむ',s:'おんなのひと',con:'は',o:'おちゃ',f:20},{v:'ねる',s:'おんなのひと',f:6}],tras:1,te:1,es:'Después de beber té, la mujer se duerme, con cortesía'}],b:[
  {v:'つく',a:'もう',sin:1,f:8,es:'Ya llegué, con cortesía',n:0},
  {v:'つく',s:'バス',d:'こうえん',con:'は',f:8,es:'El autobús llegó al parque, con cortesía',n:0},
  {v:'のる',d:'じてんしゃ',sin:1,ka:1,f:23,te:1,es:'¿Puedo subirme a la bicicleta?',n:0},
  {v:'ある',s:'じてんしゃ',a:'まだ',d:'こうえん',con:'は',f:6,es:'La bicicleta todavía está en el parque, con cortesía',n:0,ini:['«まだ» es «todavía»: lo de antes sigue igual. Es la otra cara de «もう», ya.']},
  {sal:['おまわりさん','です','か'],es:'¿Es el policía?',n:0},
  {v:'ノックする',s:'だれか',o:'ドア',f:6,es:'Alguien llama a la puerta, con cortesía',n:0},
  {v:'はいる',sin:1,f:13,te:1,es:'Entre, por favor',n:0}],
  pr:['だれか が ドア を ノックします|Alguien llama a la puerta','—おまわりさん です か|¿Es el policía?','—もう つきました 。はいって も いい です か|Ya llegué. ¿Puedo entrar?','—はい 。どうぞ 、はいって ください|Sí. Adelante, entre, por favor'],
  qs:[
  {q:'¿Qué hace alguien?',r:['ドア を ノックします','ドア を あけます','でんわ を します'],l:0,si:'Tres golpes, muy suaves.'},
  {q:'La mujer pregunta si es el policía. ¿Qué le contestan?',r:['もう つきました','はい 。おまわりさん です'],l:2,si:'Llegó rápido.'},
  {q:'¿Puede entrar?',r:['はい 。はいって ください','いいえ 。はいって は いけません'],l:3,si:'Lo dijo ella.'}]},
 {t:'El puente',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},calla:{5:600},pausa:{1:1.2,2:0.4,3:1.6,4:1.2,5:1.8}},
  s:[['しまる']],re:[
  {v:'つく',s:'タクシー',d:'びょういん',con:'は',f:8,es:'El taxi llegó al hospital, con cortesía'}],b:[
  {v:'しまる',s:'ドア',con:'は',f:12,te:1,es:'La puerta está cerrada, con cortesía',n:0,ini:['«しまって います» no es que se esté cerrando: ya se cerró y quedó así.']},
  {v:'しまる',s:'ぎんこう',a:'もう',con:'は',f:12,te:1,es:'El banco ya está cerrado, con cortesía',n:0},
  {sal:['もしもし','こうばん','です'],es:'¿Hola? Es la comisaría',n:0},
  {sal:['ねこ','は','まだ','いす','の','うえ','に','いる'],f:6,es:'El gato todavía está encima de la silla, con cortesía',n:0},
  {v:'ある',s:'いす',a:'ふたつ',d:'げんかん',f:6,es:'En la entrada hay dos sillas, con cortesía',n:0}],
  pr:['でんわ が なります|Suena el teléfono','—もしもし 。こうばん です 。すみません|¿Hola? Es la comisaría. Disculpe','_おまわりさん は まだ はし の うえ に います|El policía todavía está en el puente','おんなのひと は げんかん を みます|La mujer mira la entrada','ドア は しまっています|La puerta está cerrada','ドア の よこ に かさ が ふたつ あります|Al lado de la puerta hay dos paraguas'],
  qs:[
  {q:'¿Quién llama por teléfono?',r:['こうばん','びょういん','かいしゃ'],l:1,si:'Pide disculpas.'},
  {q:'¿Dónde está el policía?',r:['はし の うえ','げんかん','いえ の まえ'],l:2,si:'Falta poco, dicen.'},
  {q:'¿Cómo está la puerta?',r:['しまっています','しまっていません'],l:4,si:'Por dentro.'}]}]};
