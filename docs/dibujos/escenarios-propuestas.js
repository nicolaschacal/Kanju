(()=>{
const iso=(oy,c=.87,s=.44)=>{const p=(x,y,z)=>[(x-y)*c,(x+y)*s-z+oy],q=a=>'M'+a.map(v=>p(...v).map(n1).join(',')).join('L')+'Z';
 return{p,q,
  pde:(x,y,h)=>{const[a,b]=p(x,y,0);return`<g transform="matrix(${c} ${s} 0 1 ${n1(a)} ${n1(b)})">${h}</g>`},   // cara que mira a la izquierda; u crece con x
  piz:(x,y,h)=>{const[a,b]=p(x,y,0);return`<g transform="matrix(${c} ${-s} 0 1 ${n1(a)} ${n1(b)})">${h}</g>`},  // cara que mira a la derecha; u crece hacia el fondo
  caja:(x,y,z,a,b,h,t,f,l,sw=6)=>form(q([[x,y+b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x,y+b,z+h]]),f,f,'',{sw})+form(q([[x+a,y,z],[x+a,y+b,z],[x+a,y+b,z+h],[x+a,y,z+h]]),l,l,'',{sw})+form(q([[x,y,z+h],[x+a,y,z+h],[x+a,y+b,z+h],[x,y+b,z+h]]),t,t,'',{sw})}};
const pt=(d,f,w=5)=>`<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pl=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const clip=(d,h)=>{const i='cs'+(++id);return`<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${h}</g>`};
const dte=(x,y,w,h,r=0)=>at(x,y,1,pt(`M${-w/2},0Q${-w/6},${h*.5} 0,${h}Q${w/6},${h*.5} ${w/2},0Z`,'#FFF6DC',4),r);
// ojo de reojo con párpado del color de donde vive
const ojo=(x,y,rx,ry,px,c,g=0,lid=.42)=>{const e=`M${-rx},0A${rx},${ry} 0 1 1 ${rx},0A${rx},${ry} 0 1 1 ${-rx},0Z`;return at(x,y,1,pl(e,AMA)+clip(e,`<g class="pup"><circle cx="${px}" cy="${ry*.18}" r="${ry*.46}" fill="${O}"/><circle cx="${px-ry*.16}" cy="${ry*.02}" r="${ry*.14}" fill="#fff"/></g><path d="M${-rx-9},${-ry-9}H${rx+9}V${-ry+2*ry*lid}H${-rx-9}Z" fill="${c}" stroke="${O}" stroke-width="5"/>`)+`<path d="${e}" fill="none" stroke="${O}" stroke-width="5.4"/>`,g)};

const X={dx:-3,dy:-3,sw:6},luzA='#FFE27A',noche='#26335C';
const ojs=(x,y,s=1,c=O)=>ojo(x-13*s,y,10*s,11*s,2*s,c,0,.2)+ojo(x+13*s,y,10*s,11*s,2*s,c,0,.2);
const Rr=(x,y,w,h,f,s=5)=>pt(`M${x},${y}h${w}v${h}h${-w}Z`,f,s);
const dtx=(xs,y,w,h)=>xs.map((x,k)=>dte(x,y,w,k%2?h*.7:h)).join('');

// 家 A: la sala, de noche. Debajo de la mesa hace calor, y ya hay alguien
art.IE_A=()=>{const M=['#8A5632','#4A2814','#C48A58'],P='M-160,-292H160V-92H-160Z',Q=['#C8473A','#7A1E1A','#F08A72'];
 return form(P,'#EADBB4','#B99F66','',{dx:-4,dy:-3})+Rr(-160,-296,320,16,M[0],6)+
 // tatami
 pt('M-160,-94H160L172,2H-172Z','#B9BE74',7)+L('M-52,-94L-58,0M52,-94L58,0M-166,-46H166',5,'#5E6B3C')+
 // ventana de papel con la noche
 Rr(-140,-256,104,92,M[0],6)+Rr(-132,-248,88,76,noche,4)+`<circle cx="-66" cy="-226" r="13" fill="#FFF3B0"/>`+Rr(-132,-248,34,76,'#F4EEDC',4)+L('M-115,-248V-172M-132,-222H-98M-132,-197H-98',3.4,M[1])+
 // armario entreabierto: los que miran
 Rr(34,-262,112,170,M[0],6)+Rr(42,-254,96,158,O,4)+Rr(42,-254,44,158,'#F6EFDF',5)+Rr(104,-254,34,158,'#F6EFDF',5)+`<circle cx="78" cy="-172" r="4.6" fill="${O}"/><circle cx="112" cy="-172" r="4.6" fill="${O}"/>`+[-226,-200].map((y,k)=>`<circle cx="${95}" cy="${y}" r="5.4" fill="${AMA}"/><circle cx="${96}" cy="${y+1}" r="2.4" fill="${O}"/>`).join('')+
 // lámpara
 L('M-4,-292V-262',5)+form('M-34,-240L-20,-264H12L26,-240Z',...M,X)+pt('M-22,-240H14C10,-226 -18,-226 -22,-240Z',luzA,5)+
 // kotatsu: la manta es la boca
 form('M-92,-96H92C112,-70 126,-40 132,-10C88,2 -88,2 -132,-10C-126,-40 -112,-70 -92,-96Z',...Q,{dx:-6,dy:-5,inn:[[-84,-34],[-44,-64],[44,-64],[86,-34]].map(([x,y])=>L(`M${x-9},${y}H${x+9}M${x},${y-9}V${y+9}`,4,'#F6D9B0')).join('')})+
 `<path d="M-62,-8C-62,-56 62,-56 62,-8C30,0 -30,0 -62,-8Z" fill="${O}" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>`+ojs(0,-26,1.15)+dtx([-44,-28,28,44],-42,12,14)+
 form('M-104,-114H104V-94H-104Z',...M,X)+
 // té y mandarinas
 form('M-52,-136H-20C-20,-120 -26,-114 -36,-114C-46,-114 -52,-120 -52,-136Z','#6F9FB4','#345C70','#CFE6EE',X)+T(-42,-144,-50,-154,-40,-166,5,'#A99C86')+T(-30,-144,-38,-154,-28,-166,5,'#A99C86')+
 [[34,-122],[56,-122],[45,-137]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#F08A2E" stroke="${O}" stroke-width="5"/>`+L(`M${x-1},${y-8}l2,-2`,4,'#3E7A3A')).join('')+
 papelK('家',-128,-44,38,42,-5)};

// 家 B: la casa por fuera, de noche. Hay una luz prendida de más
art.IE_B=()=>{const T1=['#3E4A72','#1D2442','#8493C4'],W1=['#E8D8B4','#AA9058','#FFF6DC'],M='#6E4426';
 const teja=(d,ys,x0,x1)=>form(d,...T1)+clip(d,ys.map(y=>L(`M${x0},${y}H${x1}`,3.4,T1[1])).join(''));
 return pt('M-172,-14H172V2H-172Z','#5E7F4A',7)+
 form('M-92,-250H92V-160H-92Z',...W1)+form('M-138,-150H138V-14H-138Z',...W1)+
 teja('M-124,-244L-70,-302H70L124,-244Z',[-282,-262],-130,130)+teja('M-166,-144L-126,-184H126L166,-144Z',[-164],-170,170)+
 // arriba: la luz y quien está
 Rr(-46,-232,92,46,luzA,6)+at(22,-205,0.78,pl('M-22,22C-22,2 -12,-3 -6,-5V-10C-16,-16 -14,-34 0,-34C14,-34 16,-16 6,-10V-5C12,-3 22,2 22,22Z',noche)+`<circle cx="-5" cy="-22" r="3" fill="${AMA}"/><circle cx="5" cy="-22" r="3" fill="${AMA}"/>`)+L('M0,-232V-186',5,M)+
 // abajo: ventana y puerta corrediza
 Rr(-118,-120,86,58,noche,6)+L('M-75,-120V-62M-118,-91H-32',5,M)+
 Rr(14,-126,98,112,M,6)+Rr(22,-118,82,104,O,4)+Rr(22,-118,36,104,'#F6EFDF',5)+L('M40,-118V-14M22,-84H58M22,-50H58',3.4,M)+ojs(82,-82,.95)+
 // felpudo, farol y plantas
 pt('M16,-14H110L122,0H4Z','#A63A48',5)+L('M126,-150V-134',5)+form('M112,-134H140V-100H112Z','#E8603E','#8E2A16','#FFB08C',X)+
 [[-150,-24,20],[-124,-20,16],[-14,-20,14]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4E7A46" stroke="${O}" stroke-width="6"/>`).join('')+
 papelK('家',-76,-38,34,40,4)};

// 店 A: por dentro. La caja registradora ya abrió la boca
art.MISE_A=()=>{const M=['#8A5632','#4A2814','#C48A58'],G=['#4E7F78','#22443F','#9CC8C0'],P='M-160,-296H160V-40H-160Z';
 const bot=(x,y,c,h=30)=>pt(`M${x-8},${y}V${y-h*.6}L${x-4},${y-h*.75}V${y-h}H${x+4}V${y-h*.75}L${x+8},${y-h*.6}V${y}Z`,c,4.4),caj=(x,y,w,h,c)=>Rr(x,y-h,w,h,c,4.4)+L(`M${x+4},${y-h/2}H${x+w-4}`,3.4,'#FFF6DC'),fr=(x,y,c)=>pt(`M${x-14},${y}V${y-26}H${x+14}V${y}Z`,c,4.4)+Rr(x-12,y-34,24,8,'#D8492F',4);
 return form(P,'#EFDDB0','#BFA062','',{dx:-4,dy:-3})+pt('M-160,-34H160L172,2H-172Z','#A8683E',7)+
 [-236,-176].map(y=>form(`M-150,${y}H150V${y+12}H-150Z`,...M,X)).join('')+
 // estante de arriba
 bot(-132,-236,'#5E9A6A')+bot(-112,-236,'#C8473A',36)+bot(-92,-236,'#D9A441')+caj(-74,-236,40,26,'#4A62A8')+caj(-28,-236,30,38,'#C8473A')+fr(28,-236,'#F6C9E8')+caj(50,-236,44,22,'#5E9A6A')+bot(110,-236,'#7A4FA0',34)+bot(132,-236,'#4A62A8')+
 // estante del medio: un frasco mira
 caj(-144,-176,36,34,'#D9A441')+fr(-86,-176,'#CFE38A')+bot(-58,-176,'#7A4FA0')+fr(96,-176,'#BFE3EA')+[92,101].map(x=>`<circle cx="${x}" cy="-188" r="5.6" fill="${AMA}" stroke="${O}" stroke-width="3"/><circle cx="${x-1}" cy="-187" r="2.4" fill="${O}"/>`).join('')+caj(118,-176,30,30,'#C8473A')+
 // mostrador
 form('M-166,-92H166V-6H-166Z',...G)+[-112,-38,38,112].map(x=>pt(`M${x-28},-74h56v52h-56Z`,G[0],4.4)).join('')+form('M-174,-108H174V-88H-174Z',...M,X)+
 // caja registradora
 form('M-56,-200H56L62,-144H-62Z','#D8492F','#8C2214','#FF9A78')+Rr(-36,-226,72,24,'#2B2436',5)+[-22,-8,8,22].map((x,k)=>`<circle cx="${x}" cy="-214" r="4.4" fill="${k%2?luzA:'#FF6A4A'}"/>`).join('')+ojo(-24,-176,17,16,3,'#D8492F',0,.25)+ojo(24,-176,17,16,3,'#D8492F',0,.25)+
 mouth('M-70,-150H70L76,-108H-76Z',pl('M-60,-112C-30,-132 30,-132 60,-112Z','#F27A78')+dtx([-54,-32,-10,12,34,56],-148,16,17)+dtx([-44,-20,4,28,50],-108,14,-13))+
 L('M62,-176H84V-196',9)+`<circle cx="84" cy="-202" r="9" fill="${luzA}" stroke="${O}" stroke-width="5"/>`+
 // manzanas
 [[112,-120],[136,-120],[124,-138]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#E0442E" stroke="${O}" stroke-width="5"/>`+L(`M${x},${y-11}l3,-6`,4)).join('')+
 papelK('店',-130,-128,36,42,-5)};
// 店 B: el frente, abierto hasta tarde. Atrás de la fruta hay alguien que atiende
art.MISE_B=()=>{const M=['#8A5632','#4A2814','#C48A58'],A1='#3F8A80';
 const cajon=(x,c,f)=>f.map(([a,b])=>`<circle cx="${x+a}" cy="${b}" r="13" fill="${c}" stroke="${O}" stroke-width="5"/>`).join('')+form(`M${x-46},-70H${x+46}L${x+40},-14H${x-40}Z`,...M,X)+L(`M${x-42},-50H${x+42}M${x-40},-32H${x+40}`,4,M[1]),F=[[-30,-78],[-10,-80],[12,-80],[32,-78],[-20,-96],[2,-98],[22,-96]];
 return pt('M-172,-16H172V2H-172Z','#8D95A6',7)+form('M-150,-240H150V-14H-150Z',...M)+Rr(-132,-190,264,174,'#1A1524',6)+
 // adentro
 Rr(-124,-160,40,8,M[0],4)+Rr(84,-160,40,8,M[0],4)+[-114,-98].map((x,k)=>pt(`M${x-6},-160v-16h12v16Z`,k?'#C8473A':'#5E9A6A',4)).join('')+[94,112].map((x,k)=>pt(`M${x-6},-160v-16h12v16Z`,k?'#D9A441':'#7A4FA0',4)).join('')+
 ojo(-26,-142,21,22,3,'#1A1524',0,.2)+ojo(26,-142,21,22,3,'#1A1524',0,.2)+`<path d="M-42,-112C-16,-100 16,-100 42,-112C36,-84 -36,-84 -42,-112Z" fill="#5A1420" stroke="#6E6084" stroke-width="4"/>`+dtx([-26,-9,9,26],-107,11,11)+
 // lámpara
 L('M0,-240V-190',5)+
 // toldo
 [-4,-3,-2,-1,0,1,2,3].map(i=>pt(`M${i*42},-246H${(i+1)*42}L${(i+1)*43},-196A21.500,16 0 0 1 ${i*43},-196Z`,i%2?'#F6EFDF':A1,6)).join('')+form('M-164,-292H164V-242H-164Z','#2F4A6A','#152338','#7E9BC8',{dx:-4,dy:-4})+[-96,-48,48,96].map(x=>`<circle cx="${x}" cy="-267" r="13" fill="#F6EFDF" stroke="${O}" stroke-width="4"/>`).join('')+
 cajon(-94,'#E0442E',F)+cajon(94,'#F08A2E',F)+form('M-44,-58H44V-14H-44Z',...M,X)+pt('M-34,-58V-84H34V-58Z','#F6EFDF',5)+L('M-22,-74H22M-22,-66H8',4,'#C8473A')+
 // una manzana con dtx
 `<path d="M-112,-94A12,9 0 0 0 -88,-94Z" fill="#5A1420" stroke="${O}" stroke-width="3.6"/>`+dtx([-105,-99,-94],-93,5,5)+
 papelK('店',0,-268,38,46,0)};

// 学校 A: el aula vacía. Alguien dibujó una cara en la pizarra, y la cara aprendió
art.GAKKO_A=()=>{const M=['#B07A48','#62401E','#E0B080'],P='M-160,-296H160V-84H-160Z',H=['#F2EADB','#B4A78F','#FFFFFF'];
 const pup=(x,s)=>at(x,0,s,L('M-34,-46V-4M34,-46V-4',9)+L('M-34,-46V-4M34,-46V-4',3.4,GRI)+form('M-44,-60H44V-44H-44Z',...M,X)+L('M-22,-30V-10M22,-30V-10',8)+Rr(-24,-34,48,10,M[0],5));
 return form(P,'#DCE3D0','#9BA888','',{dx:-4,dy:-3})+pt('M-160,-88H160L172,2H-172Z','#C79A62',7)+L('M-90,-88L-98,0M-30,-88L-32,0M30,-88L32,0M90,-88L98,0',4,'#8A6432')+
 // pizarra
 Rr(-112,-268,186,138,M[0],7)+Rr(-102,-258,166,118,'#2F5C4A',5)+
 `<g opacity=".95">`+L('M-66,-226C-66,-240 -40,-240 -40,-226C-40,-210 -66,-210 -66,-226M2,-226C2,-240 28,-240 28,-226C28,-210 2,-210 2,-226',5,'#F6F3E4')+`<circle cx="-50" cy="-224" r="5" fill="#F6F3E4"/><circle cx="18" cy="-224" r="5" fill="#F6F3E4"/>`+`</g>`+
 `<path d="M-74,-196C-40,-184 4,-184 38,-196C32,-156 4,-150 -18,-150C-40,-150 -68,-156 -74,-196Z" fill="#5A1420" stroke="#F6F3E4" stroke-width="5" stroke-linejoin="round"/>`+dtx([-58,-38,-18,2,22],-191,14,16)+dtx([-44,-26,-8,10],-152,12,-12)+L('M44,-250l12,0M46,-242l10,0',3.4,'#F6F3E4')+
 Rr(-102,-134,166,9,M[2],4)+Rr(-84,-141,16,8,'#F6F3E4',3.4)+Rr(-60,-140,12,6,'#F6C445',3)+
 // reloj
 `<circle cx="118" cy="-262" r="21" fill="#FFF8E6" stroke="${O}" stroke-width="6"/>`+L('M118,-262V-275M118,-262L127,-257',4.4)+
 // el esqueleto de ciencias
 at(120,-2,1,L('M0,-198V-14M-22,-8H22M0,-14V-6',9)+L('M0,-198V-14',3.4,GRI)+L('M0,-168V-92',9)+[-154,-140,-126].map((y,k)=>L(`M${-20+k*2},${y+8}C-12,${y-5} 12,${y-5} ${20-k*2},${y+8}`,11)+L(`M${-20+k*2},${y+8}C-12,${y-5} 12,${y-5} ${20-k*2},${y+8}`,4.6,H[0])).join('')+L('M-22,-160L-36,-126L-46,-154M22,-160L32,-126L28,-96',11)+L('M-22,-160L-36,-126L-46,-154M22,-160L32,-126L28,-96',4.6,H[0])+form('M-14,-98H14L18,-84H-18Z',...H,X)+L('M-10,-84L-13,-50L-11,-22M10,-84L13,-50L11,-22',11)+L('M-10,-84L-13,-50L-11,-22M10,-84L13,-50L11,-22',4.6,H[0])+form('M-24,-206C-26,-232 26,-232 24,-206C24,-194 16,-190 15,-180H-15C-16,-190 -24,-194 -24,-206Z',...H,X)+`<circle cx="-9" cy="-205" r="6.500" fill="${O}"/><circle cx="10" cy="-205" r="6.500" fill="${O}"/><circle cx="-10" cy="-206" r="2.4" fill="${AMA}"/><circle cx="9" cy="-206" r="2.4" fill="${AMA}"/>`+L('M-9,-184V-178M0,-184V-178M9,-184V-178',3))+
 // pupitres
 pup(-104,.92)+pup(-6,.92)+pt('M-124,-55l24,-7l4,7Z','#C8473A',4)+
 papelK('学校',-138,-150,32,62,-4)};
// 学校 B: el edificio, después de hora. Quedó alguien en el segundo piso
art.GAKKO_B=()=>{const W1=['#E4DCC8','#A3977C','#FFFFFF'],T1=['#4A5A86','#232C4C','#93A5D6'];
 const ven=(x,y,l)=>Rr(x-16,y-19,32,38,l?luzA:noche,5)+L(`M${x},${y-19}V${y+19}`,3.6);
 return pt('M-172,-16H172V2H-172Z','#C9A46C',7)+form('M-156,-172H156V-14H-156Z',...W1)+form('M-52,-252H52V-14H-52Z',...W1)+form('M-164,-186H-46V-168H-164Z',...T1,X)+form('M46,-186H164V-168H46Z',...T1,X)+form('M-64,-250L0,-304L64,-250Z',...T1)+
 // el reloj de la torre es el ojo
 `<circle cx="0" cy="-214" r="29" fill="#FFF8E6" stroke="${O}" stroke-width="7"/>`+[0,90,180,270].map(a=>`<path d="M0,-238V-232" stroke="${O}" stroke-width="4" transform="rotate(${a} 0 -214)"/>`).join('')+`<circle cx="3" cy="-211" r="11" fill="${O}"/><circle cx="-1" cy="-215" r="3.6" fill="#fff"/>`+L('M0,-214L-14,-222',4.4)+
 [-134,-96,-70].slice(0,2).map(x=>ven(x,-138)+ven(x,-86)).join('')+[96,134].map(x=>ven(x,-138,x===96)+ven(x,-86)).join('')+
 at(96,-133,0.6,pl('M-22,22C-22,2 -12,-3 -6,-5V-10C-16,-16 -14,-34 0,-34C14,-34 16,-16 6,-10V-5C12,-3 22,2 22,22Z',noche)+`<circle cx="-5" cy="-22" r="3.6" fill="${AMA}"/><circle cx="5" cy="-22" r="3.6" fill="${AMA}"/>`)+
 Rr(-22,-172,44,30,noche,5)+L('M0,-172V-142',3.6)+
 // la entrada
 mouth('M-40,-14V-98C-36,-126 36,-126 40,-98V-14Z',`<path d="M-50,-130H50V-10H-50Z" fill="${O}"/>`+pl('M-26,-10C-20,-46 20,-46 26,-10Z','#A63A48')+dtx([-29,-15,0,15,29],-114,13,16))+ojs(0,-68,.9)+
 pt('M-52,-16H52L62,0H-62Z','#B4A78F',5)+
 // cerezo
 L('M-128,-14C-126,-40 -132,-50 -126,-62',15)+L('M-128,-14C-126,-40 -132,-50 -126,-62',6,'#8A5632')+[[-146,-74,20],[-108,-74,20],[-128,-92,22]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#F2B6C4" stroke="${O}" stroke-width="6"/>`).join('')+[[-146,-74,17],[-108,-74,17],[-128,-90,19],[-128,-72,14]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#F2B6C4"/>`).join('')+
 papelK('学校',118,-48,32,60,4)};
const GRI='#A9AFB8';
Object.assign(VBC,Object.fromEntries(['IE','MISE','GAKKO'].flatMap(k=>['A','B'].map(x=>[k+'_'+x,'-200 -334 400 364']))));
try{Object.assign(VB,VBC)}catch(e){}
})();
