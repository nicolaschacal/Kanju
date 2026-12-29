// ================= Montaje con borde de sticker vivo =================
// Se dibuja dos veces: abajo una copia blanca y engordada que se mueve igual, así cada pieza lleva su borde.
const VB={_:'-168 -304 336 338',CAT:'-80 -132 160 150',FISH:'-65 -38 130 70',FISHK:'-65 -38 130 70',AME:'-76 -60 152 100',DROP:'-50 -84 100 126',YUKI:'-76 -60 152 100'};Object.assign(VB,{IE:'-160 -272 336 300',NIWA:'-180 -276 360 314',DEN:'-204 -242 372 284',GOHAN:'-116 -230 232 256',AME:'-126 -196 252 270',YUKI:'-166 -254 332 292',FISHK:'-112 -90 230 142'});Object.assign(VB,VBC,{YAMA:'-190 -298 380 346',HI2:'-160 -280 320 296',TSUKI:'-176 -262 330 296',AKARI:'-206 -288 400 324'});for(const k of '食飲寝行作見待走話読書聞開笑立買売洗数消着被履脱差渡曲探覚答借使習分咲住無働疲')for(let f=0;f<10;f++)VB['V'+k+f]='-200 -330 400 404';Object.assign(VB,VBT);
const NS='http://www.w3.org/2000/svg';
const JU=document.getElementById('juego'),cache={};let nu=0;const lab=document.createElement('div');lab.style.cssText='position:absolute;left:-999px;top:0;width:200px;height:200px;visibility:hidden';document.body.append(lab);
// lo que un dibujo no puede contar antes de tiempo
const sinSorpresa=()=>{const p=prog('perro');return p<6||p===6&&!(S.h==='perro'&&S.p===6&&S.b>0)};
function mount(host,key,border=17,m){if(key==='INU'&&sinSorpresa())key='INU0';const q=key+border;if(!cache[q]){build(lab,key,border);cache[q]=lab.innerHTML;lab.innerHTML=''}const x='_'+(++nu);host.innerHTML=cache[q].replace(/id="(\w+)"/g,(_,a)=>`id="${a+x}"`).replace(/url\((?:&quot;)?#(\w+)(?:&quot;)?\)/g,(_,a)=>`url(#${a+x})`);if(m)vestir(host.firstChild,key,m);return host.firstChild}
function build(host,key,border){
  const html=art[key]();host.innerHTML=`<svg class="cr" viewBox="${VB[key]||VB._}" aria-hidden="true"><g class="idle"><g class="bd">${html}</g><g class="main">${html}</g></g></svg>`;
  const s=host.firstChild,bd=s.querySelector('.bd');bd.querySelectorAll('defs,g[clip-path],text').forEach(e=>e.remove());
  const m0=s.querySelector('.idle').getCTM(),k0=m0?Math.hypot(m0.a,m0.b):1;
  bd.querySelectorAll('path,circle,rect,ellipse').forEach(e=>{const m=e.getCTM(),k=m?Math.hypot(m.a,m.b)/k0:1,w=+(e.getAttribute('stroke-width')||0);e.setAttribute('stroke','#fff');if(e.getAttribute('fill')!=='none')e.setAttribute('fill','#fff');e.setAttribute('stroke-width',(w+border/(k||1)).toFixed(1));e.setAttribute('stroke-linejoin','round')});
  return s}
// La palabra que brilla: el borde blanco de la criatura pasa a ser de colores
const irisa=s=>{const b=s.querySelector('.bd'),[x,y,w,h]=s.getAttribute('viewBox').split(' ').map(Number),n=++nu;if(!b)return;const g=document.createElementNS(NS,'g');g.innerHTML=`<linearGradient id="ir${n}" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${x+w}" y2="${y+h}">${['#FF9BD2','#FFE48A','#9BF5C8','#8FD0FF','#C9A2FF','#FF9BD2'].map((c,i)=>`<stop offset="${i*20}%" stop-color="${c}"/>`).join('')}</linearGradient><mask id="im${n}" maskUnits="userSpaceOnUse" x="${x-w}" y="${y-h}" width="${w*3}" height="${h*3}"></mask><rect x="${x-w}" y="${y-h}" width="${w*3}" height="${h*3}" fill="url(#ir${n})" mask="url(#im${n})"/>`;b.replaceWith(g);g.querySelector('mask').append(b)};

// ================= Datos =================
const $=i=>document.getElementById(i),wait=t=>new Promise(r=>setTimeout(r,t)),rnd=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
const KJ={
 木:{a:'Y1',r:'き',n:'Ki',m:'árbol',bg:'#F6C445',fg:'#17130F',q:'Travieso. Sonríe demasiado.',hi:'¡Ja! Pensé que no llegabas. Mentira, te estaba esperando.',tt:'Alguien despierta',v:300,
  end:'Ki dice que odia al gato. Ayer le guardó el lugar.',nx:'Alguien quiere hacer una silla con él.',f2:['Y2','林','はやし','arboleda','Ahora somos dos. Yo estoy de acuerdo. El otro no.']},
 火:{a:'F1',r:'ひ',n:'Hi',m:'fuego',bg:'#F28C6A',fg:'#17130F',q:'Se enoja por todo. Mide un metro.',hi:'¡¿QUÉ MIRAS?! ...Gracias. Por salvarme. ¡PERO QUÉ MIRAS!',tt:'No soy una parrilla',v:190,
  end:'Mañana el gato va a traer diez pescados. Hi ya compró limón.',nx:'Alguien sopla. Hi se lo toma personal.',f2:['F2','炎','ほのお','llama','¡AHORA GRITO CON DOS BOCAS!']},
 水:{a:'A1',r:'みず',n:'Mizu',m:'agua',bg:'#1F5A5E',fg:'#FFF8E6',q:'Ya va. En un rato. Quizás mañana.',hi:'Ah... ¿ya desperté? Qué lástima. Estaba soñando que dormía.',tt:'El que se achicaba',v:240,
  end:'Ahora el gato le tiene respeto. Un poco. Hasta que le dé sed.',nx:'Hace mucho frío y Mizu no se puede mover.',f2:['A2','池','いけ','estanque','Evolucioné acostado. Es un talento.']}};
const WD={木:['árbol','#4E8A2C'],火:['fuego','#E0531F'],水:['agua','#2A78B8'],ねこ:['gato','#5B5066'],さかな:['pescado','#4C7297'],だめ:['¡no!','#D43C2A'],あつい:['caliente','#D9660F'],おいしい:['rico','#B5367A'],のむ:['beber','#2F7DB8'],ちいさい:['pequeño','#5E8C31'],おおきい:['grande','#8A3FA0'],あめ:['lluvia','#356FA8'],のぼる:['subir','#8C5A2B'],ねる:['dormir','#4A4FA3'],ゆれる:['sacudirse','#B4611B'],おちる:['caer','#A3343F'],ある:['hay, estar','#8A6A3A'],ふる:['llover','#2F7DB8'],はやし:['arboleda','#2C6F4B'],もり:['bosque','#1E5350'],ほのお:['llama','#B5361A'],くる:['venir','#3E7C74'],たべる:['comer','#C2571A'],みず:['agua','#2A78B8'],ゆき:['nieve','#6F93B8'],あかい:['rojo','#C8281E'],いえ:['casa','#3E6E8E'],にわ:['jardín','#4E8A2C'],でんしゃ:['tren','#3F7F3A'],ごはん:['comida','#3F6FB5'],いく:['ir','#A8722F'],つくる:['preparar','#A9651A'],いる:['hay, estar','#6B5AA8'],げんき:['enérgico','#C98A16'],しずか:['tranquilo','#6F83B3'],とても:['muy','#A3271A'],ゆっくり:['despacio','#3F7D6B'],はやく:['rápido','#C0392B'],さむい:['frío','#4F86A8'],とける:['derretirse','#3E7FA0'],やま:['montaña','#565C9A'],みる:['ver','#2F4A86'],つき:['luna','#7A66B8'],きれい:['bonito','#B0578F'],ひ:['sol','#D9780F'],あかり:['luz','#B8860B']};
const KIN={バス:['バス','BASU','バス','Basu'],でんわ:['電話','DENWA','でんわ','Denwa'],びょういん:['病院','BYOIN','びょういん','Byōin'],タクシー:['タクシー','TAKUSHI','タクシー','Takushī'],げんかん:['玄関','GENKAN','げんかん','Genkan'],よこ:['横','YOKO','よこ','Yoko'],くるま:['車','KURUMA','くるま','Kuruma'],かぎ:['鍵','KAGI','かぎ','Kagi'],じてんしゃ:['自転車','JITEN','じてんしゃ','Jitensha'],みち:['道','MICHI','みち','Michi'],おまわりさん:['おまわりさん','OMAWARI','おまわりさん','Omawarisan'],した:['下','SHITA','した','Shita'],でんき:['電気','DENKI','でんき','Denki'],としょかん:['図書館','TOSHO','としょかん','Toshokan'],かいしゃ:['会社','KAISHA','かいしゃ','Kaisha'],かいしゃいん:['会社員','SHAIN','かいしゃいん','Kaishain'],うけつけ:['受付','UKETSUKE','うけつけ','Uketsuke'],エレベーター:['エレベーター','ERE','エレベーター','Erebētā'],かいだん:['階段','KAIDAN','かいだん','Kaidan'],とけい:['時計','TOKEI','とけい','Tokei'],ノート:['ノート','NOTO','ノート','Nōto'],なまえ:['名前','NAMAE','なまえ','Namae'],ボタン:['ボタン','BOTAN','ボタン','Botan'],ろうか:['廊下','ROKA','ろうか','Rōka'],いりぐち:['入口','IRI','いりぐち','Iriguchi'],はる:['春','HARU','はる','Haru'],なつ:['夏','NATSU','なつ','Natsu'],あき:['秋','AKI','あき','Aki'],ふゆ:['冬','FUYU','ふゆ','Fuyu'],シャツ:['シャツ','SHATSU','シャツ','Shatsu'],Tシャツ:['Tシャツ','TEE','Tシャツ','T-shatsu'],セーター:['セーター','SETA','セーター','Sētā'],うわぎ:['上着','UWAGI','うわぎ','Uwagi'],コート:['コート','KOTO','コート','Kōto'],ズボン:['ズボン','ZUBON','ズボン','Zubon'],くつした:['くつした','KUTSUSHITA','くつした','Kutsushita'],そで:['袖','SODE','そで','Sode'],え:['絵','E','え','E'],みぎ:['右','MIGI','みぎ','Migi'],ひだり:['左','HIDARI','ひだり','Hidari'],うえ:['上','UE','うえ','Ue'],まえ:['前','MAE','まえ','Mae'],うしろ:['後','USHIRO','うしろ','Ushiro'],あさ:['朝','ASA','あさ','Asa'],しっぽ:['しっぽ','SHIPPO','しっぽ','Shippo'],木:['木','Y1','き','Ki'],火:['火','F1','ひ','Hi'],ほのお:['炎','F2','ほのお','Honoo'],はやし:['林','Y2','はやし','Hayashi'],もり:['森','Y3','もり','Mori'],ねこ:['猫','CAT','ねこ','Neko'],さかな:['魚','FISHK','さかな','Sakana'],あめ:['雨','AME','あめ','Ame'],みず:['水','A1','みず','Mizu'],ゆき:['雪','YUKI','ゆき','Yuki'],たべる:['食','V食0','たべる','食べる'],のむ:['飲','V飲0','のむ','飲む'],ねる:['寝','V寝0','ねる','寝る'],おおきい:['大','','おおきい','大きい'],ちいさい:['小','','ちいさい','小さい'],あかい:['赤','','あかい','赤い'],あつい:['熱','','あつい','熱い'],はやく:['速','','はやく','速く'],げんき:['元気','','げんき','元気'],しずか:['静','','しずか','静か'],いえ:['家','IE','いえ','Ie'],にわ:['庭','NIWA','にわ','Niwa'],でんしゃ:['電車','DEN','でんしゃ','Densha'],ごはん:['ご飯','GOHAN','ごはん','Gohan'],いく:['行','V行0','いく','行く'],つくる:['作','V作0','つくる','作る'],みる:['見','V見0','みる','見る'],やま:['山','YAMA','やま','Yama'],つき:['月','TSUKI','つき','Tsuki'],ひ:['日','HI2','ひ','Nichi'],あかり:['明かり','AKARI','あかり','Akari','明'],さむい:['寒','','さむい','寒い'],
 はな:['花','HANA','はな','Hana'],かわ:['川','KAWA','かわ','Kawa'],うみ:['海','UMI','うみ','Umi'],えき:['駅','EKI','えき','Eki'],くも:['雲','KUMO','くも','Kumo'],てがみ:['手紙','TEGAMI','てがみ','Tegami'],まど:['窓','MADO','まど','Mado'],たまご:['卵','TAMAGO','たまご','Tamago'],いぬ:['犬','INU','いぬ','Inu'],おおかみ:['狼','OOKAMI','おおかみ','Ookami'],しゃしん:['写真','SHASHIN','しゃしん','Shashin'],おんな:['女','ONNA','おんな','Onna'],こ:['子','KO','こ','Ko'],すき:['好き','SUKI','すき','Suki','好'],
 おかあさん:['母','OKAASAN','おかあさん','Okaasan'],おとうさん:['父','OTOUSAN','おとうさん','Otousan'],おにいさん:['兄','ONIISAN','おにいさん','Oniisan'],おばあさん:['ばあ','OBAASAN','おばあさん','Obaasan'],いもうと:['妹','IMOUTO','いもうと','Imouto'],おねえさん:['姉','ONEESAN','おねえさん','Oneesan'],おとうと:['弟','OTOUTO','おとうと','Otouto'],きょうだい:['兄弟','KYOUDAI','きょうだい','Kyoudai'],かぞく:['家族','KAZOKU','かぞく','Kazoku'],へや:['部屋','HEYA','へや','Heya'],だいどころ:['台所','DAIDOKORO','だいどころ','Daidokoro'],ドア:['ドア','DOA','ドア','Doa'],
 ひと:['人','HITO','ひと','Hito'],おとこのひと:['男','OTOKO','おとこのひと','Otoko no hito'],め:['目','ME','め','Me'],くち:['口','KUCHI','くち','Kuchi'],かお:['顔','KAO','かお','Kao'],ゆび:['指','YUBI','ゆび','Yubi'],'\u2060かみ':['髪','KAMI2','かみ','Kami'],あたま:['頭','ATAMA','あたま','Atama'],おなか:['おなか','ONAKA','おなか','Onaka'],あし:['足','ASHI','あし','Ashi'],おかね:['お金','OKANE','おかね','Okane'],りんご:['りんご','RINGO','りんご','Ringo'],パン:['パン','PAN','パン','Pan'],ながい:['長','','ながい','長い'],
 ともだち:['友達','TOMODACHI','ともだち','Tomodachi'],おんなのこ:['女の子','ONNANOKO','おんなのこ','Onna no ko'],はいる:['入','','はいる','入る'],あたらしい:['新','','あたらしい','新しい'],くらい:['暗','','くらい','暗い'],
 しめる:['閉','','しめる','閉める'],あそぶ:['遊','','あそぶ','遊ぶ'],'\u2060おく':['置','','おく','置く'],かくれる:['隠','','かくれる','隠れる'],
 よる:['夜','YORU','よる','Yoru'],そと:['外','SOTO','そと','Soto'],なか:['中','NAKA','なか','Naka'],
 くる:['来','','くる','来る'],ふる:['降','','ふる','降る'],のる:['乗','','のる','乗る'],とまる:['止','','とまる','止まる'],
 まつ:['待','V待0','まつ','待つ'],はしる:['走','V走0','はしる','走る'],はなす:['話','V話0','はなす','話す'],
 みせ:['店','MISE','みせ','Mise'],よむ:['読','V読0','よむ','読む'],かく:['書','V書0','かく','書く'],きく:['聞','V聞0','きく','聞く'],あける:['開','V開0','あける','開ける'],わらう:['笑','V笑0','わらう','笑う'],たつ:['立','V立0','たつ','立つ'],かう:['買','V買0','かう','買う'],うる:['売','V売0','うる','売る'],
 さら:['皿','SARA','さら','Sara'],しょくどう:['食堂','SHOKU','しょくどう','Shokudō'],かみ:['紙','KAMI','かみ','Kami'],て:['手','TENO','て','Te'],にく:['肉','NIKU','にく','Niku'],おちゃ:['お茶','OCHA','おちゃ','Ocha'],しお:['塩','SHIO','しお','Shio'],あらう:['洗','V洗0','あらう','洗う'],かぞえる:['数','V数0','かぞえる','数える'],けす:['消','V消0','けす','消す'],
 '\u2060ふく':['服','FUKU','ふく','Fuku'],ぼうし:['帽子','BOUSHI','ぼうし','Bōshi'],くつ:['靴','KUTSU','くつ','Kutsu'],みみ:['耳','MIMI','みみ','Mimi'],かさ:['傘','KASA','かさ','Kasa'],きる:['着','V着0','きる','着る'],かぶる:['被','V被0','かぶる','被る'],はく:['履','V履0','はく','履く'],ぬぐ:['脱','V脱0','ぬぐ','脱ぐ'],さす:['差','V差0','さす','差す'],
 ちず:['地図','CHIZU','ちず','Chizu'],まち:['町','MACHI','まち','Machi'],はし:['橋','HASHI','はし','Hashi'],かど:['角','KADO','かど','Kado'],こうえん:['公園','KOEN','こうえん','Kōen'],ぎんこう:['銀行','GINKO','ぎんこう','Ginkō'],こうばん:['交番','KOBAN','こうばん','Kōban'],わたる:['渡','V渡0','わたる','渡る'],まがる:['曲','V曲0','まがる','曲がる'],さがす:['探','V探0','さがす','探す'],
 ほん:['本','HON','ほん','Hon'],がっこう:['学校','GAKKO','がっこう','Gakkō'],つくえ:['机','TSUKUE','つくえ','Tsukue'],いす:['いす','ISU','いす','Isu'],こども:['子','KO','こども','Kodomo'],おんなのひと:['女','ONNA','おんなのひと','Onna no hito'],テーブル:['テーブル','TEBURU','テーブル','Tēburu'],せんせい:['先生','SENSEI','せんせい','Sensei'],がくせい:['学生','GAKUSEI','がくせい','Gakusei'],えんぴつ:['鉛筆','ENPITSU','えんぴつ','Enpitsu'],おぼえる:['覚','V覚0','おぼえる','覚える'],こたえる:['答','V答0','こたえる','答える'],かりる:['借','V借0','かりる','借りる'],つかう:['使','V使0','つかう','使う'],
 こえ:['声','KOE','こえ','Koe'],くに:['国','KUNI','くに','Kuni'],りゅうがくせい:['留学生','RYUGAKU','りゅうがくせい','Ryūgakusei'],じしょ:['辞書','JISHO','じしょ','Jisho'],ことば:['言葉','KOTOBA','ことば','Kotoba'],ならう:['習','V習0','ならう','習う'],わかる:['分','V分0','わかる','分かる'],さく:['咲','V咲0','さく','咲く'],すむ:['住','V住0','すむ','住む'],なくす:['無','V無0','なくす','無くす'],
 // los días: el sexto dato es lo único que se pinta. 曜日 se repite en los siete
 げつようび:['月曜日','GETSU','げつようび','Getsuyōbi',,'月'],かようび:['火曜日','KAYO','かようび','Kayōbi',,'火'],すいようび:['水曜日','SUIYO','すいようび','Suiyōbi',,'水'],もくようび:['木曜日','MOKUYO','もくようび','Mokuyōbi',,'木'],きんようび:['金曜日','KINYO','きんようび','Kin’yōbi',,'金'],どようび:['土曜日','DOYO','どようび','Doyōbi',,'土'],にちようび:['日曜日','NICHIYO','にちようび','Nichiyōbi'],しごと:['仕事','SHIGOTO','しごと','Shigoto'],はたらく:['働','V働0','はたらく','働く'],つかれる:['疲','V疲0','つかれる','疲れる']};
Object.defineProperty(KJ,'にちようび',{value:{a:'NICHIYO',kk:'日曜日',r:'にちようび',n:'Nichiyō',m:'domingo',bg:'#E7A58D',fg:'#17130F',v:170,hi:'(Bostezo.) ¿Ya es lunes? No. Bien. No le digan a nadie que me vieron.'}});
Object.defineProperty(KJ,'こえ',{value:{a:'KOE',kk:'声',r:'こえ',n:'Koe',m:'voz',bg:'#9CCBC2',fg:'#17130F',v:240,hi:'Sí. No. Mañana. Ya puedes empezar a preguntar.'}});
Object.defineProperty(KJ,'ちず',{value:{a:'CHIZU',kk:'地図',r:'ちず',n:'Chizu',m:'mapa',bg:'#C9CFA2',fg:'#17130F',v:200,hi:'Buenos días. ¿Adónde van? Qué casualidad. Yo también voy para allá.'}});
Object.defineProperty(KJ,'ほん',{value:{a:'HON',kk:'本',r:'ほん',n:'Hon',m:'libro',bg:'#D2A59C',fg:'#17130F',v:180,hi:'Siéntese, por favor. No me cierre. Porque todavía no terminé de escribirlo a usted.'}});
Object.defineProperty(KJ,'\u2060ふく',{value:{a:'FUKU',kk:'服',r:'ふく',n:'Fuku',m:'ropa',bg:'#C9A9B4',fg:'#17130F',v:230,hi:'Disculpe. ¿Qué talla es? No, no me diga. Se nota desde aquí.'}});
Object.defineProperty(KJ,'みず',{value:{...KJ.水,kk:'水',bg:'#9AD0DC',fg:'#17130F'}});
Object.defineProperty(KJ,'こども',{value:{a:'KO',kk:'子',r:'こども',n:'Kodomo',m:'niño',bg:'#4FA0BD',fg:'#17130F',v:210,hi:'¿Este es el tren que va a mi casa?'}});
Object.defineProperty(KJ,'やま',{value:{a:'YAMA',kk:'山',r:'やま',n:'Yama',m:'montaña',bg:'#7F8DB2',fg:'#17130F',v:280,hi:'Sube. Hay luz.'}});
Object.defineProperty(KJ,'おかあさん',{value:{a:'OKAASAN',kk:'母',r:'おかあさん',n:'Okaasan',m:'mamá',bg:'#E3B7A6',fg:'#17130F',v:260,hi:'¿Ya comiste? Hay para todos.'}});
Object.defineProperty(KJ,'いぬ',{value:{a:'INU',kk:'犬',r:'いぬ',n:'Inu',m:'perro',bg:'#A9B2D8',fg:'#17130F',v:210,hi:'¡Llegué! ¿Ya comieron? …¿Hace mucho?'}});
Object.defineProperty(KJ,'ともだち',{value:{a:'TOMODACHI',kk:'友達',r:'ともだち',n:'Tomodachi',m:'amigo',bg:'#A9CBA0',fg:'#17130F',v:230,hi:'¿Somos amigos? Él ya dijo que sí. Por los dos.'}});
Object.defineProperty(KJ,'しゃしん',{value:{a:'SHASHIN',kk:'写真',r:'しゃしん',n:'Shashin',m:'foto',bg:'#E3CFA4',fg:'#17130F',v:250,hi:'No se muevan. Uno, dos… Falta alguien. Siempre falta alguien.'}});
Object.defineProperty(KJ,'みせ',{value:{a:'MISE',kk:'店',r:'みせ',n:'Mise',m:'tienda',bg:'#D9B98A',fg:'#17130F',v:250,hi:'Pasa, pasa. Mira todo lo que quieras. Es una sola cosa, así que no vas a tardar.'}});
Object.defineProperty(KJ,'はる',{value:{a:'HARU',kk:'春',r:'はる',n:'Haru',m:'primavera',bg:'#E9B9C8',fg:'#17130F',v:250,hi:'(Bostezo.) ¿Ya? ¿Tan pronto? Bueno. Que nadie pise la flor.'}});
Object.defineProperty(KJ,'まち',{value:{a:'MACHI',kk:'町',r:'まち',n:'Machi',m:'ciudad',bg:'#A9B1CF',fg:'#17130F',v:215,hi:'Pasen. Hay casas para todos. Las luces que ven ya tienen dueño.'}});
Object.defineProperty(KJ,'かいしゃ',{value:{a:'KAISHA',kk:'会社',r:'かいしゃ',n:'Kaisha',m:'empresa',bg:'#B9C2D2',fg:'#17130F',v:205,hi:'Buenos días. Pase, pase. Salga cuando quiera. Nadie quiere, pero puede.'}});
Object.defineProperty(KJ,'さら',{value:{a:'SARA',kk:'皿',r:'さら',n:'Sara',m:'plato',bg:'#A9BACB',fg:'#17130F',v:260,hi:'Bienvenidos. Siéntense, por favor. ¿Son dos? Yo cuento otra vez, no se molesten.'}});
Object.defineProperty(KJ,'ゆき',{value:{a:'YUKI',kk:'雪',r:'ゆき',n:'Yuki',m:'nieve',bg:'#BFD8EC',fg:'#17130F',v:270,hi:'Buenas noches. Soy Yuki. Si molesto, me derrito. Es un chiste. Más o menos.'}});
const G={が:'quién',は:'hablo de',を:'a qué',に:'a/en',へ:'hacia',で:'en/con',ある:'hay',の:'de',と:'con',も:'también',から:'desde',まで:'hasta'};
// w: palabras · es: traducción · do: efectos · get: sticker nuevo · ask/ok/no: momento de usar un sticker
const ST={
 火:[{w:['火','が','ある'],es:'Hay un fuego.',get:'火'},
  {w:['ねこ','が','くる'],es:'Viene un gato.',do:['ねこ'],get:'ねこ'},
  {w:['さかな','が','ある'],es:'Hay un pescado. Esto no pinta bien.',do:['さかな'],get:'さかな'},
  {w:['だめ'],es:'¡No! ¡No soy una parrilla!',do:['grr'],get:'だめ',me:1},
  {ask:'El gato no escucha. Es un gato. Dile que no otra vez.',ok:'だめ',no:['さかな','ねこ']},
  {w:['さかな','は','あつい'],es:'El pescado está caliente. Demasiado tarde.',do:['あつい'],get:'あつい'},
  {w:['おいしい'],es:'¡Qué rico! Primera vez que Hi no grita.',do:['おいしい'],get:'おいしい',me:1},
  {ask:'El gato pregunta qué tal. ¿Qué le responde Hi?',ok:'おいしい',no:['だめ','あつい'],pre:['さかな']}],
 水:[{w:['水','が','ある'],es:'Hay agua.',get:'水'},
  {w:['ねこ','が','くる'],es:'Viene un gato.',do:['ねこ'],get:'ねこ'},
  {w:['ねこ','が','水','を','のむ'],es:'El gato bebe agua. Esa agua.',do:['のむ'],get:'のむ'},
  {w:['水','は','ちいさい'],es:'Mizu es pequeño. Cada vez más.',do:['のむ','ちいさい'],get:'ちいさい'},
  {w:['あめ','が','くる'],es:'Viene la lluvia. ¡Por fin!',do:['あめ'],get:'あめ'},
  {ask:'Todavía le falta. ¿Qué tiene que caer del cielo?',ok:'あめ',no:['ねこ','ちいさい']},
  {w:['水','は','おおきい'],es:'¡Mizu es grande!',do:['おおきい'],get:'おおきい'},
  {ask:'El gato vuelve con sed. Dile cómo es Mizu ahora.',ok:'おおきい',no:['ちいさい','のむ']}],

 木:[{w:['木','が','ある'],es:'Hay un árbol.',do:['grr'],get:'ある',di:'«Hay». Como quien dice «hay una silla». Acércate. Las sillas no te miran, ¿no?'},
  {w:['木','が','いる'],es:'Hay un árbol. Es alguien.',do:['木'],get:'いる',di:'Ahora sí. «ある» es para las cosas y las plantas. «いる», para los que somos alguien. Un árbol de la calle va con «ある». Ki, no.'},
  {ask:'Sensei baja la voz y escribe «hay un árbol». ¿Cuál usa, si Ki es alguien?',ok:'いる',no:['ある']},
  {w:['木','が','くる'],es:'El árbol viene.',do:['cerca'],get:'くる',di:'No te vayas. Solo quiero ver quién llegó.'},
  {w:['木','が','ねる'],es:'El árbol duerme.',do:['ねる'],get:'ねる'},
  {ask:'Es de noche y Ki sigue solo. ¿Qué hace?',ok:'ねる',no:['くる','いる']}]};

// ================= Guardado y sonido =================
// ?todo en la dirección: partida con todo abierto, para mirar. No lee ni guarda el avance de nadie
const TODO=/[?&]todo\b/.test(location.search);
let PRU=null;const LLAVE=TODO?'kanjuu-todo':'kanjuu-cuento';
// Decía lo mismo dos veces: «mujer» es おんなのひと y «niño» es こども (pedido del dueño, 28 dic 2026)
const REPE={おんな:'おんなのひと',こ:'こども'},UNA=l=>[...new Set(l.map(w=>REPE[w]||w))];
let S={h:'arbol',hs:{},el:{},kana:'',nom:'',k:'',p:0,b:0,fb:0,mx:0,vi:[],off:{},done:0,w:[],u:{},ph:{},aw:[],form:1,pk:0,fr:1,ins:0,ld:'',sf:0,les:[],lt:0,lp:0,dia:0,ud:{},rp:0,v2:0,vu:{},pf:{},br:0,bn:{}};try{const v=JSON.parse(localStorage.getItem(LLAVE));if(v)S={...S,kana:String(v.kana||''),k:KJ[v.k]?v.k:'',done:v.done?1:0,w:Array.isArray(v.w)?UNA(v.w):[],u:v.u||{},ph:v.ph||{},aw:Array.isArray(v.aw)?UNA(v.aw):[],form:1,pk:v.pk|0,fr:Math.min(5,v.fr||1),ins:v.ins?1:0,ld:String(v.ld||''),sf:0,les:Array.isArray(v.les)?v.les:v.ins?['nai']:[],lt:v.lt|0,lp:v.lp|0,nom:String(v.nom||''),p:v.p|0,b:v.b|0,fb:v.fb|0,mx:v.mx|0,vi:Array.isArray(v.vi)?v.vi:[],off:v.off||{},h:String(v.h||'arbol'),hs:v.hs||{},el:v.el||{},...(v.nv===undefined?{}:{nv:v.nv|0}),tot:v.tot|0,te:v.te?1:0,ul:v.ul|0,dia:v.dia|0,ud:v.ud||{},rp:v.rp|0,v2:v.v2|0,vu:v.vu||{},pf:v.pf||{},br:v.br?1:0,/* lo que ya brillaba antes de contar por días sigue brillando */bn:v.bn||Object.fromEntries(Object.entries(v.u||{}).filter(([,n])=>n>=6).map(([w])=>[w,[6,3,0]])),bk:Array.isArray(v.bk)?v.bk:null}}catch(e){}
let alGuardar=null;const save=()=>{if(PRU||TODO)return;try{localStorage.setItem(LLAVE,JSON.stringify(S))}catch(e){}alGuardar?.()};
let voice=null;const hasS='speechSynthesis'in window,pick=()=>voice=speechSynthesis.getVoices().find(x=>/^ja/i.test(x.lang))||null;if(hasS){pick();speechSynthesis.onvoiceschanged=pick}
const RD={話:'わ',病:'びょう',院:'いん',玄:'げん',関:'かん',横:'よこ',鍵:'かぎ',自:'じ',転:'てん',道:'みち',下:'した',気:'き',図:'と',館:'かん',春:'はる',夏:'なつ',秋:'あき',冬:'ふゆ',着:'きる',袖:'そで',絵:'え',右:'みぎ',左:'ひだり',上:'うえ',前:'まえ',後:'うし',朝:'あさ',皿:'さら',肉:'にく',茶:'ちゃ',塩:'しお',卵:'たまご',数:'かぞえる',人:'ひと',男:'おとこ',目:'め',口:'くち',顔:'かお',指:'ゆび',髪:'かみ',頭:'あたま',足:'あし',金:'かね',長:'ながい',友:'とも',達:'だち',新:'あたらしい',入:'はいる',暗:'くらい',母:'かあ',父:'とう',兄:'にい',妹:'いもうと',姉:'ねえ',弟:'おとうと',閉:'しめる',遊:'あそぶ',置:'おく',手:'て',靴:'くつ',女:'おんな',狼:'おおかみ',木:'き',耳:'みみ',犬:'いぬ',待:'まつ',電:'でん',車:'しゃ',窓:'まど',海:'うみ',夜:'よる',外:'そと',中:'なか',来:'くる',降:'ふる',乗:'のる',止:'とまる',火:'ひ',水:'みず',林:'はやし',森:'もり',炎:'ほのお',池:'いけ',猫:'ねこ',魚:'さかな',雨:'あめ',雪:'ゆき',食:'たべる',飲:'のむ',寝:'ねる',大:'おおきい',小:'ちいさい',赤:'あかい',熱:'あつい',速:'はやい',家:'いえ',庭:'にわ',飯:'はん',行:'いく',作:'つくる',静:'しずか',寒:'さむい',見:'みる',山:'やま',月:'つき',日:'ひ',明:'あ'};
let TALE=0;/* en las historias el starter siempre va en su primera forma */const me=()=>{const d=KJ[S.k];return !TALE&&S.form===2&&S.sf!==1?{a:d.f2[0],k:d.f2[1],r:d.f2[2],m:d.f2[3]}:{a:d.a,k:d.kk||S.k,r:d.r,m:d.m}};
// Dos palabras que suenan igual (ふく soplar, ふく ropa) son dos claves: la segunda lleva delante una marca invisible.
// En los datos se escribe «ふく2»; el conversor pone la marca. No se ve ni se oye.
// SEP separa las piezas de una frase para la voz. Tampoco se ve ni se oye.
const MARCA='\u2060',SEP='\u200b',suena=t=>t.replaceAll(MARCA,'').replaceAll(SEP,'');
// iPhone solo deja hablar a la voz del teléfono si la primera vez sale de un toque
addEventListener('pointerup',()=>{try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}},{once:true});
const speakTel=t0=>{const t=suena(t0);if(!hasS||S.off.voz)return;try{const u=new SpeechSynthesisUtterance([...t].map(c=>c===S.k?me().r:RD[c]||c).join(''));u.lang='ja-JP';if(voice)u.voice=voice;u.rate=.8;u.pitch=S.k==='火'?.7:S.k==='木'?1.4:1;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
