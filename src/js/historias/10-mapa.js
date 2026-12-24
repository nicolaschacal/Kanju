// ================= Décimo cuento: el mapa =================
CUENTOS.mapa={t:'El mapa que invitaba',k:'ちず',muro:1,cortes:1,pasado:0,fila:5,tierra:'#A6B06C',kgc:'#2C3014',apag:['#A5AB84','#8D946B'],una:'#BFC5A0',
 llega:['En el suelo hay un papel doblado en ocho. Cuando lo abres, ya está marcado dónde estás. Nadie lo marcó.','Es un mapa muy educado. Primero pregunta adónde vas. Después pregunta si quieres compañía. Después ya no pregunta.','Escribe 地図. A la izquierda, la tierra. A la derecha, un marco con algo adentro que quiere salir. Trece trazos. No te salgas del camino.'],
 trazos:['La tierra. Pisa firme.','Ahora el marco. Fíjate bien por dónde entras.','Algo se movió adentro del marco. Era una calle.',''],
 kg:()=>'図',
 fig:(f,m)=>{pone(f,'MACHI',42,58,54,25);pone(f,'CHIZU',4,40,62,38);if(m>=5)pone(f,'HASHI',62,40,36,16)},
 mini:()=>'CHIZU',
 pw:['ちず','はし','まち','かど','ぎんこう','こうえん','こうばん','いえ'],sk:['#BFE3F5','#D8D2E6','#C9CFA2','#C6E79C','#3F4A86','#5A4F7A','#FFD27A','#C9D6F2'],
 ar:[[['CHIZU',8,8,84,82]],[['HASHI',2,8,66,52],['MACHI',42,40,56,54]],[['KADO',8,8,58,78],['GINKO',56,8,42,46]],[['KOEN',8,10,82,80]],[['KOBAN',12,8,76,82]],[['CHIZU',22,8,72,78]],[['MISE',28,12,70,74],['HASHI',2,6,54,38]],[['IE',4,10,58,68],['HASHI',46,8,52,42]]],
 para:[[],['ところ','にし'],['こっち','あっち','みなみ','\u2060きた','どの'],['あそこ'],['ひがし','どちら','こちら'],['へん'],[],[]],
 ex:[{v:'いく',s:'はは',d:'かいもの',f:6,tb:1},{v:'ある',s:'としょかん',d:'むこう',f:6,po:{むこう:'こうえん'}},{v:'わたる',s:'いもうと',o:'こうさてん',f:6},{v:'さがす',s:'おまわりさん',con:'は',o:'いえ',f:12},{v:'ちかい',s:'えき',con:'は',f:7}],
 base:['ちず'],
 fin:[
  {q:'El hermano ya quiere volver. ¿Qué contesta el mapa?',r:['まだ りんご が ありません','もう みせ が ありません','まだ はし が ありません'],p:3,l:8,si:'Las manzanas eran la excusa.'},
  {q:'Según el policía, ¿dónde está el puente?',r:['ひがし に も 、にし に も あります','こうえん の よこ に あります','もう ありません'],p:4,l:6,si:'Un puente para cada lado.'},
  {q:'Dicen que no. ¿Qué le pasa a la ciudad?',r:['すこし ちいさく なります','すこし おおきく なります','すこし くらく なります'],p:5,l:5,si:'Vive de los que dicen sí.'},
  {jp:'あに は いもうと と さかな を かい に いきました',r:['Mi hermano mayor fue con mi hermanita a comprar pescado','Mi hermano mayor va con mi hermanita a comprar pescado','Mi hermano mayor compró pescado para mi hermanita'],pi:'«に いく» dice a qué va alguien. Y el final, si ya pasó.',si:'Todavía no vuelven.'},
  {jp:'\u2060きた の こうえん で やすみませんか',r:['¿No quieres descansar en el parque del norte?','No descanso en el parque del norte','Descansemos en el parque del norte'],pi:'Termina en «か»: ¿alguien cuenta algo, o te invita?',si:'Puedes decir que no.'}],
 pts:[
 {t:'Un mapa en el suelo',s:[['かいもの','でかける'],,,['はし','むこう']],re:[
  {sal:['シャツ','を','かい','に','いく'],f:6,es:'Voy a comprar una camisa, con cortesía',fr:4,ini:['Para decir a qué vas, quítale «ます» a la acción y pon «に いく»: かいます, かいに いく, ir a comprar.']},
  {sal:['パン','を','ひとつ','おねがい'],es:'Un pan, por favor (a alguien de la familia)',ini:['«おねがい» es «por favor», en familia. Con cortesía: おねがいします.']},
  {v:'はれる',s:'そら',a:'ゆっくり',f:6,fr:4,es:'El cielo se despeja despacio, con cortesía'}],b:[
  {v:'いく',s:'あに',d:'かいもの',f:6,fr:4,dice:['Mi hermano mayor','Tres manzanas. Vamos y volvemos. ¿Qué puede pasar en tres manzanas?'],es:'Mi hermano mayor va de compras, con cortesía',n:0,ini:['Si a lo que vas es un nombre, no le quitas nada: かいものに いく, ir de compras.']},
  {sal:['ふたり','で','でかける'],f:6,fr:4,es:'Salimos los dos juntos, con cortesía',dice:['Mi hermano mayor','Yo voy adelante. Soy el mayor. Yo sé dónde queda todo.'],n:0,ini:['«ふたりで» es «los dos juntos». Aquí «で» dice cuántos son los que van.']},
  {v:'ふるい',s:'ちず',f:6,con:'は',fr:4,dice:['El mapa','Antiguo. Se dice antiguo. Buenos días.'],es:'El mapa es viejo, con cortesía',n:1},
  {v:'ある',s:'みせ',d:'むこう',f:6,con:'は',po:{むこう:'はし'},fr:4,dice:['El mapa','Está aquí nomás. Del otro lado. Todo lo bueno está del otro lado.'],es:'La tienda está del otro lado del puente, con cortesía',n:0},
  {v:'いく',d:'みせ',he:1,a:'いっしょに',sin:1,f:7,ka:1,fr:4,es:'¿No quieren ir juntos a la tienda?',dice:['El mapa','¿No quieren que vayamos juntos? Pregunto. Todavía pregunto.'],ini:['«ませんか» tiene forma de «no», pero muchas veces invita: かいませんか, ¿no quieren comprar?','Al invitar no hace falta nombrar a nadie: el lugar con «へ», la acción en «ません» y, al final, «か».','Como pregunta, se puede contestar que no. Recuérdalo.','Y para aceptar: いいですね, qué buena idea.'],n:1}],
  pr:['きょう は いい てんき です|Hoy hace buen tiempo','あさ 、わたし は あに と かいもの に でかけます|A la mañana salgo de compras con mi hermano mayor','はは が いいます 。「りんご を みっつ 、おねがい」|Mi mamá dice: «Tres manzanas, por favor»','ふたり で りんご を かい に いきます|Vamos los dos a comprar manzanas','みち に 、ふるい ちず が おちています|En el camino hay un mapa viejo tirado','ちず が いいます 。「すみません 。どこ へ いきますか」|El mapa dice: «Disculpen. ¿Adónde van?»','あに が いいます 。「みせ へ いきます」|Mi hermano mayor dice: «Vamos a la tienda»','ちず が いいます 。「みせ は はし の むこう です」|El mapa dice: «La tienda está del otro lado del puente»','「いっしょに いきませんか」|«¿No quieren ir juntos?»','あに が いいます 。「いい です ね 。おねがいします」|Mi hermano mayor dice: «Qué buena idea. Por favor»'],
  qs:[
  {q:'¿Qué encarga la mamá?',r:['りんご を みっつ','りんご を ふたつ','パン を みっつ'],l:2,si:'Era un encargo muy simple.'},
  {q:'¿Dónde está el mapa?',r:['みち に おちています','はし に おちています','にわ に おちています'],l:4,si:'Con la cara para arriba.'},
  {q:'Según el mapa, ¿dónde está la tienda?',r:['はし の むこう です','はし の した です','えき の むこう です'],l:7,si:'¿Qué puente? Ayer no había ninguno.'}]},
 {t:'Ya no pregunta',s:[['わたる','ましょう','まち','よこ'],,['たてもの','ちかい','ぎんこう']],re:[
  {v:'でかける',s:'いもうと',a:'まいにち',con:'は',f:6,fr:4,es:'Mi hermanita sale de casa todos los días, con cortesía'},
  {v:'のむ',o:'おちゃ',sin:1,ka:1,f:7,fr:4,es:'¿No quieres beber té?'},
  {sal:['しらない','ひと','が','はし','に','いる'],f:6,es:'En el puente hay una persona que no conozco, con cortesía',fr:4,ini:['«しらない», delante de un nombre, es «que no conozco»: しらない ひと.']}],b:[
  {v:'わたる',o:'はし',sin:1,f:24,fr:4,ini:['«ましょう» es «hagámoslo»: いきましょう, vamos. Ocupa el lugar de «ます». Pégalo detrás de la acción: ella cambia sola. Tampoco se nombra a nadie.','Suena amable, y muchas veces no espera respuesta: da por hecho que quieres.'],dice:['Mi hermano mayor','Nunca había visto este puente. Pero tampoco había mirado.'],es:'Crucemos el puente',n:0},
  {v:'だ',s:'まち',con:'は',nb:'ところ',md:{ところ:{a:'しずか'}},f:6,fr:4,es:'La ciudad es un lugar silencioso, con cortesía',dice:['Sensei','Ni un perro. Ni una radio. Alguien barrió hace muy poco.'],n:0},
  {v:'ある',s:'たてもの',d:'にし',po:{にし:'はし'},f:6,fr:4,es:'Al oeste del puente hay un edificio, con cortesía',dice:['El mapa','Precioso, ¿verdad? Lo dibujé esta mañana. Digo: lo hicieron esta mañana.'],n:1},
  {v:'ちかい',s:'みせ',f:6,con:'は',fr:4,dice:['El mapa','Muy cerca. Ahora mismo está muy cerca. No pestañeen.'],es:'La tienda está cerca, con cortesía',n:0},
  {v:'ある',s:'みせ',d:'よこ',f:6,con:'は',po:{よこ:'ぎんこう'},fr:4,ini:['«よこ» es el costado de cualquier cosa. «となり», lo vecino: la casa o la silla de al lado.'],dice:['El mapa','Al lado del banco. De este lado. O del otro. Avancemos.'],es:'La tienda está al lado del banco, con cortesía',n:1}],
  pr:['ちず が いいます 。「はし を わたりましょう」|El mapa dice: «Crucemos el puente»','はし の むこう に 、しらない まち が あります|Del otro lado del puente hay una ciudad que no conozco','たてもの は おおきくて 、ふるいです|Los edificios son grandes y viejos','とても しずかな ところ です 。だれも いません|Es un lugar muy silencioso. No hay nadie','あに が ききます 。「みせ は ちかいですか」|Mi hermano mayor pregunta: «¿La tienda está cerca?»','ちず が いいます 。「はい 、ちかいです 。はし の にし です」|El mapa dice: «Sí, está cerca. Está al oeste del puente»','「ぎんこう の よこ です 。いきましょう」|«Está al lado del banco. Vamos»','ちず は 、もう ききません|El mapa ya no pregunta'],
  qs:[
  {q:'¿Cómo es la ciudad?',r:['とても しずかです','とても あかるいです','とても さむいです'],l:3,si:'Las ventanas también se callan.'},
  {q:'Según el mapa, ¿dónde está la tienda ahora?',r:['はし の にし です','はし の した です','はし の うえ です'],l:5,si:'Respondió demasiado rápido.'},
  {q:'El mapa sigue hablando. ¿Qué ya no hace?',r:['もう ききません','もう わらいません','もう いきません'],l:7,si:'Ya sabe la respuesta.'}]},
 {t:'La misma esquina',s:[['こうえん'],['かど','まがる','まっすぐ']],re:[
  {v:'ある',s:'うみ',d:'にし',po:{にし:'まち'},con:'は',f:6,fr:4,es:'El mar está al oeste de la ciudad, con cortesía'},
  {sal:['どの','たてもの','も','たかい'],f:6,es:'Todos los edificios son altos, con cortesía',fr:4,ini:['«どの» es «cuál», entre varios. Si después del nombre va «も», son todos: どの みちも, todos los caminos.']},
  {sal:['えき','は','こっち','だ','よ'],es:'¡La estación es por aquí! (entre amigos)',ini:['«こっち» es «por aquí», entre amigos o en familia. «あっち», por allá.']}],b:[
  {v:'ある',s:'こうえん',d:'みなみ',f:6,con:'は',po:{みなみ:'ぎんこう'},fr:4,es:'El parque está al sur del banco, con cortesía',dice:['El mapa','El parque, sí. ¿Dije tienda? El parque está al sur del banco.'],n:0},
  {k:'esquina',op:[{v:'まがる',s:'あに',o:'かど',f:6,con:'は',fr:4,dice:['Mi hermano mayor','Por aquí. Confía en mí. Tengo un presentimiento y un mapa.'],es:'Mi hermano mayor dobla la esquina, con cortesía'},{v:'いく',s:'あに',a:'まっすぐ',f:6,con:'は',fr:4,dice:['Mi hermano mayor','Derecho. Nadie se pierde yendo derecho. Es geometría.'],es:'Mi hermano mayor va derecho, con cortesía'}],n:0},
  {v:'ある',s:'ぎんこう',d:'あっち',f:6,con:'は',fr:4,es:'El banco también está por allá, con cortesía',wa:'にも',dice:['Mi hermano mayor','Otro banco. Igual al de antes. Con la misma paloma.'],n:1},
  {v:'まがる',s:'ちず',o:'かど',f:4,con:'は',fr:3,dice:['El mapa','Una más. Es la última esquina. Siempre es la última esquina.'],es:'El mapa quiere doblar la esquina',n:0},
  {v:'ある',s:'みせ',d:'\u2060きた',f:6,con:'は',fr:4,es:'La tienda está al norte, con cortesía',dice:['Sensei','Mira el papel. Cada vez que avanzan, la dibuja un poquito más allá.'],n:1}],
  pr:['ぎんこう の よこ に 、みせ は ありません|Al lado del banco no está la tienda','ちず が いいます 。「みせ は みなみ です 。こうえん の よこ です」|El mapa dice: «La tienda está al sur. Está al lado del parque»','「かど を まがりましょう」|«Doblemos la esquina»','あに が いいます 。「こっち だ よ」|Mi hermano mayor dice: «¡Es por aquí!»',{k:'esquina',o:['あに は かど を まがります|Mi hermano mayor dobla la esquina','あに は まっすぐ いきます|Mi hermano mayor va derecho']},'でも 、また おなじ ぎんこう が あります|Pero otra vez está el mismo banco','わたし が いいます 。「あっち かな」|Yo digo: «¿Será por allá?»','どの みち も 、おなじ ぎんこう に つきます|Todos los caminos llegan al mismo banco','ちず が いいます 。「みせ は \u2060きた です 。ちかいです」|El mapa dice: «La tienda está al norte. Está cerca»','みせ は いつも むこう です|La tienda está siempre del otro lado'],
  qs:[
  {q:'Antes de doblar la esquina, ¿dónde dice el mapa que está la tienda?',r:['みなみ です','\u2060きた です','はし の した です'],l:1,si:'Por ahora.'},
  {q:'¿Qué encuentran otra vez?',r:['おなじ ぎんこう','おなじ こうえん','おなじ はし'],l:5,si:'El banco los reconoce.'},
  {q:'¿Dónde está siempre la tienda?',r:['むこう です','ここ です','ちかく です'],l:9,si:'Nunca de este lado.'}]},
 {t:'Los que vinieron antes',s:[['あそぶ'],,['さがす']],re:[
  {v:'まがる',s:'でんしゃ',o:'かど',f:6,fr:4,es:'El tren dobla la esquina, con cortesía'},
  {v:'ちかい',s:'おうち',con:'は',ka:1,f:6,fr:4,es:'¿Su casa está cerca?, con cortesía',ini:['«おうち» es la casa de otro, con cortesía. La tuya es «いえ».']},
  {sal:['みち','が','わかる'],f:7,es:'No sé el camino, con cortesía',fr:4,ini:['«わかる» es entender o saber. Lo que se sabe, o no, lleva «が».']}],b:[
  {v:'あそぶ',s:'こ',md:{こ:{a:'ちいさい'}},p:'あそこ',f:12,te:1,fr:4,es:'Un niño pequeño está jugando allá, con cortesía',dice:['Mi hermano mayor','Mira, gente. Por fin gente. …¿A qué están jugando?'],n:0},
  {v:'わらう',s:'こ',f:14,con:'は',md:{こ:{a:'ちいさい'}},te:1,dice:['Sensei','Se columpian muy derechos. Nadie los empuja.'],es:'El niño pequeño no se está riendo, con cortesía',n:0},
  {v:'さがす',s:'あに',o:'みせ',f:12,te:1,fr:4,dice:['Mi hermano mayor','Ya no quiero manzanas. Pero si dejo de buscar la tienda, tengo que buscar otra cosa.'],es:'Mi hermano mayor está buscando la tienda, con cortesía',n:1},
  {v:'かえる',s:'あに',d:'いえ',f:4,he:1,con:'は',fr:3,dice:['Mi hermano mayor','Se terminó el paseo. Quiero volver. Quiero volver para allá. ¿Para allá?'],es:'Mi hermano mayor quiere volver a casa',n:0},
  {v:'ある',s:'みせ',d:'どこ',con:'は',f:6,ka:1,fr:4,es:'¿Dónde está la tienda?, con cortesía',dice:['El mapa','¿Dónde? Aquí nomás. Si falta tan poquito.'],n:1}],
  pr:['あそこ は こうえん です 。こども が ふたり います|Aquello es un parque. Hay dos niños','ふたり は あそんでいます 。でも 、わらっていません|Los dos están jugando. Pero no se están riendo','わたし が ききます 。「みせ を さがしています 。どこ ですか」|Yo pregunto: «Estamos buscando la tienda. ¿Dónde está?»','ひとり が いいます 。「こっち」|Uno dice: «Por aquí»','もうひとり が いいます 。「あっち」|El otro dice: «Por allá»','あに が ききます 。「いえ は どこ？」|Mi hermano mayor pregunta: «¿Dónde está su casa?»','ひとり が いいます 。「わからない 。ちず と いっしょに きた」|Uno dice: «No sé. Vinimos con el mapa»','あに が いいます 。「もう かえりたい」|Mi hermano mayor dice: «Ya quiero volver»','ちず が いいます 。「まだ りんご が ありません 。いきましょう」|El mapa dice: «Todavía no hay manzanas. Vamos»'],
  qs:[
  {q:'¿Cuántos niños hay en el parque?',r:['ふたり います','ひとり います','よにん います'],l:0,si:'Los columpios son dos.'},
  {q:'¿Cómo están los niños del parque?',r:['わらっていません','わらっています','もう あそんでいません'],l:1,si:'Hace mucho que juegan.'},
  {q:'¿Con quién llegaron los niños?',r:['ちず と','はは と','あに と'],l:6,si:'También iban a la tienda.'}]},
 {t:'El policía',s:[['こうさてん','こうばん'],['おまわりさん']],re:[
  {v:'さがす',s:'いもうと',o:'ねこ',p:'あそこ',f:12,fr:4,te:1,es:'Mi hermanita está buscando al gato allá, con cortesía'},
  {v:'だ',s:'えき',nb:'どちら',con:'は',ka:1,f:6,fr:4,es:'¿Por dónde queda la estación?, con cortesía',ini:['«どちら» es «por dónde», con cortesía.']},
  {v:'だ',s:'だいどころ',nb:'こちら',con:'は',f:6,fr:4,es:'La cocina es por aquí, con cortesía',ini:['«こちら» es «こっち», pero con cortesía. Con extraños, usa esta.']}],b:[
  {v:'ある',s:'こうばん',d:'ひがし',f:6,po:{ひがし:'こうさてん'},fr:4,es:'El puesto de policía está al este de la intersección, con cortesía',dice:['Mi hermano mayor','¡Una luz roja! ¡Un policía! Los policías saben dónde queda todo.'],n:0},
  {v:'いる',s:'おまわりさん',d:'こうばん',f:6,fr:4,dice:['El policía','Pasen, pasen. Siéntense. ¿También los trajo el mapa?'],es:'En el puesto de policía hay un policía, con cortesía',n:0},
  {v:'わたる',s:'あに',o:'こうさてん',f:8,fr:5,dice:['Mi hermano mayor','Miré a los dos lados. No viene nadie. Nunca viene nadie.'],es:'Mi hermano mayor cruzó la intersección, con cortesía',n:1},
  {v:'さがす',s:'おまわりさん',o:'いえ',f:12,con:'も',tb:1,te:1,fr:4,dice:['El policía','Hace un tiempo. El café ya se enfrió. Se enfrió varias veces.'],es:'El policía también está buscando la casa, con cortesía',n:0},
  {une:[{v:'かぶる',s:'おまわりさん',con:'は',o:'ぼうし',f:20},{v:'みる',s:'おまわりさん',o:'ちず',f:6}],te:1,fr:4,ini:['Con dos mitades, el «ます» va una sola vez, al final: ねて、おきます.'],dice:['El policía','Este puente lo conozco. Y este. Y este. Son el mismo.'],es:'El policía se pone el sombrero y mira el mapa, con cortesía',n:1}],
  pr:['こうさてん の むこう に 、こうばん が あります|Del otro lado de la intersección hay un puesto de policía','おまわりさん が いいます 。「こちら へ どうぞ」|El policía dice: «Pasen por aquí»','あに が いいます 。「すみません 。いえ へ かえりたいです」|Mi hermano mayor dice: «Disculpe. Queremos volver a casa»','おまわりさん が ききます 。「おうち は どちら ですか」|El policía pregunta: «¿Por dónde queda su casa?»','あに が いいます 。「はし の ひがし です」|Mi hermano mayor dice: «Está al este del puente»','おまわりさん は くろい ぼうし を かぶって 、ちず を みます|El policía se pone un sombrero negro y mira el mapa','「はし は ひがし に も 、にし に も あります」|«El puente está al este, y también al oeste»','「みなみ に も 、\u2060きた に も あります」|«Y al sur, y también al norte»','わたし が ききます 。「おまわりさん の おうち は どちら ですか」|Yo pregunto: «¿Por dónde queda su casa, señor policía?»','おまわりさん が いいます 。「わかりません 。さがしています」|El policía dice: «No sé. La estoy buscando»'],
  qs:[
  {q:'¿Qué quiere el hermano mayor?',r:['いえ へ かえりたいです','みせ へ いきたいです','こうばん で やすみたいです'],l:2,si:'Las manzanas ya no importan.'},
  {q:'Según el hermano, ¿dónde queda la casa?',r:['はし の ひがし です','はし の にし です','はし の みなみ です'],l:4,si:'Falta saber cuál puente.'},
  {q:'Le preguntan al policía dónde vive él. ¿Qué dice?',r:['「わかりません」','「はし の ひがし です」','「とても ちかいです」'],l:9,si:'Él también traía un mapa.'}]},
 {t:'No, gracias',s:[['としょかん']],re:[
  {v:'わたる',s:'こども',o:'こうさてん',f:8,fr:5,es:'Un niño cruzó la intersección, con cortesía'},
  {v:'いる',s:'おまわりさん',d:'どこ',con:'は',ka:1,f:6,fr:4,es:'¿Dónde está el policía?, con cortesía'},
  {v:'あかるい',s:'そら',po:{そら:'ひがし'},con:'は',f:8,fr:5,es:'El cielo del este estaba claro, con cortesía'}],b:[
  {v:'ある',s:'としょかん',d:'へん',md:{へん:{a:'この'}},f:6,fr:4,es:'En esta zona hay una biblioteca, con cortesía',dice:['El mapa','Tiene camas. ¿Dije camas? Tiene libros. Muchos se quedaron a leer.'],n:0},
  {v:'やすむ',s:'あに',f:7,con:'は',fr:4,ini:['A «ませんか» y a «ましょう» se les puede decir que no: いいえ、やすみません.','Suena cortante. A una persona se le dice すみません、ちょっと…, y se deja sin terminar. A un mapa, no.'],dice:['Mi hermano mayor','No me siento. Aquí el que se sienta se queda. Mira a los del parque.'],es:'Mi hermano mayor no descansa, con cortesía',n:0},
  {v:'いく',s:'あに',d:'としょかん',f:7,con:'は',fr:4,dice:['El mapa','Qué pena. Ya les había dibujado las sillas.'],es:'Mi hermano mayor no va a la biblioteca, con cortesía',n:1},
  {v:'ちいさい',s:'まち',f:6,con:'は',fr:4,dice:['Sensei','Hace un rato era más grande. Dijeron que no dos veces. Cuenta las calles.'],es:'La ciudad es pequeña, con cortesía',n:0},
  {v:'かえる',s:'ちず',d:'いえ',f:5,con:'は',fr:3,dice:['El mapa','¿Yo? ¿A casa? …A mí nunca me invitaron a ninguna parte.'],es:'El mapa no quiere volver a casa',n:1}],
  pr:['よる です 。ちず が いいます 。「この へん に としょかん が あります 。いい ところ です」|Es de noche. El mapa dice: «En esta zona hay una biblioteca. Es un buen lugar»','ちず が また ききます 。「やすみませんか」|El mapa pregunta otra vez: «¿No quieren descansar?»','わたし が いいます 。「いいえ 、やすみません」|Yo digo: «No, no descansamos»','ちず が いいます 。「いきましょう」|El mapa dice: «Vamos»','わたし が いいます 。「いいえ 、いきません」|Yo digo: «No, no vamos»','ちず の まち が すこし ちいさく なります|La ciudad del mapa se vuelve un poco más pequeña','ちず に 、もう としょかん は ありません|En el mapa ya no está la biblioteca','わたし が いいます 。「いえ へ かえりましょう」|Yo digo: «Volvamos a casa»','ちず は なにも いいません|El mapa no dice nada'],
  qs:[
  {q:'Según el mapa, ¿qué hay en esta zona?',r:['としょかん が あります','こうばん が あります','ぎんこう が あります'],l:0,si:'Abre solo de noche.'},
  {q:'El mapa dice «Vamos». ¿Qué le contestan?',r:['「いいえ 、いきません」','「はい 、いきましょう」','「いい です ね」'],l:4,si:'El papel se arrugó un poco.'},
  {q:'¿Qué ya no está en el mapa?',r:['としょかん','はし','こうえん'],l:6,si:'Un «no» borra una calle.'}]},
 {t:'Una tienda con luz',re:[
  {v:'やすむ',s:'ちち',p:'としょかん',po:{としょかん:'\u2060きた'},con:'は',f:6,fr:4,es:'Mi papá descansa en la biblioteca del norte, con cortesía'},
  {v:'ある',s:'こうばん',d:'へん',md:{へん:{a:'この'}},con:'は',f:9,fr:5,es:'En esta zona no había puesto de policía, con cortesía'},
  {v:'いく',d:'みなみ',he:1,a:'まっすぐ',sin:1,f:24,fr:4,es:'Vayamos derecho hacia el sur',te:1}],b:[
  {v:'いく',s:'あに',d:'はし',a:'まっすぐ',f:6,he:1,con:'は',fr:4,dice:['Mi hermano mayor','No doblo. No miro. No contesto.'],es:'Mi hermano mayor va derecho hacia el puente, con cortesía',n:0},
  {v:'あかるい',s:'みせ',f:6,con:'は',fr:4,dice:['El mapa','¿Ven? Existía. Nunca dije que no existiera.'],es:'La tienda está iluminada, con cortesía',n:0},
  {k:'compra',op:[{v:'かう',s:'あに',o:'りんご',a:'みっつ',f:6,con:'は',fr:4,dice:['Mi hermano mayor','Tres. Pagué. Nadie me cobró, pero pagué.'],es:'Mi hermano mayor compra tres manzanas, con cortesía'},{v:'かう',s:'あに',o:'りんご',f:7,con:'は',fr:4,dice:['Mi hermano mayor','No tengo hambre. No tengo hambre de ESAS manzanas.'],es:'Mi hermano mayor no compra manzanas, con cortesía'}],n:0},
  {v:'かえす',s:'あに',o:'ちず',d:'みせ',f:6,fr:4,dice:['El mapa','Me dejan aquí. Está bien. Yo sé llegar solo.'],es:'Mi hermano mayor devuelve el mapa a la tienda, con cortesía',n:0},
  {une:[{v:'かえす',s:'あに',con:'は',o:'ちず',f:20},{v:'わたる',s:'あに',o:'はし',f:8}],te:1,fr:5,dice:['Mi hermano mayor','Lo crucé con los ojos cerrados. No se lo cuentes a mamá.'],es:'Mi hermano mayor devolvió el mapa y cruzó el puente, con cortesía',n:1}],
  pr:['どの みち も 、おなじ はし へ いきます|Todos los caminos van al mismo puente','あに が いいます 。「あそこ に みせ が ある よ」|Mi hermano mayor dice: «¡Allá hay una tienda!»','はし の よこ に 、あかるい みせ が あります|Al lado del puente hay una tienda iluminada','ちず が いいます 。「こちら です 。りんご を かいませんか」|El mapa dice: «Es por aquí. ¿No quieren comprar manzanas?»',{k:'compra',o:['あに は りんご を みっつ かいます|Mi hermano mayor compra tres manzanas','あに は りんご を かいません|Mi hermano mayor no compra manzanas']},'あに は みせ に ちず を かえします|Mi hermano mayor devuelve el mapa a la tienda','ふたり で まっすぐ はし を わたります|Los dos cruzamos derecho el puente','とおく で 、ちず が いいます|A lo lejos, el mapa dice:','「また いっしょに でかけましょう」|«Salgamos juntos otra vez»'],
  qs:[
  {q:'¿Cómo es la tienda?',r:['あかるいです','ふるいです','くらいです'],l:2,si:'La única luz de la ciudad.'},
  {q:'¿Adónde devuelven el mapa?',r:['みせ に','こうばん に','としょかん に'],l:5,si:'El mapa no dijo adiós.'},
  {q:'¿Qué dice el mapa a lo lejos?',r:['「また いっしょに でかけましょう」','「もう いっしょに でかけません」','「また いっしょに でかけませんか」'],l:8,si:'No era una pregunta.'}]},
 {t:'Del otro lado',re:[
  {v:'かえす',s:'おまわりさん',o:'かばん',f:8,fr:5,es:'El policía devolvió el bolso, con cortesía'},
  {sal:['くつ','を','かう','です'],f:4,es:'Quiero comprar zapatos, con cortesía',fr:3},
  {sal:['どちら','が','あに','の','いす','かな'],es:'¿Cuál de las dos será la silla de mi hermano mayor?',ini:['«どちら» también es «cuál de los dos». Entonces lleva «が».']}],b:[
  {v:'ある',s:'いえ',d:'むこう',f:6,con:'は',po:{むこう:'はし'},fr:4,dice:['Mi hermano mayor','Es esta. Tiene que ser esta. Tiene nuestra puerta.'],es:'La casa está del otro lado del puente, con cortesía',n:0},
  {v:'いく',s:'はは',d:'かいもの',f:4,con:'は',fr:3,dice:['Sensei','Dijo «vayamos». No preguntó. ¿Siempre habló así?'],es:'Mi mamá quiere ir de compras',n:0},
  {v:'ある',s:'はし',d:'よこ',f:6,po:{よこ:'いえ'},fr:4,dice:['Mi hermano mayor','Siempre estuvo. ¿No? Dime que siempre estuvo.'],es:'Al lado de la casa hay un puente, con cortesía',n:1},
  {k:'ventana',op:[{v:'しめる',s:'あに',o:'まど',f:6,con:'は',fr:4,dice:['Mi hermano mayor','Cerrada. Con las dos manos. No fui yo el que la abrió.'],es:'Mi hermano mayor cierra la ventana, con cortesía'},{v:'しめる',s:'あに',o:'まど',f:7,con:'は',fr:4,dice:['Mi hermano mayor','No la cierro. Quiero ver si se mueve. El puente, digo.'],es:'Mi hermano mayor no cierra la ventana, con cortesía'}],n:0},
  {v:'あそぶ',s:'こ',f:4,con:'は',md:{こ:{a:'ちいさい'}},fr:3,dice:['Sensei','Lo preguntó con mucha educación. ¿Cómo se decía que no?'],es:'Un niño pequeño quiere jugar',n:1}],
  pr:['はし の むこう に 、いえ が あります|Del otro lado del puente está nuestra casa','はは が いいます 。「おそかった ね」|Mi mamá dice: «Llegaron tarde, ¿no?»','「また いっしょに かい に いきましょう」|«Vayamos a comprar juntos otra vez»','よる 、わたし は まど から そと を みます|De noche, miro afuera desde la ventana','いえ の よこ に 、はし が あります|Al lado de la casa hay un puente','きのう 、この へん に はし は ありませんでした|Ayer, en esta zona, no había un puente','はし の むこう で 、だれか が いいます 。「あそびませんか」|Del otro lado del puente alguien dice: «¿No quieres jugar?»',{k:'ventana',o:['あに は まど を しめます|Mi hermano mayor cierra la ventana','あに は まど を しめません|Mi hermano mayor no cierra la ventana']},'どちら が わたし の まち かな|¿Cuál de las dos será mi ciudad?'],
  qs:[
  {q:'¿Qué dice la mamá?',r:['「おそかった ね」','「さむかった ね」','「ちかかった ね」'],l:1,si:'No preguntó por las manzanas.'},
  {q:'Ayer, ¿había un puente en esta zona?',r:['はし は ありませんでした','はし が ひとつ ありました','はし が ふたつ ありました'],l:5,si:'Los puentes no llegan solos.'},
  {q:'¿Qué dice alguien del otro lado?',r:['「あそびませんか」','「やすみませんか」','「かえりませんか」'],l:6,si:'Todavía pregunta.'}]}]};
