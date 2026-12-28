// ================= Undécimo cuento: el libro =================
CUENTOS.libro={t:'El libro que siempre decía por qué',k:'ほん',muro:1,pasado:0,fila:5,tierra:'#B9806F',kgc:'#2E1410',apag:['#A98A84','#927069'],una:'#C2A49E',
 llega:['Hay un libro abierto en un aula sin luz. Las hojas se mueven un poco, como si respirara. No soples: cree que lo estás dando vuelta.','Lo que se lee en la primera página acaba de pasar. Lo que se lee en la segunda, también. En la última, la tinta todavía está mojada.','Escribe 本. Es un 木 con una raya al pie, donde empieza la raíz. Cinco trazos. No te apures: él tampoco terminó.'],
 trazos:['Una rama. Hasta aquí es un árbol.','El tronco. Sigue siendo un árbol.','Falta la raya de abajo. El árbol todavía no lo sabe.',''],
 kg:()=>'本',
 fig:(f,m)=>{pone(f,'HON',4,42,70,38);if(m>=2)pone(f,'YUKI',67,40,30,19)},
 mini:()=>'HON',
 pw:['ほん','がくせい','えんぴつ','ページ','せんせい','なまえ','ゆき','がっこう'],sk:['#3F4A86','#5A4F7A','#D9B7A0','#EDE6D6','#C9D6F2','#4C437E','#FFE08A','#BFD8EC'],
 ar:[[['GAKKO',22,8,74,84],['YUKI',2,6,36,40]],[['HON',8,8,84,82]],[['ENPITSU',30,8,66,84],['YUKI',2,6,40,44]],[['HON',8,8,84,82]],[['GAKUSEI',10,8,80,86]],[['GAKUSEI',44,8,54,70],['YUKI',2,8,52,60]],[['YUKI',2,8,50,62],['YUKI',50,8,48,62]],[['YUKI',26,10,72,78],['F1',2,6,36,44]]],
 para:[['べんきょう'],['\u2060から','じゅぎょう'],['ペン'],['よん','ご','ろく','なな','はち','しつもん'],['し','しち','く','じゅう','れんしゅう','テスト'],[],['もんだい'],[]],
 ex:[{v:'つかう',s:'ねこ',con:'は',o:'えんぴつ',f:11},{v:'よむ',s:'いぬ',con:'は',o:'ページ',md:{ページ:{a:'\u2060に'}},f:13},{v:'おしえる',s:'はは',d:'いもうと',o:'なまえ'},{v:'かりる',s:'ひと',o:'ほん',f:2,po:{ひと:'おんな'}},{v:'くらい',s:'がっこう',con:'は',f:1}],
 base:['ほん'],
 fin:[
  {q:'¿Qué dice la página uno?',r:['ゆき は がっこう へ いく','ゆき は いえ へ かえる','ゆき は れいぞうこ に はいる'],p:2,l:1,si:'Ya había llegado cuando lo leyó.'},
  {q:'¿Qué hay en la ventana oscura?',r:['ゆき が ふたり いる','ゆき が ひとり いる','だれも いない'],p:5,l:7,si:'Una es el reflejo. No dicen cuál.'},
  {q:'El fuego pregunta si puede abrir. ¿Qué le contestan?',r:['まだ あけないで ください','はい 、あけて ください','はい 、あけて もいい です'],p:7,l:7,si:'El fuego no sabe quién contestó.'},
  {jp:'でんき を けさないで ください 。いもうと が べんきょう しています \u2060から',r:['No apagues la luz, por favor. Porque mi hermanita está estudiando','Apaga la luz, por favor. Porque mi hermanita está estudiando','No apagues la luz, por favor. Mi hermanita quiere estudiar'],pi:'Mira cómo termina cada acción, justo antes de lo que lleva pegado.',si:'Estudia sola. Se oyen dos voces.'},
  {jp:'すみません 。この ノート を かりて もいい ですか',r:['Disculpe. ¿Puedo tomar prestado este cuaderno?','Disculpe. ¿Puedo devolver este cuaderno?','Disculpe. Tome prestado este cuaderno, por favor'],pi:'Primero la acción. Después, lo que va pegado detrás: ¿pide o pregunta?',si:'Adentro ya está tu nombre.'}],
 pts:[
 {t:'¿Se puede?',s:[['がっこう','きょうしつ'],,['もいい'],['つくえ','せんせい']],re:[
  {v:'いる',s:'おまわりさん',con:'は',d:'へん',md:{へん:{a:'この'}},es:'El policía está en esta zona'},
  {sal:['みんな','は','でんしゃ','で','しずかに','する'],es:'Todos hacen silencio en el tren',ini:['Con «に», «しずか» dice cómo se hace algo: しずかに する, hacer silencio.']},
  {sal:['こうえん','に','こども','は','ひとり','も','いる'],f:1,es:'En el parque no hay ni un niño',ini:['«ひとりも» con un «no» es «ni una persona».']}],b:[
  {v:'する',s:'ゆき',p:'がっこう',o:'べんきょう',f:4,con:'は',fr:3,es:'La nieve quiere estudiar en la escuela',dice:['Yuki','De día no voy. De día me derrito. Me dijeron que de noche también hay clases. No recuerdo quién me lo dijo.'],n:0,ini:['Con «する», un estudio se vuelve estudiar: べんきょうを する. El «を» se puede callar: べんきょう する.','«する» cambia así: して, した, したい.']},
  {v:'くらい',s:'きょうしつ',con:'は',dice:['Yuki','Qué bien. Así no molesto a nadie.'],es:'El aula está oscura',n:0},
  {v:'はいる',s:'ゆき',d:'きょうしつ',f:19,con:'は',te:1,ini:['Con «て» y «もいい» das permiso: はいって もいい, se puede entrar. Es permiso, no capacidad.','Con «ですか» pides permiso: はいって もいいですか, ¿puedo entrar?','Para decir que sí, muchas veces alcanza con «どうぞ»: adelante.'],dice:['Yuki','Permiso. ¿Me limpio los pies? No tengo pies. Permiso igual.'],es:'La nieve puede entrar al aula',n:1},
  {v:'ある',s:'つくえ',d:'きょうしつ',dice:['Yuki','Está muy ordenado. Como la casa de alguien que espera visitas.'],es:'En el aula hay un escritorio',n:0},
  {v:'ある',s:'ほん',d:'つくえ',dice:['Sensei',['Dije «ある», que es para las cosas. Lo dije bajito, por si acaso.','Ese escritorio era el mío.']],es:'En el escritorio hay un libro',n:1},
  {v:'いる',s:'せんせい',d:'きょうしつ',f:1,con:'は',dice:['Yuki','Llegué temprano. O llegué tarde. En los dos casos, disculpen.'],es:'El profesor no está en el aula',n:0}],
  pr:['ふゆ の よる だ 。ゆき は まち の がっこう へ いく|Es una noche de invierno. La nieve va hacia la escuela de la ciudad','がっこう は としょかん の よこ に ある 。ふるい たてもの だ|La escuela está al lado de la biblioteca. Es un edificio viejo','ゆき は べんきょう したい 。でも 、がっこう は くらい|La nieve quiere estudiar. Pero la escuela está oscura','きょうしつ の まえ で 、ゆき が きく 。「すみません 。はいって もいい ですか」|Delante del aula, la nieve pregunta: «Disculpe. ¿Puedo entrar?»','なか で だれか が いう 。「はい 、こちら へ どうぞ」|Adentro alguien dice: «Sí, pase por aquí»','ゆき は きょうしつ に はいる 。でも 、だれも いない|La nieve entra al aula. Pero no hay nadie','ゆき が きく 。「せんせい は どこ ですか」|La nieve pregunta: «¿Dónde está el profesor?»','だれか が いう 。「つくえ の うえ です」|Alguien dice: «Sobre el escritorio»','つくえ の うえ に 、ふるい ほん が ある|Sobre el escritorio hay un libro viejo'],
  qs:[
  {q:'¿Al lado de qué está la escuela?',r:['としょかん の よこ','ぎんこう の よこ','こうえん の よこ'],l:1,si:'Dos edificios llenos de libros despiertos.'},
  {q:'¿Quién hay en el aula cuando entra la nieve?',r:['だれも いない','ひと が ひとり いる','こども が ふたり いる'],l:5,si:'Y sin embargo, le contestaron.'},
  {q:'¿Dónde está el profesor?',r:['つくえ の うえ','つくえ の した','いす の うえ'],l:7,si:'Cabe entero. Y cerrado, también.'}]},
 {t:'No prendas la luz',s:[,,,['がくせい']],re:[
  {v:'はじまる',s:'じゅぎょう',con:'は',h:'はちじ',es:'La clase empieza a las ocho'},
  {v:'する',s:'あに',con:'は',p:'としょかん',o:'べんきょう',es:'Mi hermano mayor estudia en la biblioteca'},
  {sal:['これ','は','なん','の','ほん','です','か'],es:'¿De qué es este libro?, con cortesía',ini:['Delante de «の» y de «です», «qué» se dice «なん»: なんの ほん, un libro de qué.']}],b:[
  {v:'いる',s:'ほん',d:'つくえ',dice:['Sensei','Lo dicho: «いる». Perdone, colega.'],es:'En el escritorio hay un libro, y es alguien',n:0},
  {une:[{v:'はいる',s:'ゆき',con:'は',d:'きょうしつ',f:20},{v:'すわる',s:'ゆき',d:'いす'}],te:1,dice:['Yuki','Primera fila. La silla estaba tibia. A mí no me gusta lo tibio.'],es:'La nieve entra al aula y se sienta en la silla',n:0},
  {v:'つける',s:'ゆき',con:'は',o:'でんき',f:22,te:1,es:'Nieve, no prendas la luz, por favor',dice:['Yuki','Pregunté primero. Siempre pregunto primero. Esta vez me alegro.'],ini:['Para pedir que algo no se haga: la acción con ない, después で, y al final «ください».','つけないで ください: no la prenda, por favor. Toca la terminación y elige «ないで»: fila «Y sigue…», columna No. Detrás va «ください».'],n:1},
  {v:'ねる',s:'がくせい',f:12,kara:1,antes:'どうして ですか|¿Por qué?',te:1,fr:4,ini:['Detrás de una razón, «から» es «porque»: くらいですから, porque está oscuro. En español va delante.','Suena igual que «desde», pero en el muro es otra ficha. «Desde» suele ir detrás de un lugar o una hora; «porque», detrás de una frase entera.','Hoy armas solo la razón: la acción en «ます» y, detrás, «から». La pregunta ya está puesta arriba.'],dice:['El libro','No haga ruido. Anoche estudiaron mucho. Anoche, y las otras noches.'],es:'Porque los estudiantes están durmiendo, con cortesía',n:0},
  {v:'ある',s:'いす',d:'きょうしつ',a:'たくさん',es:'En el aula hay muchas sillas',dice:['Yuki','Muchas. Todas vacías. Todas un poco corridas, como cuando alguien está sentado.'],n:1}],
  pr:['つくえ の うえ で 、ほん が め を あける 。「わたし が せんせい です」|Sobre el escritorio, el libro abre los ojos: «El profesor soy yo»','「どうぞ 、すわって ください」|«Adelante, siéntese, por favor»','ゆき は いす に すわる 。そして 、きく 。「でんき を つけて もいい ですか」|La nieve se sienta en la silla. Y pregunta: «¿Puedo prender la luz?»','ほん が いう 。「いいえ 、つけないで ください」|El libro dice: «No, no la prenda, por favor»','ゆき が きく 。「どうして ですか」|La nieve pregunta: «¿Por qué?»','ほん が いう 。「がくせい が ねています \u2060から」|El libro dice: «Porque los estudiantes están durmiendo»','ゆき は うしろ を みる 。いす が たくさん ある|La nieve mira atrás. Hay muchas sillas','でも 、がくせい は ひとり も いない|Pero no hay ni un estudiante','ほん が いう 。「しずかに して ください 。じゅぎょう が はじまります」|El libro dice: «Silencio, por favor. Empieza la clase»'],
  qs:[
  {q:'¿Quién dice que es el profesor?',r:['ほん が いう','がくせい が いう','ゆき が いう'],l:0,si:'Tiene ojos. Y muchas páginas.'},
  {q:'¿Por qué no se puede prender la luz?',r:['がくせい が ねています \u2060から','せんせい が ねています \u2060から','じゅぎょう が おわりました \u2060から'],l:5,si:'Duermen sentados. No ocupan la silla.'},
  {q:'¿Cuántos estudiantes ve la nieve?',r:['ひとり も いない','ひとり だけ いる','たくさん いる'],l:7,si:'Las sillas, en cambio, siguen tibias.'}]},
 {t:'Página tres',s:[['ページ','いち','\u2060に'],,['さん','えんぴつ','つかう']],re:[
  {v:'ある',s:'テスト',a:'あした',es:'Mañana hay examen'},
  {v:'かう',s:'がくせい',con:'は',o:'ペン',md:{ペン:{a:'あかい'}},es:'El estudiante compra un bolígrafo rojo'},
  {v:'しずか',s:'としょかん',con:'は',f:6,fr:4,kara:1,antes:'どうして としょかん へ いきますか|¿Por qué vas a la biblioteca?',es:'Porque la biblioteca es silenciosa, con cortesía'}],b:[
  {v:'よむ',s:'ゆき',o:'ページ',md:{ページ:{a:'いち'}},ini:['Los números solos: いち, に, さん. Van delante de «ページ», sin pegamento: いちページ, la página uno.','Ojo: este «に» es dos. El pegamento «に» va detrás de otra palabra.','Con «を», いちページを よむ suele ser leer la página uno. Sin «を», leer una página.'],dice:['Yuki','Es una historia de invierno. La protagonista es muy educada. Me cae bien.'],es:'La nieve lee la página uno',n:0},
  {v:'よむ',s:'ゆき',o:'ページ',md:{ページ:{a:'\u2060に'}},dice:['Yuki','Aquí se sienta en una silla tibia. …No le cuenten el final.'],es:'La nieve lee la página dos',n:0},
  {v:'よむ',s:'ゆき',o:'ページ',md:{ページ:{a:'さん'}},dice:['Yuki','Es corta. Una sola línea. Fue suficiente.'],es:'La nieve lee la página tres',n:1},
  {v:'おちる',s:'えんぴつ',f:10,te:1,dice:['Sensei','Primero se leyó. Después sonó. Fíjate bien en el orden.'],es:'El lápiz está caído',n:0},
  {v:'つかう',s:'がくせい',o:'えんぴつ',f:10,te:1,dice:['El libro','Escribe muy lindo. Hace años que escribe la misma palabra. Hoy le salió.'],es:'El estudiante está usando el lápiz',n:1},
  {v:'つかう',s:'ゆき',con:'は',o:'えんぴつ',f:22,te:1,dice:['Yuki','Lo dejé donde estaba. Estaba escribiendo solo. No quise interrumpir.'],es:'Nieve, no uses el lápiz, por favor',n:0,ini:['Si comparas una cosa con otra, «は» ocupa el lugar de «を»: ペンは つかって もいい, el bolígrafo sí se puede usar.']}],
  pr:['ほん が いう 。「いち ページ を よんで ください」|El libro dice: «Lea la página uno, por favor»','ゆき は よむ 。「ふゆ の よる だ 。ゆき は がっこう へ いく」|La nieve lee: «Es una noche de invierno. La nieve va hacia la escuela»','\u2060に ページ も よむ 。「ゆき は いす に すわる 。とても くらい」|También lee la página dos: «La nieve se sienta en la silla. Está muy oscuro»','ゆき が いう 。「これ は わたし です」|La nieve dice: «Esta soy yo»','ほん が いう 。「はい 。さん ページ も どうぞ」|El libro dice: «Sí. Adelante con la página tres»','ゆき は よむ 。「うしろ で えんぴつ が おちる」|La nieve lee: «Atrás se cae un lápiz»','そのとき 、うしろ で おと が する 。いす の した に 、えんぴつ が おちている|En ese momento, atrás se oye un ruido. Debajo de una silla hay un lápiz caído','ゆき が きく 。「この えんぴつ を つかって もいい ですか」|La nieve pregunta: «¿Puedo usar este lápiz?»','ほん が いう 。「いいえ 、つかわないで ください 。がくせい が つかっています \u2060から」|El libro dice: «No, no lo use, por favor. Porque lo está usando un estudiante»','「ペン は つかって もいい です」|«El bolígrafo sí puede usarlo»'],
  qs:[
  {q:'En la página dos, ¿qué hace la nieve?',r:['いす に すわる','がっこう へ いく','でんき を つける'],l:2,si:'Pasó hace un momento.'},
  {q:'¿Dónde está el lápiz caído?',r:['いす の した','つくえ の した','いす の うえ'],l:6,si:'La silla está vacía. Por ahora.'},
  {q:'¿Quién está usando el lápiz?',r:['がくせい が つかっています','ほん が つかっています','だれも つかっていません'],l:8,si:'Desde el suelo.'}]},
 {t:'La página que falta',s:[['おぼえる'],['きゅう']],re:[
  {v:'ある',s:'しゃしん',d:'ページ',md:{ページ:{a:'ご'}},es:'En la página cinco hay una foto'},
  {v:'よむ',s:'がくせい',con:'は',a_:'ページ',md:{ページ:{a:'ろく'}},es:'El estudiante lee hasta la página seis'},
  {v:'つかう',s:'いもうと',con:'は',o:'えんぴつ',md:{えんぴつ:{a:'あおい'}},es:'Mi hermanita usa el lápiz azul'}],b:[
  {v:'おぼえる',s:'ゆき',o:'ページ',md:{ページ:{a:'よん'}},es:'La nieve memoriza la página cuatro',dice:['Yuki','No fue difícil. Habla de mí. Todas hablan de mí.'],ini:['おぼえる es aprender algo de memoria. Ya aprendido, おぼえて いる: tenerlo en la memoria, recordarlo.'],n:0},
  {v:'かく',s:'ほん',o:'ページ',f:10,md:{ページ:{a:'きゅう'}},te:1,dice:['El libro','No mire, por favor. Estoy en una parte delicada. Usted sale muy bien.'],es:'El libro está escribiendo la página nueve',n:0},
  {v:'みる',s:'ほん',o:'ゆき',f:10,te:1,dice:['El libro','Quédese quieta. Un segundo. …¿Cómo se escribe «copo»?'],es:'El libro está mirando a la nieve',n:1},
  {k:'nueve',op:[{v:'みる',s:'ゆき',o:'ページ',con:'は',md:{ページ:{a:'きゅう'}},dice:['Yuki','Solo un poquito. Lo que mide un copo. …Ya estaba escrito que iba a mirar.'],es:'La nieve mira la página nueve'},{v:'みる',s:'ゆき',o:'ページ',f:1,con:'は',md:{ページ:{a:'きゅう'}},dice:['Yuki','Soy educada. No miro. …Ya estaba escrito que no iba a mirar.'],es:'La nieve no mira la página nueve'}],n:0},
  {une:[{v:'よむ',s:'ゆき',con:'は',a_:'ページ',md:{ページ:{a:'はち'}},f:20},{v:'する',s:'ゆき',o:'しつもん'}],te:1,es:'La nieve lee hasta la página ocho y hace una pregunta',dice:['Sensei','Se oye una pluma sobre papel. No es de las mías. Las mías están quietas.'],n:1}],
  pr:['ゆき は よん ページ を よむ 。「ゆき は うしろ を みたい」|La nieve lee la página cuatro: «La nieve quiere mirar atrás»','ゆき が いう 。「いいえ 、みたくないです」|La nieve dice: «No, no quiero mirar»','ご ページ を よむ 。「でも 、ゆき は とても みたい」|Lee la página cinco: «Pero la nieve tiene muchas ganas de mirar»','ゆき が きく 。「ろく ページ も よんで もいい ですか」|La nieve pregunta: «¿Puedo leer también la página seis?»','ほん が いう 。「はい 。はち ページ まで よんで もいい です」|El libro dice: «Sí. Puede leer hasta la página ocho»','「でも 、きゅう ページ は よまないで ください」|«Pero no lea la página nueve, por favor»','ゆき が いう 。「しつもん が あります 。どうして ですか」|La nieve dice: «Tengo una pregunta. ¿Por qué?»','ほん が いう 。「いま 、かいています \u2060から」|El libro dice: «Porque la estoy escribiendo ahora»',{k:'nueve',o:['ゆき は きゅう ページ を すこし みる 。「ゆき は きゅう ページ を みる」|La nieve mira un poco la página nueve: «La nieve mira la página nueve»','ゆき は はち ページ を よむ 。「ゆき は きゅう ページ を みない」|La nieve lee la página ocho: «La nieve no mira la página nueve»']}],
  qs:[
  {q:'La nieve dice que no quiere mirar. ¿Qué dice la página cinco?',r:['とても みたい','みたくない','もう みた'],l:2,si:'El libro la conoce mejor.'},
  {q:'¿Hasta dónde puede leer la nieve?',r:['はち ページ まで','ろく ページ まで','きゅう ページ まで'],l:4,si:'Después, el papel está mojado.'},
  {q:'¿Por qué no puede leer la página nueve?',r:['いま 、かいています \u2060から','がくせい が よんでいます \u2060から','もう おわりました \u2060から'],l:7,si:'Todavía está pasando.'}]},
 {t:'La práctica',s:[['おしえる','ノート'],,['こたえる']],re:[
  {v:'さがす',s:'はは',con:'は',o:'ページ',md:{ページ:{a:'なな'}},es:'Mi mamá busca la página siete'},
  {sal:['し','ご','ろく','しち','はち','く','じゅう'],es:'Cuenta del cuatro al diez',ini:['Cuatro, siete y nueve tienen dos nombres: よん y し, なな y しち, きゅう y く. Al contar seguido se oyen los dos.','«し» suena igual que «muerte». Por eso mucha gente prefiere «よん».']},
  {v:'する',s:'いもうと',con:'は',d:'せんせい',o:'しつもん',es:'Mi hermanita le hace una pregunta al profesor'}],b:[
  {v:'おしえる',s:'ほん',a_:'じゅう',d:'がくせい',es:'El libro le enseña al estudiante hasta diez',dice:['El libro','Aprenden rápido. Les das una mañana y ya saben ser una silla.'],n:0},
  {v:'かく',s:'ゆき',d:'ノート',o:'しち',es:'La nieve escribe «siete» en el cuaderno',dice:['Yuki','Cuatro, siete, nueve. Las letras me salen temblando. Es por el frío. El frío soy yo.'],n:0},
  {v:'こたえる',s:'がくせい',d:'せんせい',dice:['Yuki','Contestaron todos juntos. Yo conté las voces. Después conté las sillas. Prefiero las sillas.'],es:'El estudiante le responde al profesor',n:1},
  {v:'する',s:'がくせい',o:'れんしゅう',po:{れんしゅう:'ゆき'},f:10,te:1,es:'El estudiante está haciendo la práctica de la nieve',dice:['El libro','Le falta el parpadeo. El resto está muy bien.'],n:0},
  {v:'はなす',s:'ゆき',f:11,con:'は',te:1,dice:['Yuki','Esa voz era la mía. Yo tenía la boca cerrada.'],es:'La nieve no está hablando',n:1}],
  pr:['ほん が いう 。「おぼえて ください 。もう すぐ テスト です \u2060から」|El libro dice: «Memorice, por favor. Porque pronto hay examen»','そして 、ゆっくり おしえる 。「いち 、\u2060に 、さん 、し 、ご 、ろく 、しち 、はち 、く 、じゅう」|Y enseña despacio: «Uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez»','ゆき は ペン を つかって 、ノート に かく 。「よん 、なな 、きゅう」|La nieve usa el bolígrafo y escribe en el cuaderno: «Cuatro, siete, nueve»','うしろ で 、みんな が こたえる 。「いち 、\u2060に 、さん 、し 、ご 、ろく 、しち 、はち 、く 、じゅう」|Atrás responden todos: «Uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez»','ゆき が きく 。「うしろ を みて もいい ですか」|La nieve pregunta: «¿Puedo mirar atrás?»','ほん が いう 。「いいえ 、みないで ください 。れんしゅう しています \u2060から」|El libro dice: «No, no mire, por favor. Porque están practicando»','ゆき が きく 。「なん の れんしゅう ですか」|La nieve pregunta: «¿De qué es la práctica?»','ほん が いう 。「ゆき の れんしゅう です」|El libro dice: «Es la práctica de la nieve»','うしろ で 、だれか が いう 。「すみません 。はいって もいい ですか」|Atrás alguien dice: «Disculpe. ¿Puedo entrar?»','でも 、ゆき は なにも \u2060いっていない|Pero la nieve no dijo nada'],
  qs:[
  {q:'¿Quién responde atrás?',r:['みんな が こたえる','ひとり だけ こたえる','だれも こたえない'],l:3,si:'Nadie se equivoca de número.'},
  {q:'¿Por qué no se puede mirar atrás?',r:['れんしゅう しています \u2060から','ねています \u2060から','てがみ を かいています \u2060から'],l:5,si:'Si los miras, pierden la cuenta.'},
  {q:'¿De qué es la práctica?',r:['ゆき の れんしゅう','テスト の れんしゅう','せんせい の れんしゅう'],l:7,si:'La voz ya les sale.'}]},
 {t:'Mañana lo devuelvo',s:[['しゅくだい'],,,['なまえ','かりる']],re:[
  {v:'かぞえる',s:'いもうと',con:'は',a_:'じゅう',es:'Mi hermanita cuenta hasta diez'},
  {sal:['おなまえ','は','なん','です','か'],es:'¿Cuál es su nombre?, con cortesía',ini:['El «お» de «おなまえ» es respeto: es el nombre del otro, nunca el tuyo.']},
  {sal:['ノート','を','ありがとうございます'],es:'Muchas gracias por el cuaderno'}],b:[
  {v:'ある',s:'しゅくだい',dice:['El libro','Poca. Una sola cosa. Pero hay que hacerla entera.'],es:'Hay tarea',n:0},
  {v:'かえる',s:'ゆき',d:'いえ',f:4,con:'は',fr:3,dice:['Yuki','Es tarde y en el refrigerador se preocupan.'],es:'La nieve quiere volver a casa',n:0},
  {v:'たつ',s:'がくせい',dice:['Sensei','Se levantó como se levanta ella. Hasta pidió permiso a la silla.'],es:'El estudiante se pone de pie',n:1},
  {une:[{v:'たつ',s:'がくせい',con:'は',f:20},{v:'かりる',s:'がくせい',o:'なまえ'}],te:1,ini:['かりる es tomar algo prestado. かす, del otro lado, es prestar.','De quién lo tomas va con «に»: ゆきに かりる, tomarlo prestado de la nieve.'],dice:['El estudiante','Es solo por una noche. Lo cuido. No lo doblo.'],es:'El estudiante se pone de pie y toma prestado el nombre',n:0},
  {v:'かす',s:'ゆき',o:'なまえ',con:'は',dice:['Yuki','Me lo pidió con tanta cortesía. ¿Cómo se dice que no, con tanta cortesía?'],es:'La nieve presta el nombre',n:1}],
  pr:['ゆき が いう 。「しつもん が あります 。もう かえって もいい ですか」|La nieve dice: «Tengo una pregunta. ¿Ya puedo irme a casa?»','ほん が いう 。「いいえ 、まだ かえらないで ください」|El libro dice: «No, no se vaya todavía, por favor»','「きょう の しゅくだい は ゆき です \u2060から」|«Porque la tarea de hoy es la nieve»','くらい きょうしつ で 、だれか が ゆっくり たつ|En el aula oscura, alguien se pone de pie despacio','だれか が きく 。「すみません 。おなまえ を かりて もいい ですか」|Alguien pregunta: «Disculpe. ¿Puedo tomar prestado su nombre?»','ゆき は うしろ を みない 。すこし まって 、いう 。「はい 、どうぞ」|La nieve no mira atrás. Espera un poco y dice: «Sí, adelante»','だれか が いう 。「ありがとうございます 。あした かえします」|Alguien dice: «Muchas gracias. Mañana lo devuelvo»','そのとき 、くらい まど の なか に 、ゆき が ふたり いる|En ese momento, adentro de la ventana oscura hay dos nieves'],
  qs:[
  {q:'¿Cuál es la tarea de hoy?',r:['ゆき です','てがみ です','なまえ です'],l:2,si:'Hay que hacerla entera.'},
  {q:'¿Qué quiere tomar prestado alguien?',r:['なまえ を かりたい','ノート を かりたい','えんぴつ を かりたい'],l:4,si:'Lo pidió con mucha cortesía.'},
  {q:'¿Cuándo lo devuelve?',r:['あした かえします','きょう かえします','もう かえしました'],l:6,si:'No dijo cuál mañana.'}]},
 {t:'El examen',s:[,['ひだり','みぎ']],re:[
  {v:'わすれる',s:'いもうと',con:'は',o:'しゅくだい',es:'Mi hermanita se olvida la tarea'},
  {sal:['では','また','あした'],es:'Bueno, hasta mañana',ini:['«では», al principio, es «bueno» o «entonces»: cierra una cosa y pasa a la siguiente.']},
  {v:'かりる',s:'あに',con:'は',p:'としょかん',o:'ほん',es:'Mi hermano mayor toma prestado un libro en la biblioteca'}],b:[
  {v:'よむ',s:'ゆき',o:'ページ',con:'は',md:{ページ:{a:'きゅう'}},dice:['Yuki','Dos líneas. En una me va muy bien.'],es:'La nieve lee la página nueve',n:0},
  {v:'すわる',s:'ゆき',d:'いす',f:10,po:{ゆき:'ひだり'},te:1,dice:['La de la izquierda','Yo soy la de verdad. Disculpe la molestia.'],es:'La nieve de la izquierda está sentada en la silla',n:0},
  {v:'すわる',s:'ゆき',d:'いす',f:10,po:{ゆき:'みぎ'},te:1,dice:['La de la derecha','Yo soy la de verdad. Disculpe la molestia.'],es:'La nieve de la derecha está sentada en la silla',n:1},
  {k:'responde',op:[{v:'こたえる',s:'ゆき',d:'もんだい',po:{ゆき:'ひだり'},es:'La nieve de la izquierda responde el problema',dice:['La de la derecha','Yo también lo sabía. Lo estaba pensando con educación.']},{v:'こたえる',s:'ゆき',d:'もんだい',po:{ゆき:'みぎ'},es:'La nieve de la derecha responde el problema',dice:['La de la izquierda','Yo también lo sabía. Lo estaba pensando con educación.']}],n:0,ini:['Lo que respondes lleva «に», no «を»: もんだいに こたえる.']},
  {v:'かえる',d:'いえ',sin:1,f:23,ka:1,te:1,ini:['Ahora el permiso lo pides tú. Pega «もいい», toca su ＋ para que diga «です» y cierra con «か». Quién lo pide no se dice.'],dice:['Sensei','Una de las dos puede volver. El libro no dijo cuál.'],es:'¿Puedo volver a casa?',n:1}],
  pr:['ほん が いう 。「もう きゅう ページ を よんで もいい です」|El libro dice: «Ya puede leer la página nueve»','ゆき は よむ 。「ゆき は いえ へ かえる 。ゆき は がっこう に いる」|La nieve lee: «La nieve vuelve a casa. La nieve está en la escuela»','ひだり の ゆき も 、みぎ の ゆき も きく 。「わたし は どちら ですか」|La nieve de la izquierda y la nieve de la derecha preguntan: «¿Cuál de las dos soy yo?»','ほん が いう 。「では 、テスト です 。もんだい は ひとつ だけ です」|El libro dice: «Entonces, examen. Hay un solo problema»','「ゆき は いつも どこ で ねますか」|«¿Dónde duerme siempre la nieve?»',{k:'responde',o:['ひだり の ゆき が すぐ こたえる 。「れいぞうこ です」|La nieve de la izquierda responde enseguida: «En el refrigerador»','みぎ の ゆき が すぐ こたえる 。「れいぞうこ です」|La nieve de la derecha responde enseguida: «En el refrigerador»']},'もうひとり は 、まだ もんだい を よんでいる|La otra todavía está leyendo el problema','ほん が いう 。「はい 。じゅぎょう は おわりました 。かえって もいい です」|El libro dice: «Sí. La clase terminó. Puede irse a casa»','ひとり は がっこう を でて 、まっすぐ いえ へ かえる|Una sale de la escuela y vuelve derecho a casa','もうひとり は いす に すわって 、また べんきょう する|La otra se sienta en la silla y vuelve a estudiar'],
  qs:[
  {q:'¿Cuántos problemas hay en el examen?',r:['ひとつ だけ です','ふたつ です','みっつ です'],l:3,si:'Un problema. Dos alumnas.'},
  {q:'¿Qué pregunta el examen?',r:['どこ で ねますか','どこ で たべますか','どこ で べんきょう しますか'],l:4,si:'Las dos saben la respuesta.'},
  {q:'Una sale de la escuela. ¿Qué hace la otra?',r:['また べんきょう する','もう ねる','ドア を あける'],l:9,si:'Alguien tiene que quedarse.'}]},
 {t:'Todavía no',re:[
  {sal:['ねこ','を','さがし','に','いく'],es:'Voy a buscar al gato'},
  {v:'おしえる',s:'あに',con:'は',d:'いもうと',o:'もんだい',es:'Mi hermano mayor le enseña el problema a mi hermanita'},
  {sal:['木','は','ちいさく','わらう'],es:'El árbol se ríe bajito',ini:['Una cualidad en く, delante de una acción, dice cómo se hace: ちいさく わらう, reírse bajito.']}],b:[
  {une:[{v:'でる',s:'ゆき',con:'は',de:'がっこう',f:20},{v:'かえる',s:'ゆき',d:'いえ'}],te:1,dice:['Hi','¡POR FIN! ¡¿QUÉ HORAS SON ESTAS?! …¿Tienes frío? Bien. Eso está bien.'],es:'La nieve sale de la escuela y vuelve a casa',n:0},
  {v:'さがす',s:'火',o:'ゆき',f:2,con:'は',fr:2,dice:['Hi','¡POR TODA LA CIUDAD! ¡DESPACIO, PARA NO DERRETIRLA!'],es:'El fuego buscó a la nieve',n:0},
  {v:'ねる',s:'ゆき',p:'れいぞうこ',f:10,te:1,dice:['Hi','Me dio las buenas noches. Muy educada. Me preguntó cómo me llamo.'],es:'La nieve está durmiendo en el refrigerador',n:1},
  {v:'はなす',s:'ゆき',p:'れいぞうこ',f:10,te:1,dice:['Hi','¡¿CON QUIÉN HABLA?! ¡AHÍ ADENTRO SOLO HAY ELLA Y UN PESCADO!'],es:'La nieve está hablando en el refrigerador',n:0},
  {v:'あける',s:'火',o:'れいぞうこ',f:4,con:'は',fr:3,dice:['Hi','Un poquito. No. Mejor pregunto. YO NUNCA PREGUNTO.'],es:'El fuego quiere abrir el refrigerador',n:1},
  {v:'いる',s:'ゆき',d:'きょうしつ',con:'は',dice:['Yuki','Disculpen que pregunte. ¿Ya es mañana?'],es:'La nieve está en el aula',n:0}],
  pr:['よる おそく 、ゆき は いえ に かえる 。いえ は あかるい|Tarde de noche, la nieve vuelve a casa. La casa está iluminada','ゆき が きく 。「すみません 。はいって もいい ですか」|La nieve pregunta: «Disculpe. ¿Puedo entrar?»','火 が いう 。「うん 。おそかった ね 。まち まで さがし に いった よ」|El fuego dice: «Sí. Llegaste tarde, ¿no? ¡Fui a buscarte hasta la ciudad!»','ゆき が いう 。「すみません 。もう ねて もいい ですか 。しゅくだい が あります \u2060から」|La nieve dice: «Disculpe. ¿Ya puedo dormir? Porque tengo tarea»','ゆき は れいぞうこ に はいる|La nieve entra al refrigerador','それから 、なか で だれか が ちいさく いう 。「すみません 。はいって もいい ですか」|Después, adentro alguien dice bajito: «Disculpe. ¿Puedo entrar?»','火 が きく 。「ゆき？ あけて もいい？」|El fuego pregunta: «¿Nieve? ¿Puedo abrir?»','れいぞうこ の なか で 、ゆき が いう 。「いいえ 、まだ あけないで ください」|Adentro del refrigerador, la nieve dice: «No, no abra todavía, por favor»','「れんしゅう しています \u2060から」|«Porque estoy practicando»'],
  qs:[
  {q:'¿Hasta dónde fue el fuego a buscarla?',r:['まち まで','はし まで','えき まで'],l:2,si:'A la escuela no entró.'},
  {q:'Antes de dormir, ¿qué dice la nieve que tiene?',r:['しゅくだい が あります','テスト が あります','てがみ が あります'],l:3,si:'No dijo de qué.'},
  {q:'La nieve ya está en el refrigerador. ¿Quién habla bajito ahí adentro?',r:['だれか が いう','火 が いう','せんせい が いう'],l:5,si:'Pidió permiso. Ya estaba adentro.'}]}]};
