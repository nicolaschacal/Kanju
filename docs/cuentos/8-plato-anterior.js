// ================= Octavo cuento: el plato =================
CUENTOS.plato={t:'La montaña donde faltaba un plato',k:'さら',muro:1,pasado:0,fila:5,tierra:'#6F8399',kgc:'#1F2A38',apag:['#8393A4','#6F8093'],una:'#A3B0BD',
 llega:['En la montaña hay una luz que no estaba en el mapa. Es un comedor. Tiene la mesa puesta. Siempre tiene la mesa puesta.','Atiende un plato. Es blanco, tiene el pelo largo y mojado, y donde va la cara no hay nada. Es muy amable. Cuenta todas las noches.','Escribe 皿. Es un plato hondo visto de costado, apoyado en la mesa. Cinco trazos. Lávate las manos antes.'],
 trazos:['Un lado. Está frío.','El borde, y el otro lado. Algo gotea.','Una raya adentro. Es una rajadura. ¿Se movió?',''],
 kg:()=>'皿',
 fig:(f,m)=>{pone(f,'SHOKU',46,45,54,30);pone(f,'SARA',2,39,64,38);if(m>=4)pone(f,'CAT',67,40,29,12,4)},
 mini:()=>'SARA',
 pw:['しょくどう','て','にく','かぞえる','まるい','だいどころ','けす','いえ'],sk:['#BFD3C4','#C9D6F2','#F9BFA0','#CDBFE0','#EDE6D6','#3F4A86','#FFE08A','#A9D3C0'],
 ar:[[['SHOKU',6,8,88,80]],[['SARA',8,8,84,82]],[['NIKU',2,8,56,60],['OCHA',56,8,42,64]],[['SARA',26,10,72,78],['CAT',1,6,40,42]],[['OCHA',2,8,44,66],['CAT',44,8,54,58]],[['INU',2,8,56,62],['SARA',52,8,46,58]],[['INU',8,8,82,80]],[['IE',28,12,70,76],['SARA',1,6,42,54]]],
 para:[['いらっしゃいませ','すみません'],['どうぞ','いいえ'],['おねがいします','いただきます','ごちそうさまでした'],['いくつ','いつつ','むっつ','ななつ','やっつ'],['あさごはん'],[],[],[]],
 ex:[{v:'あらう',s:'いぬ',con:'は',o:'て',f:13},{v:'ある',s:'さら',d:'テーブル',a:'よっつ'},{v:'けす',s:'ねこ',con:'は',o:'でんき',f:1},{v:'あまい',s:'おちゃ',con:'は',md:{おちゃ:{a:'この'}}},{v:'かぞえる',s:'しょくどう',o:'さら',f:10}],
 base:['さら'],
 fin:[
  {q:'Hace mucho, ¿cuántos platos había?',r:['とお ありました','ここのつ ありました','よっつ ありました'],p:3,l:6,si:'Desde entonces cuenta todas las noches.'},
  {q:'¿Qué tiene «aquel» plato de la cocina?',r:['さかな の め','ねこ の しっぽ','いぬ の かお'],p:5,l:3,si:'El pescado nunca se fue.'},
  {q:'¿Adónde no quiere ir más el perro?',r:['あの しょくどう へ','あの みせ へ','あの えき へ'],p:7,l:3,si:'Muy amable todo. Nunca más.'},
  {jp:'いぬ は て を あらって 、パン を たべた',r:['El perro se lavó las manos y comió pan','El perro se lava las manos y come pan','El perro comió pan y se lavó las manos'],pi:'El orden es el que lees. Si ya pasó, lo dice la última acción.',si:'Las cuatro. Dos veces.'},
  {jp:'その ナイフ を さら の そば に ならべて ください',r:['Pon esos cuchillos en fila al lado del plato, por favor','Pon esos platos en fila al lado del cuchillo, por favor','No pongas esos cuchillos al lado del plato, por favor'],pi:'«を» marca lo que se pone. Mira también cómo termina.',si:'Siempre con tanta educación.'}],
 pts:[
 {t:'Una luz en la montaña',s:[,['しょくどう','かみ'],,['ください']],re:[
  {v:'わすれる',s:'いぬ',con:'は',o:'さいふ',d:'みせ',f:1,es:'El perro no se olvida la billetera en la tienda'},
  {sal:['すみません','みち','は','どこ','です','か'],es:'Disculpe, ¿dónde está el camino?',ini:['Delante de «です», «どこ» va sin «に»: どこですか, ¿dónde está?']},
  {sal:['いらっしゃいませ','みせ','は','ここ','です'],es:'Bienvenidos. La tienda está aquí'}],b:[
  {v:'いく',s:'ねこ',d:'やま',he:1,dice:['Neko','No estoy perdido. La montaña está en otro lado, nada más.'],es:'El gato va hacia la montaña',n:0},
  {v:'ふるい',s:'しょくどう',con:'は',dice:['Inu, el perro','¡Huele a comida! …Y a nadie. Huele a comida y a nadie.'],es:'El comedor es viejo',n:0},
  {v:'よむ',s:'ねこ',o:'かみ',f:10,te:1,dice:['Neko','Dice «por favor». Dos veces. Nadie me pide las cosas dos veces por favor.'],es:'El gato está leyendo un papel',n:1},
  {v:'はいる',s:'いぬ',d:'しょくどう',f:13,con:'は',te:1,ini:['Con «て» y «ください» pides que alguien haga algo: はいって ください, entre, por favor.','Va al final. En el muro, a quien se lo pides va con «は». Al hablar, casi nunca se dice.'],dice:['El papel','Entren, por favor. La puerta es de las que se abren. Por ahora.'],es:'Perro, entra al comedor, por favor',n:0},
  {v:'くる',s:'さら',dice:['El plato','Bienvenidos. ¿Son dos? Dos está bien. Uno también estaba bien.'],es:'Viene un plato',n:1}],
  pr:['はる の よる 、ねこ と いぬ は とおい やま へ いく|Una noche de primavera, el gato y el perro van hacia una montaña lejana','かぜ が ふいている 。とても さむい|El viento está soplando. Hace mucho frío','いぬ が いう 。「おなか が すいた」|El perro dice: «Tengo hambre»','とおく に 、あかり が ひとつ ある|A lo lejos hay una luz','それ は ふるい しょくどう だ|Eso es un comedor viejo','ドア に かみ が ある 。ねこ は それ を よむ|En la puerta hay un papel. El gato lo lee','「ドア を あけて ください 。なか に はいって ください」|«Abran la puerta, por favor. Entren, por favor»','いぬ が いう 。「すみません 。だれか いますか」|El perro dice: «Disculpe. ¿Hay alguien?»','くらい おく で 、だれか が いう 。「いらっしゃいませ」|En el fondo oscuro alguien dice: «Bienvenidos»','おく から 、しろい さら が くる|Del fondo viene un plato blanco'],
  qs:[
  {q:'¿Qué hay a lo lejos?',r:['あかり が ひとつ ある','いえ が ひとつ ある','あかり が ふたつ ある'],l:3,si:'No estaba en el mapa.'},
  {q:'¿Qué hay en la puerta?',r:['かみ が ある','さら が ある','あかり が ある'],l:5,si:'Pide las cosas por favor.'},
  {q:'¿De dónde viene el plato blanco?',r:['おく から','ドア から','そと から'],l:9,si:'Viene solo. Nadie lo lleva.'}]},
 {t:'Las manos, por favor',s:[['まるい','て','あらう'],,['テーブル','みせる']],re:[
  {v:'ある',s:'かみ',d:'いす',md:{かみ:{a:'しろい'}},es:'En la silla hay un papel blanco'},
  {sal:['みず','を','どうぞ'],es:'Agua, adelante',ini:['«どうぞ» ofrece algo o invita: adelante. Lo que ofreces lleva «を».']},
  {sal:['いいえ','それ','は','いす','です'],es:'No. Eso es una silla'}],b:[
  {v:'まるい',s:'さら',con:'は',dice:['El plato','Gracias. Lo de la cara no se pregunta. No es nada. Es, literalmente, nada.'],es:'El plato es redondo',n:0},
  {une:[{v:'あらう',s:'ねこ',con:'は',o:'て',f:20},{v:'すわる',s:'ねこ'}],pegada:2,te:1,ini:['«て» también une dos acciones, en orden: みずを のんで、ねる. Bebe agua y se duerme. El tiempo lo pone la última: のんで、ねた, bebió y se durmió.','Hoy la segunda acción ya está puesta. Arma la primera y toca su terminación: «て», en la fila «Y sigue…». La て de «mano» es otra palabra.'],dice:['Neko','Se dice «patas». Pero lo pidió con tanta educación.'],es:'El gato se lava las manos y se sienta',n:0},
  {v:'すわる',s:'いぬ',d:'いす',f:13,con:'は',te:1,dice:['El plato','Esa no. Esa tampoco. Esa. Esa ya tiene tu forma.'],es:'Perro, siéntate en la silla, por favor',n:1},
  {v:'みせる',s:'ねこ',o:'て',f:13,con:'は',te:1,dice:['El plato','A ver. De los dos lados. …Muy bien. Muy blancas van a quedar.'],es:'Gato, muestra las manos, por favor',n:0},
  {v:'みる',s:'さら',o:'ねこ',de:'テーブル',f:10,te:1,es:'El plato está mirando al gato desde la mesa',dice:['Sensei','No tiene ojos. Ya lo sé. Pero mira. Fíjate para dónde gira.'],n:1}],
  pr:['さら は しろい 。そして 、まるい 。かお は ない|El plato es blanco. Y es redondo. No tiene cara','さら が いう 。「どうぞ 、そこ に すわって ください」|El plato dice: «Adelante, siéntense ahí, por favor»','テーブル に も かみ が ある 。「て を あらって ください」|En la mesa también hay un papel: «Lávense las manos, por favor»','ふたり は て を あらって 、すわる|Los dos se lavan las manos y se sientan','さら が いう 。「て を みせて ください」|El plato dice: «Muestren las manos, por favor»','ねこ が きく 。「さかな は ありますか」|El gato pregunta: «¿Hay pescado?»','さら が いう 。「いいえ 。さかな は もう かえりました」|El plato dice: «No. El pescado ya se fue a su casa»','さら に め は ない|El plato no tiene ojos','でも 、いつも ねこ を みている|Pero siempre está mirando al gato'],
  qs:[
  {q:'¿Cómo es el plato?',r:['しろい','あかい','とても おおきい'],l:0,si:'Y no tiene cara.'},
  {q:'¿Qué les pide el plato, ya sentados?',r:['て を みせて ください','て を あらって ください','みず を のんで ください'],l:4,si:'De los dos lados.'},
  {q:'¿Qué dice el plato del pescado?',r:['もう かえりました','まだ ここ に います','もう ねました'],l:6,si:'Nadie lo vio salir.'}]},
 {t:'Buen provecho',s:[['にく','やさい','だす'],,,['おちゃ','あまい','しお']],re:[
  {v:'みせる',s:'ゆき',o:'コップ',d:'ねこ',md:{コップ:{a:'まるい'}},es:'La nieve le muestra un vaso redondo al gato'},
  {sal:['みず','を','おねがいします'],es:'Agua, por favor, con respeto',ini:['«おねがいします» pide, como «ください», pero suena más respetuoso.']},
  {sal:['いただきます'],es:'Gracias por la comida, antes de comer'}],b:[
  {v:'だす',s:'さら',o:'にく',dice:['El plato','Sírvanse. Lo pongo encima de mí, si no les molesta. Es la costumbre.'],es:'El plato sirve la carne',n:0},
  {v:'ある',s:'やさい',con:'は',f:6,ka:1,fr:4,dice:['Inu, el perro','La pedí para quedar bien. …Está buenísima. ¿Qué verdura es esta?'],es:'¿Hay verdura?',n:0},
  {k:'carne',op:[{v:'たべる',s:'ねこ',o:'にく',dice:['Neko','No mastiques tan fuerte, perro. Quiero oír qué está haciendo la cocina.'],es:'El gato come la carne'},{v:'たべる',s:'ねこ',o:'やさい',dice:['Neko','Verdura. Yo. Que no salga de esta montaña.'],es:'El gato come la verdura'}],n:0},
  {v:'あまい',s:'おちゃ',con:'は',dice:['Neko','Yo no le puse nada. ¿Tú le pusiste algo? Tomo otro.'],es:'El té es dulce',n:0},
  {v:'いれる',s:'ねこ',o:'しお',d:'おちゃ',f:13,con:'は',te:1,dice:['El plato','Una pizca. Otra. No es por el sabor.'],es:'Gato, mete la sal en el té, por favor',n:1}],
  pr:['さら が きく 。「にく は すき ですか」|El plato pregunta: «¿Les gusta la carne?»','ねこ が いう 。「すきです 。おねがいします」|El gato dice: «Me gusta. Por favor»','いぬ が いう 。「やさい も おねがいします」|El perro dice: «Verdura también, por favor»','さら は にく と やさい を だす|El plato sirve carne y verdura','ふたり が いう 。「いただきます」|Los dos dicen: «Gracias por la comida»',{k:'carne',o:['ねこ は にく を ぜんぶ たべる|El gato se come toda la carne','ねこ は やさい を ぜんぶ たべる|El gato se come toda la verdura']},'おちゃ は あつい 。そして 、とても あまい|El té está caliente. Y es muy dulce','さら が いう 。「しお も いれて ください 。しろく なります」|El plato dice: «Pónganle también sal, por favor. Se pone blanco»','ふたり が いう 。「とても おいしいです」|Los dos dicen: «Está muy rico»'],
  qs:[
  {q:'¿Qué pide el perro?',r:['やさい も おねがいします','みず も おねがいします','おちゃ も おねがいします'],l:2,si:'Para quedar bien.'},
  {q:'¿Cómo es el té?',r:['とても あまい','すこし あまい','とても つめたい'],l:6,si:'Nadie le puso nada.'},
  {q:'¿Qué más va en el té, según el plato?',r:['しお も いれて ください','みず も いれて ください','やさい も いれて ください'],l:7,si:'No es por el sabor.'}]},
 {t:'Nueve',s:[,['よっつ'],['かぞえる','ここのつ','とお']],re:[
  {v:'だす',s:'はは',o:'やさい',md:{やさい:{a:'あまい'}},es:'Mi mamá sirve verdura dulce'},
  {v:'ある',s:'いす',d:'しょくどう',a:'いつつ',es:'En el comedor hay cinco sillas'},
  {v:'かう',s:'ねこ',con:'は',o:'りんご',a:'いくつ',f:6,ka:1,fr:4,es:'¿Cuántas manzanas compra el gato?, con cortesía',ini:['«いくつ» es «cuántos». Va donde iría el número.']}],b:[
  {v:'ねる',s:'いぬ',p:'しょくどう',f:10,te:1,dice:['Inu, el perro','Zzz… sí, por favor… zzz… con sal…'],es:'El perro está durmiendo en el comedor',n:0},
  {v:'ある',s:'コップ',d:'テーブル',a:'よっつ',ini:['La cuenta llega a diez: よっつ, cuatro; ここのつ, nueve; とお, diez.','とお es la única que no termina en つ.'],dice:['Neko','Somos dos. ¿Para quién son los otros?'],es:'En la mesa hay cuatro vasos',n:0},
  {une:[{v:'みる',s:'さら',con:'は',o:'ねこ',f:20},{v:'かぞえる',s:'さら',a:'もういちど'}],te:1,ini:['Ahora armas las dos mitades. La primera termina en «て»; detrás va la coma. Al plato lo nombras una sola vez, al principio.'],dice:['El plato','Uno, dos, tres. Perdón, ¿los desperté? Es que si no cuento, no duermo. Y si cuento, tampoco.'],es:'El plato mira al gato y cuenta una vez más',n:1},
  {v:'ある',s:'さら',a:'ここのつ',dice:['El plato','Nueve. Contándome a mí. Siempre me cuento a mí. Por las dudas.'],es:'Hay nueve platos',n:0},
  {v:'ある',s:'さら',a:'とお',f:2,fr:2,dice:['El plato','Diez. Hace mucho. Diez es un número tan cómodo.'],es:'Había diez platos',n:1}],
  pr:['そと は さむい 。ふたり は しょくどう で ねる|Afuera hace frío. Los dos duermen en el comedor','よる 、だいどころ で おと が する|De noche se oye un ruido en la cocina','さら が さら を あらっている|El plato está lavando los platos','そして 、ゆっくり かぞえる 。「ひとつ 、ふたつ 、みっつ」|Y cuenta despacio: «Uno, dos, tres»','「よっつ 、いつつ」|«Cuatro, cinco»','ねこ が きく 。「すみません 、さら は いくつ ありますか」|El gato pregunta: «Disculpe, ¿cuántos platos hay?»','さら が いう 。「ここのつ です 。むかし は とお ありました」|El plato dice: «Nueve. Hace mucho había diez»','ねこ が きく 。「もうひとつ は どこ ですか」|El gato pregunta: «¿Dónde está el otro?»','さら は なにも いわない|El plato no dice nada','ねこ を みて 、もういちど かぞえる|Mira al gato y cuenta una vez más'],
  qs:[
  {q:'¿Dónde se oye un ruido de noche?',r:['だいどころ で','しょくどう で','そと で'],l:1,si:'Agua, y alguien que cuenta.'},
  {q:'¿Cuántos platos hay ahora?',r:['ここのつ です','とお です','いつつ です'],l:6,si:'Se cuenta a sí mismo.'},
  {q:'El plato mira al gato. ¿Y después?',r:['もういちど かぞえる','もういちど あらう','もう かぞえない'],l:9,si:'Por si cambió el número.'}]},
 {t:'Coma un poco más',s:[,['ナイフ','ならべる'],['パン']],re:[
  {v:'かぞえる',s:'木',o:'りんご',a:'むっつ',es:'El árbol cuenta seis manzanas'},
  {v:'いれる',s:'だれか',o:'しお',d:'みず',f:2,fr:2,es:'Alguien metió sal en el agua'},
  {sal:['はい','さかな','が','すき'],f:6,es:'Sí. Me gusta el pescado',fr:4}],b:[
  {v:'しろい',s:'て',con:'は',po:{て:'ねこ'},dice:['Inu, el perro','Gato. Tú eras negro. Ayer eras negro.'],es:'La mano del gato es blanca',n:0},
  {v:'ならべる',s:'いぬ',o:'ナイフ',f:13,con:'は',te:1,dice:['El plato','Derechitos. Con el filo hacia adentro. Hacia adentro de la mesa, digo.'],es:'Perro, pon los cuchillos en fila, por favor',n:0},
  {v:'たべる',s:'ねこ',o:'パン',po:{パン:'あさごはん'},f:5,con:'は',fr:3,es:'El gato no quiere comer el pan del desayuno',dice:['Neko','No me entra más. Nunca había dicho eso. Que alguien lo anote.'],n:1},
  {v:'かえる',s:'ねこ',d:'いえ',f:4,he:1,con:'は',fr:3,dice:['Neko','Muy rico todo. Permiso. …¿La puerta estaba de ese lado?'],es:'El gato quiere volver a casa',n:0},
  {une:[{v:'のむ',s:'ねこ',con:'は',o:'おちゃ',f:20},{v:'ねる',s:'ねこ'}],te:1,dice:['Sensei','Redondo. Blanco. Muy quieto. No digo nada. Solo miro.'],es:'El gato toma el té y se duerme',n:1}],
  pr:['あさ 、ねこ の て は とても しろい|A la mañana, las manos del gato son muy blancas','いぬ が いう 。「て を みせて 。おなか が まるい」|El perro dice: «Muéstrame las manos. Tienes la barriga redonda»','ねこ が いう 。「だいじょうぶ 。たくさん たべた」|El gato dice: «No pasa nada. Comí mucho»','さら は パン と たまご を だす 。あさごはん だ|El plato sirve pan y huevos. Es el desayuno','いぬ は テーブル に ナイフ を ならべる|El perro pone los cuchillos en la mesa','さら が いう 。「どうぞ 、たくさん たべて ください」|El plato dice: «Adelante, coman mucho, por favor»','ねこ が いう 。「もう たべたくない 。いえ へ かえりたい」|El gato dice: «Ya no quiero comer. Quiero volver a casa»','さら が いう 。「はい 。でも 、この おちゃ を のんで ください 。しお も どうぞ」|El plato dice: «Sí. Pero tome este té, por favor. Sal también, adelante»','ねこ は おちゃ を のんで 、また ねる|El gato toma el té y se duerme otra vez','ねこ の しっぽ は とても ちいさく なった|La cola del gato se volvió muy pequeña'],
  qs:[
  {q:'¿Cómo están las manos del gato?',r:['とても しろい','とても ちいさい','とても つめたい'],l:0,si:'Ayer eran negras.'},
  {q:'¿Qué quiere el gato?',r:['いえ へ かえりたい','おちゃ が のみたい','パン が たべたい'],l:6,si:'La puerta ya no está cerca.'},
  {q:'¿Qué le pasó a la cola del gato?',r:['とても ちいさく なった','とても おおきく なった','とても しろく なった'],l:9,si:'Mañana será un dibujo.'}]},
 {t:'Mañana son diez',re:[
  {v:'ある',s:'ナイフ',d:'テーブル',a:'ななつ',es:'En la mesa hay siete cuchillos'},
  {v:'つくる',s:'おじいさん',con:'は',o:'あさごはん',p:'だいどころ',es:'El abuelo prepara el desayuno en la cocina'},
  {v:'ならべる',s:'ちち',o:'パン',a:'やっつ',es:'Mi papá pone ocho panes en fila'}],b:[
  {v:'いく',s:'いぬ',d:'だいどころ',he:1,dice:['Inu, el perro','Voy a oler un poquito. Oler no es revisar.'],es:'El perro va hacia la cocina',n:0},
  {v:'ある',s:'さら',d:'だいどころ',a:'ここのつ',dice:['Inu, el perro','Muy limpios. Muy callados. Uno me siguió con la mirada. ¿Con qué mirada?'],es:'En la cocina hay nueve platos',n:0},
  {v:'みる',s:'いぬ',o:'さら',md:{さら:{a:'あの'}},dice:['Inu, el perro','Ese dibujo es una cola. Es un dibujo. ¿Verdad que es un dibujo?'],es:'El perro mira aquel plato',n:1},
  {v:'かぞえる',s:'いぬ',o:'さら',f:13,con:'は',te:1,dice:['El plato','Cuéntelos usted. En voz alta. Despacio. A ver si a usted le da otra cosa.'],es:'Perro, cuenta los platos, por favor',n:0},
  {v:'ねる',s:'ねこ',f:10,te:1,dice:['Neko','…'],es:'El gato está durmiendo',n:1}],
  pr:['よる 、いぬ は だいどころ へ いく 。さら が ならんでいる|De noche, el perro va hacia la cocina. Los platos están en fila','いぬ は かぞえる 。「ひとつ 、ふたつ 、みっつ 、よっつ 、いつつ 、むっつ 、ななつ 、やっつ 、ここのつ」|El perro cuenta: «Uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve»','この さら に は しっぽ が ある|Este plato tiene cola','あの さら に は さかな の め が ある|Aquel plato tiene ojos de pescado','うしろ で 、だれか が きく 。「いくつ ありますか」|Atrás alguien pregunta: «¿Cuántos hay?»','いぬ が いう 。「ここのつ です 。とお は ありません」|El perro dice: «Nueve. Diez no hay»','さら が いう 。「いいえ 。あした は とお です」|El plato dice: «No. Mañana son diez»','いぬ は ねこ の そば へ はしる|El perro corre hacia donde está el gato','ねこ は ねている 。しろい 。まるい 。とても つめたい|El gato está durmiendo. Está blanco. Está redondo. Está muy frío'],
  qs:[
  {q:'¿Qué tiene «este» plato?',r:['しっぽ が ある','かお が ある','さかな の め が ある'],l:2,si:'Una cola que ya viste.'},
  {q:'¿Cuántos platos son mañana?',r:['とお です','ここのつ です','やっつ です'],l:6,si:'Ya eligió al que falta.'},
  {q:'¿Cómo está el gato mientras duerme?',r:['とても つめたい','とても あたたかい','とても あかい'],l:8,si:'Como recién lavado.'}]},
 {t:'Devuélvanlo, por favor',s:[['けす']],re:[
  {v:'たべる',s:'さら',o:'にく',con:'は',f:3,fr:2,es:'El plato no comió carne'},
  {v:'かう',s:'火',o:'りんご',a:'とお',f:2,fr:2,es:'El fuego compró diez manzanas'},
  {sal:['ごちそうさまでした','また','くる'],f:6,es:'Gracias, estuvo muy rico. Vengo otra vez, con cortesía',fr:4}],b:[
  {v:'けす',s:'いぬ',o:'でんき',dice:['Inu, el perro','Si no tiene ojos, no le molesta. Si le molesta, tiene ojos. Las dos son malas.'],es:'El perro apaga la luz',n:0},
  {une:[{v:'けす',s:'いぬ',con:'は',o:'でんき',f:20},{v:'でる',s:'いぬ',de:'しょくどう'}],te:1,dice:['Inu, el perro','¡Gracias por todo! ¡Muy amable! ¡No nos acompañe!'],es:'El perro apaga la luz y sale del comedor',n:0},
  {k:'huida',op:[{v:'はしる',s:'いぬ',o:'もり',dice:['Inu, el perro','¡Gato, agárrate! …¿Con qué? ¡No sé! ¡Agárrate!'],es:'El perro corre por el bosque'},{v:'はしる',s:'いぬ',o:'やま',dice:['Inu, el perro','¡Gato, no ruedes! ¡NO RUEDES!'],es:'El perro corre por la montaña'}],n:0},
  {v:'かえす',s:'いぬ',o:'さら',f:13,con:'は',te:1,dice:['El plato','Disculpe. Se lleva uno. Seguro que no se dio cuenta. A todos les pasa. Devuélvalo, por favor.'],es:'Perro, devuelve el plato, por favor',n:0},
  {v:'ゆれる',s:'木',f:10,te:1,dice:['Sensei','Es el viento. Es el viento, ¿no?'],es:'El árbol se está sacudiendo',n:1},
  {v:'はしる',s:'いぬ',a_:'えき',dice:['Inu, el perro','No miro para atrás. Si miro, me pide algo por favor.'],es:'El perro corre hasta la estación',n:0}],
  pr:['いぬ が いう 。「ねこ 、すぐ おきて」|El perro dice: «Gato, despierta ya»','ねこ が いう 。「かえりたくない 。あまい おちゃ が のみたい」|El gato dice: «No quiero volver. Quiero tomar té dulce»','いぬ は でんき を けして 、ねこ を もつ|El perro apaga la luz y agarra al gato','そして 、しょくどう から でる|Y sale del comedor',{k:'huida',o:['くらい もり を はしる|Corre por el bosque oscuro','くらい やま を はしる|Corre por la montaña oscura']},'かぜ が ふいて 、木 が ゆれている|El viento sopla y los árboles se sacuden','とおく で 、だれか が いう 。「すみません」|A lo lejos alguien dice: «Disculpen»','「さら を ひとつ かえして ください」|«Devuelvan un plato, por favor»','いぬ は とまらない 。えき まで はしる|El perro no se para. Corre hasta la estación','ねこ が いう 。「ごちそうさまでした」|El gato dice: «Gracias, estuvo muy rico»'],
  qs:[
  {q:'¿Qué quiere el gato?',r:['あまい おちゃ が のみたい','いえ へ かえりたい','パン が たべたい'],l:1,si:'Ayer quería otra cosa.'},
  {q:'¿Qué hay que devolver?',r:['さら を ひとつ','さら を ふたつ','ナイフ を ひとつ'],l:7,si:'El perro no lleva ningún plato.'},
  {q:'¿Hasta dónde corre el perro?',r:['えき まで','いえ まで','みせ まで'],l:8,si:'Sin mirar atrás.'}]},
 {t:'La mesa de casa',re:[
  {v:'けす',s:'ゆき',con:'は',o:'火',f:5,fr:3,es:'La nieve no quiere apagar el fuego'},
  {v:'みせる',s:'いぬ',con:'は',o:'かみ',f:13,te:1,es:'Perro, muestra el papel, por favor'},
  {une:[{v:'だす',s:'ねこ',con:'は',o:'パン',f:20},{v:'たべる',s:'ねこ'}],te:1,es:'El gato saca el pan y come'}],b:[
  {v:'かえる',s:'いぬ',d:'いえ',p:'でんしゃ',dice:['Inu, el perro','Dos boletos. Uno para mí y uno para… él. Es un gato. Lleva cola. Mire bien.'],es:'El perro vuelve a casa en tren',n:0},
  {v:'いく',s:'いぬ',d:'しょくどう',f:5,he:1,con:'は',fr:3,dice:['Inu, el perro','Nunca más. Muy amable. Nunca más.'],es:'El perro no quiere ir al comedor',n:0},
  {k:'fin',op:[{v:'ならべる',s:'ねこ',o:'さら',d:'テーブル',dice:['Neko','Uno para ti. Uno para mí. Uno por si viene alguien. …¿Y este?'],es:'El gato pone los platos en la mesa'},{v:'あらう',s:'ねこ',o:'さら',dice:['Neko','Este ya estaba limpio. Este ya estaba mojado.'],es:'El gato lava los platos'}],n:0},
  {v:'ある',s:'さら',a:'よっつ',dice:['Inu, el perro','Eran tres. Los compré yo. Tres.'],es:'Hay cuatro platos',n:0},
  {v:'つめたい',s:'さら',con:'は',md:{さら:{a:'その'}},dice:['Sensei','Yo no lo contaría en voz alta.'],es:'Ese plato está frío',n:1}],
  pr:['あさ 、ふたり は でんしゃ で いえ に かえる|A la mañana los dos vuelven a casa en tren','まど の そと は はる だ 。とても あかるい|Afuera de la ventana es primavera. Está muy claro','ねこ は もう しろくない 。でも 、まだ すこし まるい|El gato ya no está blanco. Pero todavía es un poco redondo','いぬ が いう 。「もう あの しょくどう へ いきたくない」|El perro dice: «Ya no quiero ir a aquel comedor»',{k:'fin',o:['いえ で 、ねこ は あさごはん の さら を ならべる|En casa, el gato pone los platos del desayuno','いえ で 、ねこ は あさごはん の さら を あらう|En casa, el gato lava los platos del desayuno']},'そして 、かぞえる 。「ひとつ 、ふたつ 、みっつ 、よっつ」|Y cuenta: «Uno, dos, tres, cuatro»','いぬ が いう 。「さら は みっつ だった」|El perro dice: «Los platos eran tres»','ねこ は すこし まって 、いう 。「いただきます」|El gato espera un poco y dice: «Gracias por la comida»','くらい だいどころ で 、だれか が いう 。「いらっしゃいませ」|En la cocina oscura alguien dice: «Bienvenidos»'],
  qs:[
  {q:'¿Cómo es el gato todavía?',r:['すこし まるい','とても しろい','とても つめたい'],l:2,si:'Se le va a pasar.'},
  {q:'¿Cuántos eran los platos?',r:['みっつ だった','よっつ だった','ふたつ だった'],l:6,si:'Ahora hay uno de más.'},
  {q:'¿Qué dice alguien en la cocina?',r:['「いらっしゃいませ」','「すみません」','「いただきます」'],l:8,si:'Es la cocina de casa.'}]}]};
