// ================= Palabras que entran por tabla (src/js/historias/0-palabras.js) =================
// Una palabra nueva se agrega ahí: aquí aprende a conjugarse, a traducirse y a moverse en el muro.
// c: n sustantivo · v verbo · a adjetivo · d adverbio o tiempo · l solo para leer. Sin dibujo aprobado, sale como sticker de texto.
const TAB={},TIPO={火:'ser',木:'ser',ほのお:'ser',ねこ:'ser',さかな:'comida',ごはん:'comida',みず:'bebida',あめ:'cielo',ゆき:'cielo',ひ:'cielo',つき:'cielo',あかり:'cosa',いえ:'lugar',にわ:'lugar',でんしゃ:'lugar',はやし:'lugar',もり:'lugar',やま:'lugar'};
const COL=['#A3487A','#2F7D6B','#8A5A2B','#4A62A8','#B4531F','#5E7F2B','#7A4FA0','#2C7A96','#A63C3C','#6B6A2A'],PAPEL=['#FFD9A0','#C6E79C','#BFE3F5','#F6C9E8','#D8BBFF','#FFC9B0','#A6E3C6'];
const FILA={う:'わいおっ',く:'かきこい',ぐ:'がぎごい',す:'さしそし',つ:'たちとっ',ぬ:'なにのん',ぶ:'ばびぼん',む:'まみもん',る:'らりろっ'};
// 0-9: las terminaciones, en pares sí/no · 20: て, una pieza que pide otra detrás · 10-19: て con esa otra pieza ya pegada (いる en sus formas, ください, もいい)
const TRAS=['いる','いない','います','ください','いません','いた','いなかった','いました','いませんでした','もいい'],conTe=(e,t)=>{TRAS.forEach((x,i)=>e[10+i]=t+x);e[20]=t;e[21]=e[1]+'で';e[22]=e[1]+'でください';e[23]=t+'もいいです';e[24]=e[6].slice(0,-2)+'ましょう';e[25]=t+PROH;e[28]=e[1].slice(0,-1)+DEBE;e[29]=e[1].slice(0,-1)+NOFA;e[30]=e[1].slice(0,-1);/* solo para leer */e[31]=e[30]+'ければ';e[32]=e[30]+'くても';e[33]=e[0]+PUEDE;e[34]=e[0]+NOPUE;e[35]=e[0]+GUSTA;if(e[2])Object.entries(DETA).forEach(([a,f])=>e[f]=e[2]+a);if(e[4]){e[26]=e[4]+'です';e[27]=e[5]+'です'}return e};
const colas=(w,g)=>{if(g===2)return conTe([...RU],'て');const z=w.slice(-1),[a,i,,t]=[...FILA[z]],d='ぐぬぶむ'.includes(z),q=w==='いく'?'っ':t,ta=q+(d?'だ':'た'),te=q+(d?'で':'て');return conTe([z,a+'ない',ta,a+'なかった',i+'たい',i+'たくない',i+'ます',i+'ません',i+'ました',i+'ませんでした'],te)};
const GOD=['いく','のむ','つくる','ふる','のぼる'];
VERB.push('ゆれる');VS.ゆれる={st:'ゆれ',ka:'ゆれ',tail:'',c:'#8E4A12'};CJ.ゆれる=['se sacude','se sacudió','sacudirse'];GE.ゆれる='sacudiéndose';
VS.いる.e=conTe([...RU],'て');VERB.push('おちる');VS.おちる={st:'おち',ka:'落ち',tail:'',c:'#5B6B7A'};CJ.おちる=['se cae','se cayó','caerse'];GE.おちる='cayéndose';
['たべる','ねる','みる','とける','くる','ゆれる','おちる'].forEach(w=>VS[w].e=colas(w,2));GOD.forEach(w=>VS[w].e=colas(w,1));
// «No hay» es ない, entero: no queda nada de あ
VS.ある={st:'あ',ka:'あ',tail:'',c:'#6B5228',e:['る','ない','った','なかった',,,'ります','りません','りました','りませんでした']};
APARTE.push(...[...PAL.repaso.filter(q=>!q.suelta),...[...PAL.familia,...PAL.amiga,...PAL.cuerpo,...PAL.mesa,...PAL.sueter,...PAL.piso,...PAL.estudio,...PAL.llamada,...PAL.hospital,...PAL.tiempo,...PAL.hotel,...PAL.muneco,...PAL.cine].filter(q=>q.aparte)].map(q=>q.w));
const AJ={};
// くて y で: una cualidad que se une con otra
[...new Set(AA.map(a=>VS[a].e))].forEach(e=>e[20]=e[0]==='だ'?'で':'くて');
Object.values(PAL).flat().forEach((q,i)=>{const w=q.w;if((TAB[w]||WD[w])&&!q.sube)return;TAB[w]=q;if(q.c==='l')return;const col=COL[i%COL.length];WD[w]=[q.nm||q.es,col];
  if(q.c==='n'){TIPO[w]=q.tipo;NN.push(w);if(q.tipo==='lugar')PL.push(w);const a=q.art??(q.g==='f'?'la':'el');ES[w]=()=>[`${a} ${q.es}`.trim(),q.g];if(q.adv)ADV[w]=q.adv}
  if(q.c==='v'){VV.push(w);VERB.push(w);const s=q.grupo===3&&w.endsWith('する')?2:1;VS[w]={st:w.slice(0,-s),ka:(q.kj||w).slice(0,-s),tail:'',c:col,e:q.grupo===3?conTe(['する','しない','した','しなかった','したい','したくない','します','しません','しました','しませんでした'],'して'):colas(w,q.grupo)};CJ[w]=[q.pres,q.pas,q.es.replace(/ \(.*\)/,''),q.ger];if(KIN[w]){VS[w].k=KIN[w][0];VERBK.push(w)}}
  if(q.c==='a'){AA.push(w);PA[w]=['',PAPEL[i%PAPEL.length]];AJ[w]=[q.es_m,q.es_f||q.es_m];WD[w][0]=q.nm||q.es_m;if(q.ser==='está')EST.push(w);if(q.na)NA.push(w);VS[w]=q.na?{st:w,ka:q.kj||w,tail:'',c:col,e:VS.しずか.e}:{st:w.slice(0,-1),ka:(q.kj||w).slice(0,-1),tail:'',c:col,e:VS.あつい.e}}
  // この, その, あの: van pegadas delante del nombre y nunca cierran la frase
  if(q.c==='r'){AA.push(w);RE.push(w);PA[w]=['',PAPEL[i%PAPEL.length]];AJ[w]=[q.es_m,q.es_f];WD[w][0]=q.nm||q.es_m}
  // c: x es ください: no es terminación ni nombre. Se pega detrás de una acción en て
  if(q.c==='d'){ADV[w]=q.es;PA[w]=['',PAPEL[i%PAPEL.length]]}});
// «いい» en las demás formas es «よ»
VS.いい={...VS.いい,st:'',ka:'',e:VS.あつい.e.map((x,i)=>typeof x!=='string'?x:i===0||i===6?'い'+x:'よ'+x)};
// «する» cambia de raíz: す, し
if(VS.する)Object.assign(VS.する,{st:'す',ka:'す',e:conTe(['る',...RU.slice(1)],'て')});
// En el cuento 5 habla Sensei de una familia que no es la tuya: «la», no «mi»
{const de5=(w,t)=>{const a=ES[w];ES[w]=()=>S.h==='perro'?[t,'f']:a()};de5('いもうと','la hermana menor');de5('かぞく','la familia')}
