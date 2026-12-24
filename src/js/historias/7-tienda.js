// ================= Séptimo cuento: la tienda =================
CUENTOS.tienda={t:'La tienda que vendía de a uno',k:'みせ',muro:1,pasado:0,fila:2,tierra:'#BE8D52',kgc:'#40260F',apag:['#B9A48A','#A48D70'],una:'#CDBBA2',
 llega:['En la curva del camino hay una puerta con dientes. No corras. Es una tienda vieja, y las cosas muy viejas se despiertan.','El mostrador es la boca. Detrás de la cortina hay un ojo. Vende una sola cosa por día, y al fondo tiene algo que no vende.','Escribe 店. Imagina un techo con alguien adentro, esperando. Ocho trazos. No dejes nada olvidado aquí.'],
 trazos:['Un techo. Cruje.','Se movió la cortina. No hay viento.','Sacó la lengua. Tiene una manzana encima. Es para ti.',''],
 kg:()=>'店',
 fig:(f,m)=>{pone(f,'MISE',4,31,76,46);if(m>=5&&m<8)pone(f,'TSUKI',62,68,30,17);if(m>=8)pone(f,'CAT',66,30,30,14,4)},
 mini:()=>'MISE',
 pw:['みせ','これ','かばん','みっつ','ドア','はこ','りんご','みんな'],sk:['#E2C9A6','#C9D6F2','#F6C9E8','#FFE08A','#3F4A86','#BFD3C4','#F9BFA0','#A9D3C0'],
 ar:[[['MISE',8,8,84,80]],[['CAT',8,8,60,64],['F1',58,8,40,50]],[['Y1',4,8,54,66],['INU',52,8,46,54]],[['MISE',26,10,72,74],['F1',2,6,36,46]],[['TSUKI',50,42,46,50],['MISE',2,8,62,66]],[['MISE',14,8,72,74]],[['Y1',2,8,44,56],['INU',34,8,40,48],['F1',68,8,30,40]],[['MISE',22,12,76,78],['CAT',2,6,36,40]]],
 para:[['おきゃくさん','だけ','いくら','ひゃく','えん'],['なに','しらない','ほしい','おく'],['おかね','ください'],['ぜんぶ'],[],[],[],[]],
 ex:[{v:'かう',s:'ねこ',o:'りんご',a:'ふたつ',f:2},{v:'おもい',s:'かばん',con:'は',md:{かばん:{a:'この'}}},{v:'うる',s:'みせ',con:'は',o:'あれ',f:1},{v:'しめる',s:'みせ',o:'ドア',h:'しちじ'},{v:'わすれる',s:'いぬ',o:'さいふ',f:2}],
 base:['みせ'],
 fin:[
  {q:'¿Dónde se olvidaron todos sus cosas?',r:['この みせ に','でんしゃ に','あの えき に'],p:3,l:5,si:'Qué casualidad.'},
  {q:'Antes de vender todas las manzanas, ¿quién venía a la tienda?',r:['おきゃくさん が たくさん きた','だれも こなかった','おきゃくさん が ひとり だけ きた'],p:6,l:0,si:'Un día vendió todo. Ese fue el problema.'},
  {q:'¿Qué les pasa a todos la última noche?',r:['まだ かえりたくない','もう かえりたい','もう みせ に いない'],p:7,l:6,si:'La puerta está abierta. Se quedan igual.'},
  {jp:'あの みせ は 、この さいふ を うらない',r:['Aquella tienda no vende esta billetera','Esta tienda no vende aquella billetera','Aquella tienda vende esta billetera'],pi:'«あの» señala lo que está lejos de los dos. Y mira el final.',si:'Tampoco dice de quién es.'},
  {jp:'火 は たまご が ふたつ だけ ほしい',r:['El fuego quiere solo dos huevos','El fuego no quiere los dos huevos','Solo el fuego quiere dos huevos'],pi:'Mira qué palabra está justo delante de «だけ».',si:'Para empezar.'}],
 pts:[
 {t:'Hoy, una manzana',s:[,['りんご','うる','ひとつ'],,['かう']],re:[
  {v:'いる',s:'こども',d:'となり',po:{となり:'おじいさん'},es:'Al lado del abuelo hay un niño'},
  {v:'だ',s:'しゃしん',con:'は',nb:'いくら',f:6,ka:1,fr:4,es:'¿Cuánto cuesta la foto?, con cortesía',ini:['«いくら» es «cuánto cuesta». Va donde iría el precio.']},
  {sal:['いす','は','ひゃく','えん','だ'],es:'La silla cuesta cien yenes',ini:['El precio cierra la frase como un nombre: ひゃく えん だ. «えん» es el yen, la moneda de Japón.']}],b:[
  {v:'ある',s:'みせ',dice:['La tienda','«ある». De acuerdo: soy un lugar. Un lugar que te está mirando.'],es:'Hay una tienda',n:0},
  {v:'うる',s:'みせ',o:'りんご',a:'ひとつ',ini:['Para contar cosas: ひとつ, una.','Va sin pegamento, justo antes de la acción: りんごを ひとつ うる, vende una manzana.'],dice:['La tienda','Una. Hoy vendo una. Está sobre la lengua. Tómala con cuidado.'],es:'La tienda vende una manzana',n:0},
  {v:'くる',s:'おきゃくさん',d:'みせ',es:'Un cliente viene a la tienda',dice:['Neko','¿Tienen pescado? …¿Y por qué me mira la cortina?'],n:1},
  {v:'かう',s:'いぬ',o:'りんご',dice:['Inu, el perro','¡La compré! ¡La última! …¿Cómo que también era la primera?'],es:'El perro compra la manzana',n:0},
  {sal:['みせ','は','いぬ','だけ','を','みる'],es:'La tienda mira solo al perro',dice:['Sensei','Lo mira irse por debajo de la cortina. Lo mira hasta que dobla. Y un rato más.'],n:1,ini:['«だけ» es «solo, nada más». Va detrás de lo que limita: いぬ だけ, solo el perro.']}],
  pr:['みち の そば に 、ふるい みせ が ある|Al lado del camino hay una tienda vieja','りんご が ひとつ だけ ある|Hay solo una manzana','おきゃくさん が くる 。いぬ と ねこ だ|Vienen clientes. Son el perro y el gato','いぬ が きく 。「いくら？」|El perro pregunta: «¿Cuánto cuesta?»','みせ が いう 。「ひゃく えん」|La tienda dice: «Cien yenes»','いぬ は りんご を かう|El perro compra la manzana','みせ は 、もう なにも うらない|La tienda ya no vende nada','ねこ が きく 。「どうして ひとつ だけ？」|El gato pregunta: «¿Por qué solo una?»','みせ は なにも いわない|La tienda no dice nada'],
  qs:[
  {q:'¿Cuántas manzanas hay?',r:['ひとつ だけ ある','たくさん ある','もう ない'],l:1,si:'Está sobre la lengua.'},
  {q:'¿Quién compra la manzana?',r:['いぬ が かう','ねこ が かう','木 が かう'],l:5,si:'Al gato no le quedó ninguna.'},
  {q:'El gato pregunta por qué solo una. ¿Qué dice la tienda?',r:['なにも いわない','「もう ない」','「ひゃく えん」'],l:8,si:'La cortina se movió un poco.'}]},
 {t:'Aquello',s:[['これ','それ','あれ']],re:[
  {v:'かう',s:'おきゃくさん',con:'は',o:'なに',f:6,ka:1,fr:4,es:'¿Qué compra el cliente?, con cortesía',ini:['«なに» es «qué». Va donde iría la respuesta.']},
  {sal:['りんご','も','ひゃく','えん','だ'],es:'La manzana también cuesta cien yenes'},
  {sal:['わたし','は','なにも','しらない'],es:'Yo no sé nada',ini:['«しらない» es «no sé». Dicho a secas, suena cortante.']}],b:[
  {v:'ふるい',s:'これ',con:'は',ini:['Tres palabras para señalar. «これ» es esto, lo que está cerca de mí. «それ» es eso, lo que está cerca de ti.','«あれ» es aquello, lo que está lejos de los dos. No hace falta saber qué es la cosa.'],dice:['La tienda','Eso es el mostrador. No metas los dedos. Hoy no comió.'],es:'Esto es viejo',n:0},
  {v:'たかい',s:'それ',con:'は',ini:['«たかい» también es caro: alto, de precio.'],dice:['La tienda','Más que esto. Menos que aquello.'],es:'Eso es caro',n:0},
  {v:'みる',s:'ねこ',o:'おく',po:{おく:'みせ'},es:'El gato mira el fondo de la tienda',dice:['Neko','Aquello. Allá, en el fondo. …Se movió.'],n:1},
  {v:'ほしい',s:'あれ',es:'Quiero aquello',dice:['Neko','¿Cuánto cuesta? —No. —¿Cuánto cuesta el «no»?'],n:0,ini:['«ほしい» es querer una cosa. Lo que quieres lleva «が». Para querer hacer algo, sigue siendo たい.']},
  {v:'うる',s:'みせ',o:'あれ',f:1,con:'は',dice:['La tienda','Aquello no se vende. Aquello no se toca. Aquello no está.'],es:'La tienda no vende aquello',n:1}],
  pr:['きょう 、おきゃくさん は ねこ だけ だ|Hoy el único cliente es el gato','ねこ が きく 。「これ は なに？」|El gato pregunta: «¿Qué es esto?»','みせ が いう 。「それ は りんご」|La tienda dice: «Eso es una manzana»','みせ の おく は くらい|El fondo de la tienda está oscuro','ねこ が きく 。「あれ は なに？」|El gato pregunta: «¿Qué es aquello?»','みせ が いう 。「しらない」|La tienda dice: «No sé»','ねこ は あれ が ほしい|El gato quiere aquello','ねこ が きく 。「いくら？」|El gato pregunta: «¿Cuánto cuesta?»','みせ が いう 。「あれ は うらない」|La tienda dice: «Aquello no lo vendo»','みせ の め が 、ねこ を みている|El ojo de la tienda está mirando al gato'],
  qs:[
  {q:'¿Cómo es el fondo de la tienda?',r:['くらい','あかるい','ちいさい'],l:3,si:'Algo respira ahí.'},
  {q:'¿Qué quiere el gato?',r:['あれ が ほしい','りんご が ほしい','さかな が ほしい'],l:6,si:'Nadie le dijo qué es.'},
  {q:'¿Qué hace el ojo de la tienda?',r:['ねこ を みている','りんご を みている','みち を みている'],l:9,si:'Sin parpadear.'}]},
 {t:'Ayer estaba',s:[['この','その','あの'],['かばん','おもい']],re:[
  {v:'ある',s:'それ',con:'は',d:'おく',po:{おく:'いえ'},es:'Eso está en el fondo de la casa'},
  {sal:['りんご','を','ひとつ','ください'],es:'Deme una manzana, por favor',ini:['Para pedir una cosa: la cosa con «を», cuántas, y «ください».']},
  {sal:['これ','は','だれ','の','コップ','かな'],es:'¿De quién será este vaso?',ini:['Detrás de un nombre, «かな» va sin «の»: コップ かな, ¿será un vaso?']}],b:[
  {v:'あかい',s:'りんご',con:'は',md:{りんご:{a:'この'}},ini:['Si dices qué cosa es, cambia la palabra y se pega delante: このりんご, esta manzana.','その es ese o esa; あの, aquel o aquella. Nunca van solas y no llevan pegamento.'],dice:['La tienda','Roja, sí. Se pone así cuando la miran mucho.'],es:'Esta manzana es roja',n:0},
  {v:'おもい',s:'かばん',con:'は',md:{かばん:{a:'その'}},dice:['La tienda','Está vacío. —Pesa. —Está vacío.'],es:'Ese bolso es pesado',n:0},
  {k:'bolso',op:[{v:'かう',s:'木',o:'かばん',md:{かばん:{a:'この'}},dice:['Ki','Para las hojas. Se me caen todas juntas y no sé dónde ponerlas. …¿Alguien me tocó una rama?'],es:'El árbol compra este bolso'},{v:'かう',s:'火',o:'かばん',md:{かばん:{a:'この'}},dice:['Hi','¡ME ENCANTA! ¡¿CÓMO QUE SE QUEMA?! …¿Y quién me está soplando la nuca?'],es:'El fuego compra este bolso'}],n:0},
  {v:'うる',s:'みせ',o:'かばん',f:2,fr:2,dice:['La tienda','Uno. Listo. Vuelvan con cuidado. Y fíjense bien qué llevan. Y qué no.'],es:'La tienda vendió un bolso',n:0},
  {v:'ある',s:'おかね',po:{おかね:'いぬ'},f:1,es:'No está el dinero del perro',dice:['Inu, el perro','¿Nadie vio mi billetera? Ayer la tenía. Ayer. Aquí.'],n:1}],
  pr:['きょう は かばん が ひとつ だけ ある|Hoy hay solo un bolso',{k:'bolso',o:['木 は その かばん が ほしい|El árbol quiere ese bolso','火 は その かばん が ほしい|El fuego quiere ese bolso']},{k:'bolso',o:['木 が いう 。「この かばん を ください 。いくら ですか」|El árbol dice: «Este bolso, por favor. ¿Cuánto cuesta?»','火 が いう 。「この かばん を ください 。いくら ですか」|El fuego dice: «Este bolso, por favor. ¿Cuánto cuesta?»']},'みせ が いう 。「ひゃく えん」|La tienda dice: «Cien yenes»','そのとき 、いぬ が くる|En ese momento viene el perro','いぬ が いう 。「おかね が ない 。きのう は あった」|El perro dice: «No está el dinero. Ayer estaba»','みせ が いう 。「しらない」|La tienda dice: «No sé»','みせ の おく で 、おと が する|En el fondo de la tienda se oye un ruido','あれ は なに かな|¿Qué será aquello?'],
  qs:[
  {q:'¿Qué le falta al perro?',r:['おかね が ない','かばん が ない','りんご が ない'],l:5,si:'Ayer sí estaba.'},
  {q:'¿Qué le contesta la tienda al perro?',r:['「しらない」','「きのう は あった」','「ひゃく えん」'],l:6,si:'Lo dijo muy rápido.'},
  {q:'¿Dónde se oye el ruido?',r:['みせ の おく で','みせ の まえ で','みせ の そと で'],l:7,si:'Algo pesado se acomodó.'}]},
 {t:'Faltan tres cosas',s:[['ふたつ','みっつ'],,['さいふ','わすれる','はこ']],re:[
  {v:'ある',s:'おかね',d:'かばん',md:{かばん:{a:'この'}},es:'En este bolso hay dinero'},
  {sal:['ねこ','だけ','が','あの','さかな','を','たべる'],es:'Solo el gato come aquel pescado'},
  {v:'まつ',s:'おきゃくさん',p:'そと',a:'いま',f:10,te:1,es:'Un cliente está esperando afuera ahora'}],b:[
  {v:'かう',s:'ねこ',o:'たまご',a:'ふたつ',f:4,con:'は',fr:3,ini:['La cuenta sigue: ひとつ, una; ふたつ, dos; みっつ, tres.','Van en el mismo lugar: たまごを ふたつ かう, compra dos huevos.'],dice:['Neko','Dos. Uno para comer, y otro para mirar qué hacen cuando no miro.'],es:'El gato quiere comprar dos huevos',n:0},
  {v:'かう',s:'火',o:'たまご',a:'みっつ',f:4,con:'は',fr:3,es:'El fuego quiere comprar tres huevos',dice:['La tienda','Tres, no. Hay uno. Por los otros van a tener que volver mañana. Van a tener que volver.'],n:0},
  {v:'わすれる',s:'いぬ',o:'さいふ',f:2,fr:2,dice:['Inu, el perro','La dejé aquí. O en el tren. O en otro perro. …No. Aquí.'],es:'El perro se olvidó la billetera',n:1},
  {v:'わすれる',s:'ゆき',o:'コップ',f:2,fr:2,dice:['Yuki','Qué descuido el mío. Siempre me olvido algo en esta tienda. Solo en esta tienda.'],es:'La nieve se olvidó el vaso',n:0},
  {v:'おもい',s:'はこ',con:'は',md:{はこ:{a:'あの'}},dice:['La tienda','Está vacía. …¿Por qué todos me preguntan lo mismo? Está vacía.'],es:'Aquella caja es pesada',n:1}],
  pr:['ねこ が いう 。「たまご を ふたつ ください」|El gato dice: «Dos huevos, por favor»','火 が いう 。「みっつ ください」|El fuego dice: «Tres, por favor»','みせ が いう 。「ひとつ だけ 。ひゃく えん」|La tienda dice: «Solo uno. Cien yenes»','いぬ の さいふ が ない|No está la billetera del perro','ゆき の コップ も 、火 の てがみ も ない|Tampoco están el vaso de la nieve ni la carta del fuego','みんな は それ を この みせ に わすれた|Todos se olvidaron eso en esta tienda','みせ の おく に 、おおきい はこ が ある|En el fondo de la tienda hay una caja grande','その はこ は まいにち すこし おもく なる|Esa caja se vuelve un poco más pesada cada día','ねこ が きく 。「なか は なに？」|El gato pregunta: «¿Qué hay adentro?»','みせ が いう 。「しらない」|La tienda dice: «No sé»'],
  qs:[
  {q:'¿Qué cosa del perro no está?',r:['さいふ が ない','コップ が ない','てがみ が ない'],l:3,si:'Ya faltan tres cosas.'},
  {q:'¿Qué hay en el fondo de la tienda?',r:['おおきい はこ が ある','ちいさい はこ が ある','おおきい かばん が ある'],l:6,si:'Cerrada, por ahora.'},
  {q:'¿Qué le pasa a la caja cada día?',r:['すこし おもく なる','すこし おおきく なる','すこし ちいさく なる'],l:7,si:'Nadie la ve comer.'}]},
 {t:'Lo que vio la luna',s:[['ドア','しめる'],,,['いれる']],re:[
  {v:'わすれる',s:'いもうと',o:'かばん',a:'ふたつ',f:2,fr:2,es:'Mi hermanita se olvidó dos bolsos'},
  {v:'ほしい',s:'りんご',con:'は',md:{りんご:{a:'この'}},f:1,es:'No quiero esta manzana'},
  {sal:['どうして','あの','はこ','は','おもい','のかな'],es:'¿Por qué será pesada aquella caja?'}],b:[
  {v:'しめる',s:'みせ',o:'ドア',h:'しちじ',dice:['La tienda','Por hoy, cerramos. ¿Se fueron todos? ¿Seguro?'],es:'La tienda cierra la puerta a las siete',n:0},
  {v:'みる',s:'つき',o:'みせ',f:10,te:1,dice:['Tsuki, la luna','Hay una rendija en la cortina. Yo no quería mirar. Yo no puedo no mirar.'],es:'La luna está mirando la tienda',n:0},
  {v:'あける',s:'みせ',o:'はこ',md:{はこ:{a:'あの'}},dice:['Tsuki, la luna','La abrió con los dientes. Muy despacio. Como para no despertarla.'],es:'La tienda abre aquella caja',n:1},
  {v:'いれる',s:'みせ',d:'はこ',a:'ぜんぶ',es:'La tienda mete todo en la caja',dice:['Sensei','Ah. …Era ella. Yo tampoco entiendo para qué.'],n:0},
  {v:'うる',s:'みせ',o:'さいふ',f:1,con:'は',dice:['Tsuki, la luna','No la vende. No la gasta. La mira. Toda la noche la mira.'],es:'La tienda no vende la billetera',n:1}],
  pr:['しちじ に 、みせ は ドア を しめる|A las siete, la tienda cierra la puerta','でも 、つき が まど から みせ を みている|Pero la luna está mirando la tienda desde la ventana','みせ は おく の はこ を あける|La tienda abre la caja del fondo','そして 、いぬ の さいふ を いれる|Y mete la billetera del perro','みせ が いう 。「これ は ゆき の コップ 。これ は 火 の てがみ」|La tienda dice: «Esto es el vaso de la nieve. Esto es la carta del fuego»','はこ の なか に 、ひとつ 、ふたつ 、みっつ ある|Adentro de la caja hay una, dos, tres cosas','さいふ に おかね が ある|En la billetera hay dinero','でも 、みせ は おかね が ほしくない|Pero la tienda no quiere el dinero','どうして ぜんぶ はこ に いれる のかな|¿Por qué meterá todo en la caja?'],
  qs:[
  {q:'¿Desde dónde mira la luna?',r:['まど から','ドア から','みせ の おく から'],l:1,si:'La luna no sabe no mirar.'},
  {q:'¿Qué mete la tienda en la caja esa noche?',r:['いぬ の さいふ','いぬ の りんご','ねこ の たまご'],l:3,si:'Con muchísimo cuidado.'},
  {q:'En la billetera hay dinero. ¿Y la tienda?',r:['おかね が ほしくない','おかね が ほしい','おかね を わすれた'],l:7,si:'Entonces, ¿qué quiere?'}]},
 {t:'No se vayan',re:[
  {v:'いれる',s:'はは',o:'たまご',d:'はこ',a:'みっつ',es:'Mi mamá mete tres huevos en la caja'},
  {v:'ある',s:'ドア',con:'は',d:'どこ',f:6,ka:1,fr:4,es:'¿Dónde está la puerta?, con cortesía',ini:['«どこ» es «dónde». Lleva «に», como cualquier lugar.']},
  {v:'すき',s:'いえ',po:{いえ:'じぶん'},es:'Me gusta mi propia casa'}],b:[
  {v:'くる',s:'いぬ',d:'みせ',a:'まいにち',dice:['Inu, el perro','Vengo a buscar la billetera. Como ayer. Como antes de ayer. Ya me sé el camino.'],es:'Todos los días el perro viene a la tienda',n:0},
  {k:'ultima',op:[{v:'かう',s:'いぬ',o:'りんご',md:{りんご:{a:'その'}},dice:['Inu, el perro','Me la fían. Dicen que siempre vuelvo. …¿Quién dice?'],es:'El perro compra esa manzana'},{v:'かう',s:'ゆき',o:'りんご',md:{りんご:{a:'その'}},dice:['Yuki','Disculpe, ¿me la envuelve? …Disculpe. ¿Me suelta la mano?'],es:'La nieve compra esa manzana'}],n:0},
  {v:'かう',s:'ねこ',o:'りんご',f:1,con:'は',dice:['Neko','Hoy no compro. Hoy voy al fondo.'],es:'El gato no compra la manzana',n:1},
  {v:'あける',s:'ねこ',o:'はこ',f:2,md:{はこ:{a:'あの'}},fr:2,dice:['Neko','…Perro. Ven. Ven a ver esto. Despacio.'],es:'El gato abrió aquella caja',n:0},
  {v:'しめる',s:'みせ',o:'ドア',f:2,fr:2,dice:['La tienda','No se vayan.'],es:'La tienda cerró la puerta',n:1}],
  pr:['まいにち 、いぬ は みせ に くる|Todos los días el perro viene a la tienda','いぬ が きく 。「さいふ は どこ？」|El perro pregunta: «¿Dónde está la billetera?»','みせ が いう 。「しらない」|La tienda dice: «No sé»',{k:'ultima',o:['いぬ は りんご を ひとつ かう|El perro compra una manzana','ゆき は りんご を ひとつ かう|La nieve compra una manzana']},'ねこ は りんご が ほしくない 。おく に いく|El gato no quiere la manzana. Va al fondo','そして 、あの はこ を あける|Y abre aquella caja','ねこ が いう 。「みっつ ぜんぶ ここ に ある」|El gato dice: «Las tres cosas están aquí»','そのとき 、みせ が ドア を しめる|En ese momento, la tienda cierra la puerta','みんな は まだ みせ の なか に いる|Todos están todavía adentro de la tienda','みせ が いう 。「まって」|La tienda dice: «Esperen»'],
  qs:[
  {q:'¿Adónde va el gato?',r:['みせ の おく に','みせ の そと に','みせ の まえ に'],l:4,si:'Hoy no vino por manzanas.'},
  {q:'¿Qué hace la tienda cuando el gato abre la caja?',r:['ドア を しめる','はこ を しめる','まど を しめる'],l:7,si:'Los dientes encajan muy bien.'},
  {q:'¿Qué dice la tienda al final?',r:['「まって」','「しらない」','「ひゃく えん」'],l:9,si:'Nunca había pedido nada.'}]},
 {t:'El truco',s:[,['だれも'],['かえす']],re:[
  {v:'たべる',s:'ねこ',con:'は',o:'さかな',a:'ぜんぶ',f:2,fr:2,es:'El gato se comió todo el pescado'},
  {sal:['ごめん','もう','する'],f:1,es:'Perdón. No lo hago más'},
  {sal:['りんご','を','ありがとう'],es:'Gracias por la manzana',ini:['Lo que agradeces lleva «を», y la frase puede acabar en «ありがとう».']}],b:[
  {v:'かう',s:'おきゃくさん',o:'りんご',a:'むかし',f:2,fr:2,es:'Hace mucho tiempo, los clientes compraron manzanas',dice:['La tienda','Fue un día de fiesta. Se llevaron las manzanas, las cajas, los clavos. Yo estaba feliz.'],n:0},
  {v:'くる',s:'だれも',f:3,fr:2,dice:['La tienda','Al otro día no tenía nada para vender. Abrí de todos modos. Ese día, nadie. Al otro, tampoco. Conté veinte años de otros.'],es:'No vino nadie',n:0,ini:['Si no pasó, ない se vuelve なかった: こない, no viene; こなかった, no vino.']},
  {v:'かえす',s:'みせ',o:'さいふ',d:'いぬ',ini:['«かえす» es devolver una cosa. «かえる», volver uno mismo.'],dice:['La tienda','No falta nada. La contaba todas las noches. Si algo tuyo estaba aquí, tú volvías.'],es:'La tienda le devuelve la billetera al perro',n:1},
  {v:'つくる',s:'火',o:'ごはん',p:'みせ',dice:['Hi','¡NOS HUBIERAS DICHO! ¡ABRE ESA BOCA! ¡ES PARA QUE COMAS TÚ!'],es:'El fuego prepara la comida en la tienda',n:0},
  {v:'しめる',s:'みせ',o:'ドア',f:1,con:'は',dice:['La tienda','Son más de las siete. Nunca estuve abierta a esta hora. Se ve la luna. …Ah. Hola.'],es:'La tienda no cierra la puerta',n:1}],
  pr:['みせ が いう 。「むかし 、おきゃくさん が たくさん きた」|La tienda dice: «Hace mucho tiempo vinieron muchos clientes»','「りんご を ぜんぶ うった 。それから 、だれも こなかった」|«Vendí todas las manzanas. Después no vino nadie»','みせ は いつも ひとり だった|La tienda estaba siempre sola','いぬ は さいふ を わすれた 。だから 、また きた|El perro se olvidó la billetera. Por eso vino otra vez','ゆき も 火 も 、また きた|La nieve y el fuego también vinieron otra vez','みせ が いう 。「ごめん 。これ を かえす」|La tienda dice: «Perdón. Les devuelvo esto»','みせ は みっつ ぜんぶ かえす 。おかね も ある|La tienda devuelve las tres cosas. También está el dinero','いぬ が いう 。「ありがとう 、また あした くる」|El perro dice: «Gracias, mañana vengo otra vez»','みせ は 、もう なにも はこ に いれない|La tienda ya no mete nada en la caja','ドア も しめない|Tampoco cierra la puerta'],
  qs:[
  {q:'¿Cómo estaba siempre la tienda?',r:['ひとり だった','とても くらかった','とても ちいさかった'],l:2,si:'Veinte años con la puerta abierta.'},
  {q:'¿Cuánto devuelve la tienda?',r:['みっつ ぜんぶ かえす','ひとつ だけ かえす','ふたつ だけ かえす'],l:6,si:'La caja pesa casi lo mismo.'},
  {q:'¿Cuándo viene otra vez el perro?',r:['あした くる','まいばん くる','もう こない'],l:7,si:'Esta vez, sin olvidarse nada.'}]},
 {t:'Una más',s:[,,['なにも']],re:[
  {v:'かえす',s:'木',con:'は',o:'おかね',d:'ゆき',f:2,fr:2,es:'El árbol le devolvió el dinero a la nieve'},
  {v:'かう',s:'いぬ',con:'は',o:'たまご',a:'もうひとつ',f:4,fr:3,es:'El perro quiere comprar un huevo más'},
  {sal:['コップ','は','ひとつ','ひゃく','えん','だ'],es:'Los vasos cuestan cien yenes cada uno',ini:['Delante de un precio, «ひとつ» es «cada uno».']}],b:[
  {v:'かう',s:'ねこ',o:'りんご',a:'ひとつ',f:2,fr:2,dice:['Neko','No como manzanas. Es para tener una.'],es:'El gato compró una manzana',n:0},
  {v:'わらう',s:'みせ',f:10,te:1,dice:['Sensei','Se oyó desde la estación. Tiene dientes hasta para reírse.'],es:'La tienda se está riendo',n:0},
  {v:'わすれる',s:'いぬ',o:'なにも',f:1,con:'は',dice:['Inu, el perro','Billetera, sí. Cola, sí. …La cola dice que también me contó a mí.'],es:'El perro no se olvida nada',n:1},
  {k:'fin',op:[{v:'うる',s:'みせ',o:'りんご',a:'みっつ',dice:['La tienda','Tres. Hoy, tres. Mañana no me queda nada. Mañana vienen igual.'],es:'La tienda vende tres manzanas'},{v:'うる',s:'みせ',o:'りんご',a:'ひとつ',dice:['La tienda','Una por día. Antes era un truco. Ahora es para que la charla dure.'],es:'La tienda vende una manzana'}],n:0},
  {v:'おもい',s:'はこ',con:'は',md:{はこ:{a:'あの'}},dice:['La tienda','Sí. Todavía pesa. …No, de ustedes ya no queda nada. De ustedes, no.'],es:'Aquella caja es pesada',n:1}],
  pr:['まいにち 、おきゃくさん が たくさん くる|Todos los días vienen muchos clientes',{k:'fin',o:['みせ は りんご を みっつ うる|La tienda vende tres manzanas','みせ は りんご を ひとつ だけ うる|La tienda vende solo una manzana']},'ねこ が いう 。「りんご を ふたつ ください 。いくら？」|El gato dice: «Dos manzanas, por favor. ¿Cuánto cuesta?»','みせ が いう 。「ひとつ ひゃく えん」|La tienda dice: «Cien yenes cada una»','もう 、だれも なにも わすれない|Ya nadie se olvida nada','みせ は ぜんぶ かえした|La tienda devolvió todo','よる 、みんな は まだ かえりたくない|De noche, nadie quiere irse todavía','でも 、あの はこ は まだ おもい|Pero aquella caja todavía es pesada','なか に 、もうひとつ ある|Adentro hay una cosa más','それ は だれ の かな|¿De quién será eso?'],
  qs:[
  {q:'¿Cuánto cuesta cada manzana?',r:['ひとつ ひゃく えん','ふたつ ひゃく えん','みっつ ひゃく えん'],l:3,si:'El precio nunca cambió.'},
  {q:'¿Cómo está aquella caja?',r:['まだ おもい','もう おもくない','もう ない'],l:7,si:'Y eso que devolvió todo.'},
  {q:'¿Qué hay adentro de la caja?',r:['もうひとつ ある','なにも ない','おかね が ある'],l:8,si:'Nadie vino a buscarla.'}]}]};
