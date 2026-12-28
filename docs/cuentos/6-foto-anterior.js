// ================= Sexto cuento: la foto =================
CUENTOS.foto={t:'La foto donde faltaba uno',k:'しゃしん',muro:1,cortes:1,pasado:0,fila:5,tierra:'#BF9563',kgc:'#4F2F1B',apag:['#CBB08A','#B99B72'],una:'#D8C6A4',
 llega:['En la casa vieja hay una pared con un cuadrado más claro. Ahí colgaba una foto. Alguien la guardó boca abajo.','Tiene tres personas. Eso dicen todos. Tú mírala bien, sobre todo por el borde.','Escribe 写真. «Copiar» y «verdad». Quince trazos. Quédate quieto y no parpadees. Ella no parpadea.'],
 trazos:['Un marco. Todavía no hay nadie.','Uno, dos, tres. Ya se acomodaron.','Listo. …¿Tú también contaste cuatro?',''],
 kg:m=>m>=6?'好':'写',
 fig:(f,m)=>{pone(f,'SHASHIN',4,31,70,44);if(m>=6)pone(f,'SUKI',58,34,40,22)},
 mini:m=>m>=6?'SUKI':'SHASHIN',
 pw:['しゃしん','おんな','カメラ','いす','こ','すき','いぬ','かぞく'],sk:['#EAD9B4','#F6C9E8','#C9D6F2','#FFE08A','#BFE3F5','#F9BFA0','#A9D3C0','#FFD27A'],
 ar:[[['SHASHIN',8,8,84,82]],[['ONNA',4,8,58,72],['KO',58,8,38,46]],[['SHASHIN',30,10,68,72]],[['CAT',12,8,76,74]],[['INU',10,8,80,78]],[['SUKI',10,8,80,82]],[['Y1',2,8,44,56],['F1',32,8,40,50],['YUKI',62,10,36,42]],[['IE',28,12,70,76],['SHASHIN',1,6,44,50]]],
 para:[['わたし','おじいさん','よにん'],['ひだり','みぎ','ふたり','かお','おかあさん','こども'],['となり','ごにん'],['じぶん'],['なまえ','おとうさん'],[],[],[]],
 ex:[{v:'とる',s:'ちち',o:'しゃしん',f:6},{v:'もつ',s:'あに',o:'カメラ',f:12},{v:'わらう',s:'はは',con:'は',f:9},{v:'すわる',s:'いもうと',d:'いす',f:6},{v:'いる',s:'ちち',con:'は',d:'しゃしん',f:7}],
 base:['しゃしん','すき'],
 fin:[
  {q:'¿Quién sacó la foto vieja?',r:['おじいさん が とりました','ちち が とりました','はは が とりました'],p:5,l:2,si:'Por eso faltaba uno.'},
  {q:'¿Dónde está ahora mi abuelo?',r:['しゃしん に います','カメラ の うしろ に います','もう いません'],p:5,l:8,si:'Le guardaron un lugar.'},
  {q:'¿Cuántas personas hay en la foto nueva?',r:['ななにん います','ろくにん います','ごにん います'],p:7,l:9,si:'Los nombres son seis. Yo conté.'},
  {jp:'もうひとり が いもうと の となり に すわっています',r:['La otra persona está sentada al lado de mi hermanita','La otra persona está sentada detrás de mi hermanita','Mi hermanita está sentada al lado de la otra persona'],pi:'«が» marca quién. La palabra detrás de «の» dice dónde.',si:'Mi hermanita le hizo lugar.'},
  {jp:'おじいさん は じぶん の なまえ を いいませんでした',r:['Mi abuelo no dijo su propio nombre','Mi abuelo no dice su propio nombre','Mi abuelo dijo su propio nombre'],pi:'Mira el final: dice dos cosas, el «no» y cuándo.',si:'Esperaba que alguien lo reconociera.'}],
 pts:[
 {t:'Tres y alguien',s:[,['ちち','はは','ひと'],,['あに','いもうと']],re:[
  {v:'くる',s:'ともだち',a:'さんにん',f:6,fr:4,es:'Vienen tres amigos, con cortesía',ini:['Para contar personas: さんにん, tres. Va sin pegamento, antes de la acción.']},
  {v:'ねる',s:'ともだち',p:'だいどころ',a:'よにん',f:6,fr:4,es:'Cuatro amigos duermen en la cocina, con cortesía'},
  {v:'ながい',s:'しっぽ',po:{しっぽ:'ねこ'},con:'は',f:7,fr:4,es:'La cola del gato no es larga, con cortesía'}],b:[
  {v:'ある',s:'しゃしん',f:6,fr:4,d:'いえ',po:{いえ:'おじいさん'},es:'Hay una foto en la casa de mi abuelo, con cortesía',dice:['La foto','«Hay una foto». Exacto: yo soy de «ある». De «いる» son los que salen. Cuéntalos tú.'],n:0},
  {v:'みる',s:'はは',o:'ひと',f:6,fr:4,po:{ひと:'しゃしん'},es:'Mi mamá mira a las personas de la foto, con cortesía',dice:['La mamá','Esta es la casa del abuelo. Y estos son… uno, dos, tres. …A ver otra vez.'],ini:['«ちち» y «はは» son mi papá y mi mamá, cuando hablo de ellos con alguien de afuera.','Este cuento lo escribe una niña, con cortesía, como una tarea de la escuela.'],n:0},
  {v:'あける',s:'ちち',q:'わたし',o:'まど',f:6,fr:4,es:'Mi papá abre la ventana conmigo, con cortesía',dice:['La casa','¿Son ustedes? …Prendí la luz todas las noches. No, por nada. Por costumbre.'],n:1},
  {v:'あける',s:'あに',o:'れいぞうこ',f:6,fr:4,dice:['El hermano','Aquí adentro hay nieve. Dice «buenas noches».'],es:'Mi hermano mayor abre el refrigerador, con cortesía',n:0},
  {v:'みる',s:'いもうと',o:'しゃしん',f:12,te:1,fr:4,dice:['La hermanita','El de atrás me mira. —Es una mancha. —Las manchas no siguen a la gente con el ojo.'],es:'Mi hermanita está mirando la foto, con cortesía',n:1,ini:['«いる» también puede ser cortés: みて います, está mirando.']}],
  pr:['ここ は おじいさん の いえ です|Esta es la casa de mi abuelo','わたし の かぞく が います|Está mi familia','ちち 、はは 、あに 、いもうと 、わたし です|Mi papá, mi mamá, mi hermano, mi hermanita y yo','いえ に ふるい しゃしん が あります|En la casa hay una foto vieja','しゃしん に ひと が さんにん います|En la foto hay tres personas','でも 、いもうと が いいます 。「よにん いる」|Pero mi hermanita dice: «Hay cuatro»','うしろ に だれか います|Atrás hay alguien','ちいさいです 。そして 、しろいです|Es pequeño. Y es blanco','はは が ききます 。「だれ？」|Mi mamá pregunta: «¿Quién es?»'],
  qs:[
  {q:'¿De quién es la casa?',r:['おじいさん の いえ です','ちち の いえ です','ともだち の いえ です'],l:0,si:'Él no salió a recibirlos.'},
  {q:'¿Qué dice la hermanita al mirar la foto?',r:['「よにん いる」','「さんにん いる」','「だれも いない」'],l:5,si:'Los niños cuentan sin saltearse a nadie.'},
  {q:'¿Cómo es lo de atrás?',r:['しろいです','あかいです','おおきいです'],l:7,si:'Mamá dice que es una mancha.'}]},
 {t:'El que no tiene cara',s:[['おんな','こ'],,['わらう','かわいい']],re:[
  {v:'くる',s:'おかあさん',po:{おかあさん:'ともだち'},f:6,fr:4,es:'Viene la mamá de un amigo, con cortesía',ini:['La mamá de otro no es «はは»: es «おかあさん». A la tuya, si la llamas, le dices igual.']},
  {sal:['そと','に','もうひとり','いる'],f:6,es:'Afuera hay una persona más, con cortesía',fr:4,ini:['«もう» delante de una cuenta es «más»: もうひとり, una persona más, la otra.']},
  {v:'まつ',s:'わたし',q:'あに',o:'でんしゃ',con:'は',f:6,fr:4,es:'Yo espero el tren con mi hermano mayor, con cortesía'}],b:[
  {v:'いる',s:'ひと',d:'ひだり',f:6,po:{ひと:'おんな'},fr:4,es:'A la izquierda hay una mujer, con cortesía',dice:['La foto','La abuela. Ese día hacía mucho frío y nadie dijo nada. Se nota en los hombros.'],ini:['«おんな» sola suena brusca. De una persona se dice おんなの ひと, con «の».'],n:0},
  {v:'だ',s:'こ',nb:'ちち',f:6,con:'は',md:{こ:{a:'ちいさい'}},fr:4,dice:['El papá','Ese soy yo. El que está por estornudar.'],es:'El niño pequeño es mi papá, con cortesía',n:0},
  {v:'わらう',s:'こども',f:12,te:1,fr:4,a:'ふたり',es:'Dos niños se están riendo, con cortesía',dice:['La foto','Se ríen de alguien que está de este lado. Yo no digo de quién.'],n:1,ini:['«ふたり» es dos personas. «ひとり», una: no siempre es estar solo.']},
  {v:'かわいい',s:'こ',f:6,con:'は',fr:4,po:{こ:'みぎ'},es:'El niño pequeño de la derecha es tierno, con cortesía',md:{こ:{a:'ちいさい'}},dice:['La mamá','¡Qué cachetes! …Oye. ¿Y ese de atrás? —¿Cuál de atrás?'],n:0},
  {v:'ある',s:'かお',d:'しゃしん',f:7,fr:4,po:{かお:'ひと',ひと:'うしろ'},con:'は',es:'La cara de la persona de atrás no está en la foto, con cortesía',dice:['Sensei','Queda justo fuera del borde. Ayer quedaba más lejos.'],n:1}],
  pr:['ひだり に 、おんな の ひと が います|A la izquierda hay una mujer','ちち の おかあさん です|Es la mamá de mi papá','みぎ に 、こども が ふたり います|A la derecha hay dos niños','ひとり は ちち です 。とても かわいいです|Uno es mi papá. Es muy tierno','もうひとり は ちち の いもうと です|La otra es la hermana menor de mi papá','ふたり は わらっています|Los dos se están riendo','でも 、うしろ の ひと は 、かお が ありません|Pero la persona de atrás no tiene cara','おおきい め が あります|Tiene un ojo grande','ちち は なにも いいません|Mi papá no dice nada'],
  qs:[
  {q:'¿Quién es la mujer?',r:['ちち の おかあさん です','はは の おかあさん です','ちち の いもうと です'],l:1,si:'Mira a quien saca la foto.'},
  {q:'¿Qué no tiene la persona de atrás?',r:['かお が ありません','め が ありません','くち が ありません'],l:6,si:'Y aun así, los mira.'},
  {q:'¿Qué dice mi papá?',r:['なにも いいません','「だれ？」','「かわいいです」'],l:8,si:'Pero no deja de mirar.'}]},
 {t:'La cuenta no da',s:[['カメラ','もつ'],['ならぶ','とる']],re:[
  {v:'ある',s:'とけい',d:'ひだり',po:{ひだり:'まど'},f:6,fr:4,es:'A la izquierda de la ventana hay un reloj, con cortesía'},
  {v:'みる',s:'はは',o:'かお',po:{かお:'わたし'},con:'は',f:6,fr:4,es:'Mi mamá mira mi cara, con cortesía'},
  {v:'しずか',s:'にわ',po:{にわ:'おじいさん'},con:'は',f:6,fr:4,es:'El jardín de mi abuelo está tranquilo, con cortesía'}],b:[
  {v:'もつ',s:'ちち',o:'カメラ',f:12,te:1,fr:4,dice:['El papá','Esta es nueva. Sin manchas. Sin nadie atrás. Van a ver.'],es:'Mi papá tiene la cámara en la mano, con cortesía',n:0,ini:['«もつ» es tomar algo en la mano. もって いる, tenerlo ahí.']},
  {v:'ならぶ',s:'いもうと',f:6,fr:4,d:'となり',po:{となり:'あに'},es:'Mi hermanita se pone en fila al lado de mi hermano mayor, con cortesía',dice:['El hermano','Me estás pisando. —Yo estoy de este lado. —¿Y entonces quién me pisa?'],n:0,ini:['«そば» es cerca de algo. «となり», justo al lado.']},
  {v:'とる',s:'ちち',o:'しゃしん',f:6,fr:4,dice:['La foto','Uno, dos, tres. …Listo. Ahora cuenten. Despacio.'],es:'Mi papá saca una foto, con cortesía',n:1},
  {ab:'だから',antes:'ちち が しゃしん を とりました|Mi papá sacó la foto',v:'いる',s:'ちち',d:'しゃしん',f:7,con:'は',fr:4,dice:['El papá','Claro que no estoy: la saqué yo. Entonces somos cuatro. …¿Por qué cuento cinco?'],es:'Por eso mi papá no está en la foto, con cortesía',n:0},
  {v:'いる',s:'ひと',f:6,fr:4,d:'しゃしん',a:'ごにん',es:'En la foto hay cinco personas, con cortesía',dice:['La mamá','Nadie se mueva. …No, no me den la mano. ¿De quién es esta mano?'],n:1}],
  pr:['わたし の かぞく も しゃしん を とります|Mi familia también se saca una foto','ちち が カメラ を もちます|Mi papá toma la cámara','みんな は いえ の まえ に ならびます|Todos se ponen en fila delante de la casa','いもうと が いいます 。「おかあさん 、まって」|Mi hermanita dice: «¡Mamá, espera!»','わたし は あに の となり に います|Yo estoy al lado de mi hermano','ちち が いいます 。「わらって」|Mi papá dice: «¡Sonrían!»','ちち が とりました 。だから 、ちち は しゃしん に いません|La sacó mi papá. Por eso mi papá no está en la foto','はは 、あに 、いもうと 、わたし 。よにん です|Mi mamá, mi hermano, mi hermanita, yo. Somos cuatro','でも 、しゃしん に ひと が ごにん います|Pero en la foto hay cinco personas','うしろ の ひと は だれ ですか|¿Quién es la persona de atrás?'],
  qs:[
  {q:'¿Dónde estoy yo?',r:['あに の となり に','いもうと の となり に','はは の となり に'],l:4,si:'Alguien me pisa el pie.'},
  {q:'¿Quién no está en la foto?',r:['ちち は いません','はは は いません','あに は いません'],l:6,si:'Alguien tiene que estar del otro lado.'},
  {q:'¿Cuántas personas hay en la foto?',r:['ごにん います','よにん います','さんにん います'],l:8,si:'Sobra una mano.'}]},
 {t:'La silla ocupada',s:[['いす','すわる'],,['もういちど']],re:[
  {v:'いる',s:'いもうと',d:'となり',po:{となり:'わたし'},con:'は',f:6,fr:4,es:'Mi hermanita está a mi lado, con cortesía'},
  {v:'いる',s:'こども',d:'でんしゃ',a:'ごにん',f:6,fr:4,es:'En el tren hay cinco niños, con cortesía'},
  {v:'あける',s:'あに',o:'まど',po:{まど:'みぎ'},con:'は',f:6,fr:4,es:'Mi hermano mayor abre la ventana de la derecha, con cortesía'}],b:[
  {v:'すわる',s:'いもうと',d:'いす',f:6,fr:4,po:{いす:'じぶん'},es:'Mi hermanita se sienta en su propia silla, con cortesía',dice:['La hermanita','Hay una silla para cada uno. Así nadie se cuela.'],n:0,ini:['«じぶん» es uno mismo. じぶんの いす: su propia silla.']},
  {v:'すわる',s:'ねこ',d:'いす',f:6,po:{いす:'あに'},fr:4,dice:['Neko','Estaba tibia. Y él todavía no se había sentado. Yo solo lo comento.'],es:'El gato se sienta en la silla de mi hermano mayor, con cortesía',n:0},
  {v:'ならぶ',s:'ちち',a:'もういちど',f:6,fr:4,dice:['El papá','Esta vez salgo yo. Este es mi lado bueno. Este otro, también.'],es:'Mi papá se pone en fila una vez más, con cortesía',n:1},
  {k:'toma',op:[{v:'とる',s:'あに',o:'しゃしん',f:6,fr:4,dice:['El hermano','Los miro por la cámara. Se ven bien. …Se ven todos. ¿Por qué se ven todos, si falto yo?'],es:'Mi hermano mayor saca una foto, con cortesía'},{v:'とる',s:'はは',o:'しゃしん',f:6,fr:4,dice:['La mamá','Más juntos. Más. …No, tú no. No sé quién eres tú.'],es:'Mi mamá saca una foto, con cortesía'}],n:0},
  {v:'みる',s:'いもうと',o:'しゃしん',f:6,fr:4,dice:['La hermanita','Uno, dos, tres, cuatro… cinco. Otra vez. Y ahora está sentado.'],es:'Mi hermanita mira la foto, con cortesía',n:1}],
  pr:['しちじ に 、もういちど しゃしん を とります|A las siete sacamos una foto una vez más','ちち は ひだり の いす に すわります|Mi papá se sienta en la silla de la izquierda','いもうと は みぎ の いす に すわります|Mi hermanita se sienta en la silla de la derecha','わたし も じぶん の いす に すわります|Yo también me siento en mi propia silla',{k:'toma',o:['あに が とります 。だから 、よにん です|La saca mi hermano. Por eso somos cuatro','はは が とります 。だから 、よにん です|La saca mi mamá. Por eso somos cuatro']},'でも 、しゃしん に ひと が ごにん います|Pero en la foto hay cinco personas',{k:'toma',o:['だれか が あに の いす に すわっています|Alguien está sentado en la silla de mi hermano','だれか が はは の いす に すわっています|Alguien está sentado en la silla de mi mamá']},'わたし の となり の いす です|Es la silla que está a mi lado','いもうと が いいます 。「おかあさん 、また いる」|Mi hermanita dice: «Mamá, otra vez está»'],
  qs:[
  {q:'¿Dónde se sienta mi papá?',r:['ひだり の いす に','みぎ の いす に','いもうと の いす に'],l:1,si:'Esta vez quiso salir.'},
  {q:'¿Cuál es la silla ocupada?',r:['わたし の となり の いす です','ちち の いす です','いもうと の いす です'],l:7,si:'Se sentó sin hacer ruido.'},
  {q:'¿Qué dice la hermanita?',r:['「また いる」','「もう いない」','「だれも いない」'],l:8,si:'Lo dice como quien saluda.'}]},
 {t:'Una sola cara',s:[['たつ','よぶ']],re:[
  {v:'わらう',s:'おとうさん',po:{おとうさん:'ともだち'},f:12,te:1,fr:4,es:'El papá de un amigo se está riendo, con cortesía',ini:['Lo mismo pasa con «ちち»: el papá de otro es «おとうさん».']},
  {v:'みる',s:'ねこ',o:'かお',po:{かお:'じぶん'},con:'は',f:6,fr:4,es:'El gato mira su propia cara, con cortesía'},
  {v:'みる',s:'いぬ',o:'カメラ',a:'もういちど',con:'は',f:6,fr:4,es:'El perro mira la cámara una vez más, con cortesía'}],b:[
  {v:'たつ',s:'いもうと',d:'いす',f:6,fr:4,dice:['La hermanita','Ahora la saco yo. A ver si conmigo también se mete.'],es:'Mi hermanita se para en la silla, con cortesía',n:0},
  {v:'よぶ',s:'はは',o:'なまえ',f:6,fr:4,po:{なまえ:'いもうと'},es:'Mi mamá llama a mi hermanita por su nombre, con cortesía',dice:['La mamá','¡Bájate de ahí! …Bueno. Sácala. Pero rápido. No me gusta darle la espalda.'],n:0},
  {v:'とる',s:'いもうと',o:'しゃしん',f:8,fr:5,dice:['La foto','Ocho rodillas, un techo precioso. Y una cara. Una sola.'],es:'Mi hermanita sacó una foto, con cortesía',n:1},
  {ab:'でも',antes:'いもうと が しゃしん を とりました|Mi hermanita sacó la foto',v:'わらう',s:'はは',f:9,con:'は',fr:5,dice:['La mamá','Esa cara la vi antes. En algún lado. Todos los días.'],es:'Pero mi mamá no se rió, con cortesía',n:0,ini:['Si no pasó, con cortesía: ませんでした. Fila «Cortés, pasado», columna No.']},
  {v:'ならぶ',s:'あに',f:9,con:'は',fr:5,dice:['El hermano','No fue por miedo. Fui a ver la nieve. …Fue por miedo.'],es:'Mi hermano mayor no se puso en fila, con cortesía',n:1}],
  pr:['いもうと は まだ ちいさいです 。かわいい こ です|Mi hermanita todavía es pequeña. Es una niña tierna','でも 、いもうと が いいます 。「わたし も とりたい」|Pero mi hermanita dice: «Yo también quiero sacarla»','いもうと は じぶん の いす の うえ に たちます|Mi hermanita se para arriba de su propia silla','はは が いもうと の なまえ を よびます|Mi mamá llama a mi hermanita por su nombre','いもうと が いいます 。「おかあさん 、わらって」|Mi hermanita dice: «¡Mamá, sonríe!»','いもうと は とりました 。でも 、だれも わらいませんでした|Mi hermanita sacó la foto. Pero nadie se rió','しゃしん に 、わたし の かお は ありません|En la foto no está mi cara','でも 、うしろ の ひと の かお は あります|Pero está la cara de la persona de atrás','ちち は ゆっくり たちます|Mi papá se pone de pie despacio','ちち が いいます 。「おとうさん？」|Mi papá dice: «¿Papá?»'],
  qs:[
  {q:'¿Qué quiere la hermanita?',r:['「わたし も とりたい」','「わたし も みたい」','「もう かえりたい」'],l:1,si:'A ver si con ella también.'},
  {q:'¿Quién se rió?',r:['だれも わらいませんでした','みんな が わらいました','はは が わらいました'],l:5,si:'Ni siquiera la hermanita.'},
  {q:'¿Qué cara está en la foto?',r:['うしろ の ひと の かお','わたし の かお','はは の かお'],l:7,si:'Es la primera vez que sale.'}]},
 {t:'El otro lado de la cámara',re:[
  {v:'たつ',s:'わたし',d:'そば',po:{そば:'まど'},con:'は',f:6,fr:4,es:'Yo me paro al lado de la ventana, con cortesía'},
  {v:'よぶ',s:'いもうと',o:'なまえ',po:{なまえ:'いぬ'},con:'は',f:6,fr:4,es:'Mi hermanita llama al perro por su nombre, con cortesía'},
  {v:'ならぶ',s:'こども',a:'ふたり',f:8,fr:5,es:'Dos niños se pusieron en fila, con cortesía'}],b:[
  {v:'みる',s:'ちち',o:'しゃしん',f:6,md:{しゃしん:{a:'ふるい'}},fr:4,dice:['El papá','Él siempre decía «no se muevan». Yo creía que salía mal en las fotos. …Las sacaba él.'],es:'Mi papá mira la foto vieja, con cortesía',n:0},
  {v:'もつ',s:'ちち',o:'カメラ',f:12,md:{カメラ:{a:'ふるい'}},te:1,fr:4,dice:['El papá','Estaba en el cajón, con la foto. Todavía tiene la marca de su dedo.'],es:'Mi papá tiene la cámara vieja en la mano, con cortesía',n:0},
  {v:'みる',s:'だれか',o:'ちち',f:12,te:1,fr:4,dice:['Sensei','Tiene un solo ojo, redondo, de vidrio. Como el de una cámara. Mira el ojo. …Ya no me da miedo.'],es:'Alguien está mirando a mi papá, con cortesía',n:1},
  {fus:['おんな','こ','すき'],n:1,pide:'Pega al niño sobre la mujer',tx:'',dice:['La foto','Una mujer y su criatura, bien juntas: así se escribe «querer». Desde donde él estaba, se veía justo así.']},
  {v:'すき',s:'しゃしん',f:8,fr:5,es:'Le gustaba la foto, con cortesía',dice:['El papá','La guardó boca abajo para que no le diera el sol. Yo pensé que era por no mirarla.'],ini:['«でした» es el pasado de «です»: すきでした, le gustaba.'],n:1},
  {v:'わらう',s:'ちち',f:12,con:'は',te:1,fr:4,dice:['La hermanita','Papá, te sale agua. —Es risa. —Ah.'],es:'Mi papá se está riendo, con cortesía',n:0}],
  pr:['うしろ の ひと は おじいさん です 。ちち の おとうさん です|La persona de atrás es mi abuelo. Es el papá de mi papá','ちち は おじいさん の カメラ を もっています|Mi papá tiene en la mano la cámara de mi abuelo','ふるい しゃしん は 、おじいさん が とりました|La foto vieja la sacó mi abuelo','おじいさん は いつも カメラ の うしろ に いました|Mi abuelo siempre estaba detrás de la cámara','おじいさん は いつも こども の なまえ を よびました|Mi abuelo llamaba siempre a sus hijos por su nombre','ふたり の こども の かお が すきでした|Le gustaban las caras de sus dos hijos','でも 、じぶん の かお は とりませんでした|Pero no fotografiaba su propia cara','だから 、しゃしん に いませんでした|Por eso no estaba en la foto','でも 、いま 、おじいさん は しゃしん に います|Pero ahora mi abuelo está en la foto','どうして ですか|¿Por qué?'],
  qs:[
  {q:'¿Quién es la persona de atrás?',r:['ちち の おとうさん です','はは の おとうさん です','ちち の ともだち です'],l:0,si:'Mi papá lo supo primero.'},
  {q:'¿Dónde estaba siempre mi abuelo?',r:['カメラ の うしろ に','カメラ の まえ に','こども の となり に'],l:3,si:'Nadie le preguntó si quería salir.'},
  {q:'¿Qué no fotografiaba mi abuelo?',r:['じぶん の かお','こども の かお','いえ の まえ'],l:6,si:'Pensaba que se daba por hecho.'}]},
 {t:'El lugar de cada uno',re:[
  {sal:['ちち','の','カメラ','も','おなじ','です'],es:'La cámara de mi papá también es igual, con cortesía',ini:['«おなじ» es «igual». Delante de un nombre va sin nada en medio: おなじ カメラ, la misma cámara.']},
  {v:'すき',s:'はな',md:{はな:{a:'しろい'}},f:8,fr:5,es:'Le gustaban las flores blancas, con cortesía'},
  {v:'まつ',s:'おじいさん',o:'いもうと',con:'は',f:8,fr:5,es:'Mi abuelo esperó a mi hermanita, con cortesía'}],b:[
  {v:'すわる',s:'木',d:'いす',f:6,fr:4,dice:['Ki','Nunca me había sentado en uno de los míos. Es raro. Es cómodo. Es muy raro.'],es:'El árbol se sienta en la silla, con cortesía',n:0},
  {v:'ならぶ',s:'火',q:'いもうと',f:6,fr:4,dice:['Hi','¡UN METRO! ¡POR EL PELO DE LA NIÑA! …¿Salgo muy rojo?'],es:'El fuego se pone en fila con mi hermanita, con cortesía',n:0},
  {v:'すわる',s:'だれか',d:'いす',f:6,po:{いす:'ちち'},fr:4,dice:['El papá','Es la del medio. Es para ti. Yo me quedo de pie, al lado. Como antes tú.'],es:'Alguien se sienta en la silla de mi papá, con cortesía',n:1},
  {k:'quien',op:[{v:'とる',s:'ねこ',o:'しゃしん',f:6,fr:4,dice:['Neko','La saco yo. Hay siete casas donde no conviene que me vean aquí.'],es:'El gato saca una foto, con cortesía'},{v:'とる',s:'つき',o:'しゃしん',f:6,fr:4,dice:['Tsuki, la luna','Desde aquí entran todos. Quietos. …Ya. Yo alumbro, ustedes brillan.'],es:'La luna saca una foto, con cortesía'}],n:0},
  {v:'わらう',s:'はは',f:12,con:'は',te:1,fr:4,dice:['La mamá','Ya sé dónde vi esa cara. Es la que pone él cuando nos mira.'],es:'Mi mamá se está riendo, con cortesía',n:1}],
  pr:['しゃしん に 、いつも ひとり いませんでした|En la foto siempre faltaba uno','おじいさん は そこ に すわりました|Mi abuelo se sentaba ahí','だから 、いつも ごにん いました|Por eso siempre había cinco','ちち が よびます 。「おとうさん 、ここ」|Mi papá llama: «Papá, aquí»','おじいさん は ちち の いす に すわります|Mi abuelo se sienta en la silla de mi papá','ちち は となり に たちます 。ふたり の かお は おなじ です|Mi papá se para al lado. Las caras de los dos son iguales','木 は ひだり に 、火 は みぎ に たちます|El árbol se para a la izquierda; el fuego, a la derecha',{k:'quien',o:['ねこ が カメラ を もちます|El gato toma la cámara','つき が そら から とります|La luna la saca desde el cielo']},'はは が いいます 。「おじいさん 、わらって」|Mi mamá dice: «¡Abuelo, sonríe!»','みんな が わらいます|Todos se ríen'],
  qs:[
  {q:'¿Dónde se sienta mi abuelo?',r:['ちち の いす に','わたし の いす に','はは の いす に'],l:4,si:'La silla cruje. Pesa como alguien.'},
  {q:'¿Cómo son las dos caras?',r:['おなじ です','おなじ じゃないです','とても ちいさいです'],l:5,si:'Hasta para no decir nada.'},
  {q:'¿Dónde se para el fuego?',r:['みぎ に','ひだり に','うしろ に'],l:6,si:'Lejos del árbol, por las dudas.'}]},
 {t:'Contar otra vez',re:[
  {v:'わらう',s:'こども',p:'もり',a:'ろくにん',f:12,te:1,fr:4,es:'En el bosque se están riendo seis niños, con cortesía'},
  {v:'のる',s:'ひと',d:'でんしゃ',a:'ななにん',f:6,fr:4,es:'Siete personas se suben al tren, con cortesía'},
  {v:'だ',s:'あに',nb:'こども',con:'は',f:7,fr:4,es:'Mi hermano mayor no es un niño, con cortesía'}],b:[
  {v:'ある',s:'しゃしん',d:'いえ',f:6,fr:4,md:{しゃしん:{a:'あたらしい'}},es:'En la casa hay una foto nueva, con cortesía',dice:['La foto','Me colgaron otra vez. Al lado pusieron una nueva. Es joven. Ya aprenderá.'],n:0},
  {v:'いる',s:'ちち',d:'しゃしん',f:6,con:'は',fr:4,dice:['El papá','¡Salí! Con los ojos cerrados. ¡Pero salí! Y él también.'],es:'Mi papá está en la foto, con cortesía',n:0},
  {v:'かわいい',s:'いもうと',f:6,con:'は',fr:4,dice:['La hermanita','Ya sé.'],es:'Mi hermanita es tierna, con cortesía',n:1},
  {k:'fin',op:[{v:'ねる',s:'いもうと',p:'いえ',f:6,fr:4,dice:['La casa','Cinco, más los de siempre. Voy a necesitar una noche más grande.'],es:'Mi hermanita duerme en casa, con cortesía'},{v:'のる',s:'いもうと',d:'でんしゃ',f:6,fr:4,dice:['La hermanita','¡Volvemos el domingo! ¡Que nadie se salga de la foto!'],es:'Mi hermanita se sube al tren, con cortesía'}],n:0},
  {v:'みる',s:'はは',o:'しゃしん',a:'もういちど',f:6,fr:4,dice:['La mamá','Uno, dos, tres, cuatro, cinco, seis. …Siete.'],es:'Mi mamá mira la foto una vez más, con cortesía',n:1}],
  pr:['ひだり は ふるい しゃしん です 。よにん います|La de la izquierda es la foto vieja. Hay cuatro personas','おんな の ひと と こども は わらっています|La mujer y los niños se están riendo','みぎ は あたらしい しゃしん です 。わたし の かお も あります|La de la derecha es la foto nueva. También está mi cara','ちち は じぶん の おとうさん の となり に います|Mi papá está al lado de su propio papá','わたし は あたらしい しゃしん が いちばん すきです|La foto nueva es la que más me gusta',{k:'fin',o:['きょう は 、おじいさん の いえ で ねます|Hoy dormimos en la casa de mi abuelo','きょう 、わたし の かぞく は でんしゃ で いえ へ かえります|Hoy mi familia vuelve a casa en tren']},'よる 、もういちど しゃしん を みます|De noche miro la foto una vez más','しゃしん の した に なまえ が あります|Debajo de la foto están los nombres','ろくにん の なまえ です|Son los nombres de seis personas','でも 、しゃしん に ひと が ななにん います|Pero en la foto hay siete personas'],
  qs:[
  {q:'¿Cuál es la foto de la izquierda?',r:['ふるい しゃしん です','あたらしい しゃしん です','いもうと の しゃしん です'],l:0,si:'Ahora le cuentan bien.'},
  {q:'¿Qué foto me gusta más?',r:['あたらしい しゃしん','ふるい しゃしん','いもうと の しゃしん'],l:4,si:'En la otra faltaba yo.'},
  {q:'¿Dónde están los nombres?',r:['しゃしん の した に','しゃしん の うえ に','しゃしん の うしろ に'],l:7,si:'Escritos a mano. Falta uno.'}]}]};
