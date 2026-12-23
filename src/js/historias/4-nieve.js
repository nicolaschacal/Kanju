// ================= Cuarto cuento: la nieve =================
// Palabras nuevas: さむい とける やま みる つき きれい ひ(日) · por fusión: あかり(明かり) · solo para leer: よる あさ
// Forma nueva: cortesía (f 6 y 7), porque Yuki habla así
CUENTOS.nieve={t:'Alguien con frío',k:'ゆき',muro:1,cortes:1,pasado:99,fila:4,una:'#D3E2EC',
 llega:['¿Oyes? Alguien está golpeando la puerta. Muy bajito. Como pidiendo perdón por golpear.','Se le está borrando el nombre. Escribe 雪. Son once trazos: tiene mucha ropa puesta.'],
 trazos:['Un copo.','Dos copos. Piden permiso para caer.','Refrescó.','Se está poniendo la bufanda.'],
 ya:[['Fude','¿Oyes? Alguien está golpeando la puerta. Muy bajito. Como pidiendo perdón por golpear.'],['Fude','Es Yuki. La pintaste tú. Pero hasta hoy solo la habíamos visto caer.'],['Yuki','Buenas noches. Si molesto, me derrito. Es un chiste. Más o menos.']],
 tierra:'#EAF3FA',kgc:'#6F93B8',apag:['#A9C1D6','#93AEC6'],
 kg:m=>m>=8?'明':'雪',
 fig:(f,m)=>{if(m>=3)pone(f,'YAMA',34,34,66,42);if(m>=4&&m<8)pone(f,'TSUKI',58,68,30,17);if(m>=8)pone(f,'AKARI',52,64,40,23);pone(f,'YUKI',4,31,64,40)},
 mini:m=>m>=8?'AKARI':'YUKI',
 pw:['ゆき','とける','やま','つき','ひ','あさ','みず','あかり','よる'],
 sk:['#C9DCEC','#F9BFA0','#BFD3C4','#3F4A86','#FFD27A','#FFC65A','#8FC0D6','#FFE9A8','#2C3160'],
 ar:[[['YUKI',14,10,72,76]],[['F1',42,8,56,64],['YUKI',3,8,40,48]],[['YAMA',6,8,88,82]],[['TSUKI',18,14,64,72]],[['YUKI',5,8,54,60],['A1',54,8,42,50]],[['HI2',14,10,72,78]],[['TSUKI',10,40,42,50],['YUKI',46,8,44,46]],[['AKARI',8,8,84,82]],[['YAMA',26,8,72,70],['YUKI',4,8,40,46]]],
 para:[[],[],[],['よる'],['おひさま'],['あさ'],[],[],['まだ']],
 ex:[{v:'さむい',s:'ゆき'},{v:'のぼる',s:'ゆき',d:'やま',f:6},{v:'みる',s:'ゆき',o:'つき',f:6},{v:'きれい',s:'つき',a:'とても'},{v:'とける',s:'ゆき',f:7}],
 base:['ゆき','あかり'],
 pts:[
 {t:'Una visita educada',s:[,,['さむい']],b:[
  {v:'ふる',s:'ゆき',n:0,dice:['Ame, la lluvia','A mí no me miren. Yo estoy aquí sentada.']},
  {v:'いる',s:'ゆき',n:1,dice:['Yuki','Buenas noches. Perdón por caer sin avisar.']},
  {v:'さむい',s:'ゆき',con:'は',n:1,ini:['«さむい» es el frío que alguien siente, o el del tiempo.','Si tocas algo frío, se usa otra palabra: つめたい.'],dice:['Yuki','Un poquito. Desde que nací. No se preocupen, por favor.']},
  {v:'くる',s:'火',n:1,dice:['Hi','¡YO LO ARREGLO! ¡UN ABRAZO Y YA ESTÁ! ¡¿QUIÉN ES?!']}],
  pr:['ゆき が ふる|Nieva','ゆき は 、いつも さむい|La nieve siempre tiene frío','そこ に 火 が くる|En eso viene el fuego']},
 {t:'El abrazo',s:[['とける']],b:[
  {v:'とける',s:'ゆき',n:0,dice:['Yuki','No es nada. Era solo un hombro. Tengo otro.']},
  {v:'いく',s:'火',n:1,dice:['Hi','¡YO SOLO QUERÍA…! …Perdón. Voy a estar ahí. Lejos. Cuidándote de mí.']},
  {v:'さむい',s:'ゆき',con:'は',f:6,n:1,fr:4,ini:['¿Oíste cómo habla? Yuki es muy educada. Pide permiso hasta para caer.','Para hablar así, cambia el final: las acciones terminan en ます y las cualidades, en です.','No cambia lo que pasa. Cambia cómo tratas a quien te escucha. Desde aquí, el cuento entero se cuenta así.'],dice:['Yuki','Un poquito menos que antes, gracias. Fue un hombro muy bien gastado.']},
  {v:'ねる',s:'ゆき',p:'いえ',f:6,con:'は',n:1,dice:['La casa','Eligió el refrigerador. Dice que es muy acogedor.']}],
  pr:['火 は あついです|El fuego está caliente','ゆき が とけます|La nieve se derrite','火 は 、もう いきます|El fuego ya se va','ゆき は いえ で ねます|La nieve duerme en casa']},
 {t:'Donde hace más frío',s:[['やま'],,['みる']],b:[
  {v:'ある',s:'やま',n:0,dice:['Yama, la montaña','…Sí.']},
  {k:'sube',op:[{v:'のぼる',s:'ねこ',d:'やま',dice:['Neko','Subo contigo. No es por ti. Es que arriba se ve mejor quién tiene pescado.']},{v:'のぼる',s:'木',d:'やま',dice:['Ki','Subo contigo. Los árboles no subimos montañas. Que quede claro que hoy es una excepción.']}],n:1},
  {v:'のぼる',s:'ゆき',d:'やま',f:6,con:'は',n:1,dice:['Yama, la montaña','…Pesas poco. Quédate.']},
  {v:'みる',s:'やま',o:'ゆき',con:'は',n:1,dice:['Yama, la montaña','…Llevaba mil años con la cabeza fría. No sabía que eras tú.']}],
  pr:['やま が あります|Hay una montaña','とても しずかです|Está muy tranquila',{k:'sube',o:['ねこ が やま に のぼります|El gato sube a la montaña','木 が やま に のぼります|El árbol sube a la montaña']},'そして 、ゆき が のぼります|Y la nieve sube','やま は ゆき を みます|La montaña mira la nieve']},
 {t:'Una luz en lo alto',s:[['つき'],['きれい']],b:[
  {v:'のぼる',s:'つき',n:1,dice:['Tsuki, la luna','No se levanten. Paso, ilumino un rato y me voy.']},
  {v:'きれい',s:'つき',con:'は',n:1,ini:['Cuidado: «きれい» parece de la familia de おおきい, porque termina en い. No es.','Es de la familia de しずか: para pegarse a alguien pide un «な».'],dice:['Tsuki, la luna','Gracias. Pero la luz no es mía. Me la prestan.']},
  {v:'みる',s:'ゆき',o:'つき',f:6,con:'は',n:1,dice:['Yuki','Disculpe. ¿Quién se la presta?']},
  {v:'しずか',s:'つき',con:'は',n:1,dice:['Fude','No contestó. La luna siempre se va cuando empieza lo interesante.']}],
  pr:['よる 、つき が のぼります|De noche sale la luna','つき は とても きれいです|La luna es muy bonita','ゆき は つき を みます|La nieve mira la luna','でも 、つき は しずかです|Pero la luna está tranquila']},
 {t:'Lo que quiere Yuki',s:[['ひ']],b:[
  {v:'みる',s:'ゆき',o:'ひ',ga:1,f:4,n:0,ini:['«ひ» es el sol. Y sí: suena casi igual que el fuego.','Escritos no se confunden: el sol es 日 y el fuego es 火. De oído, se adivina por lo demás. En los cuentos, a los niños se les dice «おひさま».'],dice:['Hi','¿ひ? ¡ESE SOY YO! ¡¿QUIERES VERME A MÍ?! …Ah. El otro.']},
  {v:'みる',s:'ゆき',o:'ひ',f:7,con:'は',n:1,dice:['Yuki','Nadie de mi familia lo vio nunca. Los que lo vieron no volvieron a contarlo.']},
  {v:'くる',s:'みず',n:1,dice:['Mizu','Volvimos. Lo que pasa es que volvimos así. Hola, prima.']},
  {v:'とける',s:'みず',f:3,con:'は',n:1,dice:['Mizu','Yo no me derretí, me estiré. No duele. Da un poco de risa.']}],
  pr:['ゆき は おひさま を みたいです|La nieve quiere ver el sol','でも 、おひさま は あついです|Pero el sol está caliente','ゆき は おひさま を みません|La nieve no mira el sol']},
 {t:'La primera mañana',b:[
  {k:'espera',op:[{v:'いる',s:'ゆき',d:'やま',dice:['Yama, la montaña','…Aquí es donde llega primero. Agárrate.']},{v:'いる',s:'ゆき',d:'いえ',dice:['La casa','Te corrí la cortina. Dos dedos. Tres dedos ya es una locura.']}],n:1},
  {v:'のぼる',s:'ひ',n:1,dice:['Nichi, el sol','¡Buenos días a todos! ¿Hola? ¿Por qué cierran los ojos?']},
  {v:'みる',s:'ゆき',o:'ひ',f:6,con:'は',n:1,dice:['Yuki','Es muy… ay. Es mucho más… ay. Valió la pena. Ay.']},
  {v:'とける',s:'ゆき',n:1,dice:['Nichi, el sol','¡No, no, no! ¡Perdón! Siempre me pasa. Por eso nunca tengo visitas.']}],
  pr:[{k:'espera',o:['ゆき は やま に います|La nieve está en la montaña','ゆき は いえ に います|La nieve está en casa']},'あさ 、おひさま が のぼります|A la mañana sale el sol','ゆき は おひさま を みます|La nieve mira el sol','そして 、とけます|Y se derrite']},
 {t:'Lo que cabe en un vaso',b:[
  {v:'ちいさい',s:'ゆき',con:'は',n:0,dice:['Yuki','Estoy bien. Queda lo importante. Es muy poquito, pero es lo importante.']},
  {v:'ふる',s:'ゆき',f:2,n:1,dice:['Ame, la lluvia','Le presté una nube. La mejor que tenía. Y le bajé la temperatura yo misma, a soplidos.']},
  {v:'くる',s:'つき',f:6,n:1,dice:['Tsuki, la luna','Me preguntaste quién me presta la luz. ¿De verdad no lo adivinas?']},
  {v:'みる',s:'つき',o:'ひ',f:6,con:'は',n:1,dice:['Tsuki, la luna','Es de él. Todas las noches. Me la da para que alguien la mire sin quemarse.']}],
  pr:['ゆき は ちいさいです|La nieve es pequeña','よる 、ゆき が ふります|De noche nieva','ゆき は 、もう ちいさくないです|La nieve ya no es pequeña','つき が きます|Viene la luna','つき は おひさま を みます|La luna mira el sol']},
 {t:'Una hora para los dos',b:[
  {fus:['ひ','つき','あかり'],n:1,pide:'Pega el sol sobre la luna',tx:'',dice:['Akari','Hay una hora en que estamos los dos en el cielo. Dura poco. Ven, rápido, despacito.']},
  {v:'みる',s:'ゆき',o:'あかり',f:6,con:'は',n:1,dice:['Yuki','…Es él. Lo vi todas las noches, y nadie me dijo que era él.']},
  {v:'とける',s:'ゆき',f:7,con:'は',n:1,dice:['Nichi, el sol','¿Me está mirando? ¿Me está mirando y sigue ahí? No se muevan. Nadie se mueva.']},
  {v:'きれい',s:'ゆき',con:'は',a:'とても',n:1,dice:['Nichi, el sol','Entonces eso es lo que hay en las montañas cuando yo llego tarde.']}],
  pr:['あかり が あります|Hay una luz','ゆき は あかり を みます|La nieve mira la luz','でも 、とけません|Pero no se derrite','ゆき は とても きれいです|La nieve es muy bonita']},
 {t:'Buenas noches',b:[
  {v:'みる',s:'火',o:'ゆき',con:'は',n:1,dice:['Hi','Desde aquí. Tres metros. Esto también es un abrazo, ¿no? ¡¿NO?!']},
  {v:'さむい',s:'ゆき',con:'は',n:1,dice:['Yuki','Sí, todavía. Pero ya no lo digo para que se preocupen. Lo digo para que se acerquen un poquito.']},
  {k:'duerme',op:[{v:'ねる',s:'ゆき',p:'やま',f:6,dice:['Yama, la montaña','…Buenas noches. Es lo más largo que he dicho en mi vida.']},{v:'ねる',s:'ゆき',p:'いえ',f:6,dice:['La casa','Te dejé la luz de siempre. La de la luna, digo. La mía la apagué.']}],n:1}],
  pr:['火 は ゆき を みます|El fuego mira la nieve','みんな が います|Están todos','ゆき は 、まだ さむいです|La nieve todavía tiene frío','でも 、もう ひとり じゃないです|Pero ya no está sola',{k:'duerme',o:['そして 、ゆき は やま で ねます|Y la nieve duerme en la montaña','そして 、ゆき は いえ で ねます|Y la nieve duerme en casa']}]}]};
