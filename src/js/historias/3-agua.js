// ================= Tercer cuento: el agua =================
// Mizu ya vive en el diario como «みず»: aquí es quien protagoniza, no un yokai nuevo
CUENTOS.agua={t:'El agua que se iba siempre',k:'みず',muro:1,pasado:5,fila:3,tierra:'#4FA0BD',kgc:'#1F6F8C',apag:['#86BDCB','#71A9BA'],una:'#93B9C6',
 llega:['Mi tinta está seca, y la tinta seca no escribe. Le falta agua.','Escribe 水. Cuatro trazos. Apúrate, que siempre se está yendo.'],
 trazos:['Una gota.','Dos gotas. Bosteza.','Ya mira la puerta.',''],
 ya:[['Fude','Mi tinta está seca, y la tinta seca no escribe. Le falta agua.'],['Fude','A Mizu ya lo conoces: lo pintaste tú. Llegó, se lo bebieron un poco y se fue. Siempre lo vemos irse.'],['Mizu','Ah. ¿Me buscaban? Qué lástima. Justo me iba.']],
 kg:()=>'水',
 fig:(f,m)=>{if(m>=8)pone(f,'IE',45,38,54,33);else if(m>=6)pone(f,'AME',52,66,44,22);pone(f,'A1',4,31,74,44);if(m>=4)pone(f,'CAT',63,34,32,14,4)},
 mini:()=>'A1',
 pw:['みず','でんしゃ','のぼる','はやく','あつい','あめ','きた','いえ'],sk:['#BFE3EA','#FFE08A','#CFE38A','#CDBFE0','#F9BFA0','#A9C4DC','#A9D3C0','#8E87C2'],
 ar:[[['A1',10,8,80,82]],[['DEN',6,10,88,76]],[['Y1',2,8,64,78],['A1',54,46,42,46]],[['CAT',4,8,62,66],['A1',56,10,42,44]],[['F1',2,8,60,68],['A1',54,34,44,50]],[['AME',42,34,56,60],['A1',2,6,50,54]],[['NIWA',9,8,82,80]],[['IE',30,12,68,76],['A1',1,6,48,52]]],
 para:[[],[],[],[],[],[],[],[]],
 ex:[{v:'いく',s:'みず',d:'にわ',p:'でんしゃ'},{v:'のぼる',s:'ねこ',d:'木'},{v:'くる',s:'ねこ',md:{ねこ:{a:'げんき'}}},{v:'しずか',s:'いえ'},{v:'いく',s:'みず',d:'いえ',f:4}],
 base:['みず'],
 pts:[
 {t:'Justo me iba',s:[,,['しずか','ゆっくり']],b:[
  {v:'いる',s:'みず',n:0,dice:['Mizu','«Hay agua». Así me presentan en todos lados. Ni un «hola».']},
  {v:'くる',s:'みず',d:'いえ',n:1,dice:['La casa','Pasa, siéntate. O recuéstate. O… no sé cómo descansas tú.']},
  {v:'しずか',s:'みず',con:'は',n:1,dice:['Hi','¡¿POR QUÉ NO DICE NADA?! ¡¿ESTÁ ENOJADO?! ¡ES LO QUE HAGO YO!']},
  {v:'いく',s:'みず',a:'ゆっくり',con:'は',n:1,dice:['Mizu','No me estoy yendo. Me estoy escurriendo. Es distinto.']}],
  pr:['みず が いる|Hay agua','みず は いえ に くる|El agua viene a la casa','とても しずか だ|Está muy tranquila','でも 、もう いく|Pero ya se va','ゆっくり いく|Se va despacio']},
 {t:'Un boleto de ida',s:[['でんしゃ']],b:[
  {v:'くる',s:'でんしゃ',n:0,dice:['El tren','Suban. Bajen. Decidan en el aire.']},
  {v:'いく',s:'みず',p:'でんしゃ',n:1,ini:['El «で» que ya conoces tiene otro trabajo: también dice en qué viajas. En tren: でんしゃで.'],dice:['Mizu','¿A dónde va? Me da igual. A mí me gusta la parte de irse.']},
  {k:'baja',op:[{v:'いく',s:'みず',d:'もり',he:1,dice:['Mori','¿Te quedas? Tenemos sed. Los tres. Digo: hola.']},{v:'いく',s:'みず',d:'にわ',he:1,dice:['El jardín','¡Una visita! Siéntate en la piedra. Es la buena.']}],n:1},
  {v:'のむ',s:'木',o:'みず',n:1,dice:['Ki','Solo un sorbo. Bueno, dos. Estaba ahí, sin hacer nada.']}],
  pr:['でんしゃ が くる|Viene el tren',{k:'baja',o:['みず は でんしゃ で もり へ いく|El agua va en tren hacia el bosque','みず は でんしゃ で にわ へ いく|El agua va en tren hacia el jardín']},'そこ に 木 が いる|Ahí está el árbol','木 は みず を のむ|El árbol bebe agua']},
 {t:'Subir es fácil',s:[,['のぼる','おちる'],['ゆれる']],b:[
  {v:'ちいさい',s:'みず',con:'は',n:1,dice:['Mizu','Siempre me voy con menos de lo que traje.']},
  {v:'のぼる',s:'みず',d:'木',n:1,dice:['Ki','Baja de ahí. Me haces cosquillas. Y goteas.']},
  {v:'ゆれる',s:'木',n:1,dice:['Ki','Yo no fui. Fue el viento. Yo solo lo aproveché.']},
  {v:'おちる',s:'みず',n:1,dice:['Mizu','Caerse es irse, pero hacia abajo. Se me da bien.']}],
  pr:['みず は ちいさい|El agua es pequeña','木 に のぼる|Se sube al árbol','でも 、木 が ゆれる|Pero el árbol se sacude','そして 、みず が おちる|Y el agua se cae']},
 {t:'Cuesta abajo',s:[['げんき'],['はやく']],b:[
  {v:'くる',s:'ねこ',md:{ねこ:{a:'げんき'}},n:0,dice:['Neko','Dijeron «agua». Yo entendí «pescado». Ya que estoy, corro.']},
  {v:'いく',s:'みず',a:'はやく',con:'は',n:1,dice:['Fude','Cuesta abajo no hay quien lo pare. A eso le dicen río.']},
  {v:'ねる',s:'ねこ',n:1,dice:['Neko','Perdí. Pero descansé más que él.']},
  {v:'いる',s:'みず',con:'は',f:1,n:1,dice:['Fude','Vino, regó y se fue. Ni firmó el libro de visitas.']}],
  pr:['げんきな ねこ が くる|Viene el gato enérgico','でも 、みず は はやく いく|Pero el agua se va rápido','みず は 、もう いない|El agua ya no está','ねこ は ねる|El gato duerme']},
 {t:'Sin usar la puerta',b:[
  {v:'いく',s:'みず',d:'いえ',con:'は',n:1,dice:['La casa','Volviste. Aquí nadie vuelve. Bueno, el gato, a la hora de la cena.']},
  {v:'あつい',s:'火',con:'は',n:1,dice:['Hi','¡NO LO TOQUÉ! ¡SOLO LE DIJE BUENAS TARDES! …De cerca.']},
  {v:'のぼる',s:'みず',n:1,dice:['Fude','Se hizo vapor. Míralo. Ni para irse usa la puerta.']},
  {v:'しずか',s:'いえ',con:'は',n:1,dice:['La casa','Demasiado.']}],
  pr:['みず は いえ に いく|El agua va a la casa','いえ に 火 が いる|En la casa está el fuego','火 は あつい|El fuego está caliente','みず は のぼる|El agua sube','いえ は 、また しずか だ|La casa está tranquila otra vez']},
 {t:'Lo que se ve desde arriba',b:[
  {v:'ねる',s:'みず',con:'は',f:4,n:0,fr:3,ini:['Hasta ahora contaste lo que pasa. Hoy vas a contar lo que alguien quiere. Eso termina en たい.','Pon la acción, toca su terminación y busca la fila Deseo. En el muro, quien desea va con «は».'],dice:['Mizu','Aquí arriba no hay ruido. Ni gatos. Ni… bueno. No hay nadie.']},
  {v:'いく',s:'みず',d:'いえ',con:'は',f:4,n:1,dice:['Mizu','No lo digas tan fuerte. Tengo fama de irme.']},
  {v:'ふる',s:'あめ',n:1,dice:['Ame, la lluvia','¿Bajas? Yo te llevo. Pero no elijo dónde caemos. Nunca elegí.']},
  {k:'cae',op:[{v:'おちる',s:'みず',d:'いえ',dice:['La casa','Entró por la gotera. Sabía que algún día iba a servir.']},{v:'おちる',s:'みず',d:'にわ',dice:['El jardín','¡Justo en la piedra buena! Te la estaba guardando.']}],n:1}],
  pr:['みず は ねたい|El agua quiere dormir','いえ に いきたい|Quiere ir a la casa','あめ が ふる|Llueve',{k:'cae',o:['そして 、みず は いえ に おちる|Y el agua se cae sobre la casa','そして 、みず は にわ に おちる|Y el agua se cae sobre el jardín']}]},
 {t:'La casa lleva la cuenta',b:[
  {v:'いく',s:'みず',f:2,con:'は',n:1,dice:['La casa','Siete veces se fue. Las conté.']},
  {v:'くる',s:'みず',f:2,con:'は',n:1,dice:['La casa','Ocho veces vino. También las conté.']},
  {v:'げんき',s:'みず',con:'は',n:1,dice:['Mizu','No me miren así. Es la caída. Despierta a cualquiera.']},
  {v:'いる',s:'みず',d:'いえ',con:'は',f:4,n:1,dice:['Mizu','Dije «estar». No «quedarme». …Bueno. Ustedes entendieron.']}],
  pr:['きのう 、みず は いった|Ayer el agua se fue','でも 、また きた|Pero vino otra vez','とても げんき だ|Está muy enérgica','みず は いえ に いたい|El agua quiere estar en la casa']},
 {t:'El vaso de la ventana',b:[
  {v:'いる',s:'みず',d:'いえ',con:'は',n:1,dice:['La casa','Hay un vaso en la ventana. Lleva años ahí. No lo tiré, por si volvía su dueño.']},
  {v:'つくる',s:'火',o:'ごはん',n:1,dice:['Hi','¡COCINO DESDE AQUÍ! ¡LEJOS! ¡ES POR CARIÑO!']},
  {v:'ちいさい',s:'みず',con:'は',f:1,n:1,dice:['Ki','Hoy no bebí. Quiero que alguien lo anote.']},
  {k:'fin',op:[{v:'いく',s:'みず',a:'ゆっくり',dice:['La casa','Anda. La ventana queda abierta. Y el vaso, también.']},{v:'ねる',s:'みず',p:'いえ',dice:['La casa','Shhh. Se durmió en su vaso. Que nadie tenga sed.']}],n:1}],
  pr:['みず は 、また いえ に いる|El agua está otra vez en la casa','もう ちいさくない|Ya no es pequeña','火 は ごはん を つくる|El fuego prepara comida',{k:'fin',o:['みず は ゆっくり いく|El agua se va despacio','みず は いえ で ねる|El agua duerme en la casa']},{k:'fin',o:['でも 、また くる|Pero viene otra vez','もう いかない|Ya no se va']}]}]};

