// ================= Décimo cuento: el quinto piso =================
// Lo cuenta Sensei. Quien atiende la recepción no puede irse hasta que otra persona ocupa su lugar. Nadie lo dice nunca: ni la lectura, ni Sensei, ni los personajes, ni las preguntas.
// El texto es del dueño: no se toca. La parte 8 repite la 1 a propósito: solo cambian el hombre y la mujer. La clave sigue siendo «mapa»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/10-mapa-anterior.js
CUENTOS.mapa={t:'El quinto piso',k:'かいしゃ',muro:1,fx:1,tierra:'#8E97A6',kgc:'#20283A',apag:['#A5AB84','#8D946B'],una:'#B9BFC9',
 llega:['Es de mañana. Alguien llega a una oficina nueva.','Se escribe 会社, empresa. Aquí, la oficina. Escríbelo.'],
 trazos:['Un techo.','El otro lado.','Hay un primer piso.','Hay un segundo.','Alguien trabaja.','Muchas horas.','Se enciende una luz.','Una puerta.','La puerta se abre.','Alguien saluda.','Está el mostrador.','Recto.','Ya llegaste.'],
 kg:()=>'会社',
 fig:f=>{pone(f,'KAISHA',42,34,56,54);pone(f,'SHAIN',2,34,48,44)},
 mini:()=>'KAISHA',
 pw:['かいしゃ','エレベーター','かいだん','とけい','ノート','ろうか','うけつけ','かいしゃいん'],sk:['#C9D2E3','#BFE3F5','#D8C7E8','#FFE08A','#CFE38A','#CDBFE0','#F9BFA0','#C9D2E3'],
 ar:[[['KAISHA',10,8,80,86]],[['ERE',16,10,68,80]],[['KAIDAN',8,8,84,82]],[['TOKEI',13,10,74,74]],[['NOTO',10,8,80,84]],[['ROKA',10,8,80,84]],[['UKETSUKE',8,10,84,76]],[['SHAIN',12,8,76,86]]],
 para:[[],[],[],[],[],[],[],[]],
 ex:[{v:'いく',sin:1,a:'まっすぐ',f:13,es:'Ve recto, por favor'},{v:'いく',s:'おんなのひと',con:'は',p:'エレベーター',d:'ごかい',f:6,es:'La mujer va al quinto piso en ascensor, con cortesía'},{v:'みせる',sin:1,o:'ノート',f:13,es:'Muestra el cuaderno, por favor'},{v:'かく',s:'おとこのひと',con:'は',o:'なまえ',f:6,es:'El hombre escribe su nombre, con cortesía'}],
 base:['かいしゃ'],
 fin:[
  {q:'¿A qué piso quiere ir la mujer?',r:['ごかい','いっかい','にかい'],p:0,l:3,si:'Es su primer día.'},
  {q:'¿Qué escribe la mujer en el cuaderno?',r:['なまえ を かきます','え を かきます','てがみ を かきます'],p:4,l:2,si:'Con buena letra.'},
  {q:'Al final, ¿quién está en la recepción?',r:['おんなのひと が います','おとこのひと が います','だれも いません'],p:7,l:2,si:'Atiende muy bien.'},
  {jp:'つくえ の うえ に なまえ を かいて ください',r:['Escriba su nombre encima del escritorio, por favor','Escriba su nombre delante del escritorio, por favor','Muestre su nombre encima del escritorio, por favor'],pi:'Lo que va antes de «ください» es lo que te piden.',si:'Con lápiz, si puede ser.'},
  {jp:'えき から がっこう まで じゅっぷん かかります',r:['Desde la estación hasta la escuela se tarda diez minutos','Desde la escuela hasta la estación se tarda diez minutos','Desde la estación hasta la escuela se tarda cinco minutos'],pi:'«から» va detrás de donde empieza; «まで», detrás de donde termina. «じゅっぷん» son diez minutos.',si:'Caminando rápido.'}],
 pts:[
 {t:'El primer día',
  amb:{cama:{n:'pajaros',v:0.035,ci:0.15,cf:4.9},pausa:{1:0.6,2:0.6,3:0.9}},
  s:[['かいしゃいん'],['うけつけ'],['ごかい'],['いっかい'],['すみません'],['どうやって'],['まっすぐ'],['まがる']],re:[
  {v:'もつ',s:'おとこのひと',o:'かさ',con:'は',f:12,te:1,es:'El hombre tiene un paraguas, con cortesía'}],b:[
  {v:'くる',s:'かいしゃいん',d:'かいしゃ',f:6,es:'Una trabajadora viene a la oficina, con cortesía',n:0},
  {v:'いる',s:'おとこのひと',d:'うけつけ',f:6,es:'En la recepción hay un hombre, con cortesía',n:0},
  {v:'いく',s:'おんなのひと',d:'ごかい',con:'は',f:6,es:'La mujer va al quinto piso, con cortesía',n:0},
  {v:'いく',s:'おんなのひと',de:'いっかい',a_:'ごかい',con:'は',f:6,es:'La mujer va desde el primer piso hasta el quinto piso, con cortesía',n:0,ini:['Detrás de un lugar, «から» dice dónde empieza y «まで», dónde termina: desde y hasta.','Es la misma pieza que «porque», pero detrás de un lugar dice «desde».']},
  {sal:['すみません','うけつけ','は','どこ','です','か'],es:'Disculpe, ¿dónde está la recepción?',n:0},
  {sal:['ごかい','まで','どうやって','いく','か'],f:6,es:'¿Cómo se va hasta el quinto piso?, con cortesía',n:0},
  {v:'いく',a:'まっすぐ',sin:1,f:13,te:1,es:'Vaya recto, por favor',n:0,ini:['Para pedir algo, la misma forma «て» del cuento anterior, con «ください» detrás: いって ください, vaya, por favor.']},
  {v:'まがる',d:'みぎ',sin:1,f:13,te:1,es:'Doble a la derecha, por favor',n:0}],
  pr:['あさ です 。ごぜん はちじ です|Es de mañana. Son las ocho de la mañana','かいしゃいん が あたらしい かいしゃ に きます 。おんなのひと です|Una trabajadora llega a la oficina nueva. Es una mujer','うけつけ に おとこのひと が います|En la recepción hay un hombre','—すみません 。いっかい から ごかい まで 、どうやって いきます か|Disculpe. ¿Cómo se va desde el primer piso hasta el quinto?','—まっすぐ いって ください 。みぎ に まがって ください|Siga recto, por favor. Doble a la derecha, por favor'],
  qs:[
  {q:'¿Qué hora es?',r:['はちじ です','しちじ です','よじ です'],l:0,si:'Llega puntual.'},
  {q:'¿Quién está en la recepción?',r:['おとこのひと が います','おんなのひと が います','だれも いません'],l:2,si:'Es muy amable.'},
  {q:'¿Hacia dónde hay que doblar?',r:['みぎ','ひだり'],l:4,si:'No es difícil.'}]},
 {t:'El ascensor',
  amb:{pausa:{1:1,2:0.8,3:0.8,4:1},ev:[{l:1,n:'puerta-abre',v:0.043,d:0.05,fin:1}]},
  s:[['エレベーター'],['ボタン','おす'],['あく'],,['おなじ']],re:[
  {v:'まがる',d:'ひだり',sin:1,f:13,te:1,es:'Doble a la izquierda, por favor'}],b:[
  {v:'いく',s:'おんなのひと',p:'エレベーター',d:'ごかい',con:'は',f:6,es:'La mujer va al quinto piso en ascensor, con cortesía',n:0,ini:['«で» también dice en qué vas: エレベーターで いきます, voy en ascensor.']},
  {v:'おす',o:'ボタン',sin:1,f:13,te:1,es:'Apriete el botón, por favor',n:0},
  {v:'あく',s:'ドア',f:6,es:'La puerta se abre, con cortesía',n:0,ini:['No los confundas: ドアが あきます, la puerta se abre sola; ドアを あけます, alguien la abre.']},
  {v:'ある',s:'うけつけ',d:'ごかい',f:6,es:'En el quinto piso hay una recepción, con cortesía',n:0},
  {sal:['おなじ','おとこのひと','が','いる'],f:6,es:'Está el mismo hombre, con cortesía',n:0,ini:['«おなじ» va pegada al nombre, sin nada en el medio: おなじ ひと, la misma persona.']},
  {sal:['ここ','は','ごかい','です','か'],es:'¿Aquí es el quinto piso?',n:0},
  {sal:['いっかい','です'],es:'Es el primer piso',n:0}],
  pr:['おんなのひと は エレベーター で ごかい に いきます|La mujer va en ascensor al quinto piso','ドア が あきます|La puerta se abre','うけつけ が あります 。おなじ おとこのひと が います|Hay una recepción. Está el mismo hombre','—すみません 。ここ は ごかい です か|Disculpe. ¿Aquí es el quinto piso?','—いいえ 。いっかい です|No. Es el primero','_まっすぐ いって ください 。みぎ に まがって ください|Siga recto, por favor. Doble a la derecha, por favor'],
  qs:[
  {q:'¿En qué va la mujer?',r:['エレベーター で いきます','でんしゃ で いきます'],l:0,si:'Sube muy rápido.'},
  {q:'La puerta se abre. ¿Quién está?',r:['おなじ おとこのひと','あたらしい おとこのひと','おんなのこ'],l:2,si:'La saluda igual que antes.'},
  {q:'Según el hombre, ¿qué piso es?',r:['いっかい です','ごかい です','にかい です'],l:4,si:'Lo dice muy seguro.'}]},
 {t:'La escalera',
  amb:{pausa:{2:0.8,3:1.4,4:1.2,5:1},ev:[{l:2,n:'pisada1',v:0.058,d:0.2,fin:1},{l:2,n:'pisada3',v:0.06,d:0.75,fin:1},{l:2,n:'pisada2',v:0.054,d:1.3,fin:1},{l:4,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[['かいだん'],,['のぼる'],['にかい'],['さんがい'],['よんかい']],re:[
  {v:'ある',s:'ボタン',d:'エレベーター',f:6,es:'En el ascensor hay un botón, con cortesía'}],b:[
  {sal:['かいだん','は','どこ','です','か'],es:'¿Dónde está la escalera?',n:0},
  {sal:['ひだり','です'],es:'Es a la izquierda',n:0},
  {v:'のぼる',s:'おんなのひと',o:'かいだん',con:'は',f:6,es:'La mujer sube la escalera, con cortesía',n:0},
  {v:'ある',s:'いす',d:'にかい',f:6,es:'En el segundo piso hay una silla, con cortesía',n:0},
  {v:'いる',s:'ねこ',d:'さんがい',f:6,es:'En el tercer piso hay un gato, con cortesía',n:0,ini:['El tres cambia un poco el sonido: さんがい, con «が».']},
  {v:'いく',p:'エレベーター',a_:'よんかい',sin:1,f:13,te:1,es:'Vaya hasta el cuarto piso en ascensor, por favor',n:0},
  {v:'あける',s:'おんなのひと',o:'ドア',con:'は',f:6,es:'La mujer abre la puerta, con cortesía',n:0}],
  pr:['—かいだん は どこ です か|¿Dónde está la escalera?','—ひだり です|A la izquierda','おんなのひと は かいだん を のぼります|La mujer sube la escalera','にかい 、さんがい 、よんかい 、ごかい|Segundo, tercero, cuarto, quinto','ドア を あけます 。うけつけ が あります|Abre la puerta. Hay una recepción','おなじ おとこのひと が います|Está el mismo hombre'],
  qs:[
  {q:'¿Dónde está la escalera?',r:['ひだり です','みぎ です'],l:1,si:'Al lado del ascensor.'},
  {q:'¿Hasta qué piso sube la mujer?',r:['ごかい まで','さんがい まで','にかい まで'],l:3,si:'Los contó uno por uno.'},
  {q:'La mujer abre la puerta. ¿Qué hay?',r:['うけつけ が あります','エレベーター が あります','かいだん が あります'],l:4,si:'Está muy ordenada.'}]},
 {t:'El reloj',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:1,2:0.9,3:1}},
  s:[['とけい'],,['どのくらい','かかる'],['ごふん'],['つかれる']],re:[
  {v:'のぼる',o:'かいだん',sin:1,f:13,te:1,es:'Suba la escalera, por favor'}],b:[
  {v:'みる',s:'おんなのひと',o:'とけい',con:'は',f:6,es:'La mujer mira el reloj, con cortesía',n:0},
  {v:'みる',o:'とけい',sin:1,f:13,te:1,es:'Mire el reloj, por favor',n:0},
  {sal:['ごかい','まで','どのくらい','かかる','か'],f:6,es:'¿Cuánto se tarda hasta el quinto piso?, con cortesía',n:0,ini:['«かかります» es «se tarda». «どのくらい» pregunta cuánto.']},
  {sal:['ごふん','かかる'],f:6,es:'Se tarda cinco minutos, con cortesía',n:0},
  {v:'つかれる',s:'おとこのひと',con:'は',f:12,te:1,es:'El hombre está cansado, con cortesía',n:0,ini:['«つかれて います» no es algo que esté haciendo: es cómo está. Está cansado.']},
  {sal:['うけつけ','から','かいだん','まで','ごふん','かかる'],f:6,es:'Desde la recepción hasta la escalera se tarda cinco minutos, con cortesía',n:0}],
  pr:['おんなのひと は とけい を みます 。はちじ です|La mujer mira el reloj. Son las ocho','—ごかい まで どのくらい かかります か|¿Cuánto se tarda hasta el quinto piso?','—ごふん です|Cinco minutos','おとこのひと は つかれています|El hombre está cansado'],
  qs:[
  {q:'¿Qué hora es?',r:['はちじ です','しちじ です','よじ です'],l:0,si:'El reloj anda bien.'},
  {q:'¿Cuánto se tarda hasta el quinto piso?',r:['ごふん です','はちじ です'],l:2,si:'No es nada.'},
  {q:'¿Cómo está el hombre?',r:['つかれています','まっています'],l:3,si:'Empezó temprano.'}]},
 {t:'El cuaderno',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:0.8,2:0.8,3:0.8}},
  s:[['ノート'],['なまえ'],['かく'],,['ありがとうございます']],re:[
  {v:'つかれる',s:'おかあさん',con:'は',f:12,te:1,es:'Mamá está cansada, con cortesía'}],b:[
  {v:'みせる',s:'おとこのひと',o:'ノート',con:'は',f:6,es:'El hombre muestra un cuaderno, con cortesía',n:0},
  {v:'ある',s:'なまえ',d:'ノート',a:'たくさん',f:6,es:'En el cuaderno hay muchos nombres, con cortesía',n:0},
  {v:'かく',s:'おんなのひと',o:'なまえ',con:'は',f:6,es:'La mujer escribe su nombre, con cortesía',n:0},
  {v:'かく',d:'ここ',o:'なまえ',sin:1,f:13,te:1,es:'Escriba su nombre aquí, por favor',n:0},
  {sal:['ありがとうございます'],es:'Muchas gracias',n:0},
  {v:'みせる',o:'ノート',sin:1,f:13,te:1,es:'Muestre el cuaderno, por favor',n:0}],
  pr:['おとこのひと は ノート を みせます 。なまえ が たくさん あります|El hombre muestra un cuaderno. Hay muchos nombres','—ここ に なまえ を かいて ください|Escriba su nombre aquí, por favor','おんなのひと は なまえ を かきます|La mujer escribe su nombre','—ありがとうございます|Muchas gracias'],
  qs:[
  {q:'¿Qué hay en el cuaderno?',r:['なまえ が たくさん あります','え が たくさん あります','なまえ が ひとつ あります'],l:0,si:'Una hoja entera.'},
  {q:'¿Qué hace la mujer?',r:['なまえ を かきます','ノート を かいます','ドア を あけます'],l:2,si:'Debajo del último.'}]},
 {t:'La silla',
  amb:{pausa:{1:0.9,2:1,3:1.8},ev:[{l:2,n:'pisada1',v:0.065,d:0.2,fin:1},{l:2,n:'pisada2',v:0.054,d:0.75,fin:1},{l:2,n:'pisada3',v:0.038,d:1.3,fin:1},{l:2,n:'pisada1',v:0.026,d:1.85,fin:1}]},
  s:[['たつ'],,,['つくえ','ろうか'],['かど']],re:[
  {v:'かく',s:'こども',o:'なまえ',con:'は',f:12,te:1,es:'El niño está escribiendo su nombre, con cortesía'}],b:[
  {sal:['おとこのひと','は','いす','から','たつ'],f:6,es:'El hombre se levanta de la silla, con cortesía',n:0},
  {v:'まつ',p:'ここ',sin:1,f:13,te:1,es:'Espere aquí, por favor',n:0},
  {v:'まつ',s:'おんなのひと',con:'は',f:12,te:1,es:'La mujer está esperando, con cortesía',n:0},
  {v:'ある',s:'つくえ',d:'ろうか',f:6,es:'En el pasillo hay un escritorio, con cortesía',n:0},
  {v:'いく',a_:'かど',a:'まっすぐ',sin:1,f:13,te:1,es:'Vaya recto hasta la esquina, por favor',n:0},
  {v:'まがる',s:'おとこのひと',d:'みぎ',con:'は',f:6,es:'El hombre dobla a la derecha, con cortesía',n:0}],
  pr:['おとこのひと は いす から たちます|El hombre se levanta de la silla','—ここ で まって ください|Espere aquí, por favor','おとこのひと は まっすぐ いきます 。みぎ に まがります|El hombre va recto. Dobla a la derecha','おんなのひと は まっています|La mujer está esperando'],
  qs:[
  {q:'¿Qué le pide el hombre?',r:['まって ください','なまえ を かいて ください','いって ください'],l:1,si:'Es solo un momento.'},
  {q:'¿Hacia dónde dobla el hombre?',r:['みぎ','ひだり'],l:2,si:'Se sabe el camino.'},
  {q:'¿Qué hace la mujer?',r:['まっています','つかれています','はしっています'],l:3,si:'Tiene paciencia.'}]},
 {t:'La recepción',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},calla:{2:600},pausa:{1:1.2,2:1.6}},
  s:[,,['ちず'],['いりぐち']],re:[
  {sal:['かど','まで','どのくらい','かかる','か'],f:6,es:'¿Cuánto se tarda hasta la esquina?, con cortesía'}],b:[
  {v:'くる',s:'おとこのひと',con:'は',f:7,es:'El hombre no viene, con cortesía',n:0},
  {v:'すわる',s:'おんなのひと',d:'いす',po:{いす:'うけつけ'},con:'は',f:6,es:'La mujer se sienta en la silla de la recepción, con cortesía',n:0},
  {v:'みせる',o:'ちず',sin:1,f:13,te:1,es:'Muestre el mapa, por favor',n:0},
  {sal:['すみません','いりぐち','は','どこ','です','か'],es:'Disculpe, ¿dónde está la entrada?',n:0},
  {v:'たつ',s:'がくせい',con:'は',f:6,es:'El estudiante se pone de pie, con cortesía',n:0},
  {v:'ある',s:'とけい',d:'うけつけ',f:6,es:'En la recepción hay un reloj, con cortesía',n:0}],
  pr:['おとこのひと は きません|El hombre no viene','おんなのひと は うけつけ の いす に すわります|La mujer se sienta en la silla de la recepción','とけい を みます 。はちじ です|Mira el reloj. Son las ocho'],
  qs:[
  {q:'¿Quién no viene?',r:['おとこのひと','おんなのひと'],l:0,si:'Habrá mucha gente en el ascensor.'},
  {q:'¿Dónde se sienta la mujer?',r:['うけつけ の いす に','ろうか の いす に','へや の いす に'],l:1,si:'Está tibia.'},
  {q:'¿Qué hora es?',r:['はちじ です','しちじ です','よじ です'],l:2,si:'Todavía es temprano.'}]},
 {t:'El primer día',
  amb:{cama:{n:'pajaros',v:0.035,ci:0.15,cf:4.9},pausa:{1:0.6,2:0.6,3:0.9}},
  s:[],re:[
  {v:'あく',s:'まど',con:'は',f:7,es:'La ventana no se abre, con cortesía'}],b:[
  {v:'くる',s:'かいしゃいん',d:'かいしゃ',md:{かいしゃ:{a:'あたらしい'}},f:6,es:'Un trabajador viene a la oficina nueva, con cortesía',n:0},
  {v:'いる',s:'おんなのひと',d:'うけつけ',f:6,es:'En la recepción hay una mujer, con cortesía',n:0},
  {sal:['おなじ','なまえ','です','か'],es:'¿Es el mismo nombre?',n:0},
  {sal:['えき','から','かいしゃ','まで','どうやって','いく','か'],f:6,es:'¿Cómo se va desde la estación hasta la oficina?, con cortesía',n:0},
  {v:'おす',s:'おとこのひと',o:'ボタン',md:{ボタン:{a:'おおきい'}},con:'は',f:6,es:'El hombre aprieta el botón grande, con cortesía',n:0},
  {v:'いく',a:'まっすぐ',sin:1,f:13,te:1,es:'Vaya recto, por favor',n:0},
  {v:'まがる',d:'みぎ',sin:1,f:13,te:1,es:'Doble a la derecha, por favor',n:0}],
  pr:['あさ です 。ごぜん はちじ です|Es de mañana. Son las ocho de la mañana','かいしゃいん が あたらしい かいしゃ に きます 。おとこのひと です|Un trabajador llega a la oficina nueva. Es un hombre','うけつけ に おんなのひと が います|En la recepción hay una mujer','—すみません 。いっかい から ごかい まで 、どうやって いきます か|Disculpe. ¿Cómo se va desde el primer piso hasta el quinto?','—まっすぐ いって ください 。みぎ に まがって ください|Siga recto, por favor. Doble a la derecha, por favor'],
  qs:[
  {q:'¿Quién llega a la oficina nueva?',r:['おとこのひと','おんなのひと'],l:1,si:'Es su primer día.'},
  {q:'Y ahora, ¿quién está en la recepción?',r:['おんなのひと が います','おとこのひと が います','だれも いません'],l:2,si:'Es muy amable.'},
  {q:'¿Hacia dónde le dicen que doble?',r:['みぎ','ひだり'],l:4,si:'No es difícil.'}]}]};
