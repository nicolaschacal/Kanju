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
})();
Object.assign(VBC,{IE:'-186 -316 372 332',MISE:'-186 -306 372 322'});
try{Object.assign(VB,VBC)}catch(e){}
