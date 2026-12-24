// ================= Duodécimo cuento: la voz =================
CUENTOS.voz={t:'La voz que contestaba primero',k:'こえ',muro:1,pasado:0,fila:5,tierra:'#6FAEA2',kgc:'#0E2C28',apag:['#86AAA4','#6E948D'],una:'#A3C2BC',
 llega:['Hay alguien hablando en una sala vacía. Habla claro y despacio, como quien contesta. Falta un detalle: nadie preguntó nada.','No la busques detrás de la puerta. Una voz no ocupa lugar. Esta ocupa un poco: el aire se corre cuando pasa.','Escribe 声. Siete trazos. Cuando termines, no digas «¿hola?». Ya te contestó.'],
 trazos:['Una línea arriba. Alguien tomó aire.','Ahora la abre un poco. Se oye algo, muy bajo.','Está por decirlo. Tú todavía no sabes qué ibas a preguntar.',''],
 kg:()=>'声',
 fig:(f,m)=>{pone(f,'KOE',6,42,72,36);if(m>=1)pone(f,'HANA',68,40,28,19)},
 mini:()=>'KOE',
 pw:['こえ','じしょ','しつもん','ことば','りゅうがくせい','くに','はな','としょかん'],sk:['#F9BFA0','#BFE3F5','#FFE08A','#3F4A86','#4C437E','#2F3A6A','#FFD27A','#CDBFE0'],
 ar:[[['HANA',6,8,58,78],['RYUGAKU',58,8,40,50]],[['KOTOBA',6,30,88,56]],[['KOE',8,8,84,80]],[['JISHO',30,8,66,82],['HANA',2,6,38,50]],[['KOTOBA',30,46,66,44],['HANA',4,8,52,66]],[['KOE',26,10,72,76],['HANA',2,6,40,50]],[['JISHO',8,8,58,80],['KOE',54,10,44,46]],[['HANA',6,8,56,76],['KOE',52,40,46,46]]],
 para:[['がいこくじん','かた'],['ええ','そう','という'],['どなた','どう','\u2060が'],['ほか','さあ'],['なぜ','あのう','どうも'],['じゃあ','どれ'],['しつれい','おくに','どんな'],['ほんとう']],
 ex:[{v:'ならう',s:'こ',md:{こ:{a:'ちいさい'}},con:'は',o:'ひらがな',f:10},{v:'すむ',s:'おまわりさん',con:'は',d:'まち',f:10},{v:'なくす',s:'いぬ',o:'かばん',f:2},{v:'わかる',s:'いみ',con:'は',f:1},{v:'つかう',s:'がくせい',con:'は',o:'じしょ',f:13}],
 base:['こえ'],
 fin:[
  {q:'¿Quién es la flor en la universidad?',r:['りゅうがくせい','せんせい','おきゃくさん'],p:0,l:1,si:'Así figura en los papeles.'},
  {q:'¿Cuál es la última pregunta que escribe la flor?',r:['「なに を たべますか」','「いつ きますか」','「どこ に きますか」'],p:4,l:6,si:'La respuesta ya estaba escrita.'},
  {q:'¿Quién pregunta por primera vez?',r:['こえ','はな','がくせい'],p:6,l:7,si:'Practicó toda la noche.'},
  {jp:'がくせい は こたえる \u2060が 、しつもん が わからない',r:['El estudiante responde, pero no entiende la pregunta','El estudiante entiende la pregunta, pero no responde','El estudiante responde porque entiende la pregunta'],pi:'Este «が» va detrás de una frase entera. Mira qué mitad lleva el «no».',si:'Sacó la mejor nota.'},
  {jp:'せんせい は どんな ことば を なくしました か',r:['¿Qué clase de palabra perdió el profesor?','¿Cuándo perdió la palabra el profesor?','¿Por qué perdió la palabra el profesor?'],pi:'Mira qué va pegado delante de «ことば».',si:'No la puede decir. Es esa.'}],
 pts:[
 {t:'Nadie preguntó',s:[['がいこく','にほん','くに'],,['りゅうがくせい','だいがく'],['にほんご','ならう']],re:[
  {v:'かりる',s:'がいこくじん',o:'ほん',es:'Un extranjero toma prestado un libro',ini:['Con «じん» detrás, es la persona: がいこく, otro país; がいこくじん, alguien de otro país.']},
  {sal:['あの','かた','は','せんせい','です'],es:'Aquella persona es el profesor, con respeto',ini:['«かた» es «persona», con respeto. Cara a cara no digas がいこくじん: suena mejor がいこくの かた.']},
  {v:'かく',s:'ゆき',con:'は',p:'えんぴつ',d:'ノート',es:'La nieve escribe con lápiz en el cuaderno'}],b:[
  {v:'くる',s:'はな',de:'がいこく',d:'にほん',es:'La flor viene de un país extranjero a Japón',dice:['La flor','Once horas en un vaso. Me tocó ventanilla. Era la ventanilla del vaso.'],n:0},
  {v:'とおい',s:'くに',con:'は',po:{くに:'はな'},dice:['La flor','Cuando allá es de día, aquí es de noche. Me abro a cualquier hora. Me da vergüenza.'],es:'El país de la flor está lejos',n:0},
  {v:'いる',s:'りゅうがくせい',d:'としょかん',po:{としょかん:'だいがく'},es:'En la biblioteca de la universidad hay una estudiante extranjera',dice:['Sensei','Es ella. En los papeles figura así. Donde dice «altura», puso «depende».'],n:1},
  {v:'ならう',s:'はな',o:'にほんご',f:10,con:'は',te:1,ini:['Con «ご» detrás sale el idioma: にほん, Japón; にほんご, japonés. El inglés es えいご.'],dice:['La flor','Ya sé pedir agua. Es lo único que necesito. Pero me gustaría saber qué más hay.'],es:'La flor está aprendiendo japonés',n:0},
  {v:'しずか',s:'としょかん',con:'は',dice:['La flor','No hay nadie. Lo digo en voz alta para practicar: no hay nadie.'],es:'La biblioteca está tranquila',n:1},
  {v:'こたえる',s:'こえ',d:'はな',dice:['La flor','Muchas gracias. …¿Qué le pregunté?'],es:'La voz le responde a la flor',n:0}],
  pr:['はる だ 。はな は がいこく から にほん の だいがく へ くる|Es primavera. La flor viene de un país extranjero a una universidad de Japón','はな は りゅうがくせい だ 。にほんご を ならっている|La flor es una estudiante extranjera. Está aprendiendo japonés','だいがく に は 、がいこくじん も いる|En la universidad también hay extranjeros','だれか が きく 。「がいこく の かた ですか 。こちら へ どうぞ」|Alguien pregunta: «¿Es usted extranjera? Pase por aquí»','はな が こたえる 。「いいえ 、がいこく の はな です 。くに は とおいです」|La flor responde: «No, soy una flor extranjera. Mi país está lejos»','だいがく の としょかん は ふるい たてもの だ 。よる は だれも いない|La biblioteca de la universidad es un edificio viejo. De noche no hay nadie','はな は まど の そば で べんきょう している|La flor está estudiando al lado de la ventana','そのとき 、こえ が する 。「としょかん です」|En ese momento se oye una voz: «Es la biblioteca»','はな が きく 。「すみません 。ここ は どこ ですか」|La flor pregunta: «Disculpe. ¿Qué lugar es este?»','こえ は なにも いわない 。もう こたえた|La voz no dice nada. Ya contestó'],
  qs:[
  {q:'¿Dónde estudia la flor?',r:['まど の そば で','ドア の そば で','つくえ の うえ で'],l:6,si:'Sola. En teoría.'},
  {q:'Se oye una voz. ¿Qué dice?',r:['「としょかん です」','「だいがく です」','「はな です」'],l:7,si:'Nadie había preguntado nada.'},
  {q:'La flor pregunta qué lugar es. ¿Y la voz?',r:['なにも いわない','もういちど こたえる','はな に きく'],l:9,si:'Ya había contestado.'}]},
 {t:'¿Cómo se dice?',s:[['ことば','わかる'],,,['ひらがな','かたかな','かんじ']],re:[
  {v:'はなす',s:'はな',con:'は',p:'にほんご',es:'La flor habla en japonés',ini:['El idioma en que hablas o escribes lleva «で»: にほんごで, en japonés.']},
  {sal:['ええ','そう','です'],es:'Sí, así es',ini:['«そうです» es «así es». Con «か», そうですか, es «¿ah, sí?».']},
  {sal:['ゆき','という','がくせい','が','くに','へ','かえる'],es:'Una estudiante que se llama Yuki vuelve a su país',ini:['«という» es «que se llama» o «que dice». Va entre el nombre y quien lo lleva: ゆきという がくせい.']}],b:[
  {v:'わかる',s:'ことば',f:1,ini:['Lo que se entiende lleva «が», no «を»: ことばが わかる, la palabra se entiende.','Si dices quién entiende, va con «は»: はなは ことばが わかる, la flor entiende la palabra.','Sirve también para saber algo: わからない, no sé.'],dice:['La flor','Sé decirla en mi idioma. Aquí la digo y todos miran para otro lado.'],es:'La palabra no se entiende',n:0},
  {v:'おしえる',s:'こえ',o:'ことば',d:'はな',dice:['La voz','Ventana. …Ah, ¿todavía no llegaste a esa parte? Espero.'],es:'La voz le enseña una palabra a la flor',n:0},
  {v:'いう',s:'こえ',con:'は',q:'まど',es:'La voz dice «ventana»',dice:['La flor','¡Ventana! Hace un mes que vivo al lado de una y no sabía con quién vivía.'],n:1,ini:['«と» también cierra lo que alguien dice: まどと いう, dice «ventana».','Para saber cómo se llama algo: なんと いいますか, ¿cómo se dice?']},
  {une:[{v:'おぼえる',s:'はな',con:'は',o:'ひらがな',f:20},{v:'かく',s:'はな',o:'かたかな'}],te:1,es:'La flor memoriza el hiragana y escribe katakana',dice:['La flor','Los primeros son redonditos. Los segundos pinchan. Me salen todos con pétalos.'],n:0},
  {v:'ならう',s:'はな',o:'かんじ',con:'は',dice:['La flor','Dicen que ese soy yo. Siete trazos. De perfil me veo bien.'],es:'La flor aprende un kanji',n:1}],
  pr:['はな は まど を みる 。でも 、ことば が わからない|La flor mira la ventana. Pero no sabe la palabra','こえ が いう 。「まど と いいます」|La voz dice: «Se dice ventana»','はな は まだ なにも きいていない|La flor todavía no preguntó nada','はな が きく 。「これ は にほんご で なん と いいますか」|La flor pregunta: «¿Cómo se dice esto en japonés?»','「まど という ことば ですか」|«¿Es la palabra ventana?»','こえ が いう 。「ええ 、そう です」|La voz dice: «Sí, así es»','はな は ことば を ひらがな で かく 。くに の なまえ は かたかな で かく|La flor escribe la palabra en hiragana. El nombre de su país lo escribe en katakana','こえ が また いう 。「はな です」|La voz vuelve a decir: «Es una flor»','はな が きく 。「わたし は にほんご で なん ですか」|La flor pregunta: «¿Qué soy yo en japonés?»','はな は 、はな という かんじ を ならう|La flor aprende el kanji «flor»'],
  qs:[
  {q:'¿Qué palabra le dice la voz a la flor?',r:['まど','ドア','としょかん'],l:1,si:'La dijo antes de tiempo.'},
  {q:'¿Cómo escribe la flor el nombre de su país?',r:['かたかな で','ひらがな で','かんじ で'],l:6,si:'Le quedó con muchas puntas.'},
  {q:'¿Qué kanji aprende la flor?',r:['「はな」 という かんじ','「まど」 という かんじ','「くに」 という かんじ'],l:9,si:'Siete trazos. Se reconoció en el quinto.'}]},
 {t:'La respuesta de más',s:[['しつもん']],re:[
  {sal:['あの','かた','は','どなた','です','か'],es:'¿Quién es aquella persona?, con respeto',ini:['«どなた» es «だれ», quién, con respeto.']},
  {sal:['だいがく','は','どう','です','か'],es:'¿Qué tal es la universidad?',ini:['«どう» es «qué tal». Va sin nombre detrás: どうですか.']},
  {v:'おしえる',s:'せんせい',con:'は',d:'りゅうがくせい',o:'かんじ',es:'El profesor le enseña kanji al estudiante extranjero'}],b:[
  {v:'かく',s:'はな',o:'しつもん',d:'ノート',dice:['La flor','Así, cuando me conteste, yo ya la tengo lista. Hay que llevar un orden.'],es:'La flor escribe una pregunta en el cuaderno',n:0},
  {une:[{v:'こたえる',s:'こえ',con:'は'},{v:'まつ',s:'こえ',o:'しつもん',f:1}],pegada:1,ini:['Este «が» no es el pegamento. Va al final de una frase entera y quiere decir «pero».','Lo que va delante no cambia a «て»: queda en su forma de siempre. Hoy ya está puesto: arma lo que sigue.','También sirve para no sonar brusco: すみませんが, disculpe, pero…'],dice:['La voz','Es que ya la oí. La oí mañana.'],es:'La voz responde, pero no espera la pregunta',n:0},
  {v:'おぼえる',s:'はな',o:'ことば',con:'は',es:'La flor memoriza una palabra',dice:['La flor','«Por qué.» La más larga y la que más problemas trae.'],n:1},
  {v:'\u2060あつい',s:'としょかん',f:1,con:'は',dice:['La flor','Al contrario. Desde hace un rato hay una corriente. Viene de adentro.'],es:'En la biblioteca no hace calor',n:0},
  {v:'わかる',s:'しつもん',f:1,con:'は',dice:['La flor','Tengo la respuesta en la mano y no sé de qué es. Como una llave.'],es:'La pregunta no se entiende',n:1}],
  pr:['よる 、がくせい は みんな かえる 。がいこくじん も みんな かえる|De noche todos los estudiantes se van a casa. Los extranjeros también se van todos','こえ は こたえる \u2060が 、しつもん を またない|La voz responde, pero no espera la pregunta','はな は 「だれ 、どう 、どうして」 という ことば を ならう|La flor aprende las palabras «quién, cómo, por qué»','こえ が いう 。「とても \u2060あつい です」|La voz dice: «Hace mucho calor»','はな が きく 。「にほん の なつ は どう ですか」|La flor pregunta: «¿Qué tal es el verano en Japón?»','そして 、また きく 。「すみません \u2060が 、どなた ですか 。どうして わたし の しつもん が わかりますか」|Y vuelve a preguntar: «Disculpe, pero ¿quién es usted? ¿Por qué sabe mis preguntas?»','こえ は なにも いわない|La voz no dice nada','それから 、ゆっくり いう 。「きょう の よる です」|Después dice despacio: «Es esta noche»','はな は 、その しつもん が わからない|La flor no sabe cuál es esa pregunta'],
  qs:[
  {q:'¿Quiénes se van a casa de noche?',r:['がくせい も がいこくじん も','がくせい だけ','がいこくじん だけ'],l:0,si:'Todos. La voz no es todos.'},
  {q:'La voz responde. ¿Qué no hace?',r:['しつもん を またない','なにも おしえない','はな を みない'],l:1,si:'Tiene prisa. No dice por qué.'},
  {q:'La voz habla despacio. ¿Cuándo dice que es?',r:['きょう の よる です','あした の よる です','きょう の あさ です'],l:7,si:'No dijo qué.'}]},
 {t:'Cuatro respuestas',s:[['さくぶん','ぶんしょう'],['じしょ'],['こたえ']],re:[
  {v:'つかう',s:'りゅうがくせい',con:'は',o:'ことば',po:{ことば:'ほか'},es:'El estudiante extranjero usa otra palabra',ini:['«ほか» es «otro». Se une con «の»: ほかの ことば, otra palabra.']},
  {sal:['さあ','わかる'],f:7,es:'Quién sabe, no lo sé, con cortesía',fr:4},
  {une:[{v:'ちいさい',s:'にほん',con:'は'},{v:'きれい',s:'にほん'}],es:'Japón es pequeño, pero bonito'}],b:[
  {une:[{v:'よむ',s:'はな',con:'は',o:'ぶんしょう',f:20},{v:'かく',s:'はな',o:'さくぶん',f:10}],te:1,es:'La flor lee un texto y está escribiendo una redacción',dice:['La flor','Tema: «Mi nueva casa». Puse que es tranquila. Lo voy a tachar.'],n:0},
  {v:'ある',s:'じしょ',d:'つくえ',dice:['La flor','Es grueso y nadie lo pidió nunca. Lo abrí y estaba tibio.'],es:'En el escritorio hay un diccionario',n:0},
  {v:'ある',s:'こたえ',d:'じしょ',es:'En el diccionario hay respuestas',dice:['Sensei','Todas. También las que todavía no te hicieron falta.'],n:1},
  {v:'こたえる',s:'こえ',d:'はな',con:'は',dice:['La voz','Porque tiene hambre. …No, no es para ti. Bueno. Es para ti.'],es:'La voz le responde a la flor',n:0},
  {v:'ある',s:'しつもん',d:'ノート',f:1,con:'は',dice:['La flor','Cuatro respuestas y ninguna pregunta. Es como un examen, pero del otro lado.'],es:'En el cuaderno no hay preguntas',n:1}],
  pr:['よる 、はな は ながい ぶんしょう を よんで 、さくぶん を かいている|De noche, la flor lee un texto largo y se pone a escribir una redacción','こえ が いう 。「としょかん です」|La voz dice: «Es la biblioteca»','はな が いう 。「ええ 、もう ききました」|La flor dice: «Sí, ya lo pregunté»','こえ が いう 。「いいえ 、ほか の しつもん の こたえ です」|La voz dice: «No, es la respuesta a otra pregunta»','「おなか が すいています \u2060から」|«Porque tiene hambre»','はな が きく 。「だれ の おなか ですか」|La flor pregunta: «¿El estómago de quién?»','こえ が いう 。「さあ」|La voz dice: «Quién sabe»','そして 、もういちど いう 。「はな です」|Y dice una vez más: «Es una flor»','はな は こたえ を ノート に かく 。よっつ ある|La flor escribe las respuestas en el cuaderno. Hay cuatro','でも 、しつもん は ひとつ も ない|Pero no hay ni una pregunta'],
  qs:[
  {q:'Después de leer, ¿qué está escribiendo la flor?',r:['さくぶん','てがみ','しつもん'],l:0,si:'El tema era libre. Ya no.'},
  {q:'La voz da una razón. ¿Cuál?',r:['おなか が すいています \u2060から','とても \u2060あつい です \u2060から','だれも いません \u2060から'],l:4,si:'Falta saber de quién.'},
  {q:'¿Qué hay en el cuaderno?',r:['こたえ が よっつ','しつもん が よっつ','こたえ が ひとつ'],l:8,si:'Cuatro. No pidió ninguna.'}]},
 {t:'Las preguntas',s:[['いつ','どこ','なに','だれ'],,['いみ']],re:[
  {v:'よむ',s:'せんせい',con:'は',o:'さくぶん',po:{さくぶん:'がくせい'},es:'El profesor lee la redacción del estudiante'},
  {v:'わらう',s:'せんせい',con:'は',a:'なぜ',ka:1,f:6,fr:4,es:'¿Por qué se ríe el profesor?, con cortesía',ini:['«なぜ» y «どうして» preguntan lo mismo: por qué. «なぜ» suena más a libro.']},
  {sal:['あのう','どうも','すみません'],es:'Este… mil disculpas',ini:['«どうも» da más fuerza a una disculpa o a un gracias: どうも ありがとうございます, muchísimas gracias.']}],b:[
  {v:'くる',a:'いつ',sin:1,f:6,ka:1,fr:4,dice:['La flor','Busco «cuándo» en el diccionario. Me manda a ver «quién». Prefiero no ver «quién».'],es:'¿Cuándo viene?',n:0,ini:['«いつ» es «cuándo». Va sola, donde iría la respuesta: あした きます, viene mañana; いつ きますか, ¿cuándo viene?']},
  {une:[{v:'つかう',s:'はな',con:'は',o:'じしょ',f:20},{v:'つくる',s:'はな',o:'しつもん'}],te:1,dice:['La flor','Es como un rompecabezas. Encaja. …Qué mal, encaja.'],es:'La flor usa el diccionario y prepara una pregunta',n:0},
  {v:'わかる',s:'いみ',dice:['La flor','Es la primera vez que entiendo todo. No era tan lindo como decían.'],es:'El significado se entiende',n:1},
  {v:'かく',s:'はな',o:'しつもん',f:5,con:'は',fr:3,dice:['La flor','Si no la escribo, no la pregunté. Si no la pregunté, no hay respuesta. …Ya hay respuesta.'],es:'La flor no quiere escribir la pregunta',n:0},
  {v:'くらい',s:'としょかん',con:'は',dice:['Sensei','Hace un momento había una lámpara. No voy a preguntar por la lámpara.'],es:'La biblioteca está oscura',n:1}],
  pr:['はな は じしょ を つかって 、しつもん を つくる|La flor usa el diccionario y arma preguntas','ノート に かく 。「いつ きますか 。きょう の よる です」|Escribe en el cuaderno: «¿Cuándo viene? Esta noche»','「どこ に きますか 。としょかん です」|«¿Adónde viene? A la biblioteca»','「なぜ きますか 。おなか が すいています \u2060から」|«¿Por qué viene? Porque tiene hambre»','はな は こたえ の いみ が わかる 。もう かきたくない|La flor entiende el significado de las respuestas. Ya no quiere escribir','でも 、こたえ が まだ ひとつ ある 。「はな です」|Pero todavía hay una respuesta: «Es una flor»','はな は ゆっくり かく 。「なに を たべますか」|La flor escribe despacio: «¿Qué come?»','そのとき 、とおく で おおきい おと が する|En ese momento, a lo lejos se oye un ruido grande'],
  qs:[
  {q:'¿Adónde viene?',r:['としょかん に','がっこう に','はな の くに に'],l:2,si:'La flor miró la puerta.'},
  {q:'La flor entiende las respuestas. ¿Y entonces?',r:['もう かきたくない','もう よみたくない','もう ききたくない'],l:4,si:'El lápiz sigue solo.'},
  {q:'¿Qué se oye a lo lejos?',r:['おおきい おと','ちいさい おと','ちいさい こえ'],l:7,si:'Cada vez menos lejos.'}]},
 {t:'Otra pregunta',s:[,,,['さく']],re:[
  {sal:['じゃあ','なに','が','ある','か'],f:6,es:'Entonces, ¿qué hay?, con cortesía',fr:4,ini:['«なに» tampoco lleva «は»: なにが ありますか, ¿qué hay?']},
  {sal:['わたし','の','ノート','は','どれ','です','か'],es:'¿Cuál es mi cuaderno?',ini:['«どれ» es «cuál», entre tres o más.']},
  {v:'わかる',s:'いみ',po:{いみ:'ぶんしょう'},f:1,es:'El significado del texto no se entiende'}],b:[
  {une:[{v:'しめる',s:'はな',con:'は',o:'まど',f:20},{v:'みる',s:'はな',o:'ノート'}],te:1,dice:['La flor','Tengo dos hojas. Con una cierro. Con la otra paso las del cuaderno.'],es:'La flor cierra la ventana y mira el cuaderno',n:0},
  {v:'よぶ',s:'こえ',o:'はな',dice:['La voz','Es una flor. Es una flor. Pregunta, por favor. Está en la puerta.'],es:'La voz llama a la flor',n:0},
  {v:'まつ',s:'こえ',o:'しつもん',f:10,con:'は',te:1,dice:['La voz','Es la primera vez que espero. No me gusta. ¿Ustedes viven así?'],es:'La voz está esperando la pregunta',n:1},
  {k:'salva',op:[{v:'きれい',s:'はな',dice:['La flor','No es vanidad. Es una emergencia.'],es:'La flor es bonita'},{v:'さく',s:'はな',dice:['La flor','De golpe, entera, a las tres de la mañana. Que se note que estoy ocupada.'],es:'La flor florece'}],n:0,ini:['La respuesta a «なにが» también lleva «が». ¿Qué florece? はなが さきます: florece la flor.']},
  {v:'さく',s:'はな',f:10,con:'は',te:1,dice:['Sensei','El ruido se quedó un rato en la puerta. Después se fue. Creo que dijo «permiso».'],es:'La flor está en flor',n:1}],
  pr:['おと は まっすぐ としょかん へ くる|El ruido viene derecho hacia la biblioteca','ドア の まえ で 、おと が とまる|Delante de la puerta, el ruido se para','こえ が いう 。「はな です」|La voz dice: «Es una flor»','はな は ノート を みる|La flor mira el cuaderno','こたえ は ひとつ だ \u2060が 、しつもん は ひとつ じゃない|La respuesta es una, pero la pregunta no es una sola','はな は すぐ ほか の しつもん を つくる|La flor arma enseguida otra pregunta',{k:'salva',o:['はな が きく 。「じゃあ 、ここ で 、なに が いちばん きれい ですか」|La flor pregunta: «Entonces, ¿qué es lo más bonito de aquí?»','はな が きく 。「じゃあ 、はる に 、なに が さきますか」|La flor pregunta: «Entonces, ¿qué florece en primavera?»']},'こえ が もういちど いう 。「はな です」|La voz dice una vez más: «Es una flor»','おと は ゆっくり とおく なる 。としょかん は また しずか だ|El ruido se aleja despacio. La biblioteca está tranquila otra vez'],
  qs:[
  {q:'¿Dónde se para el ruido?',r:['ドア の まえ で','まど の まえ で','はな の うしろ で'],l:1,si:'No golpea.'},
  {q:'¿De qué hay una sola?',r:['こたえ','しつもん','ノート'],l:4,si:'Por esa diferencia sigue viva.'},
  {q:'El ruido se aleja. ¿Cómo queda la biblioteca?',r:['また しずか だ','まだ しずか じゃない','とても くらい'],l:8,si:'Demasiado.'}]},
 {t:'Lo que perdió la voz',s:[['すむ'],,['なくす']],re:[
  {sal:['しつれい','です','\u2060が','どなた','です','か'],es:'Disculpe la pregunta, pero ¿quién es usted?',ini:['«しつれいですが» abre una pregunta delicada. «しつれい» es una falta de respeto: te disculpas antes de cometerla.']},
  {sal:['おくに','は','どんな','ところ','です','か'],es:'¿Qué clase de lugar es su país?',ini:['«どんな» va delante de un nombre: どんな ところ, qué clase de lugar. «おくに» es «su país», como «おなまえ».']},
  {v:'さく',s:'はな',con:'は',a:'いつ',ka:1,f:6,fr:4,es:'¿Cuándo florece la flor?, con cortesía'}],b:[
  {v:'すむ',s:'こえ',d:'じしょ',f:10,con:'は',te:1,ini:['Vivir en un lugar es algo que dura: すんで いる. El lugar lleva «に»: まちに すんで いる.'],dice:['La voz','Entre «vivo» y «vocal». Es angosto, pero hay buena conversación.'],es:'La voz vive en el diccionario',n:0},
  {v:'あける',s:'はな',o:'じしょ',con:'は',dice:['La flor','Permiso. ¿Se puede? Ya sé: «adelante». Me lo dijo ayer.'],es:'La flor abre el diccionario',n:0},
  {v:'なくす',s:'こえ',o:'しつもん',f:2,con:'は',fr:2,dice:['La voz','Primero una. Después otra. Un día quise saber dónde estaban y no supe cómo preguntarlo.'],es:'La voz perdió una pregunta',n:1},
  {v:'おしえる',s:'はな',o:'しつもん',d:'こえ',con:'は',dice:['La flor','Repita conmigo: ¿cómo está? No, no me diga cómo está. PREGÚNTEMELO.'],es:'La flor le enseña una pregunta a la voz',n:0},
  {v:'きく',s:'こえ',d:'はな',dice:['La voz','¿Lo hice bien? ¡Esa también era una! ¿Era una? ¡Otra!'],es:'La voz le pregunta a la flor',n:1}],
  pr:['あさ 、こえ が いう 。「じしょ の なか です」|A la mañana la voz dice: «Adentro del diccionario»','はな が きく 。「あのう 、しつれい です \u2060が 、どこ に すんでいますか」|La flor pregunta: «Este… disculpe, pero ¿dónde vive?»','はな は じしょ を あける 。「しつもん の ことば は どれ ですか」|La flor abre el diccionario: «¿Cuáles son las palabras para preguntar?»','こえ が いう 。「こたえ は あります \u2060が 、しつもん が ありません」|La voz dice: «Hay respuestas, pero no hay preguntas»','「むかし 、ぜんぶ なくしました」|«Hace mucho las perdí todas»','はな が いう 。「そう ですか 。じゃあ 、わたし が おしえます」|La flor dice: «¿Ah, sí? Entonces le enseño yo»','はな は 「いつ 、なぜ 、どんな」 という ことば を おしえる|La flor le enseña las palabras «cuándo, por qué, qué clase de»','こえ が はじめて きく 。「おくに は 、どんな くに ですか」|La voz pregunta por primera vez: «¿Cómo es su país?»','はな が こたえる 。「とおいです \u2060が 、きれいな ところ です」|La flor responde: «Está lejos, pero es un lugar bonito»','こえ が いう 。「どうも ありがとうございます」|La voz dice: «Muchísimas gracias»'],
  qs:[
  {q:'¿Dónde vive la voz?',r:['じしょ の なか に','ノート の なか に','まど の そば に'],l:0,si:'Entre dos palabras. Es angosto.'},
  {q:'¿Qué le falta a la voz?',r:['しつもん','こたえ','なまえ'],l:3,si:'Respuestas le sobran.'},
  {q:'¿Cómo es el país de la flor?',r:['きれいな ところ です','しずかな ところ です','あたたかい ところ です'],l:8,si:'No dijo si piensa volver.'}]},
 {t:'Sí',s:[['えいご'],,['はなし']],re:[
  {sal:['その','こたえ','は','ほんとう','です','か'],es:'¿Esa respuesta es verdad?'},
  {v:'すむ',s:'がくせい',con:'は',d:'ちかく',po:{ちかく:'だいがく'},f:10,te:1,es:'El estudiante vive cerca de la universidad'},
  {v:'なくす',s:'がくせい',con:'は',o:'ノート',po:{ノート:'かたかな'},f:2,fr:2,es:'El estudiante perdió el cuaderno de katakana'}],b:[
  {v:'おしえる',s:'はな',o:'えいご',d:'こえ',con:'は',dice:['La voz','¿Y esto cómo se dice? ¿Y esto? ¿Y esto? Qué lindo es no saber.'],es:'La flor le enseña inglés a la voz',n:0},
  {v:'わかる',s:'にほんご',dice:['La flor','Anoche soñé en japonés. No entendí el sueño, pero el japonés, perfecto.'],es:'Se entiende el japonés',n:0},
  {v:'ながい',s:'はなし',con:'は',dice:['Sensei','Una pregunta, una respuesta. En ese orden. Da gusto oírlas.'],es:'La charla es larga',n:1},
  {v:'こたえる',s:'こえ',f:11,con:'は',te:1,dice:['La voz','Yo ya no hago eso. Ahora pregunto. ¿Quién contestó?'],es:'La voz no está respondiendo',n:0},
  {v:'かく',s:'はな',o:'しつもん',f:1,con:'は',dice:['La flor','Tengo el lápiz en la mano. Y ahí se queda.'],es:'La flor no escribe la pregunta',n:1}],
  pr:['なつ だ 。はな は まだ さいている 。もう ながい ぶんしょう も よむ|Es verano. La flor todavía está en flor. Ya lee también textos largos','まいばん 、こえ が きく 。「これ は えいご で なん と いいますか」|Todas las noches la voz pregunta: «¿Cómo se dice esto en inglés?»','はな は すぐ こたえて 、かたかな で かく 。ふたり の はなし は いつも ながい|La flor responde enseguida y lo escribe en katakana. Las charlas de los dos siempre son largas','きょう の よる 、はな は さくぶん を かいている 。とても しずか だ|Esta noche, la flor está escribiendo una redacción. Está muy tranquilo','そのとき 、だれか が いう 。「はい」|En ese momento, alguien dice: «Sí»','はな が きく 。「あのう 、なん の こたえ ですか」|La flor pregunta: «Este… ¿a qué responde?»','こえ が いう 。「わたし は なにも \u2060いっていません」|La voz dice: «Yo no dije nada»','はな が きく 。「そう ですか 。ほんとう ですか」|La flor pregunta: «¿Ah, sí? ¿De verdad?»','くらい おく で 、だれか が もういちど いう 。「はい」|En el fondo oscuro, alguien dice una vez más: «Sí»','どんな しつもん かな|¿Qué pregunta será?'],
  qs:[
  {q:'¿Qué hace la voz todas las noches?',r:['はな に きく','はな に こたえる','しつもん を まつ'],l:1,si:'Aprendió rápido. Quizá demasiado.'},
  {q:'Alguien dice «sí» otra vez. ¿Dónde?',r:['くらい おく で','ドア の そと で','じしょ の なか で'],l:8,si:'Ahí no llega la lámpara.'},
  {q:'¿Qué dice la voz sobre ese «sí»?',r:['「なにも \u2060いっていません」','「わたし が いいました」','「はな が いいました」'],l:6,si:'Y la voz no miente.'}]}]};
