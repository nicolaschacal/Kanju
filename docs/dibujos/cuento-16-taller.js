// ================= Cuento 16: el taller, dos propuestas (29 dic 2026) =================
// Trazos: KanjiVG, (c) Ulrich Apel, CC BY-SA 3.0
Object.entries({"工": ["M28.25,31.97c2.28,0.53,4.93,0.8,7.34,0.53c12.41-1.38,27.81-4,41.59-4.54c2.4-0.09,4.58,0.1,6.56,0.54", "M52.87,32.75c1.25,1.25,1.77,3.03,1.77,5.3c0,7.2-0.07,32.83-0.07,41.45", "M15.5,83.05c2.26,0.33,5.6,0.75,8.84,0.51c17.03-1.3,43.16-4.3,60.65-5.03c3.84-0.16,8.46,0.53,10.38,1.03"], "房": ["M19.88,15.76c3.12,0.98,6.71,0.72,9.89,0.51c11.67-0.77,34.29-2.55,48.22-3.49c3.35-0.23,6.81-0.72,10.14-0.09", "M29.1,27.88c2.31,0.75,4.52,0.91,6.89,0.57c11.88-1.7,30.63-3.45,40.26-4.27c2.54-0.22,4.74,1.44,3.99,4.07c-0.87,3.04-2.25,7.25-3,9.75", "M32,42.5c1.25,0,29.38-2.75,41.01-3.97c2.6-0.27,4.91-0.28,6.74-0.28", "M30.94,29.18c1.06,1.06,1.12,2.5,0.9,4.45C29.12,56.62,24.25,75,13,86.75", "M58.83,46.75c0.9,0.9,1.2,2.12,1.2,3.57c0,1.68-0.03,3.49-0.03,6.05", "M34.71,59.31c2.42,0.56,5.16,0.6,7.78,0.19c9.64-1.5,25.76-2.88,37.13-3.59c2.49-0.16,5.57-0.18,7.92,0.65", "M55.19,66.5c4.81,2,11.44,3.37,18.18,4.59c2.62,0.47,3.1,2.33,2.47,4.56c-1.51,5.32-8.58,17.37-11.53,20.37c-3.06,3.1-5.06,1.98-7.03-0.59", "M55.44,61.21c0.31,1.17,0.05,1.92-0.39,2.93c-3.08,7.01-11.42,19.73-25.55,27.79"]}).forEach(([k,v])=>STROKES[k]||(STROKES[k]=v));
(()=>{
const papelK=(t,x,y,w,h,r)=>{const e=(h-14)/t.length,z=Math.min(w-7,e+2);return at(x,y,1,`<path d="M${-w/2+4},${-h/2+5}h${w}v${h}l${-w/4},-5l${-w/4},4l${-w/4},-4l${-w/4},5Z" fill="${O}" opacity=".45"/><path d="M${-w/2},${-h/2}h${w}v${h}l${-w/4},-5l${-w/4},4l${-w/4},-4l${-w/4},5Z" fill="${W}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M${-w/2+4},${-h/2+5}h${w-8}" stroke="#D43C2A" stroke-width="4"/>`+[...t].map((k,i)=>{const cy=-h/2+11+e*(i+.5);return`<g transform="translate(0 ${cy}) ${k==='ー'?'rotate(90) ':''}scale(${z/109}) translate(-54.5 -54.5)">${STROKES[k].map(d=>L(d,STROKES[k].length>8?8:12)).join('')}</g>`}).join(''),r)};

const LL=(x,y,s,h,r=0)=>at(x,y,s,h,r), esp=(m,h)=>`<g transform="scale(${m} 1)">${h}</g>`;
const ojo=(x,y,rx,ry,px,py,o={})=>eye(x,y,rx,ry,px,py,{white:AMA,pr:.42,cut:-140,...o});
const oval=(x,y,a,b,...f)=>form(`M${x-a},${y}C${x-a},${y-b*.56} ${x-a*.56},${y-b} ${x},${y-b}C${x+a*.56},${y-b} ${x+a},${y-b*.56} ${x+a},${y}C${x+a},${y+b*.56} ${x+a*.56},${y+b} ${x},${y+b}C${x-a*.56},${y+b} ${x-a},${y+b*.56} ${x-a},${y}Z`,...f);
const leng=(x,y,s,r=0)=>at(x,y,s,form('M-13,-4C-6,-10 8,-10 14,-4C16,16 20,30 12,42C4,52 -10,46 -11,32C-12,18 -14,8 -13,-4Z','#F27A78','#A63A48','#FFB8AE',{dx:-3,dy:-3,sw:5.4})+T(1,4,3,16,3,28,3.4,'#A63A48'),r);
// ================= FAMILIA A: el pelo vivo. Piel lila, pelo negro que hace lo que quiere =================
const P=['#CFC0D8','#8B79A3','#F4ECF8'],H=['#2B2436','#0E0A14','#6E6084'],pA=()=>limb(...P);
const pelo=(d,w)=>L(d,w+11)+L(d,w,H[0])+`<g transform="translate(-2 -2)">${L(d,w*.2,H[2])}</g>`;
const oreja=(x,y,m=1,s=1)=>at(x,y,s,esp(m,form('M8,-16C-10,-22 -20,-6 -15,6C-12,16 0,18 8,12Z',...P,{dx:-3,dy:-3,sw:6})+T(-8,0,-4,-10,3,-6,3.6)));
// mechón que agarra: tres dedos de pelo
const garra=(x,y,s,r)=>at(x,y,s,[[-13,-19,-9],[1,-27,0],[14,-19,9]].map(([a,b,c])=>L(`M0,0Q${a*1.2},${b*.5} ${a},${b}`,17)).join('')+[[-13,-19],[1,-27],[14,-19]].map(([a,b])=>L(`M0,0Q${a*1.2},${b*.5} ${a},${b}`,7,H[0])).join('')+`<circle r="8" fill="${H[0]}"/>`,r);
const pant=(x,m,c,s=1)=>at(x,0,s,esp(m,form('M-16,-20C-20,-6 -20,4 -10,5H30C42,3 38,-14 22,-17L12,-24Z',...c,{dx:-3,dy:-3,sw:6})));


const patas=(x,h,c,z,w=13)=>{limb(...c);return [-1,1].map(m=>hose(`M${m*x},${-h}V-12`,w)+at(m*x,0,.9,esp(m,form('M-15,-18C-20,-6 -18,4 -8,5H26C38,3 34,-13 20,-15L12,-20Z',...z,{dx:-3,dy:-3,sw:6})))).join('')};
const pieD=(x,h,c,w=12)=>{limb(...c);return [-1,1].map(m=>hose(`M${m*x},${-h}V-10`,w)+at(m*x,0,.8,esp(m,form('M-14,-14C-18,-2 -14,5 -4,5H24C36,3 32,-10 18,-12Z',...c,{dx:-3,dy:-3,sw:6})+T(10,4,11,-2,13,-5,3.4)+T(19,4,20,-2,21,-5,3.4)))).join('')};
const brazo=(d,x,y,c,m=1,w=11,s=.8)=>{limb(...c);return hose(d,w)+fist(x,y,s,m)};
const dts=(xs,y,s=.6,r=180)=>xs.map(x=>tusk(x,y,s,r)).join('');
const PIEL=['#E0B08C','#99603F','#F8DCC2'],AZ=['#7FA8B8','#3C5F70','#C4DEE6'],VE=['#8FB07A','#4B6B3C','#CFE3BC'],RO=['#D9786A','#8A352E','#F8B8A8'],NE=['#2B2436','#0E0A14','#6E6084'],OC=['#D9A441','#8A5F1A','#FBDD96'],MO=['#8E78A8','#4E3C66','#CDBBDD'],BLA=['#F2EADB','#B4A78F','#FFFFFF'],TI=['#3B4663','#1A2136','#7686AC'];


const TIE=['#C48A5A','#7A4A28','#EBC39A'],HI=['#CFE6F2','#86AFC6','#FFFFFF'],ROS=['#F2B6C4','#B8667E','#FFE3EA'],MAR=['#8A5A3A','#4A2C18','#C89A74'];
const gota=(x,y,s=1)=>at(x,y,s*.8,`<path d="M0,-18C8,-6 10,2 0,8C-10,2 -8,-6 0,-18Z" fill="#BFE6F5" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>`);
const bot=(x,y,c=W,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="4"/>`;
const flor=(x,y,s,r=0)=>at(x,y,s,[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-15" rx="10" ry="14" transform="rotate(${a})" fill="${ROS[0]}" stroke="${O}" stroke-width="5"/>`).join('')+`<circle r="7" fill="${OC[0]}" stroke="${O}" stroke-width="4"/>`,r);
const hoja=(x,y,s,r,c)=>at(x,y,s,form('M0,4C-26,-12 -24,-46 0,-66C24,-46 26,-12 0,4Z',...c,{dx:-3,dy:-3,sw:6})+T(0,0,2,-26,0,-50,4,c[1]),r);
const arce=(x,y,s,r,c)=>at(x,y,s,form('M0,8L-6,-8L-34,-2L-26,-18L-44,-36L-22,-36L-20,-56L-6,-42L0,-70L6,-42L20,-56L22,-36L44,-36L26,-18L34,-2L6,-8Z',...c,{dx:-3,dy:-3,sw:6}),r);


const GR=['#A9AFB8','#5F6672','#E3E7EC'],R=(x,y,w,h,f,s=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" stroke="${O}" stroke-width="${s}"/>`;
const caja=(x0,y0,x1,y1,c,o)=>form(`M${x0},${y0}L${x1},${y0}L${x1},${y1}L${x0},${y1}Z`,...c,o);
const corb=(x,y,s,c)=>at(x,y,s,form('M-10,0H10L6,14H-6Z',...c,{dx:-2,dy:-2,sw:6})+form('M-6,14H6L15,62L0,78L-15,62Z',...c,{dx:-3,dy:-3,sw:6}));
const traje=c=>form('M-42,-142C-62,-104 -64,-66 -60,-36C-24,-26 24,-26 60,-36C64,-66 62,-104 42,-142Z',...c)+form('M-20,-146L0,-92L20,-146Z',...BLA,{dx:-2,dy:-2,sw:6})+T(-22,-144,-26,-110,-2,-88,6)+T(22,-144,26,-110,2,-88,6);



const AMR=['#F4C430','#A87A12','#FFF0A0'],COR=['#8FD3F0','#3E86A8','#E4F8FF'],rueda=(x,y,r,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${NE[0]}" stroke="${O}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r*.52}" fill="${GR[0]}" stroke="${O}" stroke-width="5"/>`+(e||`<circle cx="${x}" cy="${y}" r="${r*.16}" fill="${O}"/>`);
const D4={dx:-4,dy:-4},D3={dx:-3,dy:-3,sw:6};


const ROSA=['#F7D9DE','#C48A98','#FFF4F6'],CEL=['#BFE0E6','#6A9EAA','#ECFAFC'],pie=(x,y,m,c,s=.8)=>at(x,y,s,esp(m,form('M-20,-22C-24,-8 -22,8 -6,10H26C38,8 34,-10 18,-14L10,-24Z',...c,D3)+T(12,8,13,2,15,-2,3.4)+T(22,8,23,2,24,-2,3.4)));

const pt=(d,f,w=5)=>`<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pl=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const dte=(x,y,w,h,r=0)=>at(x,y,1,pt(`M${-w/2},0Q${-w/6},${h*.5} 0,${h}Q${w/6},${h*.5} ${w/2},0Z`,'#FFF6DC',4),r);
const X={dx:-3,dy:-3,sw:6};
const PIE=['#3A3250','#1C1730','#6F6590'];
const txt=(t,x,y,z,c,g=9)=>[...t].map((k,i)=>`<g transform="translate(${x} ${y+i*z*1.06}) ${k==='ー'?'rotate(90) ':''}scale(${z/109}) translate(-54.5 -54.5)">${STROKES[k].map(d=>L(d,g,c)).join('')}</g>`).join('');
const NOC='#26335C',LUZ1='#FFE27A';
const Rr=(x,y,w,h,f,s=5)=>pt(`M${x},${y}h${w}v${h}h${-w}Z`,f,s);
const sil=(x,y,k)=>at(x,y,k,pl('M-22,22C-22,2 -12,-3 -6,-5V-10C-16,-16 -14,-34 0,-34C14,-34 16,-16 6,-10V-5C12,-3 22,2 22,22Z',NOC)+`<circle cx="-5" cy="-22" r="3.4" fill="${AMA}"/><circle cx="5" cy="-22" r="3.4" fill="${AMA}"/>`);
const mata=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4E7A46" stroke="${O}" stroke-width="6"/>`;
const ojs=(x,y,s,c=O)=>ojo(x-13*s,y,10*s,11*s,2,1,{c,lid:.2})+ojo(x+13*s,y,10*s,11*s,2,1,{c,lid:.2});
const onda=(x,y,s,m)=>at(x,y,s,esp(m,L('M0,-26Q14,0 0,26',6)+L('M18,-40Q38,0 18,40',6)));

const luzA='#FFE27A',noche='#26335C',GRI='#A9AFB8',clip=(d,h)=>{const i='ct'+(++id);return`<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${h}</g>`};
const MA=['#A9713F','#5F3A1C','#D9A66E'],MB=['#8A5632','#4A2814','#C48A58'],TE=['#4A6B62','#22403A','#8FB5AA'],PI=['#A89B86','#6E6352','#D6CCB8'];
const tablas=(x0,x1,y0,y1,n,c)=>Array.from({length:n-1},(_,i)=>L(`M${x0+(x1-x0)*(i+1)/n},${y0}V${y1}`,3.4,c)).join('');
const cara=(x,y,r,c,m)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="5"/><circle cx="${x-r*.36}" cy="${y-r*.08}" r="${r*.22}" fill="${AMA}" stroke="${O}" stroke-width="2.6"/><circle cx="${x+r*.36}" cy="${y-r*.08}" r="${r*.22}" fill="${AMA}" stroke="${O}" stroke-width="2.6"/><circle cx="${x-r*.36+m}" cy="${y-r*.08}" r="${r*.09}" fill="${O}"/><circle cx="${x+r*.36+m}" cy="${y-r*.08}" r="${r*.09}" fill="${O}"/>`+L(`M${x-r*.3},${y+r*.48}H${x+r*.3}`,3);
const martillo=(x,y,s,r)=>at(x,y,s,L('M0,0V54',15)+L('M0,0V54',6,MB[2])+form('M-26,-18H18L30,-6V4H-26Z','#A9AFB8','#5F6672','#E3E7EC',X),r);
const tronco=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#D9A66E" stroke="${O}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r*.5}" fill="none" stroke="#8A5632" stroke-width="3.4"/><circle cx="${x}" cy="${y}" r="${r*.12}" fill="#8A5632"/>`;
// ---------- Taller A: el alero es una sierra. Las puertas están abiertas y adentro hay alguien trabajando ----------
art.KOBO_A=()=>{const sierra=()=>{let d='M-168,-196H168V-176';for(let i=0;i<14;i++)d+=`L${168-24*i-12},-154L${168-24*(i+1)},-176`;return pt(d+'Z','#C3CCD6',6)};
 return pt('M-176,-16H176V2H-176Z',PI[0],7)+
 form('M70,-262H106V-330H70Z',...PI,X)+pt('M62,-338H114V-322H62Z',PI[0],5)+piv(88,-344,'fl',form('M84,-346C62,-360 100,-372 82,-396C116,-392 122,-366 104,-354C98,-350 98,-346 98,-344Z','#E9E4EE','#B3A9C2','',X))+
 form('M-150,-200H150V-14H-150Z',...MA)+tablas(-150,150,-196,-18,12,MA[1])+
 form('M-172,-194L-112,-272H112L172,-194Z',...TE)+clip('M-172,-194L-112,-272H112L172,-194Z',[-252,-232,-212].map(y=>L(`M-180,${y}H180`,3.4,TE[1])).join(''))+sierra()+[-140,140].map(x=>`<circle cx="${x}" cy="-186" r="5" fill="${O}"/>`).join('')+
 // adentro
 Rr(-64,-146,128,132,'#1A1220',6)+ojs(-6,-104,1.05)+
 pt('M-56,-54H56V-42H-56Z',MB[2],5)+L('M-44,-42V-16M44,-42V-16',11)+L('M-44,-42V-16M44,-42V-16',4,MB[0])+
 pt('M22,-54V-74H34V-54Z','#FFF6DC',4)+pt('M28,-76C20,-86 28,-92 28,-100C36,-92 36,-84 28,-76Z','#FF9A3C',4)+
 L('M-42,-58L-6,-70',14)+L('M-42,-58L-6,-70',5,GRI)+
 // las dos hojas de la puerta
 form('M-66,-148L-112,-138V-8L-66,-14Z',...MB,X)+L('M-104,-104L-74,-108M-104,-46L-74,-48',5,MB[1])+form('M66,-148L112,-138V-8L66,-14Z',...MB,X)+L('M104,-104L74,-108M104,-46L74,-48',5,MB[1])+
 // leña y cartel
 tronco(-150,-32,16)+tronco(-124,-28,13)+tronco(-138,-56,13)+
 martillo(134,-126,.9,24)+papelK('工房',142,-44,32,56,5)};
// ---------- Taller B: la persiana está a medio cerrar. Se ve la luz, y los pies de quien está ----------
art.KOBO_B=()=>{const pie=(x)=>L(`M${x},-46V-22`,19)+L(`M${x},-46V-22`,9,'#6F6590')+form(`M${x-12},-26C${x-14},-16 ${x-12},-14 ${x-4},-14H${x+18}C${x+28},-16 ${x+22},-28 ${x+10},-29Z`,...MB,X);
 return pt('M-176,-16H176V2H-176Z',PI[0],7)+
 form('M-148,-244H148V-14H-148Z',...['#B5654A','#6A3020','#E3A283'])+L('M-134,-34h24M-136,-150h20M112,-60h24M108,-160h26M-60,-236h22M50,-232h26',4,'#6A3020')+
 form('M-162,-262H162V-238H-162Z',...PI,X)+
 // cartel: una sierra colgada
 L('M-60,-262V-284M60,-262V-284',7)+form('M-104,-332H66C92,-332 104,-318 104,-300V-284H-104Z','#C3CCD6','#76828F','#F4F8FB',D4)+pt('M-104,-286'+Array.from({length:10},(_,i)=>`L${-104+i*15+7.5},-268L${-104+(i+1)*15},-286`).join('')+'Z','#C3CCD6',5)+oval(78,-308,16,13,...MB,D3)+
 // ventana con muñecos y herramientas
 Rr(-130,-218,74,74,luzA,6)+L('M-130,-168H-56',6,MB[0])+[[-114,'#D9A66E'],[-93,'#F2E3C0'],[-72,'#D9A66E']].map(([x,c],i)=>cara(x,-182,11,c,i===1?0:i?-1.5:1.5)).join('')+L('M-116,-164V-150M-92,-164V-152M-70,-164V-148',5)+
 // persiana
 Rr(-38,-218,166,204,'#1A1220',6)+pt('M-32,-46H122V-16H-32Z',luzA,0)+pie(24)+pie(60)+L('M96,-16V-42',9)+
 pt('M-38,-218H128V-60H-38Z','#7E93A8',6)+Array.from({length:8},(_,i)=>L(`M-34,${-200+i*18}H124`,3.6,'#4B5E72')).join('')+pt('M-42,-66H132V-54H-42Z','#5F7388',5)+
 // virutas que salen
 [[-70,-20],[-52,-14],[140,-18]].map(([x,y])=>L(`M${x-9},${y}q4,-14 11,-5t-5,5`,4,'#8A5632')).join('')+
 tronco(-136,-34,15)+tronco(-110,-30,12)+tronco(-124,-56,12)+papelK('工房',-94,-104,34,58,-4)};
Object.assign(VBC,{KOBO_A:'-190 -404 380 414',KOBO_B:'-190 -344 380 354'});try{Object.assign(VB,VBC)}catch(e){}
})();
