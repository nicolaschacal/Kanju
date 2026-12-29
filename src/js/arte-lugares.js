// ================= Lugares como escenario (28 dic 2026, elegidos por el dueño) =================
// Un lugar se ve por fuera, sin cara, brazos ni pies: lo raro es algo que está ahí. Las otras propuestas, en docs/dibujos/escenarios-propuestas.js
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

const GRI='#A9AFB8',mata=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4E7A46" stroke="${O}" stroke-width="6"/>`,
 sil=(x,y,k)=>at(x,y,k,pl('M-22,22C-22,2 -12,-3 -6,-5V-10C-16,-16 -14,-34 0,-34C14,-34 16,-16 6,-10V-5C12,-3 22,2 22,22Z',noche)+`<circle cx="-5" cy="-22" r="3.4" fill="${AMA}"/><circle cx="5" cy="-22" r="3.4" fill="${AMA}"/>`),
 vent=(x,y,w,h,l)=>Rr(x-w/2,y-h/2,w,h,l?luzA:noche,5);
// 家: hay una luz prendida de más, y alguien detrás de la puerta
art.IE=()=>{const T1=['#3E4A72','#1D2442','#8493C4'],W1=['#E8D8B4','#AA9058','#FFF6DC'],M='#6E4426';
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
// 店: abierta hasta tarde. Atrás de la fruta hay alguien que atiende
art.MISE=()=>{const M=['#8A5632','#4A2814','#C48A58'],A1='#3F8A80';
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
// 駅: la estación, por fuera. Al fondo hay dos luces que se acercan
art.EKI=()=>{const W1=['#D98A62','#8A4526','#F6C2A2'],T1=['#3E4A72','#1D2442','#8493C4'],B='#F2EADB';
 return pt('M-172,-34H172V2H-172Z','#A89B86',7)+form('M-150,-160H150V-32H-150Z',...W1)+form('M-66,-226H66V-32H-66Z',...W1)+
 form('M-166,-154L-134,-192H-60V-154Z',...T1)+form('M166,-154L134,-192H60V-154Z',...T1)+form('M-86,-220L0,-298L86,-220Z',...T1)+
 // el reloj
 `<circle cx="0" cy="-208" r="33" fill="#FFF8E6" stroke="${O}" stroke-width="7"/>`+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`<path d="M0,-235V-${a%90?231:228}" stroke="${O}" stroke-width="${a%90?3:5}" transform="rotate(${a} 0 -208)"/>`).join('')+`<circle cx="3" cy="-205" r="12" fill="${O}"/><circle cx="-1" cy="-209" r="4" fill="#fff"/>`+
 // ventanas con luz
 [-122,-88,88,122].map((x,k)=>vent(x,-108,26,46,k!==1)+L(`M${x},-131V-85M${x-13},-108H${x+13}`,3.4)).join('')+sil(88,-98,.62)+
 // el arco: la vía entra y se pierde
 `<path d="M-50,-34V-112C-46,-160 46,-160 50,-112V-34Z" fill="${O}" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>`+`<path d="M-50,-34V-112C-46,-160 46,-160 50,-112V-34" fill="none" stroke="${B}" stroke-width="3.4" transform="translate(0 0)"/>`+dtx([-34,-18,0,18,34],-140,13,17)+
 [-13,13].map(x=>`<circle cx="${x}" cy="-92" r="15" fill="${luzA}" opacity=".28"/><circle cx="${x}" cy="-92" r="8" fill="${luzA}"/><circle cx="${x+1}" cy="-91" r="3.4" fill="${O}"/>`).join('')+
 pt('M-16,-70H16L52,2H-52Z','#6E5A48',5)+L('M-10,-70L-30,2M10,-70L30,2',9)+L('M-10,-70L-30,2M10,-70L30,2',3.6,GRI)+[-58,-42,-22,-4].map((y,k)=>L(`M${-19-k*8},${y}H${19+k*8}`,5)).join('')+
 // señal del cruce
 at(-134,-34,1,L('M0,28V-46',9)+L('M0,28V-46',3.4,'#F2C14E')+at(0,-54,1,L('M-15,-10L15,10M15,-10L-15,10',11)+L('M-15,-10L15,10M15,-10L-15,10',5,'#F2C14E'))+`<circle cx="-8" cy="-30" r="6" fill="#E0442E" stroke="${O}" stroke-width="4"/><circle cx="8" cy="-30" r="6" fill="#5A1420" stroke="${O}" stroke-width="4"/>`)+
 papelK('駅',116,-46,36,42,4)};
// 図書館: por las ventanas se ven los estantes. Entre los libros, alguien lee
art.TOSHO=()=>{const L1=['#A9584A','#5E2620','#E09A88'],P1=['#E8DCC2','#AA9868','#FFF6DC'],CC=['#C8473A','#4A62A8','#D9A441','#5E9A6A','#7A4FA0','#F6EFDF'];
 const arco=(x,o)=>{const d=`M${x-27},-62V-132C${x-27},-168 ${x+27},-168 ${x+27},-132V-62Z`;return `<path d="${d}" fill="#2B1E1A" stroke="${O}" stroke-width="12"/>`+clip(d,[-134,-98,-62].map((y,r)=>L(`M${x-28},${y}H${x+28}`,5,'#8A5632')+[-24,-16,-8,0,8,16].map((q,k)=>(o&&r===1&&(k===2||k===3))?'':pt(`M${x+q},${y-2}V${y-20-(k*7+r*5+x*x)%9}h8V${y-2}Z`,CC[(k+r*2+(x>0?3:0))%6],2.4)).join('')).join('')+(o?`<circle cx="${x-5}" cy="-110" r="5" fill="${AMA}"/><circle cx="${x+7}" cy="-110" r="5" fill="${AMA}"/><circle cx="${x-4}" cy="-109" r="2.2" fill="${O}"/><circle cx="${x+8}" cy="-109" r="2.200" fill="${O}"/>`:''))+`<path d="${d}" fill="none" stroke="${P1[0]}" stroke-width="5"/>`};
 return pt('M-172,-16H172V2H-172Z','#A89B86',7)+form('M-154,-200H154V-14H-154Z',...L1)+L('M-140,-34h26M-100,-46h24M-134,-186h26M112,-188h24M84,-36h26M122,-48h20',4,L1[1])+form('M-162,-216H162V-196H-162Z',...P1,X)+form('M-72,-212L0,-268L72,-212Z',...P1)+
 // libro abierto en el frente
 at(0,-228,1,form('M0,4C-10,-4 -24,-6 -34,-2V-22C-24,-26 -10,-24 0,-16C10,-24 24,-26 34,-22V-2C24,-6 10,-4 0,4Z','#F6EFDF','#B4A78F','#FFFFFF',X)+L('M0,-16V4',4))+
 arco(-104,1)+arco(104)+
 // puerta doble, abierta apenas
 form('M-56,-152H56V-14H-56Z',...P1)+Rr(-44,-140,88,126,O,6)+Rr(-44,-140,30,126,'#8A5632',5)+Rr(14,-140,30,126,'#8A5632',5)+[-37,21].map(x=>Rr(x,-130,16,44,'#A9683C',3.4)+Rr(x,-76,16,48,'#A9683C',3.4)).join('')+`<circle cx="-20" cy="-74" r="4" fill="${luzA}" stroke="${O}" stroke-width="3"/><circle cx="20" cy="-74" r="4" fill="${luzA}" stroke="${O}" stroke-width="3"/>`+[-98,-84].map((y,k)=>`<circle cx="0" cy="${y}" r="5.4" fill="${AMA}"/><circle cx="1" cy="${y+1}" r="2.4" fill="${O}"/>`).join('')+
 // dedos que asoman
 [-60,-53,-46].map(y=>L(`M10,${y}H22`,9)+L(`M10,${y}H22`,3.6,'#A9B49A')).join('')+
 pt('M-62,-22H62L68,-10H-68Z',P1[0],5)+pt('M-70,-10H70L76,2H-76Z',P1[0],5)+
 // devoluciones
 [[-128,-22,38,'#4A62A8'],[-126,-34,32,'#D9A441'],[-130,-46,36,'#C8473A']].map(([x,y,w,c])=>Rr(x-6,y-6,w,12,c,4)).join('')+papelK('図書館',116,-42,28,76,4)};
// 会社: de noche quedan unas luces. Miradas todas juntas, sonríen
art.KAISHA=()=>{const W1=['#6F7F9E','#36415C','#B4C2DE'],luz=[[1,1],[1,4],[3,0],[3,5],[4,1],[4,2],[4,3],[4,4]];
 return pt('M-150,-16H150V2H-150Z','#8D95A6',7)+form('M-134,-120H-76V-14H-134Z','#8A8FA0','#4A4F60','#C4C9D6')+form('M76,-164H134V-14H76Z','#8A8FA0','#4A4F60','#C4C9D6')+[[-118,-98],[-94,-98],[-118,-68],[-94,-68],[94,-140],[118,-140],[94,-110],[118,-110],[94,-80],[118,-80]].map(([x,y])=>vent(x,y,13,17)).join('')+
 form('M-90,-290H90V-14H-90Z',...W1)+form('M-98,-300H98V-282H-98Z',W1[2],W1[0],'#FFFFFF',X)+L('M-60,-300V-322M-74,-314H-46',6)+
 [0,1,2,3,4].map(r=>[0,1,2,3,4,5].map(c=>{const l=luz.some(([a,b])=>a===r&&b===c),x=-65+c*26,y=-260+r*32;return vent(x,y,19,23,l)+(r===1&&l?`<circle cx="${x+1}" cy="${y+2}" r="5.4" fill="${O}"/>`:'')}).join('')).join('')+
 // entrada con puerta giratoria
 form('M-56,-108H56V-94H-56Z',W1[2],W1[0],'#FFFFFF',X)+Rr(-42,-94,84,80,O,6)+dtx([-28,-14,0,14,28],-91,12,15)+pl('M-24,-14C-18,-48 18,-48 24,-14Z','#A63A48')+L('M-30,-92V-16M30,-92V-16',4,'#8FD3F0')+
 pt('M-46,-16H46L56,0H-56Z','#C9CFD6',5)+mata(-70,-22,14)+mata(70,-22,14)+papelK('会社',104,-40,30,54,4)};
// 受付: por dentro. Hay que tocar el timbre. Alguien ya lo está por tocar
art.UKETSUKE=()=>{const M=['#8A5632','#4A2814','#C48A58'],P='M-160,-296H160V-60H-160Z',N=['#2B2436','#0E0A14','#6E6084'];
 return form(P,'#D6DDE4','#9AA6B2','',{dx:-4,dy:-3})+pt('M-160,-64H160L172,2H-172Z','#C9BFA8',7)+L('M-60,-64L-68,0M60,-64L68,0M-166,-30H166',4,'#94886C')+
 // pared: puerta, reloj, casilleros
 Rr(-140,-246,72,184,M[0],6)+Rr(-130,-236,52,168,O,4)+Rr(-130,-236,34,168,'#A9683C',5)+`<circle cx="-104" cy="-150" r="5" fill="${luzA}" stroke="${O}" stroke-width="3"/><circle cx="-87" cy="-186" r="4.600" fill="${AMA}"/><circle cx="-87" cy="-172" r="4.6" fill="${AMA}"/><circle cx="-86" cy="-185" r="2" fill="${O}"/><circle cx="-86" cy="-171" r="2" fill="${O}"/>`+
 `<circle cx="0" cy="-258" r="22" fill="#FFF8E6" stroke="${O}" stroke-width="6"/>`+L('M0,-258V-272M0,-258L9,-252',4.4)+
 Rr(50,-262,96,84,M[0],6)+[0,1,2].map(c=>[0,1].map(r=>Rr(57+c*29,-255+r*38,24,32,O,3)+((c+r)%2?L(`M${62+c*29},${-230+r*38}l14,-8`,5,'#F6EFDF'):'')).join('')).join('')+
 // quien atiende: apenas asoma
 form('M-44,-96C-50,-176 -28,-198 0,-198C28,-198 50,-176 44,-96Z',...N)+ojo(-17,-158,14,15,3,N[0],0,.2)+ojo(17,-158,14,15,3,N[0],0,.2)+mouth('M-24,-134C-8,-128 8,-128 24,-134C20,-114 -20,-114 -24,-134Z',dtx([-12,0,12],-131,8,9))+
 // mostrador
 form('M-158,-104H158V-6H-158Z',...M)+[-108,-36,36,108].map(x=>pt(`M${x-28},-84h56v60h-56Z`,'#A9683C',4.4)).join('')+form('M-168,-120H168V-100H-168Z','#D9A441','#8A5F1A','#FBDD96',X)+
 // el brazo larguísimo y el timbre
 L('M34,-128C60,-150 92,-176 104,-156',19)+L('M34,-128C60,-150 92,-176 104,-156',9,N[2])+[[98,-150,96,-140],[105,-150,106,-139],[111,-152,115,-143]].map(q=>L(`M${q[0]},${q[1]}L${q[2]},${q[3]}`,9)+L(`M${q[0]},${q[1]}L${q[2]},${q[3]}`,3.4,N[2])).join('')+
 form('M82,-120C82,-140 128,-140 128,-120Z','#F2C14E','#A8701A','#FFF0B8',X)+L('M105,-137V-141',7)+
 // cuaderno y lapicera
 pt('M-110,-122L-100,-134H-52L-58,-122Z','#F6EFDF',5)+L('M-96,-129h32',3)+papelK('受付',-128,-60,32,58,-4)};
// 病院: de noche, por fuera. Las puertas se abren solas, aunque no llegue nadie
art.BYOIN=()=>{const W1=['#F0F2EC','#A9B4B0','#FFFFFF'],V=['#6FA8A0','#2F5E58','#BFE3DC'];
 return pt('M-172,-16H172V2H-172Z','#8D95A6',7)+form('M-154,-206H154V-14H-154Z',...W1)+form('M-62,-276H62V-14H-62Z',...W1)+form('M-162,-218H-58V-200H-162Z',...V,X)+form('M58,-218H162V-200H58Z',...V,X)+form('M-70,-290H70V-272H-70Z',...V,X)+
 at(0,-234,1,`<path d="M-9,-26H9V-9H26V9H9V26H-9V9H-26V-9H-9Z" fill="${V[0]}" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>`)+
 [[-130,-168,1],[-92,-168],[92,-168],[130,-168],[-130,-112],[-92,-112],[92,-112,1],[130,-112]].map(([x,y,l],k)=>vent(x,y,28,36,l)+(k===6?sil(x,y+4,.6):k===0?pt(`M${x-11},${y-15}H${x-1}V${y+15}H${x-11}Z`,'#F6EFDF',3):L(`M${x},${y-18}V${y+18}`,3.4))).join('')+
 [-32,0,32].map(x=>vent(x,-178,24,28)).join('')+
 // marquesina y puertas de vidrio
 form('M-82,-150H82L74,-130H-74Z',...V,X)+L('M-68,-130V-16M68,-130V-16',11)+L('M-68,-130V-16M68,-130V-16',4.4,GRI)+
 Rr(-50,-126,100,112,O,6)+Rr(-50,-126,22,112,'#BFE3EA',5)+Rr(28,-126,22,112,'#BFE3EA',5)+dtx([-20,-7,7,20],-123,12,17)+at(0,-16,1,[-19,19].map(x=>`<ellipse cx="${x}" cy="-18" rx="6" ry="18" fill="none" stroke="${GRI}" stroke-width="4"/>`).join('')+L('M-15,-62V-26M15,-62V-26M-15,-62L-21,-66M15,-62L21,-66',4,GRI)+pl('M-14,-56H14V-34H-14Z','#4A62A8')+pl('M-15,-32H15L18,-24H-18Z','#7A9AD2')+L('M-11,-24V-6M11,-24V-6M-14,-4H-5M5,-4H14',3.6,GRI))+
 // una mano en el vidrio
 [[-44,-80],[-39,-85],[-34,-82]].map(([x,y])=>L(`M${x},${y}V${y+14}`,4.4,'#5F6672')).join('')+
 pt('M-52,-16H52L64,0H-64Z','#C9CFD6',5)+mata(-138,-22,18)+mata(-112,-20,14)+mata(136,-22,18)+papelK('病院',104,-52,32,60,4)};
// 廊下: dobla al fondo. Las puertas están cerradas; una no. Y en la esquina hay alguien esperando que pases
art.ROKA=()=>{const W1=['#CFC4DE','#8F80A8','#EDE6F6'],M='#6E4426',MA='#A9683C',X4={dx:-3,dy:-3,sw:7};
 const izq='M-172,-292L-40,-214V-92L-172,2Z',der='M172,-292L70,-226V-104L172,2Z';
 return `<g>`+
 // el tramo que dobla, a oscuras
 pt('M-40,-214H70V-92H-40Z',O,7)+pt('M-40,-214H16V-92H-40Z','#E2D9EC',6)+
 // piso y alfombra, que dobla también
 pt('M-172,2L-40,-94H74L172,2Z','#8A6A4A',7)+L('M-128,2L-22,-94M128,2L52,-94',4,'#5E4228')+pt('M-58,2L-14,-78H70L74,-94H-24L-30,-86L-104,2Z','#A63A48',5).replace('M-58,2L-14,-78H70L74,-94H-24L-30,-86L-104,2Z','M58,2L30,-78H74L72,-92H-14L-58,2Z')+
 form(izq,...W1,X4)+form(der,W1[1],'#6A5C82','#B4A6CC',X4)+
 // zócalos
 L('M-168,-14L-42,-104M168,-14L72,-114',4,M)+
 // puertas cerradas
 pt('M-150,-222L-112,-200V-54L-150,-28Z',M,6)+pt('M-143,-210L-119,-196V-61L-143,-45Z',MA,4)+`<circle cx="-120" cy="-126" r="4.6" fill="${luzA}" stroke="${O}" stroke-width="3"/>`+
 pt('M-88,-190L-62,-175V-88L-88,-70Z',M,5)+pt('M-82,-180L-68,-172V-92L-82,-82Z',MA,3.4)+`<circle cx="-69" cy="-130" r="3.6" fill="${luzA}" stroke="${O}" stroke-width="2.6"/>`+
 // luces en la pared; una, quemada
 [[-100,-214,luzA],[-52,-190,luzA]].map(([x,y,c])=>L(`M${x},${y+4}v-10`,5)+`<circle cx="${x}" cy="${y-12}" r="9" fill="${c}" stroke="${O}" stroke-width="4.4"/>`).join('')+
 // la que no está cerrada
 pt('M152,-226L108,-198V-58L152,-22Z',M,6)+pt('M146,-214L114,-193V-63L146,-37Z',O,4)+`<circle cx="131" cy="-160" r="6" fill="${AMA}"/><circle cx="131" cy="-142" r="6" fill="${AMA}"/><circle cx="129" cy="-159" r="2.8" fill="${O}"/><circle cx="129" cy="-141" r="2.8" fill="${O}"/>`+[-116,-106,-96,-86].map(y=>L(`M118,${y}L100,${y+3}`,11)+L(`M118,${y}L100,${y+3}`,5,'#A9B49A')).join('')+
 // quien espera en la esquina: media cara y una mano
 form('M18,-96V-176C24,-204 60,-200 60,-166V-96Z','#4B4166','#231C36','#8F80A8',{dx:-3,dy:-3,sw:5})+ojo(38,-166,12,13,-3,'#4B4166',0,.2)+`<path d="M20,-142C32,-136 44,-136 54,-144C52,-122 30,-118 20,-126Z" fill="#5A1420" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`+dtx([28,37,46],-139,8,9)+
 [-128,-119,-110].map(y=>L(`M22,${y}H6`,10)+L(`M22,${y}H6`,4.4,'#8F80A8')).join('')+pt('M-40,-222H16V-208H-40Z',M,5)+
 `</g>`+papelK('廊下',-100,-34,30,54,-6)};
// 階段: da una vuelta y sigue. Una mano baja por la baranda
art.KAIDAN=()=>{const I=iso(0),M=['#C48A58','#8A5632','#A9683C'],A=30,H=20,B=92,n=5,al=n*H+H;
 const cj=(x,y,z,a,b,h,c=M)=>pt(I.q([[x,y+b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x,y+b,z+h]]),c[2],5)+pt(I.q([[x+a,y,z],[x+a,y+b,z],[x+a,y+b,z+h],[x+a,y,z+h]]),c[1],5)+pt(I.q([[x,y,z+h],[x+a,y,z+h],[x+a,y+b,z+h],[x,y+b,z+h]]),c[0],5);
 const P=(x,y,z)=>I.p(x,y,z).map(n1).join(','),palo=(x,y,z,h)=>L(`M${P(x,y,z)}L${P(x,y,z+h)}`,11)+L(`M${P(x,y,z)}L${P(x,y,z+h)}`,4.4,M[0]),bar=(a,b)=>L(`M${P(...a)}L${P(...b)}`,17)+L(`M${P(...a)}L${P(...b)}`,7.4,'#C8473A');
 let h='';
 // arriba: la puerta por donde sigue
 const top=al+n*H,yT=-n*A;
 h+=cj(0,yT-34,0,B,34,top)+pt(I.q([[0,yT-34,top],[0,yT-34,top+122],[0,yT,top+122],[0,yT,top]]),'#8FA08A',5)+pt(I.q([[-8,yT-20,top],[B+8,yT-20,top],[B+8,yT-20,top+126],[-8,yT-20,top+126]]),'#B9C7B4',7)+pt(I.q([[12,yT-20,top],[B-12,yT-20,top],[B-12,yT-20,top+100],[12,yT-20,top+100]]),O,6);
 {const [ex,ey]=I.p(B/2,yT-20,top+66);h+=ojo(ex-14,ey-6,12,13,-3,O,0,.2)+ojo(ex+14,ey+8,12,13,-3,O,0,.2)}
 // segundo tramo: de atrás hacia el descanso
 for(let k=n-1;k>=0;k--)h+=cj(0,-(k+1)*A,0,B,A,al+(k+1)*H);
 // baranda de afuera del segundo tramo
 h+=palo(4,yT+8,top,58)+palo(4,-A*2.5,al+2.5*H,58)+palo(4,2,al,62)+bar([4,yT+8,top+58],[4,2,al+62]);
 // descanso
 h+=cj(0,0,0,B,B,al);
 h+=palo(6,B-6,al,60)+bar([4,2,al+62],[6,B-6,al+60]);
 // primer tramo: baja hacia la derecha
 for(let k=0;k<n;k++)h+=cj(B+k*A,0,0,A,B,al-(k+1)*H);
 // baranda de adelante
 h+=palo(B+A*2.5,B-6,al-2.5*H,60)+palo(B+n*A-10,B-6,H*0+H,60)+bar([6,B-6,al+60],[B+n*A-10,B-6,H+60]);
 // la mano
 {const [a,b]=I.p(B+A*1.1,B-6,al-1.1*H+60);const [e,f]=I.p(34,yT-10,top+34),[u,w]=I.p(52,-34,al+62),br=`M${e},${f}Q${u},${w} ${a-4},${b-14}`;h+=L(br,20)+L(br,9.5,'#A9B49A')+at(a,b,1.3,[-10,-2,6,13].map((x,i)=>L(`M${x-1},-8L${x+2},${10-i%3*2}`,10)+L(`M${x-1},-8L${x+2},${10-i%3*2}`,4.4,'#A9B49A')).join(''))}
 const [c,d]=I.p(30,B,44);
 return at(-52,-92,.66,h+papelK('階段',c+8,d+4,44,78,2))};
})();
Object.assign(VBC,{IE:'-186 -316 372 332',MISE:'-186 -306 372 322',EKI:'-186 -312 372 328',TOSHO:'-186 -282 372 298',KAISHA:'-164 -336 328 352',UKETSUKE:'-186 -310 372 326',BYOIN:'-186 -304 372 320',ROKA:'-186 -306 372 322',KAIDAN:'-119 -386 239 405'});
try{Object.assign(VB,VBC)}catch(e){}
