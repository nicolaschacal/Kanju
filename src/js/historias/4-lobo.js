// ================= Cuarto cuento: el perro que pregunta =================
// Un perro y un niño se preguntan cada noche «¿Estás?» por la ventana. El perro va a la luz de la montaña; el que viene es un lobo, entra y habla con ます. Le dice al niño dónde está su perro, y es verdad. Al final el perro vuelve, pregunta, y le contestan. Nadie miente y nadie lo explica.
// El lobo sale de okuri-ōkami, el que sigue a la gente por la montaña hasta su casa
// Solo el lobo habla con ます; el perro y el niño, nunca. La clave sigue siendo «nieve»: ahí está el avance guardado
CUENTOS.nieve={t:'¿Estás?',k:'やま',muro:1,fx:1,tierra:'#5F6F94',kgc:'#2B3252',apag:['#8792B0','#737E9E'],una:'#98A3C0',
 llega:['Este papel huele a perro mojado. Bajó rodando de allá arriba.','Se escribe 山, montaña. Escríbelo.'],
 trazos:['La punta.','Un lado.','El otro lado. Desde aquí parece cerca.',''],
 kg:()=>'山',
 // El niño y el lobo, con la montaña de fondo (pedido del dueño). Siempre completa
 fig:f=>{pone(f,'YAMA',1,40,98,47);pone(f,'OOKAMI',42,24,56,41);pone(f,'KO',5,24,40,29)},
 mini:()=>'YAMA',
 pw:['いる','いぬ','ねる','ごはん','くつ','まど'],sk:['#8E87C2','#A9C4DC','#CDBFE0','#FFD27A','#CFE38A','#8E87C2'],
 ar:[[['INU',6,8,56,62],['MADO',52,30,46,60]],[['AME',4,46,44,48],['MADO',34,8,60,66]],[['OOKAMI',10,6,80,86]],[['GOHAN',10,8,80,76]],[['KUTSU',8,8,84,70]],[['MADO',10,8,80,84]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'いく',s:'いぬ',d:'やま',he:1,con:'は',es:'El perro va hacia la montaña'},{sal:['はい','いる'],f:6,es:'Sí, estoy, con cortesía'},{v:'こたえる',s:'おおかみ',f:1,con:'は',es:'El lobo no responde'},{v:'たべる',o:'なに',f:6,sin:1,ka:1,es:'¿Qué vas a comer?, con cortesía'},{v:'いく',s:'わたし',f:7,con:'は',es:'Yo no voy, con cortesía'}],
 base:['やま'],
 fin:[
  {q:'¿Quién va primero a la montaña?',r:['いぬ が いく','こども が いく','だれも いかない'],p:0,l:8,si:'Fue a ver la luz.'},
  {q:'El niño pregunta por su perro. ¿Qué le contestan?',r:['やま に います','にわ に います','いえ に います'],p:4,l:3,si:'Contestaron enseguida.'},
  {q:'El perro vuelve. ¿Dónde ve una luz?',r:['いえ に ある','やま に ある','にわ に ある'],p:5,l:2,si:'Se ve desde el jardín.'},
  {jp:'おんなのひと は えき へ いきません',r:['La mujer no va a la estación','La mujer va a la estación','La mujer no está en la estación'],pi:'Mira el final: ません es el «no» de ます. Y «へ» dice hacia dónde.',si:'Después de aquel tren, se entiende.'},
  {jp:'ねこ は にわ に いる 。あめ が ふる 。いえ へ かえる',r:['Llueve, y el gato vuelve a casa','Llueve, y el gato se queda en el jardín','El gato no está, y la casa espera'],pi:'¿Quién vuelve? No lo repite: sigue hablando del primero.',si:'Tocó la ventana. Una sola vez.'}],
 pts:[
 {t:'La ventana',
  amb:{cama:{n:'grillos-noche',v:0.176,ci:0.15,cf:11.01},calla:{8:600},pausa:{3:0.8,7:1}},
  s:[,['はしる'],,['こたえる'],['あかり'],['おおかみ']],re:[
  {sal:['この','でんしゃ','は','うみ','に','いく'],es:'Este tren va al mar'}],b:[
  {v:'いる',s:'いぬ',d:'にわ',md:{いぬ:{a:'ちいさい'}},es:'En el jardín hay un perro pequeño',n:0},
  {v:'はしる',s:'いぬ',con:'は',es:'El perro corre',n:0},
  {v:'はしる',s:'こども',tb:1,con:'も',es:'El niño también corre',n:0,dice:['Inu','¡Gané! ¿Otra vez? ¡Gané!']},
  {v:'こたえる',s:'こども',con:'は',es:'El niño responde',n:0},
  {v:'ある',s:'あかり',d:'やま',es:'En la montaña hay una luz',n:0},
  {v:'いる',s:'おおかみ',d:'やま',es:'En la montaña hay un lobo',n:0,dice:['Sensei','Dicen que ya no queda ninguno.']},
  {v:'いく',s:'いぬ',d:'やま',he:1,con:'は',es:'El perro va hacia la montaña',n:0,ini:['«へ» dice hacia dónde. Se escribe «he» y suena «e».','Va detrás de un lugar, como «に».']}],
  pr:['いえ に こども が いる 。にわ に ちいさい いぬ が いる|En la casa hay un niño. En el jardín hay un perro pequeño','いぬ は はしる 。こども も はしる|El perro corre. El niño también corre','よる 、いぬ は まど を みる|De noche, el perro mira la ventana','—いる？|¿Estás?','こども は こたえる|El niño responde','—いる|Estoy','こども は ねる 。いぬ は ねない|El niño duerme. El perro no duerme','やま に あかり が ある|En la montaña hay una luz','いぬ は やま へ いく|El perro va hacia la montaña'],
  qs:[
  {q:'¿Dónde está el perro?',r:['にわ に いる','いえ に いる','もり に いる'],l:0,si:'Afuera, como siempre.'},
  {q:'¿Quién duerme?',r:['こども が ねる','いぬ が ねる','だれも ねない'],l:6,si:'Con la ventana cerrada.'},
  {q:'¿Hacia dónde va el perro?',r:['やま へ いく','えき へ いく','いえ へ いく'],l:8,si:'Solo a mirar.'}]},
 {t:'Alguien responde',nota:'A veces una frase no dice quién: sigue hablando del mismo que la anterior. Con «—» habla alguien; en la «—» siguiente contesta el otro.',
  amb:{cama:{n:'lluvia-bosque',v:0.174,ci:0.15,cf:9.55},calla:{7:600},pausa:{2:1.2,4:1.2,5:1.8,7:1.4}},
  s:[['かえる'],,['だれか'],,,['はい'],['あける']],re:[
  {v:'はしる',s:'おおかみ',f:1,con:'は',es:'El lobo no corre'}],b:[
  {v:'かえる',s:'いぬ',f:1,con:'は',es:'El perro no vuelve',n:0},
  {v:'まつ',s:'こども',o:'いぬ',con:'は',es:'El niño espera al perro',n:0,dice:['Sensei','Nunca había tardado.']},
  {v:'くる',s:'だれか',d:'いえ',es:'Viene alguien a la casa',n:0,dice:['Neko','¿Quién? No sé. Alguien.']},
  {v:'いる',s:'わたし',d:'いえ',con:'は',es:'Yo estoy en la casa',n:0},
  {v:'いる',s:'わたし',d:'いえ',f:6,con:'は',es:'Yo estoy en la casa, con cortesía',n:0,ini:['Un verbo tiene varias formas. «いる» es la corta, la que venías usando: para contar y con los tuyos.','Con los demás va la formal, con cortesía: «います». Dice lo mismo. Toca «いる» y elige «Cortés».']},
  {sal:['はい','いる'],f:6,es:'Sí, estoy, con cortesía',n:0},
  {v:'あける',s:'こども',o:'まど',con:'は',es:'El niño abre la ventana',n:0}],
  pr:['あめ が ふる 。いぬ は かえらない|Llueve. El perro no vuelve','よる 、こども は いぬ を まつ|De noche, el niño espera al perro','こども は まど の そと を みる|El niño mira afuera, por la ventana','—いる？|¿Estás?','だれか が こたえる|Responde alguien','—はい 。います|Sí. Estoy','こども は まど を あける|El niño abre la ventana','いえ の なか に おおかみ が いる|Adentro de la casa hay un lobo'],
  qs:[
  {q:'El niño pregunta. ¿Quién responde?',r:['だれか が こたえる','いぬ が こたえる','だれも こたえない'],l:4,si:'Con mucha educación.'},
  {q:'¿Qué hace el niño después?',r:['まど を あける','まど を みない','にわ に いく'],l:6,si:'Le habían contestado.'},
  {q:'¿Quién está adentro de la casa?',r:['おおかみ が いる','いぬ が いる','だれも いない'],l:7,si:'La ventana sigue abierta.'}]},
 {t:'Dos preguntas',
  amb:{cama:{n:'lluvia-bosque',v:0.1,ci:0.15,cf:9.55,r:0.94},calla:{2:600},pausa:{1:1.2,3:1.2,5:1.6},ev:[{l:5,n:'aliento-dormido',v:0.24,d:0.2,fin:1}]},
  s:[,,['ひとり']],re:[
  {v:'あける',s:'おんなのひと',o:'まど',f:6,con:'は',es:'La mujer abre la ventana, con cortesía'}],b:[
  {v:'みる',s:'おおかみ',o:'こども',con:'は',es:'El lobo mira al niño',n:0,dice:['El niño','Qué perro tan grande.']},
  {v:'ねる',f:6,sin:1,ka:1,es:'¿Vas a dormir?, con cortesía',n:0,ini:['Con «ます» y «です», la pregunta termina en «か»: ねますか, ですか.','Los niños suelen hablar corto. Ahí basta subir el tono: ねる？']},
  {v:'ねる',s:'こども',con:'は',es:'El niño duerme',n:0},
  {v:'だ',s:'あなた',nb:'ひとり',f:6,con:'は',ka:1,es:'¿Tú estás solo?, con cortesía',n:0},
  {v:'だ',s:'わたし',nb:'ひとり',f:6,con:'は',es:'Yo estoy solo, con cortesía',n:0,dice:['Neko','Como a mí me gusta.']}],
  pr:['おおかみ は こども を みる|El lobo mira al niño','—あなた は ひとり ですか|¿Estás solo?','—ひとり|Estoy solo','—ねますか|¿Vas a dormir?','—ねる|Voy a dormir','こども は ねる 。おおかみ は ねない|El niño duerme. El lobo no duerme'],
  qs:[
  {q:'¿Quién pregunta si el otro va a dormir?',r:['おおかみ','こども','いぬ'],l:3,si:'Es muy educado.'},
  {q:'¿Quién contesta que está solo?',r:['こども','おおかみ','いぬ'],l:2,si:'Ya no lo está.'},
  {q:'Es de noche. ¿Quién no duerme?',r:['おおかみ が ねない','こども が ねない','だれも ねない'],l:5,si:'Alguien tiene que mirar.'}]},
 {t:'La mesa puesta',
  amb:{calla:{0:600},pausa:{6:1.8},ev:[{l:0,n:'madera-lejos',v:0.2,d:0.3,fin:1},{l:6,n:'madera-cerca',v:0.24,d:0.6,fin:1,r:0.85}]},
  s:[['ごはん'],['みず','のむ'],,,,['て']],re:[
  {v:'だ',s:'こども',nb:'ひとり',f:6,con:'は',ka:1,es:'¿El niño está solo?, con cortesía'}],b:[
  {v:'ある',s:'ごはん',d:'テーブル',es:'En la mesa hay comida',n:0},
  {v:'のむ',s:'こども',o:'みず',con:'は',es:'El niño bebe agua',n:0},
  {v:'たべる',o:'なに',f:6,sin:1,ka:1,es:'¿Qué vas a comer?, con cortesía',n:0},
  {sal:['ごはん','を','たべる'],es:'Voy a comer la comida',n:0,dice:['Neko','La del perro sigue entera.']},
  {v:'のむ',o:'なに',f:6,sin:1,ka:1,es:'¿Qué vas a beber?, con cortesía',n:0},
  {sal:['ねこ','は','こども','の','て','を','みる'],es:'El gato mira la mano del niño',n:0}],
  pr:['テーブル に ごはん が ある 。みず も ある|En la mesa hay comida. También hay agua','おおかみ は こども を みる|El lobo mira al niño','—なに を たべますか|¿Qué vas a comer?','—ごはん を たべる|Voy a comer la comida','—なに を のみますか|¿Qué vas a beber?','—みず を のむ 。あなた は なに を たべる？|Voy a beber agua. ¿Y tú qué vas a comer?','おおかみ は こたえない 。こども の て を みる|El lobo no responde. Mira la mano del niño'],
  qs:[
  {q:'¿Qué bebe el niño?',r:['みず を のむ','あめ を のむ','うみ を のむ'],l:5,si:'Hasta el fondo.'},
  {q:'El niño también pregunta. ¿Qué mira el lobo?',r:['こども の て を みる','こども の ごはん を みる','まど の そと を みる'],l:6,si:'El niño piensa que es tímido.'}]},
 {t:'Los zapatos',
  amb:{cama:{n:'viento-bosque',v:0.13,ci:0.15,cf:8.15},calla:{2:600},pausa:{2:1.2}},
  fx:{7:'va'},s:[,['さがす'],['くつ','はく']],re:[
  {sal:['わたし','の','て','は','ちいさい'],es:'Mi mano es pequeña'}],b:[
  {sal:['わたし','の','いぬ','は','どこ'],es:'¿Dónde está mi perro?',n:0},
  {v:'さがす',s:'こども',o:'いぬ',con:'は',es:'El niño busca al perro',n:0},
  {v:'はく',s:'こども',o:'くつ',con:'は',es:'El niño se pone los zapatos',n:0,dice:['El niño','Vuelvo enseguida.']},
  {v:'いる',s:'おおかみ',d:'やま',f:7,con:'は',es:'El lobo no está en la montaña, con cortesía',n:0,ini:['El «no» de «ます» es «ません»: います, いません.']},
  {sal:['いいえ','いく'],f:7,es:'No, no voy, con cortesía',n:0},
  {v:'こたえる',s:'だれか',es:'Responde alguien',n:0}],
  pr:['よる 、やま に あかり が ある|De noche, en la montaña hay una luz','こども は おおかみ を みる|El niño mira al lobo','—わたし の いぬ は どこ？|¿Dónde está mi perro?','—にわ に いません 。やま に います|No está en el jardín. Está en la montaña','こども は くつ を はく 。いぬ を さがす|El niño se pone los zapatos. Busca al perro','—あなた も いく？|¿Tú también vas?','—いいえ 。いきません|No. No voy','こども は やま へ いく|El niño va hacia la montaña'],
  qs:[
  {q:'¿Qué busca el niño?',r:['いぬ を さがす','おおかみ を さがす','くつ を さがす'],l:4,si:'El suyo.'},
  {q:'El niño pregunta «¿Tú también vas?». ¿Qué le contestan?',r:['いきません','いきます','いません'],l:6,si:'Alguien tiene que cuidar la casa.'},
  {q:'¿Hacia dónde va el niño?',r:['やま へ いく','えき へ いく','うみ へ いく'],l:7,si:'Se veía cerca.'}]},
 {t:'La ventana, otra vez',
  amb:{cama:{n:'lluvia-bosque',v:0.174,ci:0.15,cf:9.55},calla:{4:600},pausa:{4:1.2,5:2.8}},
  fx:{1:'viene'},re:[
  {v:'はく',o:'なに',f:6,sin:1,ka:1,es:'¿Qué te vas a poner en los pies?, con cortesía'}],b:[
  {v:'かえる',s:'いぬ',d:'にわ',he:1,md:{いぬ:{a:'ちいさい'}},es:'El perro pequeño vuelve hacia el jardín',n:0},
  {v:'ある',s:'あかり',d:'いえ',es:'En la casa hay una luz',n:0},
  {v:'いる',s:'こども',d:'いえ',f:1,con:'は',es:'El niño no está en la casa',n:0},
  {v:'さがす',s:'わたし',o:'くつ',f:7,con:'は',es:'Yo no busco los zapatos, con cortesía',n:0}],
  pr:['よる 、あめ が ふる|De noche, llueve','ちいさい いぬ が にわ へ かえる|El perro pequeño vuelve hacia el jardín','いえ に あかり が ある 。こども は いない|En la casa hay una luz. El niño no está','いぬ は まど を みる|El perro mira la ventana','—いる？|¿Estás?','—はい 。います|Sí. Estoy'],
  qs:[
  {q:'¿Quién vuelve al jardín?',r:['いぬ が かえる','おおかみ が かえる','こども が かえる'],l:1,si:'Cansado, pero contento.'},
  {q:'En la casa hay una luz. ¿Y el niño?',r:['こども は いない','こども は いる','こども は ねる'],l:2,si:'Salió con prisa.'},
  {q:'Pregunta por la ventana. ¿Con qué palabra le contestan?',r:['います','いません','いる'],l:5,si:'Qué bien. Hay alguien.'}]}]};
