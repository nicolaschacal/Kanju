// ================= Undécimo cuento: el gato estudia =================
// Lo cuenta Sensei. El gato se queda con la voz de la mujer, y a ella le queda la de él: el último «ニャー» es de ella. Nadie lo dice nunca: ni la lectura, ni Sensei, ni los personajes, ni las preguntas.
// El texto es del dueño: no se toca. La parte 6 repite la 1 con los papeles cambiados. La clave sigue siendo «libro»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/11-libro-anterior.js
CUENTOS.libro={t:'El gato estudia',k:'ほん',muro:1,fx:1,tierra:'#B9806F',kgc:'#2E1410',apag:['#A98A84','#927069'],una:'#C2A49E',
 llega:['De noche, alguien abre un libro en la biblioteca.','Se escribe 本, libro. Escríbelo.'],
 trazos:['Una raya.','Crece.','Una rama.','La otra.','La raíz. Ya está abierto.'],
 kg:()=>'本',
 fig:f=>{pone(f,'TOSHO',34,40,62,48);pone(f,'CAT',4,34,46,32)},
 mini:()=>'CAT',
 pw:['した','としょかん','じしょ','こえ','ノート','ねこ','となり'],sk:['#F9BFA0','#BFC9F2','#FFE08A','#BFE3EA','#CFE38A','#CDBFE0','#6F7FB0'],
 ar:[[['TEBURU',8,14,84,72]],[['TOSHO',8,8,84,82]],[['JISHO',12,8,76,84]],[['KOE',8,10,84,76]],[['NOTO',14,8,72,80]],[['CAT',12,8,76,82]],[['DOA',14,8,72,84]]],
 para:[[],[],[],[],[],[],[]],
 ex:[{v:'けす',s:'おんなのひと',con:'は',o:'でんき',f:6,es:'La mujer apaga la luz, con cortesía'},{une:[{v:'すわる',s:'ねこ',con:'は',d:'いす',f:20},{v:'たべる',s:'ねこ',o:'ごはん',f:6}],es:'El gato se sienta en la silla y come la comida, con cortesía'},{v:'つかう',s:'がくせい',con:'は',o:'じしょ',f:6,es:'El estudiante usa un diccionario, con cortesía'},{v:'わらう',s:'おんなのひと',con:'は',f:7,es:'La mujer no se ríe, con cortesía'}],
 base:['ほん'],
 fin:[
  {q:'¿Adónde va el gato todas las noches?',r:['としょかん','がっこう','みせ'],p:2,l:0,si:'No falta nunca.'},
  {q:'¿Qué hace la mujer cuando el gato le dice «buenas noches»?',r:['わらいます','ねます','なにも いいません'],p:3,l:3,si:'Le parece muy gracioso.'},
  {q:'Al final, ¿el vecino entra en la casa?',r:['いいえ 。いえ に かえります','はい 。いえ に はいります'],p:6,l:8,si:'Vuelve muy tranquilo.'},
  {jp:'がくせい は ほん を よんで 、ノート に かきます',r:['El estudiante lee un libro y escribe en su cuaderno','El estudiante escribe en su cuaderno y lee un libro','El estudiante lee un libro y no escribe en su cuaderno'],pi:'La acción en «て» va primero. La segunda cierra la frase.',si:'Con letra chiquita.'},
  {jp:'いぬ は あまり たべません',r:['El perro come poco','El perro come mucho','El perro come todas las noches'],pi:'«あまり» siempre va con un «no»: no mucho, poco.',si:'Hoy no tiene hambre.'}],
 pts:[
 {t:'La cena',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{1:0.8,2:0.8,3:1,4:1.2,5:1.2},ev:[{l:1,n:'come',v:0.052,d:1.9,fin:1}]},
  s:[['すむ'],['した'],['でんき','けす'],,,,['でる'],['しずかに'],['ニャー']],re:[
  {v:'すわる',s:'おんなのひと',d:'いす',con:'は',f:6,es:'La mujer se sienta en la silla, con cortesía'}],b:[
  {v:'すむ',s:'おんなのひと',q:'ねこ',con:'は',f:12,te:1,es:'La mujer vive con un gato, con cortesía',n:0,ini:['«すんで います» no es que esté haciendo algo ahora: es que vive ahí, o con alguien.']},
  {sal:['ねこ','は','テーブル','の','した','に','いる'],f:6,es:'El gato está debajo de la mesa, con cortesía',n:0},
  {v:'けす',s:'おんなのひと',o:'でんき',con:'は',f:6,es:'La mujer apaga la luz, con cortesía',n:0},
  {une:[{v:'すわる',s:'おんなのひと',con:'は',d:'いす',f:20},{v:'たべる',s:'おんなのひと',o:'ごはん',f:6}],pegada:1,te:1,es:'La mujer se sienta en la silla y come la comida, con cortesía',n:0,ini:['Hoy se unen dos acciones. La primera va en «て» y espera; la segunda cierra la frase.','La primera ya está pegada: すわって, se sienta y… Arma lo que sigue.']},
  {une:[{v:'けす',s:'おんなのひと',con:'は',o:'でんき',f:20},{v:'ねる',s:'おんなのひと',f:6}],pegada:2,te:1,es:'La mujer apaga la luz y se duerme, con cortesía',n:0,ini:['Ahora falta la primera acción. Ármala y toca su terminación: «て».']},
  {une:[{v:'たべる',s:'ねこ',con:'は',o:'さかな',f:20},{v:'ねる',s:'ねこ',f:6}],te:1,es:'El gato come pescado y se duerme, con cortesía',n:0,ini:['Esta vez la armas entera: la primera en «て», la coma y la segunda. Al gato lo nombras una sola vez.']},
  {v:'でる',s:'ねこ',d:'そと',con:'は',f:6,es:'El gato sale afuera, con cortesía',n:0},
  {sal:['ねこ','は','しずかに','まど','を','あける'],f:6,es:'El gato abre la ventana en silencio, con cortesía',n:0,ini:['しずか, tranquilo, con «に» dice cómo se hace algo: しずかに, en silencio.']},
  {sal:['ニャー'],es:'Miau',n:0}],
  pr:['おんなのひと が ねこ と すんでいます|Una mujer vive con un gato','おんなのひと は いす に すわって 、ごはん を たべます|La mujer se sienta en la silla y come','ねこ は テーブル の した に います|El gato está debajo de la mesa','—ニャー|Miau','よる です 。おんなのひと は でんき を けして 、ねます|Es de noche. La mujer apaga la luz y se duerme','ねこ は しずかに まど を あけて 、そと に でます|El gato abre la ventana en silencio y sale'],
  qs:[
  {q:'¿Dónde está el gato mientras la mujer come?',r:['テーブル の した に','いす の うえ に','まど の そと に'],l:2,si:'Es su lugar.'},
  {q:'De noche, ¿qué hace la mujer?',r:['でんき を けして 、ねます','まど を あけて 、そと に でます'],l:4,si:'Duerme profundo.'},
  {q:'¿Qué hace el gato en silencio?',r:['まど を あけます','でんき を けします','ごはん を たべます'],l:5,si:'Sabe cuál no cruje.'}]},
 {t:'La biblioteca',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:0.8,2:1,3:0.8,4:1.2,5:1}},
  s:[['としょかん'],,['ひらく'],['よむ'],['むずかしい'],['わかる'],['べんきょうする'],,['ゆっくり','うごく']],re:[
  {v:'けす',s:'おかあさん',o:'でんき',con:'は',f:6,es:'Mamá apaga la luz, con cortesía'}],b:[
  {v:'ある',s:'ほん',d:'としょかん',a:'たくさん',f:6,es:'En la biblioteca hay muchos libros, con cortesía',n:0},
  {une:[{v:'くらい',s:'としょかん',con:'は',f:20},{v:'しずか',s:'としょかん',f:6}],te:1,es:'La biblioteca está oscura y tranquila, con cortesía',n:0,ini:['Dos cualidades también se unen. La primera cambia su «い» por «くて»: くらい, くらくて.']},
  {v:'ひらく',s:'ねこ',o:'ほん',con:'は',f:6,es:'El gato abre un libro, con cortesía',n:0,ini:['Una puerta se abre con «あける». Un libro, con «ひらく».']},
  {une:[{v:'ひらく',s:'ねこ',con:'は',o:'ほん',f:20},{v:'よむ',s:'ねこ',f:6}],te:1,es:'El gato abre un libro y lo lee, con cortesía',n:0},
  {v:'むずかしい',s:'ほん',con:'は',f:6,es:'El libro es difícil, con cortesía',n:0},
  {sal:['ねこ','は','ほん','が','わかる'],f:7,es:'El gato no entiende el libro, con cortesía',n:0,ini:['Lo que uno entiende lleva «が», no «を»: ほんが わかります, entiendo el libro.']},
  {v:'べんきょうする',s:'ねこ',con:'は',f:6,es:'El gato estudia, con cortesía',n:0},
  {v:'みる',s:'ねこ',o:'くち',po:{くち:'おんなのひと'},con:'は',f:6,es:'El gato mira la boca de la mujer, con cortesía',n:0},
  {v:'うごく',s:'しっぽ',a:'ゆっくり',f:6,es:'La cola se mueve despacio, con cortesía',n:0}],
  pr:['よる の としょかん は くらくて 、しずかです|De noche, la biblioteca está oscura y tranquila','ねこ は ほん を ひらいて 、よみます|El gato abre un libro y lo lee','むずかしいです 。わかりません|Es difícil. No lo entiende','でも 、ねこ は べんきょうします|Pero el gato estudia','ねこ は いえ に かえって 、おんなのひと の くち を みます|El gato vuelve a casa y mira la boca de la mujer','しっぽ が ゆっくり うごきます|La cola se mueve despacio'],
  qs:[
  {q:'¿Cómo está la biblioteca de noche?',r:['くらくて 、しずかです','きれいで 、あたらしいです','しずかで 、ちいさいです'],l:0,si:'Queda un libro abierto.'},
  {q:'¿Cómo es el libro?',r:['むずかしいです','おおきいです','あたらしいです'],l:2,si:'Tiene muchas letras.'},
  {q:'¿Qué mira el gato en casa?',r:['おんなのひと の くち','おんなのひと の て','まど の そと'],l:4,si:'La mira un buen rato.'}]},
 {t:'El diccionario',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:0.8,2:1.4}},
  s:[['まいばん'],['じしょ','つかう'],['すこし']],re:[
  {v:'うごく',s:'でんしゃ',a:'ゆっくり',f:6,es:'El tren se mueve despacio, con cortesía'}],b:[
  {v:'いく',s:'ねこ',a:'まいばん',d:'としょかん',con:'は',f:6,es:'El gato va a la biblioteca todas las noches, con cortesía',n:0},
  {v:'つかう',s:'ねこ',o:'じしょ',con:'は',f:6,es:'El gato usa un diccionario, con cortesía',n:0},
  {sal:['ねこ','は','すこし','わかる'],f:6,es:'El gato entiende un poco, con cortesía',n:0},
  {une:[{v:'いく',s:'ねこ',con:'は',d:'としょかん',f:20},{v:'べんきょうする',s:'ねこ',f:6}],te:1,es:'El gato va a la biblioteca y estudia, con cortesía',n:0},
  {une:[{v:'しずか',s:'へや',con:'は',f:20},{v:'くらい',s:'へや',f:6}],te:1,es:'El cuarto está tranquilo y oscuro, con cortesía',n:0,ini:['Las cualidades como しずか se unen con «で»: しずかで.']},
  {v:'あける',s:'ねこ',o:'くち',con:'は',f:6,es:'El gato abre la boca, con cortesía',n:0}],
  pr:['ねこ は まいばん としょかん に いって 、べんきょうします|Todas las noches, el gato va a la biblioteca y estudia','じしょ を つかいます 。すこし わかります|Usa un diccionario. Entiende un poco','ねこ は くち を あけます|El gato abre la boca'],
  qs:[
  {q:'¿Cuándo va el gato a la biblioteca?',r:['まいばん','まいにち'],l:0,si:'De día duerme.'},
  {q:'¿Qué usa para estudiar?',r:['じしょ','え','ちず'],l:1,si:'Le faltan pocas páginas.'},
  {q:'¿El gato entiende?',r:['すこし わかります','わかりません'],l:1,si:'Cada noche, más.'}]},
 {t:'Buenas noches',
  amb:{pausa:{1:1.2,2:0.8,3:0.8,4:0.8,5:1.2},ev:[{l:0,n:'puerta-abre',v:0.043,d:1.7,fin:1}]},
  s:[,['こえ'],['わらう'],['じょうず'],,['へた']],re:[
  {v:'つかう',s:'おとこのひと',o:'かさ',con:'は',f:6,es:'El hombre usa un paraguas, con cortesía'}],b:[
  {une:[{v:'かえる',s:'おんなのひと',con:'は',d:'いえ',f:20},{v:'あける',s:'おんなのひと',o:'ドア',f:6}],te:1,es:'La mujer vuelve a casa y abre la puerta, con cortesía',n:0},
  {sal:['ねこ','の','こえ','です'],es:'Es la voz del gato',n:0},
  {v:'わらう',s:'おんなのひと',con:'は',f:6,es:'La mujer se ríe, con cortesía',n:0},
  {sal:['じょうず','です','ね'],es:'Qué bien lo haces',n:0,ini:['«じょうず» se dice de quien hace algo bien: hablar, cantar, dibujar.']},
  {v:'わらう',s:'ねこ',con:'は',f:7,es:'El gato no se ríe, con cortesía',n:0},
  {sal:['いぬ','は','え','が','へた','です'],es:'El perro dibuja mal',n:0,ini:['«へた» es lo contrario. Lo que se hace bien o mal lleva «が».']}],
  pr:['おんなのひと は いえ に かえって 、ドア を あけます|La mujer vuelve a casa y abre la puerta','—こんばんは|Buenas noches','ねこ の こえ です|Es la voz del gato','おんなのひと は わらいます|La mujer se ríe','—じょうず です ね|Qué bien hablas','ねこ は わらいません|El gato no se ríe'],
  qs:[
  {q:'¿De quién es la voz?',r:['ねこ の こえ です','いぬ の こえ です','おとこのひと の こえ です'],l:2,si:'Practicó mucho.'},
  {q:'¿Quién se ríe?',r:['おんなのひと','ねこ'],l:3,si:'Nunca vio algo así.'},
  {q:'¿El gato se ríe?',r:['わらいません','わらいます'],l:5,si:'Está concentrado.'}]},
 {t:'El cuaderno',nota:['Las comillas japonesas son así: «「» abre y «」» cierra. Adentro va lo que alguien dice o escribe.'],
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:1,2:1.4,3:1.2,4:1.2}},
  s:[['はなす'],['きく'],['おやすみなさい'],,['とじる'],['よく'],['あまり']],re:[
  {v:'わらう',s:'こども',con:'は',f:12,te:1,es:'El niño se está riendo, con cortesía'}],b:[
  {v:'はなす',s:'おんなのひと',con:'は',f:6,es:'La mujer habla, con cortesía',n:0},
  {une:[{v:'きく',s:'ねこ',con:'は',f:20},{v:'かく',s:'ねこ',d:'ノート',f:6}],te:1,es:'El gato escucha y escribe en el cuaderno, con cortesía',n:0},
  {sal:['だいじょうぶ','です','おやすみなさい'],es:'Estoy bien. Buenas noches',n:0,ini:['«こんばんは» saluda al llegar. «おやすみなさい» se despide antes de dormir. En español, las dos son «buenas noches».']},
  {v:'かく',o:'なに',sin:1,ka:1,f:12,te:1,es:'¿Qué estás escribiendo?, con cortesía',n:0},
  {v:'とじる',s:'ねこ',o:'ノート',con:'は',f:6,es:'El gato cierra el cuaderno, con cortesía',n:0},
  {v:'はなす',s:'ねこ',a:'よく',con:'は',f:6,es:'El gato habla mucho, con cortesía',n:0,ini:['«よく» dice que algo pasa mucho, a menudo.']},
  {v:'はなす',s:'おんなのひと',a:'あまり',con:'は',f:7,es:'La mujer habla poco, con cortesía',n:0,ini:['«あまり» es «no mucho», y siempre va con un «no» al final: あまり はなしません, habla poco.']}],
  pr:['おんなのひと は はなします 。ねこ は きいて 、ノート に かきます|La mujer habla. El gato escucha y escribe en su cuaderno','「だいじょうぶ です 。ありがとうございます 。おやすみなさい」|«Estoy bien. Muchas gracias. Buenas noches»','—なに を かいています か|¿Qué estás escribiendo?','ねこ は ノート を とじます|El gato cierra el cuaderno','ねこ は よく はなします 。おんなのひと は あまり はなしません|El gato habla mucho. La mujer habla poco'],
  qs:[
  {q:'¿Qué hace el gato mientras la mujer habla?',r:['きいて 、かきます','わらって 、ねます'],l:0,si:'No se pierde una palabra.'},
  {q:'La mujer pregunta. ¿Qué hace el gato?',r:['ノート を とじます','ノート を みせます','ノート を ひらきます'],l:3,si:'Es tarde para leer.'},
  {q:'¿Quién habla poco?',r:['おんなのひと','ねこ'],l:4,si:'Estará cansada.'}]},
 {t:'La voz',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},pausa:{1:1.2,2:1.4,3:1.2},ev:[{l:2,n:'come',v:0.052,d:1.9,fin:1}]},
  s:[,,['いう','なにも'],,,['いつも']],re:[
  {v:'たべる',s:'こども',a:'あまり',con:'は',f:7,es:'El niño come poco, con cortesía'}],b:[
  {sal:['わたし','の','こえ','と','おなじ','です'],es:'Es igual a mi voz',n:0,ini:['Para decir «igual a», la otra cosa lleva «と»: こえと おなじです.']},
  {v:'あける',s:'おんなのひと',o:'くち',con:'は',f:6,es:'La mujer abre la boca, con cortesía',n:0},
  {sal:['おんなのひと','は','なにも','いう'],f:7,es:'La mujer no dice nada, con cortesía',n:0,ini:['«なにも» es «nada», y también pide un «no» al final.']},
  {une:[{v:'すわる',s:'ねこ',con:'は',d:'いす',f:20},{v:'たべる',s:'ねこ',o:'ごはん',f:6}],te:1,es:'El gato se sienta en la silla y come la comida, con cortesía',n:0},
  {sal:['おんなのひと','は','テーブル','の','した','に','いる'],f:6,es:'La mujer está debajo de la mesa, con cortesía',n:0},
  {v:'すわる',s:'ねこ',a:'いつも',d:'ここ',con:'は',f:6,es:'El gato siempre se sienta aquí, con cortesía',n:0}],
  pr:['ねこ の こえ は おんなのひと の こえ と おなじ です|La voz del gato es igual a la voz de la mujer','おんなのひと は くち を あけます 。なにも いいません|La mujer abre la boca. No dice nada','ねこ は いす に すわって 、ごはん を たべます|El gato se sienta en la silla y come','おんなのひと は テーブル の した に います|La mujer está debajo de la mesa'],
  qs:[
  {q:'¿Cómo es la voz del gato?',r:['おんなのひと の こえ と おなじ です','いぬ の こえ と おなじ です'],l:0,si:'No le falta nada.'},
  {q:'¿Quién se sienta en la silla?',r:['ねこ','おんなのひと'],l:2,si:'Le queda alta, pero llega.'},
  {q:'¿Dónde está la mujer?',r:['テーブル の した に','いす の うえ に','まど の そと に'],l:3,si:'Ahí no molesta.'}]},
 {t:'El vecino',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{1:1.2,2:0.8,3:1.2,4:0.8,5:0.8,6:0.8,7:1.4,8:1.6}},
  s:[['ノックする'],,['むこう','する'],,['ときどき']],re:[
  {sal:['おとこのひと','は','なにも','いう'],f:7,es:'El hombre no dice nada, con cortesía'}],b:[
  {une:[{v:'くる',s:'ひと',po:{ひと:'となり'},con:'は',f:20},{v:'ノックする',s:'ひと',o:'ドア',f:6}],te:1,es:'El vecino viene y llama a la puerta, con cortesía',n:0,ini:['«となりの ひと», la persona de al lado: el vecino.','«くる» en «て» es «きて»: viene y… Sin ropa, no es «ponerse».']},
  {v:'あく',s:'ドア',con:'は',f:7,es:'La puerta no se abre, con cortesía',n:0},
  {sal:['ドア','の','むこう','から','こえ','が','する'],f:6,es:'Del otro lado de la puerta se oye una voz, con cortesía',n:0,ini:['«こえが します» es «se oye una voz».']},
  {sal:['ねこ','も','だいじょうぶ','です','か'],es:'¿El gato también está bien?',n:0},
  {v:'いく',s:'ひと',po:{ひと:'となり'},a:'ときどき',d:'としょかん',con:'は',f:6,es:'El vecino va a veces a la biblioteca, con cortesía',n:0},
  {une:[{v:'わらう',s:'ひと',po:{ひと:'となり'},con:'は',f:20},{v:'かえる',s:'ひと',d:'いえ',f:6}],te:1,es:'El vecino se ríe y vuelve a casa, con cortesía',n:0}],
  pr:['よる です 。となり の ひと が きて 、ドア を ノックします|Es de noche. El vecino viene y llama a la puerta','ドア は あきません|La puerta no se abre','—こんばんは 。だいじょうぶ です か|Buenas noches. ¿Está bien?','ドア の むこう から 、おんなのひと の こえ が します|Del otro lado de la puerta se oye la voz de la mujer','—だいじょうぶ です 。ありがとうございます 。おやすみなさい|Estoy bien. Muchas gracias. Buenas noches','—ねこ も だいじょうぶ です か|¿El gato también está bien?','—はい 。ねこ も だいじょうぶ です|Sí. El gato también está bien','—ニャー|Miau','となり の ひと は わらって 、いえ に かえります|El vecino se ríe y vuelve a su casa'],
  qs:[
  {q:'El vecino llama. ¿Qué pasa con la puerta?',r:['あきません','あきます'],l:1,si:'Ya es de noche.'},
  {q:'¿Qué se oye del otro lado?',r:['おんなのひと の こえ が します','いぬ の こえ が します','おとこのひと の こえ が します'],l:3,si:'Suena como siempre.'},
  {q:'¿Qué hace el vecino?',r:['わらって 、いえ に かえります','ドア を あけて 、はいります'],l:8,si:'Qué gato simpático.'}]}]};
