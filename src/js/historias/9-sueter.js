// ================= Noveno cuento: el suéter de la abuela =================
// Lo cuenta Sensei. Nadie dice nunca con qué teje la abuela: ni la lectura, ni Sensei, ni los personajes, ni las preguntas. La pista es el pez rojo, en la mano izquierda y después en la manga izquierda.
// El texto es del dueño: no se toca. La clave sigue siendo «ropa»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/9-ropa-anterior.js
CUENTOS.ropa={t:'El suéter de la abuela',k:'はる',muro:1,fx:1,tierra:'#B58A9B',kgc:'#2A1620',apag:['#A08A94','#8A727E'],una:'#BBA6AF',
 llega:['Es primavera. Una abuela está delante de su casa.','Se escribe 春, primavera. Escríbelo.'],
 trazos:['Hay sol.','Todavía está fresco.','Salen las hojas.','Alguien pasa.','La puerta está abierta.','Una vuelta.','Y otra vuelta.','Falta poco.','Ya es primavera.'],
 kg:()=>'春',
 fig:f=>{pone(f,'OBAASAN',2,34,56,46);pone(f,'SETA',48,38,48,36)},
 mini:()=>'SETA',
 pw:['はる','かさ','うわぎ','あき','ふゆ','セーター','ぼうし'],sk:['#F6C9E8','#BFE3F5','#CFE38A','#F9BFA0','#BFC9F2','#6F7FB0','#FFE08A'],
 ar:[[['HARU',8,8,84,82]],[['KASA',14,8,72,84]],[['UWAGI',14,10,72,76]],[['AKI',8,8,84,82]],[['FUYU',8,8,84,82]],[['SETA',16,10,68,76]],[['BOUSHI',8,14,84,72]]],
 para:[[],[],[],[],[],[],[]],
 ex:[{v:'あむ',s:'おばあさん',con:'は',o:'セーター',f:12,es:'La abuela está tejiendo un suéter, con cortesía'},{v:'かぶる',s:'がくせい',con:'は',o:'ぼうし',md:{ぼうし:{a:'くろい'}},f:12,es:'El estudiante lleva un sombrero negro, con cortesía'},{v:'ぬぐ',s:'おとこのひと',con:'は',o:'うわぎ',f:6,es:'El hombre se quita la chaqueta, con cortesía'},{v:'ふる',s:'ゆき',f:12,es:'Está nevando, con cortesía'}],
 base:['はる'],
 fin:[
  {q:'En verano, ¿quién viene todos los días?',r:['くろい ぼうし の おとこのひと','おんなのこ','がくせい'],p:1,l:0,si:'Con su paraguas amarillo.'},
  {q:'¿Qué hay en la manga izquierda del suéter?',r:['あかい さかな の え','きいろい かさ の え','くろい ねこ の え'],p:4,l:5,si:'Es muy bonito.'},
  {q:'Al final, ¿qué está tejiendo la abuela?',r:['ぼうし','セーター','くつした'],p:6,l:3,si:'Es para el invierno.'},
  {jp:'ねこ は きいろい くつした を はいています',r:['El gato lleva calcetines amarillos','El gato lleva un sombrero amarillo','El gato se quita los calcetines amarillos'],pi:'Con ropa, «ています» dice lo que alguien lleva puesto.',si:'Lleva cuatro.'},
  {jp:'あめ が ふっています 。だから 、いぬ は いえ に かえります',r:['Está lloviendo. Por eso, el perro vuelve a casa','Está nevando. Por eso, el perro vuelve a casa','Está lloviendo. Después, el perro sale de casa'],pi:'«だから» une con la razón de antes: por eso.',si:'Llega mojado igual.'}],
 pts:[
 {t:'Primavera',
  amb:{cama:{n:'pajaros',v:0.04,ci:0.15,cf:4.9},pausa:{1:0.6,2:1.2}},
  s:[,['なにか','あむ'],,['シャツ','きる'],,['セーター'],['ふゆ']],re:[
  {sal:['テーブル','の','まえ','に','ねこ','が','いる'],f:6,es:'Delante de la mesa hay un gato, con cortesía'}],b:[
  {sal:['おばあさん','が','いえ','の','まえ','に','いる'],f:6,es:'Una abuela está delante de la casa, con cortesía',n:0},
  {v:'あむ',s:'おばあさん',o:'なにか',con:'は',f:12,te:1,es:'La abuela está tejiendo algo, con cortesía',n:0,ini:['Hoy se abre una forma nueva: て. Toca la terminación del verbo, elige «て» y pega «いる» detrás.','«あんで います»: está tejiendo. Lo que pasa ahora mismo se dice así.']},
  {v:'のむ',s:'ねこ',o:'みず',con:'は',f:12,te:1,es:'El gato está bebiendo agua, con cortesía',n:0},
  {v:'きる',s:'がくせい',o:'シャツ',md:{シャツ:{a:'しろい'}},con:'は',f:12,te:1,es:'El estudiante lleva una camisa blanca, con cortesía',n:0,ini:['Con ropa, esta forma dice lo que alguien lleva puesto: きて います, lleva.','Suena igual que «viene», きます. Si hay ropa con «を», es ponerse o llevar.']},
  {v:'あむ',o:'なに',sin:1,ka:1,f:12,te:1,es:'¿Qué está tejiendo?, con cortesía',n:0},
  {v:'あむ',s:'おばあさん',o:'セーター',con:'は',f:12,te:1,es:'La abuela está tejiendo un suéter, con cortesía',n:0},
  {sal:['ふゆ','の','セーター','です'],es:'Es un suéter para el invierno',n:0}],
  pr:['はる です 。おばあさん が いえ の まえ に います|Es primavera. Una abuela está delante de su casa','なにか を あんでいます|Está tejiendo algo','がくせい が きます 。しろい シャツ を \u2060きています|Viene un estudiante. Lleva una camisa blanca','—おばあさん 、なに を あんでいます か|Abuela, ¿qué está tejiendo?','—セーター です 。ふゆ の セーター です|Un suéter. Es para el invierno'],
  qs:[
  {q:'¿Dónde está la abuela?',r:['いえ の まえ に います','いえ の なか に います','やま に います'],l:0,si:'Ahí hay buena luz.'},
  {q:'¿Qué lleva el estudiante?',r:['しろい シャツ','しろい セーター','おおきい ぼうし'],l:2,si:'Va a la escuela.'},
  {q:'¿Qué está tejiendo la abuela?',r:['セーター','シャツ','ぼうし'],l:4,si:'Teje muy bien.'}]},
 {t:'La lluvia',
  amb:{cama:{n:'lluvia-bosque',v:0.14,ci:0.15,cf:9.55},pausa:{2:0.6,3:1},ev:[{l:4,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[['なつ'],['まいにち'],['くろい','かぶる'],['きいろい','かさ','もつ']],re:[
  {v:'きる',s:'おんなのこ',o:'シャツ',con:'は',f:12,te:1,es:'La chica lleva una camisa, con cortesía'}],b:[
  {sal:['なつ','です'],es:'Es verano',n:0},
  {v:'くる',s:'おとこのひと',a:'まいにち',f:6,es:'Un hombre viene todos los días, con cortesía',n:0},
  {v:'かぶる',s:'おとこのひと',o:'ぼうし',md:{ぼうし:{a:'くろい'}},con:'は',f:12,te:1,es:'El hombre lleva un sombrero negro, con cortesía',n:0,ini:['En japonés, «ponerse» cambia según el lugar: «きる», en el cuerpo; «かぶる», en la cabeza.']},
  {v:'もつ',s:'おとこのひと',o:'かさ',md:{かさ:{a:'きいろい'}},con:'は',f:12,te:1,es:'El hombre tiene un paraguas amarillo, con cortesía',n:0},
  {v:'ふる',s:'あめ',f:12,te:1,es:'Está lloviendo, con cortesía',n:0},
  {sal:['どうぞ','おちゃ','が','ある'],f:6,es:'Adelante. Hay té, con cortesía',n:0},
  {v:'はいる',s:'おとこのひと',d:'いえ',con:'は',f:6,es:'El hombre entra en la casa, con cortesía',n:0},
  {v:'のむ',s:'おとこのひと',q:'おばあさん',o:'おちゃ',con:'は',f:6,es:'El hombre toma té con la abuela, con cortesía',n:0}],
  pr:['なつ です 。おとこのひと が まいにち いえ の まえ に きます|Es verano. Todos los días, un hombre viene hasta la casa','くろい ぼうし を かぶっています 。きいろい かさ を もっています|Lleva un sombrero negro. Tiene un paraguas amarillo','あめ が ふっています|Está lloviendo','—どうぞ 。おちゃ が あります|Adelante. Hay té','おとこのひと は いえ に はいります 。おばあさん と おちゃ を のみます|El hombre entra en la casa. Toma té con la abuela'],
  qs:[
  {q:'¿Cuándo viene el hombre?',r:['まいにち きます','はる に きます','よる に きます'],l:0,si:'No falla nunca.'},
  {q:'¿Cómo es el paraguas del hombre?',r:['きいろいです','くろいです','しろいです'],l:1,si:'Se ve desde lejos.'},
  {q:'¿Con quién toma té?',r:['おばあさん と','がくせい と','ねこ と'],l:4,si:'Afuera sigue lloviendo.'}]},
 {t:'El calor',
  amb:{cama:{n:'lluvia-bosque',v:0.14,ci:0.15,cf:9.55},pausa:{1:0.6,2:0.6,3:1.2}},
  s:[['ぬぐ'],['うわぎ'],['Tシャツ'],['みぎ'],,['あかい','え'],['ひだり']],re:[
  {v:'もつ',s:'こども',o:'かさ',con:'は',f:12,te:1,es:'El niño tiene un paraguas, con cortesía'}],b:[
  {v:'ぬぐ',s:'おとこのひと',o:'ぼうし',con:'は',f:6,es:'El hombre se quita el sombrero, con cortesía',n:0},
  {v:'ぬぐ',s:'おとこのひと',o:'うわぎ',con:'は',f:6,ab:'だから',es:'Por eso, el hombre se quita la chaqueta, con cortesía',antes:'\u2060あついです|Hace calor',n:0,ini:['«だから» va al principio y une con lo que acabas de decir: por eso.']},
  {v:'きる',s:'おとこのひと',o:'Tシャツ',con:'は',f:12,te:1,es:'El hombre lleva una camiseta, con cortesía',n:0},
  {sal:['みぎ','の','て','です'],es:'Es la mano derecha',n:0},
  {v:'もつ',s:'おとこのひと',o:'おちゃ',con:'は',f:12,te:1,es:'El hombre sostiene el té, con cortesía',n:0},
  {sal:['あかい','さかな','の','え','が','ある'],f:6,es:'Hay un dibujo de un pez rojo, con cortesía',n:0,ini:['«え» es dibujo. Suena como el pegamento «へ», pero es una palabra.']},
  {sal:['ひだり','の','て','に','え','が','ある'],f:6,es:'En la mano izquierda hay un dibujo, con cortesía',n:0}],
  pr:['\u2060あついです 。だから 、おとこのひと は うわぎ を ぬぎます|Hace calor. Por eso, el hombre se quita la chaqueta','Tシャツ を \u2060きています|Lleva una camiseta','みぎ の て に おちゃ を もっています|En la mano derecha sostiene el té','ひだり の て に あかい さかな の え が あります|En la mano izquierda tiene dibujado un pez rojo'],
  qs:[
  {q:'¿Qué se quita el hombre?',r:['うわぎ','Tシャツ','くつ'],l:0,si:'La deja en la silla.'},
  {q:'¿En qué mano tiene el té?',r:['みぎ の て','ひだり の て'],l:2,si:'Todavía está caliente.'},
  {q:'¿De qué es el dibujo?',r:['あかい さかな の え','きいろい さかな の え','あかい はな の え'],l:3,si:'Parece que nada.'}]},
 {t:'Otoño',
  amb:{cama:{n:'viento-bosque',v:0.14,ci:0.15,cf:8.15},pausa:{1:0.6,2:1.2,3:0.8,4:0.8}},
  s:[['あき'],,,['こんにちは'],,['やわらかい'],['あおい','ズボン','はく']],re:[
  {v:'ぬぐ',s:'がくせい',o:'くつ',con:'は',f:6,es:'El estudiante se quita los zapatos, con cortesía'}],b:[
  {sal:['あき','です'],es:'Es otoño',n:0},
  {sal:['くろい','ぼうし','の','おとこのひと','は','くる'],f:7,es:'El hombre del sombrero negro no viene, con cortesía',n:0,ini:['Con «の» también dices cómo reconocer a alguien por lo que lleva: ぼうしの おとこのひと, el hombre del sombrero.']},
  {v:'ある',s:'かさ',md:{かさ:{a:'きいろい'}},con:'も',tb:1,f:7,es:'Tampoco está el paraguas amarillo, con cortesía',n:0},
  {sal:['こんにちは','おばあさん'],es:'Buenas tardes, abuela',n:0},
  {v:'おおきい',s:'セーター',con:'は',f:6,es:'El suéter es grande, con cortesía',n:0},
  {sal:['やわらかい','セーター','です','ね'],es:'Qué suéter tan suave',n:0},
  {v:'はく',s:'がくせい',o:'ズボン',md:{ズボン:{a:'あおい'}},con:'は',f:12,te:1,es:'El estudiante lleva pantalones azules, con cortesía',n:0,ini:['Lo que va de la cintura para abajo se pone con «はく», como los zapatos.']}],
  pr:['あき です 。くろい ぼうし の おとこのひと は きません|Es otoño. El hombre del sombrero negro no viene','きいろい かさ も ありません|Tampoco está el paraguas amarillo','がくせい が きます|Viene el estudiante','—こんにちは|Buenas tardes','おばあさん は セーター を あんでいます 。セーター は おおきいです|La abuela está tejiendo el suéter. El suéter es grande','—やわらかい セーター です ね|Qué suéter tan suave'],
  qs:[
  {q:'¿Quién no viene?',r:['くろい ぼうし の おとこのひと','がくせい','おばあさん'],l:0,si:'Ya no hace calor.'},
  {q:'¿Cómo es el suéter?',r:['おおきいです','ちいさいです','くろいです'],l:4,si:'Falta poco.'},
  {q:'¿Qué está haciendo la abuela?',r:['セーター を あんでいます','おちゃ を のんでいます','ぼうし を あんでいます'],l:4,si:'Como siempre.'}]},
 {t:'Invierno',
  amb:{cama:{n:'viento-bosque',v:0.14,ci:0.15,cf:8.15},calla:{5:600},pausa:{1:0.8,2:0.8,3:0.8,5:1.4}},
  s:[,['ゆき'],['コート'],['くつした'],,,,['そで']],re:[
  {v:'はく',s:'こども',o:'くつ',con:'は',f:12,te:1,es:'El niño lleva zapatos, con cortesía'}],b:[
  {sal:['ふゆ','です'],es:'Es invierno',n:0},
  {v:'ふる',s:'ゆき',f:12,te:1,es:'Está nevando, con cortesía',n:0},
  {v:'きる',s:'がくせい',o:'コート',con:'は',f:12,te:1,es:'El estudiante lleva un abrigo, con cortesía',n:0},
  {v:'はく',s:'がくせい',o:'くつした',con:'は',f:12,te:1,es:'El estudiante lleva calcetines, con cortesía',n:0},
  {v:'さむい',sin:1,f:6,ab:'でも',es:'Pero tengo frío, con cortesía',antes:'コート を \u2060きています|Llevo un abrigo',n:0},
  {v:'あげる',s:'おばあさん',d:'がくせい',o:'セーター',con:'は',f:6,es:'La abuela le da el suéter al estudiante, con cortesía',n:0},
  {v:'あたたかい',s:'セーター',a:'とても',con:'は',f:6,es:'El suéter está muy calentito, con cortesía',n:0},
  {sal:['ひだり','の','そで','に','え','が','ある'],f:6,es:'En la manga izquierda hay un dibujo, con cortesía',n:0}],
  pr:['ふゆ です 。ゆき が ふっています|Es invierno. Está nevando','がくせい が きます 。コート を \u2060きています 。くつした を はいています|Viene el estudiante. Lleva abrigo. Lleva calcetines','—でも 、さむいです|Pero tengo frío','おばあさん は がくせい に セーター を あげます|La abuela le da el suéter al estudiante','—やわらかいです 。とても あたたかいです|Es suave. Está muy calentito','ひだり の そで に あかい さかな の え が あります|En la manga izquierda hay un pez rojo dibujado'],
  qs:[
  {q:'¿Qué lleva el estudiante al llegar?',r:['コート と くつした','Tシャツ と ズボン','セーター と ぼうし'],l:1,si:'Y aun así tiembla.'},
  {q:'¿Qué le da la abuela?',r:['セーター','コート','おちゃ'],l:3,si:'Le queda justo.'},
  {q:'¿Dónde está el dibujo del pez?',r:['ひだり の そで に','みぎ の そで に','ぼうし に'],l:5,si:'Muy bien hecho.'}]},
 {t:'La noche',
  amb:{cama:{n:'viento-bosque',v:0.14,ci:0.15,cf:8.15},pausa:{1:0.6,2:1,3:0.6},ev:[{l:3,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[],re:[
  {sal:['みぎ','の','そで','です'],es:'Es la manga derecha'}],b:[
  {v:'くる',s:'がくせい',f:6,es:'Viene el estudiante, con cortesía',n:0},
  {v:'きる',s:'がくせい',o:'セーター',con:'は',f:12,te:1,es:'El estudiante lleva el suéter, con cortesía',n:0},
  {v:'かぶる',s:'がくせい',o:'ぼうし',con:'は',f:14,te:1,es:'El estudiante no lleva gorro, con cortesía',n:0,ini:['«ぼうし» sirve para sombrero y para gorro.','Para decir que no, cambia la terminación de «いる»: かぶって いません, no lleva.']},
  {v:'きる',s:'おんなのひと',o:'コート',con:'は',f:12,te:1,ab:'だから',es:'Por eso, la mujer lleva un abrigo, con cortesía',antes:'ゆき が ふっています|Está nevando',n:0},
  {v:'はいる',s:'がくせい',d:'いえ',con:'は',f:6,es:'El estudiante entra en la casa, con cortesía',n:0},
  {v:'のむ',s:'がくせい',q:'おばあさん',o:'おちゃ',con:'は',f:6,ab:'それから',es:'Después, el estudiante toma té con la abuela, con cortesía',antes:'がくせい は いえ に はいります|El estudiante entra en la casa',n:0,ini:['«それから» dice qué pasa a continuación: después.']}],
  pr:['よる です 。ゆき が ふっています 。がくせい が きます|Es de noche. Está nevando. Viene el estudiante','セーター を \u2060きています 。でも 、ぼうし を かぶっていません|Lleva el suéter. Pero no lleva gorro','—どうぞ 。おちゃ が あります|Adelante. Hay té','がくせい は いえ に はいります 。それから 、おばあさん と おちゃ を のみます|El estudiante entra en la casa. Después, toma té con la abuela'],
  qs:[
  {q:'¿Qué no lleva el estudiante?',r:['ぼうし','セーター'],l:1,si:'Tiene nieve en el pelo.'},
  {q:'¿Qué hay en la casa?',r:['おちゃ が あります','みず が あります','パン が あります'],l:2,si:'Recién hecho.'},
  {q:'¿Con quién toma té el estudiante?',r:['おばあさん と','おとこのひと と','おんなのこ と'],l:3,si:'Es muy amable.'}]},
 {t:'Otra primavera',
  amb:{cama:{n:'pajaros',v:0.04,ci:0.15,cf:4.9},pausa:{1:1.2,2:0.8,3:0.8}},
  s:[],re:[
  {v:'かぶる',s:'こども',o:'ぼうし',con:'は',f:14,te:1,es:'El niño no lleva sombrero, con cortesía'}],b:[
  {sal:['はる','です'],es:'Es primavera',n:0},
  {v:'くる',s:'がくせい',con:'は',f:7,es:'El estudiante no viene, con cortesía',n:0},
  {v:'くる',s:'おんなのこ',f:6,es:'Viene una chica, con cortesía',n:0},
  {v:'もつ',s:'おんなのこ',o:'かさ',md:{かさ:{a:'あかい'}},con:'は',f:12,te:1,es:'La chica tiene un paraguas rojo, con cortesía',n:0},
  {v:'ねる',s:'ねこ',con:'は',f:6,ab:'それから',es:'Después, el gato duerme, con cortesía',antes:'ねこ は さかな を たべます|El gato come pescado',n:0},
  {v:'あむ',o:'なに',sin:1,ka:1,f:12,te:1,es:'¿Qué está tejiendo?, con cortesía',n:0},
  {sal:['ふゆ','の','ぼうし','です'],es:'Es un gorro para el invierno',n:0}],
  pr:['はる です 。がくせい は きません|Es primavera. El estudiante no viene','おんなのこ が きます|Viene una chica','—おばあさん 、なに を あんでいます か|Abuela, ¿qué está tejiendo?','—ぼうし です 。ふゆ の ぼうし です|Un gorro. Es para el invierno'],
  qs:[
  {q:'¿Quién no viene?',r:['がくせい','おんなのこ'],l:0,si:'Ya no hay nieve.'},
  {q:'¿Quién viene?',r:['おんなのこ','おとこのひと','がくせい'],l:1,si:'Es la primera vez que pasa.'},
  {q:'¿Para cuándo es el gorro?',r:['ふゆ','なつ','あき'],l:3,si:'Tiene tiempo.'}]}]};
