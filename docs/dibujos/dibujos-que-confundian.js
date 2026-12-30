// Dibujos que salieron del juego el 30 dic 2026, porque parecían otra cosa a quien no sabe japonés (revisión pedida y aprobada por el dueño).
// Los de lugar (うえ, した, ひだり, みぎ, なか, そと, よこ) son ahora stickers con su kanji (SINCARA, en nucleo.js), igual que まえ y うしろ (delante-y-detras.js). すき es una cualidad: es etiqueta, y su dibujo solo se veía en el diario.
// Las estaciones, salida, pierna y cola cambiaron por la otra propuesta (A) de su cuento.
// Para volver a usar uno: su función y sus medidas al archivo que se indica (usan sus ayudas), su clave en KIN, su frase en VIDA (cuento.js) y su saludo en awake() (motor.js); si es de lugar, además, sacarlo de SINCARA.

// ---------- src/js/arte-tren.js: NAKA:'-150 -300 300 318', SOTO:'-204 -340 408 360' papelito NAKA:[-84,-216,1.2,-10] papelito SOTO:[-62,-306,1.2,-10]
const FRA=['#D3E9E6','#94B9BC',''];
const BIC=['#D98A3C','#8A4A1C','#F8C27C'];
const vent=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.9}" fill="#F7D9AE" stroke="#8A4A1C" stroke-width="3.6"/><circle cx="${x}" cy="${y}" r="${r*.36}" fill="#8A4A1C"/>`;
const tapaF=(y,w)=>form(`M${-w},${y}C${-w},${y-8} ${-w+4},${y-34} ${-w+10},${y-36}C-40,${y-44} 40,${y-44} ${w-10},${y-36}C${w-4},${y-34} ${w},${y-8} ${w},${y}C40,${y+12} -40,${y+12} ${-w},${y}Z`,'#44705F','#1C362D','#8FBBA6',{dx:-5,dy:-4})+[-.6,-.3,0,.3,.6].map(k=>L(`M${k*w*1.05},${y-28}V${y-4}`,3.6,'#1C362D')).join('');
art.NAKA=()=>{const J='M-70,-236C-72,-214 -122,-206 -124,-166V-24C-124,-4 -112,4 -92,4H92C112,4 124,-4 124,-24V-166C122,-206 72,-214 70,-236Z',i='na'+(++id);
 const ojo=(x,y,rx,ry,px,py,g)=>at(x,y,1,`<ellipse rx="${rx}" ry="${ry}" fill="${AMA}" stroke="${O}" stroke-width="6"/><g class="pup"><path d="M${px-13},${py-5}h26v10h-26Z" fill="${O}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="${px-7}" cy="${py-3}" r="3" fill="#fff"/></g>`,g);
 const c='M-46,-232C-60,-206 -110,-200 -112,-164V-30C-112,-14 -104,-8 -88,-8H88C104,-8 112,-14 112,-30V-164C110,-200 60,-206 46,-232Z';
 return form(J,...FRA,{dx:-6,dy:-5})+form(c,...BIC,{dx:-8,dy:-7,sw:6})+
 // brazos apretados contra el vidrio
 L('M-34,-226C-52,-200 -86,-196 -108,-168',5,'#8A4A1C')+L('M82,-66C92,-100 98,-134 84,-168C78,-186 62,-196 46,-226',5,'#8A4A1C')+L('M-106,-60C-60,-40 -20,-78 24,-54C60,-34 80,-50 100,-46',5,'#8A4A1C')+[[-92,-40,11],[-64,-34,12],[-34,-42,11],[-4,-46,10],[30,-34,12],[98,-108,9],[99,-134,9],[95,-158,8],[82,-180,8],[66,-198,7],[97,-84,9]].map(q=>vent(...q)).join('')+
 ojo(-52,-150,32,25,6,3,-10)+ojo(34,-162,35,28,-6,4,8)+
 piv(0,-96,'mo',mouth('M-88,-114C-50,-102 24,-108 74,-122C78,-96 56,-72 -4,-70C-60,-70 -90,-88 -88,-114Z',`<ellipse cx="-10" cy="-68" rx="40" ry="14" fill="#F27A78"/>`+dientes([-72,-54,-36,-18,0,18,36,56],-113,19)))+
 // el vidrio
 `<path d="M-108,-170C-106,-186 -92,-194 -78,-200" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M-106,-150V-104" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`+
 `<path d="${J}" fill="none" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>`+tapaF(-236,82)+ofuda('中',82,-40,34,46,5)};
art.SOTO=()=>{const J='M-74,-176C-76,-160 -100,-154 -102,-124V-20C-102,-2 -92,4 -76,4H76C92,4 102,-2 102,-20V-124C100,-154 76,-160 74,-176Z';
 const ojo=(x,y,r,p,g)=>at(x,y,1,`<ellipse rx="${r}" ry="${r*.84}" fill="${AMA}" stroke="${O}" stroke-width="6"/><g class="pup"><path d="M${p-11},7h22v8h-22Z" fill="${O}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="${p-6}" cy="8" r="3" fill="#fff"/></g><path d="M${-r-2},0C${-r},${-r*1.2} ${r},${-r*1.2} ${r+2},0C${r*.5},-7 ${-r*.5},-7 ${-r-2},0Z" fill="${BIC[0]}" stroke="${O}" stroke-width="5.6" stroke-linejoin="round"/>`,g);
 const tent=(d,w)=>L(d,w+12)+L(d,w,BIC[0]),vs=a=>a.map(q=>vent(...q)).join('');
 return piv(70,-210,'arm',tent('M64,-210C150,-222 184,-160 158,-108C142,-70 148,-22 176,-20C196,-20 196,-46 180,-46',25)+vs([[142,-184,7],[162,-154,8],[160,-122,8],[150,-88,7],[151,-56,6]]))+piv(-70,-210,'tail',tent('M-64,-210C-150,-222 -184,-160 -158,-108C-142,-70 -150,-30 -182,-12',25)+vs([[-142,-184,7],[-162,-154,8],[-160,-122,8],[-150,-88,7],[-151,-56,6]]))+
 form(J,...FRA,{dx:-6,dy:-5})+`<path d="M-78,-18C-30,-10 30,-10 78,-18" stroke="#94B9BC" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14,-124L-22,-30M34,-124L10,-60" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`+tapaF(-176,86)+
 form('M-92,-192C-134,-250 -88,-326 0,-326C88,-326 134,-250 92,-192C66,-178 50,-196 30,-186C10,-178 -10,-178 -30,-186C-50,-196 -66,-178 -92,-192Z',...BIC)+ojo(-40,-262,28,6,-5)+ojo(38,-266,32,-5,6)+
 piv(0,-214,'mo',mouth('M-40,-212C-20,-230 20,-230 42,-214C26,-200 -24,-198 -40,-212Z',dientes([-24,-10,4,18,30],-226,14)))+
 tent('M-84,-198C-104,-160 -70,-130 -82,-92C-86,-72 -66,-62 -56,-76',19)+tent('M84,-198C104,-160 70,-130 82,-92C86,-72 66,-62 56,-76',19)+vs([[-86,-152,6],[-78,-122,6],[86,-152,6],[78,-122,6]])+
 ofuda('外',0,-52,34,46,-5)};

// ---------- src/js/arte-biblioteca.js: UE:'-130 -269 284 288', SHITA:'-136 -203 295 222'
const dedo=(x,y,r,c,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-122 132)">${form('M118,-152C134,-156 146,-146 170,-144C180,-142 180,-128 170,-126H146C150,-118 140,-110 126,-113C114,-122 112,-142 118,-152Z',...c,{dx:-3,dy:-3,sw:6})}</g>`;
art.UE=()=>{const c=OC;limb(...c);return [-1,1].map(m=>hose(`M${m*34},-70V-12`,13)+at(m*34,0,.9,esp(m,form('M-14,-14C-18,-2 -14,5 -4,5H24C36,3 32,-10 18,-12Z',...c,{dx:-3,dy:-3,sw:6})))).join('')+form('M-92,-92C-104,-176 -60,-222 0,-222C60,-222 104,-176 92,-92L66,-74L42,-96L14,-72L-12,-96L-38,-74L-64,-96Z',...c)+ojo(-34,-152,23,24,3,-6,{c:c[0],lid:.1})+ojo(34,-152,23,24,-3,-6,{c:c[0],lid:.1})+T(-62,-186,-38,-198,-14,-186,9)+T(62,-186,38,-198,14,-186,9)+dts([-52,-24,1,28,54],-88,.62)+hose('M84,-130C118,-130 122,-160 118,-190',13)+dedo(118,-194,-90,c,1.1)+hose('M-86,-120C-112,-112 -116,-92 -104,-78',13)+fist(-102,-74,.8)+ofuda('上',0,-104,28,34,-4)};
art.SHITA=()=>{const c=VE;limb(...c);return [-1,1].map(m=>hose(`M${m*38},-40V-12`,13)+at(m*38,0,.9,esp(m,form('M-14,-14C-18,-2 -14,5 -4,5H24C36,3 32,-10 18,-12Z',...c,{dx:-3,dy:-3,sw:6})))).join('')+form('M-94,-166L-66,-184L-40,-162L-14,-186L12,-162L38,-184L64,-162L94,-180C104,-96 70,-36 0,-36C-70,-36 -106,-90 -94,-166Z',...c)+mouth('M-66,-134C-30,-120 30,-120 66,-134C62,-84 32,-66 0,-66C-32,-66 -62,-84 -66,-134Z',`<ellipse cx="6" cy="-70" rx="34" ry="20" fill="#F27A78"/>`)+dts([-42,-18,18,42],-80,.6,0)+T(-20,-50,0,-46,20,-50,5,c[1])+hose('M88,-132C124,-134 128,-104 122,-74',13)+dedo(122,-70,90,c,1.1)+hose('M-90,-130C-118,-136 -122,-156 -110,-170',13)+fist(-108,-174,.8)+ofuda('下',-62,-60,28,34,-5)};

// ---------- src/js/arte-sueter.js: MIGI:'-66 -240 214 259', HIDARI:'-148 -240 214 259'
const mitad2=(m,c,k)=>esp(m,form('M0,-226C60,-228 96,-180 92,-120C90,-74 60,-44 0,-42L-10,-66L6,-92L-12,-120L6,-148L-10,-176L6,-202Z',...c)+ojo(40,-150,22,23,6,1,{c:c[0],lid:.15})+T(16,-190,40,-198,66,-184,9)+mouth('M4,-96C30,-90 56,-96 78,-112C74,-76 44,-62 6,-64L-4,-78Z',dts([30,56],-96,.56))+hose('M40,-46C40,-30 38,-20 40,-10',13)+at(40,0,.9,form('M-14,-14C-18,-2 -14,5 -4,5H24C36,3 32,-10 18,-12Z',...c,{dx:-3,dy:-3,sw:6}))+hose('M88,-128C108,-128 118,-130 128,-132',12)+form('M124,-150C138,-152 150,-144 168,-142C176,-140 176,-130 168,-128H146C148,-120 140,-114 128,-116C118,-124 118,-142 124,-150Z',...c,{dx:-3,dy:-3,sw:6}))+ofuda(k,m*56,-60,28,36,m*5);
art.MIGI=()=>{limb(...RO);return at(-40,0,1,mitad2(1,RO,'右'))};
art.HIDARI=()=>{limb(...AZ);return at(40,0,1,mitad2(-1,AZ,'左'))};

// ---------- src/js/arte-llamada.js: YOKO:'-156 -248 312 257'
art.YOKO=()=>{limb(...VE);const c=VE;return [-112,112].map(x=>L(`M${x},-60V-6`,20)+L(`M${x},-60V-6`,8,MAR[0])).join('')+form('M-138,-160H138V-128H-138Z',...MAR,D3)+[-104,104].map(x=>L(`M${x},-128V-80`,15)+L(`M${x},-128V-80`,5,MAR[0])).join('')+form('M-142,-84H142V-56H-142Z',...MAR,D3)+[-84,-46].map(x=>hose(`M${x},-70C${x},-50 ${x},-40 ${x},-22`,15)+at(x+4,-10,.8,form('M-16,-14C-20,-2 -14,6 -4,6H22C34,4 30,-10 16,-14Z',...c,D3))).join('')+form('M-122,-74C-132,-150 -118,-232 -66,-234C-14,-232 0,-150 -8,-74C-40,-62 -90,-62 -122,-74Z',...c)+ojo(-84,-186,18,20,7,3,{c:c[0]})+ojo(-40,-186,18,20,7,3,{c:c[0]})+mouth('M-92,-148C-72,-138 -48,-138 -28,-148C-32,-120 -46,-114 -58,-114C-74,-114 -88,-124 -92,-148Z',dts([-76,-60,-44],-144,.44))+piv(-12,-120,'arm',hose('M-14,-124C20,-150 58,-146 72,-112',15)+fist(74,-100,1.05,-1))+T(50,-84,44,-92,46,-102,5)+T(98,-84,104,-92,102,-102,5)+T(108,-112,118,-116,124,-126,5)+papelK('横',-98,-94,30,40,-4)};

// ---------- src/js/arte-cuentos.js: SUKI:'-190 -354 366 380' papelito SUKI:[-110,-190,1.1,-8]
art.SUKI=()=>{const PI='#FBE3CF',PD='#D9A98C',K=['#8E3558','#4C1430','#D98AA8'],N=['#5E7FB0','#2B4470','#AFC8EA'];
 const cu=(d)=>L(d,37)+L(d,25,PI)+`<g transform="translate(5 5)">${L(d,5,PD)}</g>`;
 limb(PI,PD,'#FFFFFF');
 const tras='M-84,-104C-92,-164 -50,-196 -8,-176C40,-152 84,-104 124,-84';
 const del='M124,-84C150,-66 132,-38 92,-34C40,-28 -8,-36 -14,-66C-18,-96 -26,-150 4,-202';
 return cu(tras)+
 // el chico: calvo, un ojo, un farolito
 pie(34,8,-1,.86)+pie(74,8,1,.86)+form('M10,-14C6,-50 12,-84 26,-96H84C98,-84 104,-50 100,-14C70,-4 40,-4 10,-14Z',...N)+L('M30,-94L56,-62L82,-94',12)+L('M30,-94L56,-62L82,-94',5,W)+
 form('M4,-138C2,-178 28,-200 58,-200C90,-200 114,-176 110,-136C106,-104 84,-88 56,-88C28,-88 8,-106 4,-138Z','#F6D3A8','#B9824E','#FFF0D8')+
 eye(58,-148,33,34,-6,-6,{lid:.12,tilt:-6,c:'#F6D3A8',cut:-140})+piv(58,-106,'mo',mouth('M34,-110Q58,-100 84,-112Q80,-90 60,-88Q38,-90 34,-110Z',dientes([46,58,70],-107,8)))+form('M50,-96C58,-100 70,-98 74,-94C72,-80 80,-72 74,-62C68,-54 58,-60 58,-70C58,-80 50,-84 50,-96Z','#F27A78','#A63A48','#FFB8AE',{dx:-3,dy:-3,sw:5.4})+
 // kimono de ella
 pie(-108,8,-1,.9)+pie(-60,8,1,.9)+form('M-150,-12C-150,-56 -136,-100 -112,-112H-56C-36,-100 -24,-56 -22,-12C-60,0 -110,0 -150,-12Z',...K)+L('M-112,-110L-82,-72L-56,-110',14)+L('M-112,-110L-82,-72L-56,-110',6,W)+form('M-146,-62C-110,-54 -60,-54 -28,-62L-24,-36C-60,-28 -112,-28 -150,-36Z','#F2B53A','#B9701A','#FFE6A0',{dx:-4,dy:-3,sw:6})+
 // vuelta del cuello por delante
 cu(del)+T(-22,-60,-14,-56,-6,-58,3.6,PD)+
 // cabeza de ella, apoyada en la del chico
 piv(4,-204,'arm',at(0,-236,1,`<g transform="rotate(12)">`+form('M-62,20C-84,-30 -58,-78 0,-78C58,-78 82,-30 62,22C44,44 -44,44 -62,20Z','#2F2438','#150E1B','#6E5A84',{dx:-5,dy:-5})+form('M-22,-68C-30,-90 -14,-104 4,-104C24,-104 34,-88 26,-68Z','#2F2438','#150E1B','#6E5A84',{dx:-5,dy:-5})+L('M-34,-78L44,-92',12)+L('M-34,-78L44,-92',5,'#FFD84D')+`<circle cx="-37" cy="-77" r="8" fill="#E0452F" stroke="${O}" stroke-width="4.6"/>`+
  form('M-48,-6C-46,-30 -22,-44 -2,-46C20,-44 46,-32 48,-4C48,28 26,44 0,44C-26,44 -48,28 -48,-6Z',PI,PD,'#fff',{dx:-5,dy:-4})+
  T(-36,2,-24,14,-10,3,6.4)+T(12,2,26,14,38,1,6.4)+`<ellipse cx="-22" cy="-22" rx="7" ry="4.6" fill="${O}"/><ellipse cx="22" cy="-23" rx="7" ry="4.6" fill="${O}"/><ellipse cx="-32" cy="18" rx="8" ry="6" fill="#F0766B" opacity=".7"/><ellipse cx="34" cy="17" rx="8" ry="6" fill="#F0766B" opacity=".7"/>`+
  form('M-12,24C-6,18 -2,20 1,22C4,20 8,18 14,24C8,34 -6,34 -12,24Z','#C8322A','#7A1612','',{dx:-2,dy:-2,sw:4.4})+`</g>`))+
 piv(-150,-196,'fl',fatuo(-146,-186,.86,-8,['#FF9DB6','#C23E74','#FFE9F0']))+piv(138,-216,'fl f2',fatuo(134,-206,.7,10,['#FF9DB6','#C23E74','#FFE9F0']))+
 ofuda('好',-92,-16,36,46,-4)};

// ---------- src/js/arte-sueter.js: HARU:'-133 -275 266 289', NATSU:'-110 -232 220 250', AKI:'-128 -230 256 256', FUYU:'-133 -220 266 236'
art.HARU=()=>form('M-96,-4C-130,-14 -124,-66 -88,-66C-70,-64 -60,-30 -62,-4Z',...VE)+form('M96,-4C130,-14 124,-66 88,-66C70,-64 60,-30 62,-4Z',...VE)+form('M-84,-8C-104,-60 -92,-130 -52,-142C-20,-150 20,-150 52,-142C92,-130 104,-60 84,-8C40,2 -40,2 -84,-8Z',...VE)+form('M-52,-10C-60,-50 -40,-70 0,-70C40,-70 60,-50 52,-10C20,-2 -20,-2 -52,-10Z',...['#E6EDC6','#A9B884','#FFFFFF'])+[-44,44].map(x=>oval(x,-146,28,28,...VE)).join('')+ojo(-44,-148,20,20,3,2,{c:VE[0],lid:.62})+ojo(44,-148,20,20,-3,2,{c:VE[0],lid:.15})+mouth('M-66,-108C-24,-92 24,-92 66,-108C56,-78 24,-72 0,-72C-24,-72 -56,-78 -66,-108Z',dts([-38,38],-101,.6))+piv(0,-166,'arm',L('M0,-160C-4,-180 4,-192 0,-206',12)+L('M0,-160C-4,-180 4,-192 0,-206',5,VE[0])+flor(0,-222,1.35))+[-34,34].map(x=>at(x,0,1,form('M-20,0C-24,-14 -14,-22 -8,-12C-4,-24 6,-24 8,-12C16,-22 24,-14 20,0Z',...VE,{dx:-2,dy:-2,sw:6}))).join('')+ofuda('春',0,-32,30,38,-4);
art.NATSU=()=>{const v=['#4E8E4A','#245226','#9ED08E'],r=['#E2584E','#9A2A2A','#FF9C8E'];return pieD(30,18,v,11)+oval(0,-100,96,90,...v)+['M-62,-168C-82,-130 -82,-70 -60,-32','M-26,-186C-36,-150 -36,-60 -24,-14','M26,-186C36,-150 36,-60 24,-14','M62,-168C82,-130 82,-70 60,-32'].map(d=>L(d,10,v[1])).join('')+mouth('M-84,-92C-40,-112 40,-112 84,-92C78,-38 40,-20 0,-20C-40,-20 -78,-38 -84,-92Z',`<path d="M-90,-110H90V-20H-90Z" fill="${r[0]}"/>`+[[-46,-66],[-18,-50],[14,-62],[44,-54],[-30,-36],[26,-36]].map(([x,y])=>at(x,y,.8,`<path d="M0,-8C6,0 5,8 0,8C-5,8 -6,0 0,-8Z" fill="${O}"/>`)).join(''))+dts([-58,-32,-6,20,46],-101,.62)+ojo(-32,-140,20,21,4,3,{c:v[0],lid:.15})+ojo(34,-142,16,17,4,3,{c:v[0],lid:.15})+L('M0,-188C-2,-204 14,-206 16,-218',14)+L('M0,-188C-2,-204 14,-206 16,-218',6,v[2])+ofuda('夏',72,-160,30,38,10)};
art.AKI=()=>{const p=['#8E9A4A','#525C22','#CBD48C'];return [...Array(19)].map((_,i)=>{const a=Math.PI*(.02+i/18*.96),x=Math.cos(a)*88,y=-52+Math.sin(a)*48;return L(`M${x*.8},${y}L${x*1.3},${y+Math.sin(a)*16-10*Math.abs(Math.cos(a))}`,9)}).join('')+form('M-62,-60C-86,-120 -34,-176 0,-216C34,-176 86,-120 62,-60C40,-36 -40,-36 -62,-60Z',...MAR)+T(-34,-150,-20,-172,-8,-186,7,MAR[2])+ojo(-24,-122,18,19,3,3,{c:MAR[0],lid:.45})+ojo(26,-122,18,19,-3,3,{c:MAR[0],lid:.45})+mouth('M-22,-92C-8,-86 8,-86 22,-92C18,-74 -18,-74 -22,-92Z',dts([-8,8],-91,.42))+form('M-96,-74C-70,-54 -40,-74 -20,-58C0,-46 20,-76 44,-60C62,-50 80,-60 96,-74C100,-24 60,-6 0,-6C-60,-6 -100,-24 -96,-74Z',...p)+[-64,-36,-8,20,48,72].map((x,i)=>L(`M${x},${-34+i%2*8}l${i%2?8:-6},-12`,6,p[1])).join('')+fist(-56,-68,.72)+fist(56,-66,.72,-1)+ofuda('秋',2,-34,30,36,-4)};
art.FUYU=()=>oval(0,-54,78,56,...HI)+oval(0,-152,58,54,...HI)+T(-34,-184,-22,-194,-6,-198,7,'#fff')+ojo(-22,-166,16,17,3,1,{c:HI[0]})+ojo(22,-166,12,13,3,1,{c:HI[0]})+form('M-4,-152L44,-142L-2,-134Z',...['#E07A2E','#8E3E0E','#FFB27A'],{dx:-2,dy:-2,sw:6})+mouth('M-34,-130C-10,-120 14,-120 36,-130C32,-106 14,-102 0,-102C-16,-102 -30,-108 -34,-130Z',dts([-18,18],-127,.5))+piv(6,-108,'tail',form('M-10,-114C4,-108 18,-108 26,-114C30,-80 34,-56 26,-30L-2,-34C-8,-60 -8,-90 -10,-114Z',...RO,{dx:-3,dy:-3})+T(-6,-84,10,-78,28,-84,7,RO[2])+T(-6,-58,10,-52,30,-58,7,RO[2]))+[[-72,-72,-116,-104],[72,-72,116,-112]].map(([a,b,c,d])=>L(`M${a},${b}L${c},${d}M${(a+c*2)/3},${(b+d*2)/3}l${a<0?-4:4},-20M${(a+c*2)/3},${(b+d*2)/3}l${a<0?-18:18},2`,12)+L(`M${a},${b}L${c},${d}M${(a+c*2)/3},${(b+d*2)/3}l${a<0?-4:4},-20M${(a+c*2)/3},${(b+d*2)/3}l${a<0?-18:18},2`,4.5,MAR[0])).join('')+ofuda('冬',-42,-50,30,38,-6);

// ---------- src/js/arte-hotel.js: "DEGUCHI": "-150 -286 346 332"
art.DEGUCHI=()=>{const M=['#8A5632','#4A2814','#C48A58'],t=['#E8606A','#8E2434','#FFA8A8'];
 return form('M-134,-270H134V-240H-134Z',...M)+form('M-114,-240H-78V-10H-114Z',...M)+form('M78,-240H114V-10H78Z',...M)+
 `<path d="M-78,-240H78V-10H-78Z" fill="#17101C" stroke="${O}" stroke-width="7"/>`+
 [-62,-31,0,31,62].map((x,k)=>dte(x,-238,28,k%2?26:38)).join('')+[-58,-20,20,58].map((x,k)=>`<g transform="translate(${x} -12) scale(1 -1)">${dte(0,0,26,k%2?22:32)}</g>`).join('')+
 T(-46,-168,-28,-150,-10,-168,7,AMA)+T(10,-168,28,-150,46,-168,7,AMA)+
 // lengua-alfombra
 form('M-44,-96C-20,-108 20,-108 44,-96C50,-60 56,-30 84,-2C96,22 60,34 0,34C-60,34 -96,22 -84,-2C-56,-30 -50,-60 -44,-96Z',...t)+T(0,-92,4,-40,0,20,5,t[1])+
 // lo que devolvió
 at(-26,4,.5,form('M-40,0C-46,-20 -30,-24 -20,-24L-14,-52H20L22,-20C44,-18 60,-10 58,4Z',...MAR,X),-8)+at(40,14,.5,form('M-34,0C-34,-40 34,-40 34,0Z',...NE,X)+form('M-52,-2H52V8H-52Z',...NE,X),10)+
 brazo('M112,-150C146,-152 154,-184 148,-206',148,-214,M,-1,12,1.05)+L('M168,-232l10,-10M176,-212h14',6)+papelK('出口',-96,-164,28,62,-3)};

// ---------- src/js/arte-tienda.js: ASHI:'-90 -226 192 245'
art.ASHI=()=>{limb(...PIEL);const z=RO;return [[-1,-34,-44],[1,46,30]].map(([m,x,c])=>hose(`M${m*28},-104C${c},-80 ${x},-60 ${x},-16`,20)+at(x,0,1,esp(m<0?-1:1,form('M-18,-24C-22,-8 -20,4 -8,5H34C48,3 44,-15 26,-18L14,-26Z',...z,{dx:-3,dy:-3,sw:6})+L('M4,-18L16,-8M12,-22L24,-12',4,W)))).join('')+form('M-66,-192C-74,-150 -70,-110 -62,-74C-40,-66 -20,-66 -6,-74L0,-104L8,-74C24,-66 44,-66 62,-74C70,-110 74,-150 66,-192Z',...TI)+`<ellipse cx="0" cy="-192" rx="66" ry="20" fill="#5A1420" stroke="${O}" stroke-width="7"/>`+dts([-46,-24,0,24,46],-176,.8,0)+leng(18,-186,1,-12)+[-42,42].map(x=>`<path d="M${x-8},-184h16v18h-16Z" fill="${OC[0]}" stroke="${O}" stroke-width="4.6"/>`).join('')+ojo(-36,-138,15,16,3,1,{c:TI[0]})+ojo(34,-138,15,16,-3,1,{c:TI[0]})+ofuda('足',-34,-100,28,36,-5)};

// ---------- src/js/arte-comedor.js: SHIPPO:'-121 -253 261 262'
art.SHIPPO=()=>{const c=['#8FB07A','#4B6B3C','#CFE3BC'];return L('M58,-186C-20,-236 -108,-180 -96,-96C-84,-14 28,10 78,-52C96,-76 98,-98 90,-120',54)+L('M58,-186C-20,-236 -108,-180 -96,-96C-84,-14 28,10 78,-52C96,-76 98,-98 90,-120',40,c[0])+`<g transform="translate(-6 -6)">${L('M50,-192C-20,-232 -100,-180 -90,-100',6,c[2])}</g>`+[[-34,-198,20],[-82,-154,-30],[-90,-100,-82],[-66,-46,-130],[-16,-22,-170],[40,-32,150]].map(q=>at(q[0],q[1],1,L('M0,-17V17',8,c[1]),q[2]-10)).join('')+form('M76,-116L90,-172L108,-118Z',...c,{dx:-2,dy:-2,sw:6})+form('M34,-208C50,-240 112,-236 124,-196C132,-168 116,-150 100,-146L92,-160L80,-142C58,-146 38,-160 34,-208Z',...c)+ojo(64,-206,14,16,3,2,{c:c[0]})+ojo(98,-202,14,16,-1,2,{c:c[0]})+dts([68,82,100,112],-150,.5,180)+form('M-10,-216C-34,-246 -58,-232 -50,-208C-34,-196 -20,-204 -10,-216C6,-204 16,-206 26,-222C26,-244 4,-246 -10,-216Z',...RO,{dx:-3,dy:-3,sw:6})+papelK('しっぽ',-6,-104,31,82,-4)};

// ---------- Sus frases
// うえ: 'Es la mitad de arriba de una cara. Tiene los ojos y todas las ideas. No puede contarle ninguna a nadie.' · saludo: '(Mira para arriba. Señala. Mira otra vez.)'
// した: 'Es la mitad de abajo de una cara. Se quedó con la boca. Habla por los dos, y de los dos.' · saludo: 'Mira para abajo. Más. ¿Ves tus pies? Yo también.'
// ひだり: 'Es la otra mitad de la cara. Señala para su lado, por si alguien le hace caso.' · saludo: 'No le hagas caso. Es por aquí.'
// みぎ: 'Es la mitad de una cara. Siempre tiene razón. La otra mitad opina lo contrario.' · saludo: 'Por aquí. Yo sé por qué te lo digo.'
// なか: 'Se metió solo y sostiene la tapa desde adentro. Cuando le piden que salga, se hace el dormido.' · saludo: '¡Entré! …¿Por dónde se sale? No importa.'
// そと: 'Abraza un frasco que no puede abrir. Adentro no hay nada. Él dice que sí.' · saludo: 'Está cerrado. Ya probé. Sigo probando.'
// よこ: 'Siempre deja un lugar al lado. Da palmaditas en el banco y mira a la gente que pasa. Todavía no se sentó nadie dos veces.' · saludo: 'Siéntate. Aquí, al lado. Un poco más cerca.'
// すき: 'Una mujer y una criatura que se quedaron una al lado de la otra. Nadie les explicó lo que quería decir. No hizo falta.'
// Las de los que cambiaron de dibujo
// はる: 'Durmió todo el invierno con la boca abierta. Al despertar, tenía una flor en la cabeza. No es suya.'
// なつ: 'Tenía sed y se mordió. Le gustó. Queda la mitad.' · saludo: '¿Quieres un poco? Soy yo, pero no importa.'
// あき: 'Vive en su erizo y sale una vez al año. Siempre llega tarde y nadie se anima a decírselo.' · saludo: '¿Llego tarde? ¿No? Qué raro.'
// ふゆ: 'Le pusieron una bufanda para que no tuviera frío. Entendió otra cosa y se la comió.' · saludo: 'Gracias por la bufanda. Estaba riquísima.'
// でぐち: 'Por la otra puerta entran todos. Por esta sale lo que no le gustó. No suele ser mucho.'
// あし: 'Volvieron solas a casa. Nadie les preguntó por el resto.' · saludo: '¿Vamos? Nosotras ya estamos yendo.'
// しっぽ: 'Vio algo que se movía y lo mordió. Lleva años apretando. Todavía no se dio cuenta.' · saludo: 'Mmf. Mfmf. Ya casi la tengo.'
