// ================= Decimocuarto cuento: ¿Qué tiempo hace abajo? =================
// Lo cuenta Sensei. La familia ya vive en el lugar que la televisión llama «abajo», y no lo sabe: la calle, la puerta y la ventana de la pantalla son las suyas. Nadie lo dice nunca: ni la lectura, ni Sensei, ni las preguntas. La mujer de la televisión nunca miente.
// El texto en español está aprobado por el dueño: no se le suman escenas ni explicaciones. El borrador, en docs/cuentos/14-tiempo-borrador.md
CUENTOS.tiempo={t:'¿Qué tiempo hace abajo?',k:'てんき',muro:1,fx:1,tierra:'#8A5A4A',kgc:'#2A1512',apag:['#B58A78','#9A7060'],una:'#D8B8A8',
 llega:['Es de noche. En la televisión hablan del tiempo.','Se escribe 天気, el tiempo que hace. Escríbelo.'],
 trazos:['El cielo, arriba de todo.','Otro cielo, un poco más abajo.','Alguien cae hacia un lado.','Y hacia el otro.','Sale un poco de vapor.','Una raya.','Otra.','Y la que da la vuelta.','Un copo que baja.','Otro, que lo cruza. Ya está.'],
 kg:()=>'天',
 fig:f=>{pone(f,'RIBINGU',8,42,84,44);pone(f,'JII',2,19,54,44);pone(f,'TEREBI',57,21,38,34)},
 mini:()=>'TEREBI',
 pw:['てんき','かわ','みち','コート','おじさん','ゆき','まど','テレビ'],sk:['#F2B8A0','#C98A9A','#F6D08A','#A9C6DA','#8E7FB0','#E8957F','#F9CFA0','#BFD8C8'],
 ar:[[['TEREBI',10,10,80,80]],[['KAWA',8,14,84,74]],[['IE',8,8,84,82]],[['KOTO',12,8,76,82]],[['OJI',12,8,76,84]],[['YUKI',8,8,84,82]],[['MADO',10,10,80,80]],[['TENKI',10,8,80,84]]],
 para:[[],[],[],[],[],[],[]],
 ex:[{v:'さむい',s:'リビング',con:'は',f:8,es:'La sala estaba fría, con cortesía'},{sal:['まち','は','やま','より','\u2060あつい'],f:6,es:'En la ciudad hace más calor que en la montaña, con cortesía'},{v:'なる',cu:'くらい',s:'そと',f:8,es:'Afuera se puso oscuro, con cortesía'}],
 base:['てんき'],
 fin:[
  {q:'¿Cómo está el té de ayer?',r:['まだ あつい です','つめたい です','おいしい です'],p:1,l:5,si:'Desde ayer.'},
  {q:'¿Qué trae el tío, y de qué color es?',r:['くろい パン','あかい りんご','しろい たまご'],p:5,l:3,si:'Así lo trajo.'},
  {q:'Al final, ¿qué hace la ventana de la televisión?',r:['しまります','あきます'],p:6,l:6,si:'Sin ruido.'},
  {jp:'きのう は きょう より さむかった です',r:['Ayer hizo más frío que hoy','Hoy hace más frío que ayer','Ayer no hizo frío'],pi:'«より» va detrás de lo que pierde la comparación: きょうより, que hoy.',si:'Hoy, un poco menos.'},
  {jp:'いもうと は かぞく で いちばん せ が ひくい です',r:['La hermana menor es la más baja de la familia','La hermana menor es más alta que la familia','La hermana menor no es baja'],pi:'«いちばん» es «lo más». «せが ひくい», bajo de estatura.',si:'Por ahora.'}],
 pts:[
 {t:'La sala',nota:'«した», sola, es «abajo».',
  s:[['テレビ','リビング'],['おじいさん'],['おじさん']],re:[
  {v:'しまる',s:'げんかん',f:12,te:1,es:'La entrada está cerrada, con cortesía'}],b:[
  {v:'みる',s:'おんなのこ',o:'テレビ',p:'リビング',con:'は',f:12,te:1,es:'La niña está mirando la televisión en la sala, con cortesía',n:0},
  {v:'おきる',s:'おじいさん',h:'しちじ',con:'は',f:6,es:'El abuelo se despierta a las siete, con cortesía',n:0},
  {v:'する',s:'おじさん',o:'はなし',po:{はなし:'てんき'},con:'は',f:6,es:'El tío habla del tiempo, con cortesía',n:0},
  {sal:['きのう','は','さむい'],f:8,es:'Ayer hizo frío, con cortesía',n:0,ini:['Para decir cómo estuvo algo, cambia la cualidad y no el «です»: さむいです, hace frío; さむかったです, hizo frío.','Toca la terminación: está en la fila «Cortés, pasado».']},
  {v:'せまい',s:'びょうしつ',con:'は',f:8,es:'La habitación del hospital era angosta, con cortesía',n:0},
  {sal:['きょう','は','きのう','より','さむい'],f:6,es:'Hoy hace más frío que ayer, con cortesía',n:0,ini:['Para comparar, «より» es «que»: きのうより, que ayer. La cualidad no cambia: no hace falta decir «más».']},
  {sal:['まち','は','やま','より','\u2060あつい'],f:6,es:'En la ciudad hace más calor que en la montaña, con cortesía',n:0},
  {sal:['ゆき','です','か'],es:'¿Nieve?',n:0},
  {sal:['ふゆ','の','よる','です'],es:'Es una noche de invierno',n:0}],
  pr:['ふゆ の よる です|Es una noche de invierno','おじいさん と おじさん と おんなのこ が リビング で テレビ を みています|El abuelo, el tío y la niña están mirando la televisión en la sala','まど は しまっています|La ventana está cerrada','おんなのひと が てんき の はなし を します|Una mujer habla del tiempo','—まち は きのう さむかった です 。きょう は きのう より さむい です|En la ciudad, ayer hizo frío. Hoy hace más frío que ayer','_した は ゆき が ふりました 。とても \u2060あつかった です|Abajo nevó. Hizo mucho calor','おじさん は いいます|El tío dice','—ゆき です か 。\u2060あつかった です か|¿Nieve? ¿Y calor?','おじいさん は わらいます|El abuelo se ríe'],
  qs:[
  {q:'¿Cómo está la ventana?',r:['しまっています','とても おおきい です'],l:2,si:'Bien cerrada.'},
  {q:'¿Cómo está hoy la ciudad?',r:['きのう より さむい です','きのう より \u2060あつい です'],l:4,si:'Eso dijo ella.'},
  {q:'¿Qué pasó abajo?',r:['ゆき が ふりました','あめ が ふりました'],l:5,si:'Con ese calor.'}]},
 {t:'El río',
  s:[['じゅうにがつ','とおか'],,['くもり'],['かわ'],['あつい']],re:[
  {sal:['タクシー','は','バス','より','ちいさい'],f:6,es:'El taxi es más pequeño que el autobús, con cortesía'}],b:[
  {sal:['じゅうにがつ','とおか','です'],es:'Es 10 de diciembre',n:0,ini:['La fecha va al revés que en español: primero el mes, después el día. Los días del 1 al 10 y el 20 tienen nombre propio.']},
  {v:'かう',o:'コート',h:'じゅうにがつ',sin:1,f:6,es:'En diciembre compro un abrigo, con cortesía',n:0},
  {sal:['きょう','は','くもり','です'],es:'Hoy está nublado',n:0},
  {v:'ある',s:'かわ',d:'まち',f:6,es:'En la ciudad hay un río, con cortesía',n:0},
  {v:'あつい',s:'おちゃ',a:'まだ',con:'は',f:6,es:'El té todavía está caliente, con cortesía',n:0,ini:['Suena igual que «hace calor», pero se escribe distinto: 熱い es lo que quema al tocarlo.']},
  {sal:['きのう','は','さむい'],f:9,es:'Ayer no hizo frío, con cortesía',n:0,ini:['Con «no» cambia igual, en la cualidad: さむくないです, さむくなかったです, no hizo frío.']},
  {v:'おいしい',s:'くすり',con:'は',f:9,es:'La medicina no estaba rica, con cortesía',n:0},
  {sal:['こうばん','は','ぎんこう','より','ちかい'],f:6,es:'La comisaría está más cerca que el banco, con cortesía',n:0}],
  pr:['じゅうにがつ とおか です|Es 10 de diciembre','—した は くもり です|Abajo está nublado','テレビ の なか に かわ が あります 。かわ は とても あかい です|En la televisión hay un río. El río está muy rojo','—おじいさん 、した は どこ です か|Abuelo, ¿dónde es abajo?','—とおい です|Lejos','おじいさん は きのう の おちゃ を のみます 。おちゃ は まだ あつい です|El abuelo bebe el té de ayer. El té todavía está caliente'],
  qs:[
  {q:'¿Cómo es el río?',r:['あかい です','あおい です','くろい です'],l:2,si:'De orilla a orilla.'},
  {q:'¿Dónde es abajo, según el abuelo?',r:['とおい です','ちかい です'],l:4,si:'Ni levantó la vista.'},
  {q:'¿Qué toma el abuelo?',r:['きのう の おちゃ','きょう の おちゃ'],l:5,si:'Toma despacio.'}]},
 {t:'La casa',
  s:[['はつか'],['いちばん'],['ふるい'],['あの'],['ことし']],re:[
  {v:'せまい',s:'はし',con:'は',f:9,es:'El puente no era angosto, con cortesía'}],b:[
  {sal:['じゅうにがつ','はつか','です'],es:'Es 20 de diciembre',n:0},
  {sal:['おじいさん','は','いちばん','やさしい'],f:6,es:'El abuelo es el más amable, con cortesía',n:0,ini:['«いちばん» es «lo más»: delante de una cualidad, nadie la tiene más.']},
  {v:'ふるい',s:'でんわ',con:'は',f:6,es:'El teléfono es viejo, con cortesía',n:0},
  {sal:['この','じてんしゃ','は','あの','じてんしゃ','より','ふるい'],f:6,es:'Esta bicicleta es más vieja que aquella, con cortesía',n:0,ini:['«この» es «este», «その», «ese», y «あの», «aquel»: lo que está lejos de los dos. Van siempre pegados a un nombre.']},
  {sal:['きょう','は','ことし','で','いちばん','\u2060あつい'],f:8,es:'Hoy fue el día más caluroso del año, con cortesía',n:0,ini:['Lo más, ¿entre qué? Eso lleva «で»: ことしで いちばん, lo más de este año.']},
  {sal:['おんなのこ','は','かぞく','で','いちばん','ちいさい'],f:6,es:'La niña es la más pequeña de la familia, con cortesía',n:0},
  {sal:['まち','に','こうえん','と','ぎんこう','が','ある'],f:6,es:'En la ciudad hay un parque y un banco, con cortesía',n:0},
  {v:'あつい',s:'おふろ',con:'は',f:9,es:'El baño no estaba caliente, con cortesía',n:0}],
  pr:['じゅうにがつ はつか です|Es 20 de diciembre','—した は きょう 、ことし で いちばん \u2060あつかった です|Abajo, hoy fue el día más caluroso del año','テレビ の なか に みち と いえ が あります|En la televisión hay una calle y una casa','いえ の まど は しまっています|La ventana de la casa está cerrada','おじいさん は いいます|El abuelo dice','—あの いえ は この いえ より ふるい です ね|Aquella casa es más vieja que esta, ¿verdad?'],
  qs:[
  {q:'¿Cómo fue el día abajo?',r:['ことし で いちばん \u2060あつかった です','ことし で いちばん さむかった です'],l:1,si:'Y eso que hubo otros.'},
  {q:'¿Qué hay en la televisión?',r:['みち と いえ','かわ と はし','うみ と やま'],l:2,si:'No pasa nadie.'},
  {q:'¿Qué casa es más vieja, según el abuelo?',r:['あの いえ','この いえ'],l:5,si:'Desde su sillón se ve bien.'}]},
 {t:'El pan',
  s:[['いちがつ','よっか'],,['かぜ','ふく'],,['でかける']],re:[
  {sal:['おとうさん','は','かぞく','で','いちばん','おおきい'],f:6,es:'Papá es el más grande de la familia, con cortesía'}],b:[
  {sal:['いちがつ','よっか','です'],es:'Es 4 de enero',n:0},
  {v:'なる',cu:'さむい',s:'リビング',con:'は',f:8,es:'La sala se puso fría, con cortesía',n:0,ini:['Lo que cambia: la cualidad termina en «く» y detrás va «なる». さむく なります, se pone frío; さむく なりました, se puso frío.']},
  {v:'ふく',s:'かぜ',f:6,es:'Sopla el viento, con cortesía',n:0},
  {v:'なる',cu:'くらい',s:'そと',a:'もっと',con:'は',f:8,es:'Afuera se puso más oscuro, con cortesía',n:0},
  {v:'でかける',s:'おとうさん',h:'にちようび',con:'は',f:6,es:'Papá sale de casa el domingo, con cortesía',n:0},
  {v:'いく',o:'パン',a:'かいに',sin:1,f:6,es:'Voy a comprar pan, con cortesía',n:0},
  {une:[{v:'わたる',s:'おかあさん',con:'は',o:'はし',f:20},{v:'かう',s:'おかあさん',o:'たまご',f:6}],te:1,es:'La mamá cruza el puente y compra huevos, con cortesía',n:0},
  {v:'あく',s:'ドア',f:8,es:'La puerta se abrió, con cortesía',n:0}],
  pr:['いちがつ よっか です|Es 4 de enero','—まち は きょう 、もっと さむく なりました|En la ciudad, hoy se puso más frío','おじさん は コート を \u2060きます|El tío se pone el abrigo','—パン を かいに いきます|Voy a comprar pan','おじさん は そと に でて 、ドア を しめます|El tío sale afuera y cierra la puerta','テレビ の なか で 、いえ の ドア が あきます|Dentro de la televisión, se abre la puerta de la casa'],
  qs:[
  {q:'¿A qué va el tío?',r:['パン を かいに いきます','ともだち に あいに いきます'],l:3,si:'Queda cerca.'},
  {q:'¿Qué hace el tío con la puerta?',r:['しめます','あけて 、まちます'],l:4,si:'Es ordenado.'},
  {q:'¿Qué se abre en la televisión?',r:['いえ の ドア','みせ の まど'],l:5,si:'Justo entonces.'}]},
 {t:'La calle',
  s:[['せ','たかい'],['ひくい'],,['つよい'],,['わかい']],re:[
  {v:'ふく',s:'かぜ',f:12,te:1,es:'Está soplando el viento, con cortesía'}],b:[
  {sal:['おじさん','は','せ','が','たかい'],f:6,es:'El tío es alto, con cortesía',n:0,ini:['«せ» es la estatura. De una persona se dice «la estatura es alta»: せが たかいです.']},
  {sal:['おとうと','は','せ','が','ひくい'],f:6,es:'El hermano menor es bajo, con cortesía',n:0},
  {sal:['いしゃ','は','かんごしさん','より','せ','が','たかい'],f:6,es:'El médico es más alto que la enfermera, con cortesía',n:0},
  {v:'つよい',s:'かぜ',a:'とても',con:'は',f:6,es:'El viento es muy fuerte, con cortesía',n:0},
  {v:'なる',cu:'つよい',s:'かぜ',f:8,es:'El viento se puso fuerte, con cortesía',n:0},
  {v:'わかい',s:'おまわりさん',md:{おまわりさん:{a:'あの'}},con:'は',f:6,es:'Aquel policía es joven, con cortesía',n:0},
  {v:'あるく',s:'おとこのひと',o:'みち',con:'は',f:12,te:1,es:'El hombre camina por la calle, con cortesía',n:0},
  {v:'でかける',s:'おじさん',d:'しごと',con:'は',f:6,es:'El tío sale a trabajar, con cortesía',n:0}],
  pr:['おとこのひと が した の みち を あるいています|Un hombre camina por la calle de abajo','コート を ぬぎます|Se quita el abrigo','おんなのこ は ききます|La niña pregunta','—おじさん です か|¿Es el tío?','—いいえ 。おじさん は あの ひと より せ が たかい です|No. El tío es más alto que aquella persona'],
  qs:[
  {q:'¿Qué se quita el hombre?',r:['コート','ぼうし','くつ'],l:1,si:'Le sobra.'},
  {q:'¿Quién es más alto?',r:['おじさん','あの ひと'],l:4,si:'La televisión es chica.'}]},
 {t:'El tío',
  s:[['にがつ','ついたち'],,,,['つめたい'],['よわい']],re:[
  {sal:['おねえさん','は','いもうと','より','せ','が','たかい'],f:6,es:'La hermana mayor es más alta que la hermana menor, con cortesía'}],b:[
  {sal:['にがつ','ついたち','です'],es:'Es 1 de febrero',n:0},
  {v:'しずか',s:'まち',con:'は',f:8,es:'La ciudad estaba tranquila, con cortesía',n:0,ini:['Las cualidades como しずか y きれい cambian en el «です»: しずかです, しずかでした. Con «no»: しずかじゃなかったです.']},
  {v:'うれしい',a:'とても',sin:1,f:8,es:'Estaba muy contento, con cortesía',n:0},
  {v:'しずか',s:'こうえん',con:'は',f:9,es:'El parque no estaba tranquilo, con cortesía',n:0},
  {v:'つめたい',s:'みず',con:'は',f:6,es:'El agua está fría, con cortesía',n:0,ini:['«さむい» es el frío que hace. «つめたい», el de algo frío al tocarlo.']},
  {sal:['おばあさん','は','からだ','が','よわい'],f:6,es:'La abuela tiene el cuerpo débil, con cortesía',n:0},
  {une:[{v:'もつ',s:'おとうさん',con:'は',o:'かぎ',f:20},{v:'かえる',s:'おとうさん',d:'いえ',f:8}],te:1,es:'Papá volvió a casa con la llave, con cortesía',n:0},
  {v:'きる',s:'おにいさん',o:'シャツ',con:'は',f:14,te:1,es:'El hermano mayor no lleva puesta la camisa, con cortesía',n:0}],
  pr:['にがつ ついたち です 。おじさん が いえ に かえりました|Es 1 de febrero. El tío volvió a casa','コート を \u2060きていません 。かお が あかい です|No lleva puesto el abrigo. Tiene la cara roja','あたま の うえ に ゆき が あります|Tiene nieve en la cabeza','パン を もっています 。パン は くろい です|Trae el pan. El pan está negro','—さむかった です か|¿Hacía frío?','—いいえ 。ゆき が ふりました が 、とても \u2060あつかった です|No. Nevó, pero hizo mucho calor','だれも わらいません|Nadie se ríe'],
  qs:[
  {q:'¿Qué hay sobre la cabeza del tío?',r:['ゆき','ぼうし'],l:2,si:'Se le nota enseguida.'},
  {q:'¿Hacía frío afuera?',r:['いいえ 。\u2060あつかった です','はい 。さむかった です'],l:5,si:'Mucho.'},
  {q:'¿Quién se ríe?',r:['だれも わらいません','おじいさん が わらいます'],l:6,si:'Esta vez no.'}]},
 {t:'La ventana',
  s:[['ふつか'],['ひ'],['くも'],['はれ'],['すずしい']],re:[
  {v:'きれい',s:'かわ',con:'は',f:8,es:'El río estaba bonito, con cortesía'}],b:[
  {sal:['にがつ','ふつか','です'],es:'Es 2 de febrero',n:0},
  {v:'でる',s:'ひ',f:8,es:'Salió el sol, con cortesía',n:0},
  {v:'しろい',s:'くも',con:'は',f:6,es:'La nube es blanca, con cortesía',n:0},
  {sal:['あした','は','はれ','です'],es:'Mañana estará despejado',n:0},
  {sal:['やま','は','まち','より','すずしい'],f:6,es:'En la montaña está más fresco que en la ciudad, con cortesía',n:0},
  {v:'なる',cu:'\u2060あつい',s:'へや',con:'は',f:6,es:'El cuarto se pone caluroso, con cortesía',n:0},
  {sal:['きょう','は','いい','てんき','です'],es:'Hoy hace buen tiempo',n:0},
  {v:'はいる',s:'かぜ',d:'リビング',f:6,es:'El viento entra en la sala, con cortesía',n:0},
  {v:'しめる',o:'カーテン',sin:1,f:13,te:1,es:'Cierre la cortina, por favor',n:0}],
  pr:['にがつ ふつか です 。おんなのこ が まど を あけます|Es 2 de febrero. La niña abre la ventana','テレビ の なか で 、いえ の まど が あきます|Dentro de la televisión, se abre la ventana de la casa','おんなのこ が そと を みます|Una niña mira hacia afuera','—した は あした 、もっと \u2060あつく なります 。まち は いい てんき です|Abajo, mañana se pone más caluroso. En la ciudad hace buen tiempo','おじいさん は いいます|El abuelo dice','—まど を しめて ください 。あつい かぜ が はいります|Cierra la ventana, por favor. Entra viento caliente','テレビ の なか で 、まど が しまります|Dentro de la televisión, la ventana se cierra'],
  qs:[
  {q:'¿Qué se abre dentro de la televisión?',r:['まど','ドア'],l:1,si:'De par en par.'},
  {q:'¿Cómo va a estar abajo mañana?',r:['もっと \u2060あつく なります','さむく なります'],l:3,si:'Siempre un poco más.'},
  {q:'¿Qué pide el abuelo?',r:['まど を しめて ください','テレビ を けして ください'],l:5,si:'Así está mejor.'}]}]};
