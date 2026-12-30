// ================= Decimoséptimo cuento: «Ya vi esta película» =================
// Lo cuenta Sensei. Una mujer va sola al cine y la película es su propio día. El hombre de al lado se va antes del final; ella se queda. Nadie dice nunca qué hay detrás de ella, quién filma, ni si la mujer de la película es ella o alguien igual: ni la lectura, ni Sensei, ni las preguntas. El hombre no miente ni amenaza.
// El texto está aprobado por el dueño: no se le suman escenas ni explicaciones. «Otra mujer», al final, es suyo: «もう ひとり» suma una sin decir si es distinta. La línea del café se repite igual (1 y 5). El borrador, en docs/cuentos/17-cine-borrador.md; el guion de las voces, en 17-cine-voces.md
CUENTOS.cine={t:'Ya vi esta película',k:'えいが',muro:1,fx:1,tierra:'#4A3A5E',kgc:'#150F20',apag:['#8F86A6','#73698C'],una:'#C9BEDD',
 llega:['Es de mañana. Al lado de una calle hay un cine pequeño.','Se escribe 映画, y es una película. Escríbelo.'],
 trazos:['Una ventana.','Se abre un poco.','Entra una raya de luz.','Y otra, más abajo.','Alguien se asoma.','Los hombros.','Se sienta.','Cruza una pierna.','Y la otra.','Ahora, un techo.','Una pared.','La otra, que dobla.','Una raya en el medio.','Y otra, que la cruza.','El borde de un marco.','El otro borde.','Se apaga la luz. Ya está.'],
 kg:()=>'映',
 fig:f=>{pone(f,'EIGAKAN',30,40,68,56);pone(f,'EIGA',1,18,50,50)},
 mini:()=>'EIGA',
 pw:['コーヒー','えいがかん','きっぷ','おとこのひと','えいが','いす','ドア','まんなか'],sk:['#E8C27A','#B9A6C8','#C98A9A','#8E7FB0','#A9C6DA','#D9B0A0','#A8A4C4','#7C72A0'],
 ar:[[['KOHI',12,8,76,84]],[['EIGAKAN',6,8,88,84]],[['KIPPU',12,8,76,84]],[['OTOKO',12,8,76,84]],[['EIGA',8,8,84,84]],[['ISU',14,8,72,82]],[['DOA',14,8,72,84]],[['EIGAKAN',6,8,88,84]]],
 para:[[],[],[],[],[],[],[],[]],
 ex:[{v:'みる',s:'こども',o:'うみ',con:'は',f:37,es:'El niño nunca vio el mar, con cortesía'},{v:'のむ',o:'くすり',sin:1,f:38,es:'Es mejor tomar la medicina'},{une:[{v:'よむ',s:'おとうさん',con:'は',o:'ほん',f:2},{v:'けす',s:'おとうさん',o:'でんき',f:6}],desp:1,es:'Después de leer un libro, papá apaga la luz, con cortesía'},{une:[{v:'よむ',s:'こども',con:'は',o:'ほん',f:2},{v:'かく',s:'こども',o:'え',f:40}],tari:1,es:'El niño lee, dibuja y cosas así, con cortesía'}],
 base:['えいが'],
 fin:[
  {q:'Antes de llegar al cine, ¿por qué caminó la mujer?',r:['バス は もう でました','えいがかん は ちかい です','バス は ふるい です'],p:1,l:1,si:'Corrió, pero no llegó.'},
  {q:'¿Dónde se sentó el hombre?',r:['おんなのひと の となり','いりぐち の まえ','まど の よこ'],p:3,l:0,si:'Había lugar de sobra.'},
  {q:'¿Qué quiere ver la mujer?',r:['おわり','きっぷ','しんぶん'],p:6,l:4,si:'Ya falta poco.'},
  {jp:'しごと が おわった あとで 、えいが を みます',r:['Después de terminar el trabajo, veo una película','Antes de empezar el trabajo, veo una película','Trabajo sin ver la película'],pi:'«あとで» va detrás de la acción y es «después de».',si:'Hay función de noche.'},
  {jp:'おじいさん は でんしゃ に のった こと が ありません',r:['El anciano nunca se subió a un tren','El anciano ya no se sube a trenes','El anciano no puede subirse a un tren'],pi:'«たことが ありません» es «nunca lo hizo».',si:'Prefiere caminar.'}],
 pts:[
 {t:'El día libre',
  amb:{cama:{n:'pajaros',v:0.035,ci:0.15,cf:4.9},pausa:{1:0.9,2:0.9,3:0.9}},
  s:[,['コーヒー'],['けさ'],['さとう'],['やすみ'],['りします']],re:[
  {v:'よむ',s:'がくせい',o:'ほん',con:'は',f:35,es:'Al estudiante le gusta leer libros, con cortesía'}],b:[
  {v:'みる',s:'おねえさん',o:'えいが',con:'は',f:6,es:'La hermana mayor mira una película, con cortesía',n:0},
  {v:'のむ',s:'おとうさん',o:'コーヒー',con:'は',f:6,es:'Papá toma café, con cortesía',n:0},
  {v:'たべる',s:'いもうと',o:'りんご',a:'けさ',con:'は',f:8,es:'Esta mañana, la hermana menor comió una manzana, con cortesía',n:0},
  {v:'いれる',s:'おばあさん',o:'さとう',d:'コーヒー',con:'は',f:6,es:'La abuela le pone azúcar al café, con cortesía',n:0},
  {v:'だ',s:'ぎんこう',nb:'やすみ',a:'きょう',f:6,con:'は',es:'Hoy el banco está cerrado, con cortesía',n:0,ini:['«やすみ» es el día libre. De un lugar, que hoy no abre.']},
  {une:[{v:'よむ',s:'こども',con:'は',o:'ほん',f:2},{v:'かく',s:'こども',o:'え',f:40}],tari:1,te:1,es:'El niño lee, dibuja y cosas así, con cortesía',n:0,ini:['Es la forma en «て» con otro final: よんで → よんだ, かいて → かいた.','Con «り» detrás das ejemplos de lo que alguien hace, y cierras con «します»: よんだり、かいたり します. Puede haber más.']},
  {une:[{v:'のむ',s:'おばあさん',con:'は',o:'おちゃ',f:2},{v:'みる',s:'おばあさん',o:'テレビ',f:40}],tari:1,te:1,es:'La abuela toma té, mira la televisión y cosas así, con cortesía',n:0},
  {sal:['やすみ','の','ひ','は','えいが','を','みる'],f:6,es:'Los días libres veo una película, con cortesía',n:0,ini:['«ひ» es el sol, y también el día.']}],
  pr:['きょう は にちようび です 。おんなのひと は しごと が やすみ です|Hoy es domingo. La mujer no trabaja','やすみ の ひ は 、ほん を よんだり 、そうじしたり します|En sus días libres lee, limpia y cosas así','けさ は パン を たべて 、コーヒー を のみました|Esta mañana comió pan y tomó café','コーヒー が すこし 、そで に おちました|Un poco de café le cayó en la manga'],
  qs:[
  {q:'¿Qué día es?',r:['にちようび','げつようび','すいようび'],l:0,si:'Hoy no hay apuro.'},
  {q:'¿Qué tomó la mujer esta mañana?',r:['コーヒー','おちゃ','みず'],l:2,si:'Estaba caliente.'}]},
 {t:'El autobús',
  amb:{cama:{n:'lluvia-bosque',v:0.12,ci:0.15,cf:9.55},pausa:{1:1.2,2:0.9,3:0.9,4:0.9},ev:[{l:0,n:'puerta-abre',v:0.043,d:0.1,fin:1}]},
  s:[['あさごはん'],['ぎゅうにゅう'],['えいがかん'],['いそぐ'],,,['ことがありません'],['ことがありませんでした']],re:[
  {une:[{v:'はなす',s:'おじいさん',con:'は',f:2},{v:'わらう',s:'おじいさん',f:40}],tari:1,te:1,es:'El anciano conversa, se ríe y cosas así, con cortesía'}],b:[
  {v:'つくる',s:'おかあさん',o:'あさごはん',con:'は',f:6,es:'Mamá prepara el desayuno, con cortesía',n:0},
  {v:'のむ',s:'いもうと',o:'ぎゅうにゅう',con:'は',f:6,es:'La hermana menor toma leche, con cortesía',n:0},
  {v:'ある',s:'えいがかん',d:'まえ',po:{まえ:'えき'},f:6,es:'Delante de la estación hay un cine, con cortesía',n:0},
  {v:'いそぐ',s:'かいしゃいん',con:'は',f:6,es:'El trabajador se apura, con cortesía',n:0},
  {une:[{v:'あびる',s:'おにいさん',con:'は',o:'シャワー',f:2},{v:'ねる',s:'おにいさん',f:6}],desp:1,te:1,es:'Después de ducharse, el hermano mayor duerme, con cortesía',n:0,ini:['«Después de»: la forma con «た» y detrás «あとで». あびて → あびた; あびた あとで, después de ducharse.']},
  {une:[{v:'よむ',s:'おとうさん',con:'は',o:'ほん',f:2},{v:'けす',s:'おとうさん',o:'でんき',f:6}],desp:1,te:1,es:'Después de leer un libro, papá apaga la luz, con cortesía',n:0},
  {v:'みる',s:'こども',o:'うみ',con:'は',f:37,te:1,es:'El niño nunca vio el mar, con cortesía',n:0,ini:['«Nunca lo hizo»: la forma con «た» y «ことが ありません». みたことが ありません, nunca lo vio.']},
  {v:'のる',s:'おばあさん',d:'バス',con:'は',f:39,te:1,es:'La abuela nunca se había subido a un autobús, con cortesía',n:0,ini:['Con «でした», nunca lo había hecho.']}],
  pr:['あさごはん を たべた あとで 、おんなのひと は いえ を でました|Después de desayunar, la mujer salió de casa','はしりました が 、バス は もう でました|Corrió, pero el autobús ya había salido','あめ が ふりました が 、あるきました|Llovía, pero caminó','みち の よこ に 、ちいさい えいがかん が ありました|Al lado de la calle había un cine pequeño','おんなのひと は その えいがかん を みた こと が ありませんでした|La mujer nunca había visto ese cine'],
  qs:[
  {q:'¿Cuándo salió de casa?',r:['あさごはん を たべた あとで','シャワー を あびた あとで'],l:0,si:'Tranquila, al principio.'},
  {q:'¿Qué encontró al lado de la calle?',r:['えいがかん','ぎんこう','びょういん'],l:3,si:'Pequeño, pero abierto.'}]},
 {t:'El boleto',
  amb:{cama:{n:'lluvia-bosque',v:0.06,ci:0.15,cf:9.55},pausa:{1:0.8,2:0.6,3:0.5,4:0.6,5:0.9,6:1}},
  s:[['きっぷ'],['しんぶん'],['はじまる'],['まんなか'],['ことがあります']],re:[
  {une:[{v:'たべる',s:'おじいさん',con:'は',o:'ごはん',f:2},{v:'のむ',s:'おじいさん',o:'くすり',f:6}],desp:1,te:1,es:'Después de comer, el anciano toma la medicina, con cortesía'}],b:[
  {v:'かう',s:'おかあさん',o:'きっぷ',con:'は',f:6,es:'Mamá compra un boleto, con cortesía',n:0},
  {v:'よむ',s:'おじさん',o:'しんぶん',con:'は',f:6,es:'El tío lee el periódico, con cortesía',n:0},
  {v:'はじまる',s:'がっこう',h:'はちじ',con:'は',f:6,es:'La escuela empieza a las ocho, con cortesía',n:0},
  {v:'ある',s:'はな',d:'まんなか',po:{まんなか:'テーブル'},f:6,es:'En el medio de la mesa hay flores, con cortesía',n:0},
  {v:'のぼる',d:'やま',sin:1,ka:1,f:36,te:1,es:'¿Subiste alguna vez a una montaña?, con cortesía',n:0,ini:['Con «あります», «alguna vez». Con «か», lo preguntas: のぼったことが ありますか.']},
  {v:'のる',s:'がくせい',d:'タクシー',con:'は',f:36,te:1,es:'El estudiante se subió alguna vez a un taxi, con cortesía',n:0},
  {v:'ある',s:'しんぶん',md:{しんぶん:{a:'ふるい'}},d:'うえ',po:{うえ:'つくえ'},f:6,es:'Encima del escritorio hay un periódico viejo, con cortesía',n:0},
  {v:'ある',s:'いす',d:'まえ',po:{まえ:'まど'},wa:'にも',f:6,es:'Delante de la ventana también hay una silla, con cortesía',n:0,ini:['«も» va encima de «に»: まえにも, delante también.']}],
  pr:['うけつけ に おんなのこ が います|En la recepción hay una chica','—きっぷ を いちまい ください|Un boleto, por favor','—この えいが を みた こと が あります か|¿Ya vio esta película?','—いいえ 、ありません|No, nunca','—じゅういちじ に はじまります|Empieza a las once','おんなのひと は まんなか の いす に すわりました|La mujer se sentó en la silla del medio','まえ に は だれも いません 。うしろ に も だれも いません|Adelante no hay nadie. Atrás tampoco hay nadie'],
  qs:[
  {q:'¿A qué hora empieza la película?',r:['じゅういちじ','じゅうじ','しちじ'],l:4,si:'Llegó justo a tiempo.'},
  {q:'¿Dónde se sentó la mujer?',r:['まんなか','いりぐち の よこ','まど の まえ'],l:5,si:'Desde ahí se ve bien.'}]},
 {t:'El hombre',
  amb:{cama:{n:'lluvia-bosque',v:0.04,ci:0.15,cf:9.55},calla:{4:600},pausa:{1:0.9,2:0.5,3:0.6,4:1.2}},
  s:[['ゆうべ'],['せんしゅう'],['らいしゅう'],['はじめて']],re:[
  {v:'よむ',s:'いもうと',o:'しんぶん',con:'は',f:37,te:1,es:'La hermana menor nunca leyó el periódico, con cortesía'}],b:[
  {v:'ふる',s:'ゆき',a:'ゆうべ',f:8,es:'Anoche nevó, con cortesía',n:0},
  {v:'かう',o:'くつ',md:{くつ:{a:'あたらしい'}},a:'せんしゅう',sin:1,f:8,es:'La semana pasada compré zapatos nuevos, con cortesía',n:0},
  {v:'あう',d:'おばあさん',a:'らいしゅう',sin:1,f:6,es:'La semana que viene veo a la abuela, con cortesía',n:0},
  {sal:['この','まち','は','はじめて','です'],es:'Es la primera vez que vengo a esta ciudad, con cortesía',n:0,ini:['«はじめて» es «por primera vez». Con «です», «es la primera vez».']},
  {v:'みる',s:'おんなのこ',o:'おおかみ',con:'は',f:36,te:1,es:'La chica vio un lobo alguna vez, con cortesía',n:0},
  {sal:['せんしゅう','も','あめ','が','ふる'],f:8,es:'La semana pasada también llovió, con cortesía',n:0},
  {v:'あく',s:'いす',md:{いす:{a:'その'}},con:'は',f:12,te:1,es:'Esa silla está libre, con cortesía',n:0,ini:['«あいています» es «está abierto». De una silla o un cuarto, «está libre».']},
  {sal:['ホテル','の','へや','が','たくさん','あいています'],es:'Hay muchos cuartos libres en el hotel, con cortesía',n:0}],
  pr:['いす は たくさん あいています が 、おとこのひと が となり に すわりました|Hay muchas sillas vacías, pero un hombre se sentó a su lado','—この えいがかん に きた こと が あります か|¿Vino alguna vez a este cine?','—いいえ 、はじめて です|No, es la primera vez','—わたし は ゆうべ も きました 。せんしゅう も きました|Yo vine también anoche. Y también la semana pasada','でんき が きえました|La luz se apagó'],
  qs:[
  {q:'Además de anoche, ¿cuándo vino el hombre?',r:['せんしゅう','げつようび','けさ'],l:3,si:'Le queda cerca.'},
  {q:'¿Vino la mujer otras veces a ese cine?',r:['はじめて です','ゆうべ も きました'],l:2,si:'Lo encontró de casualidad.'}]},
 {t:'La película',
  amb:{cama:{n:'proyector',v:0.12,ci:0.15,cf:8.006},pausa:{1:0.9,2:0.9,3:0.9,4:1.2}},
  s:[['おもしろい'],['つまらない'],['たのしい'],['じぶん'],,['りしました']],re:[
  {v:'はたらく',s:'かんごしさん',a:'ゆうべ',con:'は',f:8,es:'Anoche la enfermera trabajó, con cortesía'}],b:[
  {v:'おもしろい',s:'ほん',md:{ほん:{a:'この'}},con:'は',f:6,es:'Este libro es interesante, con cortesía',n:0},
  {sal:['せんしゅう','の','えいが','は','つまらない'],f:8,es:'La película de la semana pasada fue aburrida, con cortesía',n:0},
  {v:'たのしい',s:'がっこう',con:'は',f:6,es:'La escuela es divertida, con cortesía',n:0,ini:['«おもしろい» es que interesa. «たのしい», que lo pasas bien.']},
  {v:'はく',s:'こども',o:'くつ',po:{くつ:'じぶん'},con:'は',f:6,es:'El niño se pone sus propios zapatos, con cortesía',n:0,ini:['«じぶん» es uno mismo. じぶんの くつ, sus propios zapatos.']},
  {v:'すむ',s:'おばあさん',d:'いえ',po:{いえ:'じぶん'},con:'は',f:12,te:1,es:'La abuela vive en su propia casa, con cortesía',n:0},
  {une:[{v:'はしる',s:'いもうと',con:'は',f:2},{v:'あそぶ',s:'いもうと',f:41}],tari:1,te:1,es:'La hermana menor corrió, jugó y cosas así, con cortesía',n:0,ini:['Si ya pasó, solo cambia el final: しました.']},
  {une:[{v:'のむ',s:'おとうさん',con:'は',o:'おちゃ',f:2},{v:'よむ',s:'おとうさん',o:'しんぶん',f:41}],tari:1,te:1,es:'Papá tomó té, leyó el periódico y cosas así, con cortesía',n:0},
  {v:'のむ',o:'おちゃ',ab:'それから',sin:1,f:8,es:'Después tomé té, con cortesía',antes:'ごはん を たべました|Comí',n:0}],
  pr:['えいが が はじまりました 。えいが の なか に 、おんなのひと が います|Empezó la película. En la película hay una mujer','ほん を よんだり 、そうじしたり しました|Leyó, limpió y cosas así','それから パン を たべて 、コーヒー を のみました|Después comió pan y tomó café','コーヒー が すこし 、そで に おちました|Un poco de café le cayó en la manga','おとこのひと の となり で 、おんなのひと は じぶん の そで を みました|Al lado del hombre, la mujer miró su propia manga'],
  qs:[
  {q:'¿Qué toma la mujer de la película?',r:['コーヒー','ぎゅうにゅう','おちゃ'],l:2,si:'Sin apuro.'},
  {q:'¿Qué comió la mujer de la película?',r:['パン','りんご','たまご'],l:2,si:'Una rebanada.'}]},
 {t:'El consejo',
  amb:{cama:{n:'proyector',v:0.12,ci:0.15,cf:8.006},pausa:{1:0.9,2:1,3:0.4,4:0.8,5:0.8}},
  s:[['ほうがいいです'],,['どんな'],,['ゆうめい'],['いろいろ'],['おわり']],re:[
  {v:'つかう',s:'おとうさん',o:'ナイフ',po:{ナイフ:'じぶん'},con:'は',f:6,es:'Papá usa su propio cuchillo, con cortesía'}],b:[
  {v:'のむ',o:'くすり',sin:1,f:38,te:1,es:'Es mejor tomar la medicina, con cortesía',n:0,ini:['Para aconsejar: la forma con «た» y «ほうが いいです». のんだ ほうが いいです, es mejor tomarla.']},
  {v:'きる',o:'コート',sin:1,f:38,te:1,es:'Es mejor ponerse el abrigo, con cortesía',n:0},
  {sal:['どんな','りんご','が','すき','です','か'],es:'¿Qué clase de manzanas te gustan?, con cortesía',n:0,ini:['«どんな» pregunta cómo es algo. Va delante de un nombre.']},
  {sal:['どんな','ひと','です','か'],es:'¿Cómo es esa persona?, con cortesía',n:0},
  {v:'ゆうめい',s:'みせ',md:{みせ:{a:'この'}},con:'は',f:6,es:'Esta tienda es famosa, con cortesía',n:0},
  {v:'ある',s:'ほん',md:{ほん:{a:'いろいろ'}},f:6,es:'Hay libros de todo tipo, con cortesía',n:0,ini:['«いろいろ» y «ゆうめい» llevan «な» delante de un nombre.']},
  {v:'よむ',o:'おわり',po:{おわり:'ほん'},sin:1,f:8,es:'Leí el final del libro, con cortesía',n:0},
  {v:'きく',d:'いしゃ',sin:1,f:38,te:1,es:'Es mejor preguntarle al médico, con cortesía',n:0}],
  pr:['えいが の おんなのひと は はしりました が 、バス は もう でました|La mujer de la película corrió, pero el autobús ya había salido','あめ の みち を あるきました|Caminó por la calle bajo la lluvia','おとこのひと が いいました|El hombre dijo:','—この えいが は もう みました 。おわる まえに でた ほう が いい です|Esta película ya la vi. Es mejor salir antes de que termine','—どんな おわり です か|¿Cómo es el final?','—わかりません 。おわり は みた こと が ありません|No sé. El final no lo vi nunca'],
  qs:[
  {q:'Según el hombre, ¿qué es mejor?',r:['おわる まえに でます','おわり を みます'],l:3,si:'Lo dijo en voz baja.'},
  {q:'¿Vio el hombre el final alguna vez?',r:['みた こと が ありません','ゆうべ みました'],l:5,si:'Y eso que viene seguido.'}]},
 {t:'El hombre se va',
  amb:{cama:{n:'proyector',v:0.12,ci:0.15,cf:8.006},pausa:{1:0.9,2:1.1,3:0.8,4:0.7,5:1},ev:[{l:5,n:'pisada1',v:0.065,d:0.1,fin:1},{l:5,n:'pisada3',v:0.06,d:0.6,fin:1},{l:5,n:'pisada2',v:0.048,d:1.1,fin:1},{l:5,n:'puerta-abre',v:0.043,d:1.6,fin:1}]},
  s:[['もういちど'],['まいしゅう'],['おおぜい'],['もうすぐ']],re:[
  {v:'ある',s:'はな',md:{はな:{a:'いろいろ'}},d:'やま',f:6,es:'En la montaña hay flores de todo tipo, con cortesía'}],b:[
  {v:'かく',o:'なまえ',a:'もういちど',sin:1,f:6,es:'Escribo el nombre una vez más, con cortesía',n:0},
  {v:'そうじする',o:'おふろ',a:'まいしゅう',sin:1,f:6,es:'Limpio el baño todas las semanas, con cortesía',n:0},
  {v:'いる',s:'ひと',a:'おおぜい',d:'こうえん',f:6,es:'En el parque hay mucha gente, con cortesía',n:0,ini:['«おおぜい» es mucha gente. Solo para personas.']},
  {sal:['もうすぐ','ふゆ','です'],es:'Ya casi es invierno, con cortesía',n:0,ini:['«もうすぐ» es «ya casi», «dentro de poco».']},
  {v:'すわる',a:'すこし',sin:1,f:38,te:1,es:'Es mejor sentarse un poco, con cortesía',n:0},
  {une:[{v:'かえる',s:'おにいさん',con:'は',de:'かいしゃ',f:2},{v:'あう',s:'おにいさん',d:'ともだち',f:8}],desp:1,te:1,es:'Después de volver de la empresa, el hermano mayor vio a un amigo, con cortesía',n:0},
  {v:'のむ',o:'コーヒー',a:'いっしょに',sin:1,ka:1,f:7,es:'¿Tomamos un café juntos?, con cortesía',n:0},
  {une:[{v:'もつ',s:'おねえさん',con:'は',o:'かさ',f:21},{v:'でかける',s:'おねえさん',f:8}],te:1,es:'La hermana mayor salió de casa sin llevar paraguas, con cortesía',n:0}],
  pr:['—きっぷ を いちまい ください|Un boleto, por favor','えいが の おんなのひと が いいました|Lo dijo la mujer de la película','おとこのひと は たちました|El hombre se levantó','—もうすぐ おわり です 。いっしょに でません か|Ya casi es el final. ¿Salimos juntos?','—いいえ 。おわり を みたい です|No. Quiero ver el final','おとこのひと は うしろ を みないで 、でました|El hombre salió sin mirar atrás'],
  qs:[
  {q:'¿Cuántos boletos pide la mujer de la película?',r:['いちまい','にまい','さんまい'],l:0,si:'Lo pide por favor.'},
  {q:'¿Por qué se queda la mujer?',r:['おわり を みたい です から','つかれました から'],l:4,si:'Es curiosa.'}]},
 {t:'El final',
  amb:{cama:{n:'proyector',v:0.12,ci:0.15,cf:8.006},calla:{4:600},pausa:{1:1.8,2:1.2,3:1.1,4:1.8},ev:[{l:0,n:'puerta',v:0.039,d:0.05,fin:1}]},
  s:[['もうひとり'],,['みえる']],re:[
  {v:'みる',s:'こども',o:'え',a:'もういちど',con:'は',f:8,es:'El niño miró el dibujo una vez más, con cortesía'}],b:[
  {v:'いる',s:'かんごしさん',a:'もうひとり',f:6,es:'Hay una enfermera más, con cortesía',n:0,ini:['Delante de una cantidad, «もう» no es «ya»: es «más». もう ひとり, una persona más.']},
  {v:'くる',s:'がくせい',a:'もうひとり',f:8,es:'Vino un estudiante más, con cortesía',n:0},
  {v:'みえる',s:'うみ',de:'まど',f:6,es:'Desde la ventana se ve el mar, con cortesía',n:0,ini:['«みえる» es que algo se ve. Lo que se ve lleva «が».']},
  {sal:['よる','は','つき','が','みえる'],f:6,es:'De noche se ve la luna, con cortesía',n:0},
  {une:[{v:'くらい',s:'そと',con:'が',f:6},{v:'みえる',s:'みち',con:'が',f:7}],por:1,es:'Afuera está oscuro, así que no se ve el camino, con cortesía',n:0},
  {v:'しまる',s:'みせ',con:'は',f:8,es:'La tienda cerró, con cortesía',n:0},
  {v:'いる',s:'だれも',d:'だいどころ',wa:'には',f:7,es:'En la cocina no hay nadie, con cortesía',n:0},
  {v:'きく',a:'もういちど',sin:1,f:38,te:1,es:'Es mejor preguntar una vez más, con cortesía',n:0}],
  pr:['ドア が しまりました|La puerta se cerró','となり の いす に は 、もう だれも いません|En la silla de al lado ya no hay nadie','えいが の なか に 、くらい えいがかん が あります|En la película hay un cine oscuro','まんなか の いす に 、おんなのひと が もうひとり すわっています|En la silla del medio hay otra mujer sentada','せなか が みえます|Se ve su espalda'],
  qs:[
  {q:'¿Qué aparece en la película?',r:['くらい えいがかん','ひろい こうえん','ふるい ホテル'],l:2,si:'Las luces están apagadas.'},
  {q:'Al final, ¿qué se ve de la mujer sentada?',r:['せなか','かお','て'],l:4,si:'Está de espaldas.'}]}]};
