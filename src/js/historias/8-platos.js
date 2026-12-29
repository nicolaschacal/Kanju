// ================= Octavo cuento: nueve platos =================
// Lo cuenta Sensei. Los platos de la mesa fueron clientes, y el gato es el décimo. Nadie lo dice nunca: ni la lectura, ni Sensei, ni los personajes, ni las preguntas.
// El texto es del dueño: no se toca. La clave sigue siendo «plato»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/8-plato-anterior.js
CUENTOS.plato={t:'Nueve platos',k:'さら',muro:1,fx:1,tierra:'#6F8399',kgc:'#1F2A38',apag:['#8393A4','#6F8093'],una:'#A3B0BD',
 llega:['Es de noche. En la montaña hay un comedor.','Se escribe 皿, plato. Escríbelo.'],
 trazos:['Está frío.','Está limpio.','Hay otro al lado.','Y otro.','La mesa está puesta.'],
 kg:()=>'皿',
 fig:f=>{pone(f,'SHOKU',30,44,68,42);pone(f,'SARA',2,36,56,38)},
 mini:()=>'SARA',
 pw:['しょくどう','にく','うしろ','かぞえる','あさ','さら'],sk:['#BFD3C4','#F9BFA0','#CDBFE0','#A9BACB','#FFE08A','#C9D6F2'],
 ar:[[['SHOKU',6,8,88,80]],[['NIKU',8,10,84,78]],[['OCHA',16,8,68,72]],[['SARA',8,8,84,82]],[['ASA',6,10,88,78]],[['INU',10,8,80,84]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'ある',s:'さら',d:'テーブル',a:'よっつ',f:6,es:'En la mesa hay cuatro platos, con cortesía'},{v:'もらう',s:'おとこのひと',con:'は',o:'おちゃ',f:6,es:'El hombre recibe té, con cortesía'},{v:'おいしい',s:'にく',con:'は',a:'とても',f:6,es:'La carne está muy rica, con cortesía'},{v:'すわる',s:'いぬ',con:'は',d:'いす',f:6,es:'El perro se sienta en la silla, con cortesía'}],
 base:['さら'],
 fin:[
  {q:'La primera noche, ¿cuántos platos hay en la mesa?',r:['ここのつ あります','とお あります','やっつ あります'],p:0,l:2,si:'La mesa está puesta.'},
  {q:'¿Qué recibe el hombre?',r:['おちゃ を もらいます','にく を もらいます','パン を もらいます'],p:2,l:0,si:'Está caliente.'},
  {q:'La noche siguiente, ¿quién viene al comedor?',r:['いぬ が きます','おとこのひと が きます','だれも きません'],p:5,l:0,si:'Conoce el camino.'},
  {jp:'いぬ は ねこ に さかな を あげます',r:['El perro le da pescado al gato','El gato le da pescado al perro','El perro recibe pescado del gato'],pi:'Quien da lleva «は». Quien recibe lleva «に».',si:'Son amigos.'},
  {jp:'いす の うしろ に りんご が むっつ あります',r:['Detrás de la silla hay seis manzanas','Delante de la silla hay seis manzanas','Detrás de la silla hay ocho manzanas'],pi:'Primero la cosa, después «の» y el lugar. «むっつ» viene después de cinco.',si:'Rodaron solas.'}],
 pts:[
 {t:'La luz',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{1:0.6,2:1.6,4:0.8},ev:[{l:1,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[['しょくどう'],,['うえ'],['ここのつ'],['まえ'],['すわる']],re:[
  {v:'くる',s:'おとこのひと',d:'みせ',f:6,es:'Un hombre viene a la tienda, con cortesía'}],b:[
  {v:'ある',s:'しょくどう',d:'やま',f:6,es:'En la montaña hay un comedor, con cortesía',n:0},
  {v:'はいる',s:'ねこ',d:'しょくどう',f:6,es:'El gato entra en el comedor, con cortesía',n:0},
  {sal:['テーブル','の','うえ','に','さら','が','ある'],f:6,es:'Encima de la mesa hay un plato, con cortesía',n:0,ini:['Para decir dónde: la cosa, «の» y el lugar. テーブルの うえ: encima de la mesa.']},
  {v:'ある',s:'さら',a:'ここのつ',f:6,es:'Hay nueve platos, con cortesía',n:0,ini:['La cantidad va justo antes de «あります», sin pegamento.']},
  {sal:['テーブル','の','まえ','に','おおきい','さら','が','いる'],f:6,es:'Delante de la mesa hay un plato grande, con cortesía',n:0,ini:['Fíjate en el final. Este plato lleva «います».']},
  {v:'すわる',s:'いぬ',d:'いす',f:6,con:'は',es:'El perro se sienta en la silla, con cortesía',n:0},
  {sal:['ねこ','と','いぬ','は','すわる'],f:6,es:'El gato y el perro se sientan, con cortesía',n:0},
  {sal:['こんばんは','どうぞ'],es:'Buenas noches. Adelante',n:0,ini:['«どうぞ» ofrece algo, y también invita a pasar: adelante.']}],
  pr:['よる です 。やま に しょくどう が あります|Es de noche. En la montaña hay un comedor','ねこ と いぬ が しょくどう に はいります|El gato y el perro entran en el comedor','テーブル の うえ に さら が ここのつ あります|Encima de la mesa hay nueve platos','テーブル の まえ に おおきい さら が います|Delante de la mesa hay un plato grande','—こんばんは 。どうぞ|Buenas noches. Adelante','ねこ と いぬ は すわります|El gato y el perro se sientan'],
  qs:[
  {q:'¿Dónde hay un comedor?',r:['やま に あります','うみ に あります','もり に あります'],l:0,si:'La luz está encendida.'},
  {q:'¿Dónde están los nueve platos?',r:['テーブル の うえ に','テーブル の まえ に','いす の うえ に'],l:2,si:'Muy bien ordenados.'},
  {q:'¿Quién está delante de la mesa?',r:['おおきい さら が います','おとこのひと が います','だれも いません'],l:3,si:'Es quien atiende.'}]},
 {t:'La comida',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{2:0.7,4:1.4},ev:[{l:3,n:'come',v:0.052,d:0.2,fin:1}]},
  s:[['あげる'],['にく'],,['いただきます'],['たくさん'],['おいしい'],,['もっと']],re:[
  {v:'すわる',s:'おかあさん',d:'いす',f:6,con:'は',es:'Mamá se sienta en la silla, con cortesía'}],b:[
  {v:'あげる',s:'さら',md:{さら:{a:'おおきい'}},d:'いぬ',o:'パン',f:6,con:'は',es:'El plato grande le da pan al perro, con cortesía',n:0,ini:['«に» marca a quién se lo das: いぬに パンを あげます, le da pan al perro.']},
  {v:'たべる',s:'ねこ',o:'にく',f:6,con:'は',es:'El gato come carne, con cortesía',n:0},
  {v:'あげる',sin:1,d:'ねこ',o:'にく',f:6,ab:'そして',es:'Y le da carne al gato, con cortesía',antes:'おおきい さら は いぬ に パン を あげます|El plato grande le da pan al perro',n:0,ini:['«そして» une con lo que acabas de decir: y. Va al principio.']},
  {sal:['いただきます'],es:'Gracias por la comida',n:0,ini:['En Japón se dice antes de empezar a comer.']},
  {v:'たべる',s:'ねこ',a:'たくさん',f:6,con:'は',es:'El gato come mucho, con cortesía',n:0},
  {v:'おいしい',s:'にく',ka:1,f:6,con:'は',es:'¿Está rica la carne?, con cortesía',n:0},
  {v:'おいしい',s:'にく',a:'とても',f:6,con:'は',es:'La carne está muy rica, con cortesía',n:0},
  {sal:['もっと','どうぞ'],es:'Más, adelante',n:0}],
  pr:['おおきい さら は いぬ に パン を あげます|El plato grande le da pan al perro','そして 、ねこ に にく を あげます|Y le da carne al gato','—いただきます|Gracias por la comida','ねこ は たくさん たべます|El gato come mucho','—おいしいです か|¿Está rico?','—はい 。とても おいしいです|Sí. Está muy rico','—もっと どうぞ|Más, adelante'],
  qs:[
  {q:'¿Qué recibe el gato?',r:['にく','パン','さかな'],l:1,si:'Recién hecha.'},
  {q:'¿Quién come pan?',r:['いぬ','ねこ','おおきい さら'],l:0,si:'No deja ni una miga.'},
  {q:'¿Cómo está la comida?',r:['とても おいしいです','とても さむいです','とても ちいさいです'],l:5,si:'Y todavía hay más.'}]},
 {t:'Los otros clientes',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},pausa:{3:0.9,5:0.6}},
  s:[['うしろ'],['おちゃ','もらう'],,,['いい'],,,['しお']],re:[
  {v:'たべる',s:'おんなのひと',o:'りんご',a:'たくさん',f:6,con:'は',es:'La mujer come muchas manzanas, con cortesía'}],b:[
  {sal:['ねこ','の','うしろ','に','おとこのひと','が','いる'],f:6,es:'Detrás del gato hay un hombre, con cortesía',n:0},
  {v:'もらう',s:'おとこのひと',o:'おちゃ',f:6,con:'は',es:'El hombre recibe té, con cortesía',n:0,ini:['«もらいます» es la otra cara de «あげます»: recibir.']},
  {sal:['おとこのひと','の','まえ','に','さら','が','ある'],f:6,es:'Delante del hombre hay un plato, con cortesía',n:0},
  {v:'みる',s:'ねこ',o:'さら',md:{さら:{a:'その'}},f:6,con:'は',es:'El gato mira ese plato, con cortesía',n:0},
  {sal:['いい','さら','です','ね'],es:'Qué buen plato',n:0},
  {une:[{v:'ある',s:'おちゃ',con:'は',f:6},{v:'ある',s:'にく',con:'は',f:7}],dos:1,pegada:1,es:'Hay té, pero no hay carne, con cortesía',n:0,ini:['Entre dos ideas, «が» quiere decir «pero». Suena como el pegamento, pero va detrás de una idea entera.','La primera ya está pegada. Arma lo que sigue.']},
  {une:[{v:'ちいさい',s:'さら',md:{さら:{a:'その'}},con:'は',f:6},{v:'ある',s:'みみ',con:'が',f:6}],dos:1,pegada:2,es:'Ese plato es pequeño, pero tiene orejas, con cortesía',n:0,ini:['Ahora falta lo que va antes de «が».']},
  {v:'ある',s:'しお',d:'テーブル',f:6,es:'En la mesa hay sal, con cortesía',n:0},
  {v:'あげる',s:'おとこのひと',d:'ともだち',o:'おちゃ',f:6,con:'は',es:'El hombre le da té a su amigo, con cortesía',n:0}],
  pr:['ねこ の うしろ に おとこのひと が います 。おちゃ を もらいます|Detrás del gato hay un hombre. Recibe té','おとこのひと の まえ に さら が あります|Delante del hombre hay un plato','ねこ は その さら を みます|El gato mira ese plato','—いい さら です が 、みみ が あります ね|Es un buen plato, pero tiene orejas','—はい 。わたし の ともだち です|Sí. Es mi amigo','おとこのひと は ともだち に おちゃ を あげます|El hombre le da té a su amigo'],
  qs:[
  {q:'¿Dónde está el hombre?',r:['ねこ の うしろ に','ねこ の まえ に','テーブル の うえ に'],l:0,si:'Viene seguido.'},
  {q:'¿Qué tiene ese plato?',r:['みみ が あります','くち が あります','め が あります'],l:3,si:'Es un buen plato.'},
  {q:'¿A quién le da té el hombre?',r:['ともだち に あげます','ねこ に あげます','いぬ に あげます'],l:5,si:'Lo comparten todo.'}]},
 {t:'La cuenta',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},calla:{3:600},pausa:{1:0.8,2:0.4,3:1.3,4:1,5:0.8}},
  s:[['よっつ'],['いつつ'],['むっつ'],['ななつ'],['やっつ'],['かぞえる'],['あした','とお']],re:[
  {v:'もらう',s:'こども',o:'りんご',a:'みっつ',f:6,con:'は',es:'El niño recibe tres manzanas, con cortesía'}],b:[
  {v:'ある',s:'さら',a:'よっつ',f:6,es:'Hay cuatro platos, con cortesía',n:0},
  {v:'たべる',s:'いぬ',o:'パン',a:'いつつ',f:6,con:'は',es:'El perro come cinco panes, con cortesía',n:0},
  {v:'かう',s:'おとこのひと',o:'りんご',a:'むっつ',f:6,con:'は',es:'El hombre compra seis manzanas, con cortesía',n:0},
  {v:'ある',s:'いす',d:'しょくどう',a:'ななつ',f:6,es:'En el comedor hay siete sillas, con cortesía',n:0},
  {v:'ある',s:'さら',d:'だいどころ',a:'やっつ',f:6,es:'En la cocina hay ocho platos, con cortesía',n:0,ini:['No los confundas: «よっつ», cuatro; «やっつ», ocho.']},
  {sal:['おおきい','さら','は','さら','を','かぞえる'],f:6,es:'El plato grande cuenta los platos, con cortesía',n:0},
  {sal:['あした','は','とお','です'],es:'Mañana son diez',n:0,ini:['«とお», diez, es la única que no termina en «つ».']},
  {sal:['いい','です','ね'],es:'Qué bien',n:0}],
  pr:['よる です 。おおきい さら は さら を かぞえます|Es de noche. El plato grande cuenta los platos','—ひとつ 、ふたつ 、みっつ 、よっつ 、いつつ|Uno, dos, tres, cuatro, cinco','_むっつ 、ななつ 、やっつ 、ここのつ|Seis, siete, ocho, nueve','_あした は とお です|Mañana son diez','ねこ は おおきい さら を みます|El gato mira al plato grande','—いいです ね|Qué bien'],
  qs:[
  {q:'¿Qué hace el plato grande?',r:['さら を かぞえます','さら を かいます','さら を つくります'],l:0,si:'Todas las noches.'},
  {q:'¿Cuántos son mañana?',r:['とお です','ここのつ です','やっつ です'],l:3,si:'Un número redondo.'},
  {q:'¿A quién mira el gato?',r:['おおきい さら を みます','いぬ を みます','おとこのひと を みます'],l:4,si:'Le gusta cómo cuenta.'}]},
 {t:'La mañana',
  amb:{cama:{n:'pajaros',v:0.04,ci:0.15,cf:4.9},pausa:{3:0.9,5:0.7,7:0.9},ev:[{l:7,n:'puerta-abre',v:0.069,d:0.05,fin:1}]},
  s:[['あさ'],['まるい'],['しろい','しっぽ'],,['だいじょうぶ']],re:[
  {v:'ある',s:'りんご',a:'やっつ',f:6,es:'Hay ocho manzanas, con cortesía'}],b:[
  {sal:['あさ','です'],es:'Es de mañana',n:0},
  {sal:['ねこ','は','おなか','が','まるい'],f:6,es:'El gato tiene la barriga redonda, con cortesía',n:0},
  {v:'しろい',s:'しっぽ',po:{しっぽ:'いぬ'},f:6,con:'は',es:'La cola del perro es blanca, con cortesía',n:0},
  {sal:['て','と','しっぽ','が','しろい'],f:6,es:'Tiene las manos y la cola blancas, con cortesía',n:0},
  {sal:['だいじょうぶ','です','か'],es:'¿Estás bien?',n:0},
  {une:[{v:'いたい',s:'おなか',con:'は',f:7},{v:'さむい',sin:1,f:6}],dos:1,es:'No me duele la barriga, pero tengo frío, con cortesía',n:0,ini:['Esta vez la armas entera: una idea, «が» y la otra.']},
  {v:'かえる',s:'ねこ',f:7,con:'は',ab:'でも',es:'Pero el gato no vuelve, con cortesía',antes:'いぬ は いえ に かえります|El perro vuelve a casa',n:0,ini:['«でも» también es «pero», y va al principio de una frase nueva.']},
  {v:'あげる',s:'さら',md:{さら:{a:'おおきい'}},d:'ねこ',o:'ごはん',f:6,con:'は',es:'El plato grande le da comida al gato, con cortesía',n:0}],
  pr:['あさ です 。ねこ は おなか が まるいです|Es de mañana. El gato tiene la barriga redonda','て と しっぽ が しろいです|Tiene las manos y la cola blancas','いぬ は ねこ を みます|El perro mira al gato','—だいじょうぶ です か|¿Estás bien?','—だいじょうぶ です が 、さむいです|Estoy bien, pero tengo frío','おおきい さら は ねこ に ごはん を あげます|El plato grande le da comida al gato','—もっと どうぞ|Más, adelante','いぬ は いえ に かえります 。でも 、ねこ は かえりません|El perro vuelve a casa. Pero el gato no vuelve'],
  qs:[
  {q:'¿Cómo es la barriga del gato?',r:['まるいです','ちいさいです','しろいです'],l:0,si:'Comió mucho.'},
  {q:'¿Cómo es la cola del gato?',r:['しろいです','まるいです','ながいです'],l:1,si:'Las manos también.'},
  {q:'¿Quién vuelve a casa?',r:['いぬ が かえります','ねこ が かえります','だれも かえりません'],l:7,si:'Le espera un largo camino.'}]},
 {t:'Diez',
  amb:{cama:{n:'grillos-noche',v:0.16,ci:0.15,cf:11.01},calla:{2:600},pausa:{1:1.6,2:1.2,3:1.4,4:1.2,6:0.8},ev:[{l:0,n:'puerta-abre',v:0.069,d:0.05,fin:1},{l:6,n:'come',v:0.052,d:0.2,fin:1}]},
  s:[,,,,['たまご'],['ねこさん']],re:[
  {sal:['いす','の','うしろ','に','ねこ','が','いる'],f:6,es:'Detrás de la silla hay un gato, con cortesía'}],b:[
  {v:'くる',s:'いぬ',d:'しょくどう',f:6,es:'El perro viene al comedor, con cortesía',n:0},
  {sal:['テーブル','の','うえ','に','さら','が','とお','ある'],f:6,es:'Encima de la mesa hay diez platos, con cortesía',n:0},
  {v:'しろい',s:'さら',md:{さら:{a:'ちいさい'}},f:6,con:'は',es:'El plato pequeño es blanco, con cortesía',n:0},
  {sal:['いぬ','は','さら','の','まえ','に','すわる'],f:6,es:'El perro se sienta delante del plato, con cortesía',n:0},
  {v:'もらう',s:'いぬ',o:'たまご',f:6,con:'は',es:'El perro recibe un huevo, con cortesía',n:0},
  {sal:['こんばんは','ねこさん'],es:'Buenas noches, señor gato',n:0,ini:['«さん» se pega a un nombre para tratarlo con respeto.']},
  {v:'あげる',sin:1,d:'ねこ',o:'おちゃ',f:6,ab:'そして',es:'Y le da té al gato, con cortesía',antes:'いぬ は にく を もらいます|El perro recibe carne',n:0},
  {sal:['いただきます','とても','おいしい'],f:6,es:'Gracias por la comida. Está muy rico, con cortesía',n:0}],
  pr:['つぎ の よる です 。いぬ が しょくどう に きます|Es la noche siguiente. El perro viene al comedor','テーブル の うえ に さら が とお あります|Encima de la mesa hay diez platos','ちいさい さら は しろいです 。しっぽ が あります|El plato pequeño es blanco. Tiene cola','いぬ は その さら の まえ に すわります|El perro se sienta delante de ese plato','—こんばんは 、ねこさん|Buenas noches, señor gato','いぬ は にく を もらいます 。そして 、ねこ に おちゃ を あげます|El perro recibe carne. Y le da té al gato','—いただきます|Gracias por la comida','_とても おいしいです|Está muy rico'],
  qs:[
  {q:'¿Cuántos platos hay encima de la mesa?',r:['とお あります','ここのつ あります','ななつ あります'],l:1,si:'Como dijo.'},
  {q:'¿Cómo es el plato pequeño?',r:['しろいです','まるいです','あたらしいです'],l:2,si:'Y tiene cola.'},
  {q:'¿Dónde se sienta el perro?',r:['その さら の まえ に','その さら の うしろ に','おおきい さら の まえ に'],l:3,si:'Es su lugar.'}]}]};
