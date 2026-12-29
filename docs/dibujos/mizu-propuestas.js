(()=>{
// ================= Mizu: el mismo, un poco más serio. Propuestas (29 dic 2026) =================
const P=['#2E78AC','#0F3560','#9BD0E8'],F='#5FA9CC';
const X={dx:-3,dy:-3,sw:6};
const cuerpo='M0,-6C-66,-6 -100,-30 -100,-80C-100,-128 -58,-146 -40,-182C-28,-208 -30,-234 -50,-242C-70,-250 -86,-234 -80,-214C-108,-248 -78,-286 -34,-282C14,-278 28,-230 42,-190C56,-152 100,-128 100,-80C100,-30 66,-6 0,-6Z';
const pies=()=>[-1,1].map(m=>at(m*42,0,1,`<g transform="scale(${m} 1)">`+form('M-20,-20C-22,-6 -24,2 -20,6L0,4L10,10L18,3L30,8L36,2C36,-8 26,-14 16,-18Z',BR,BD,'',{dx:-4,dy:-4})+`</g>`)).join('');
const agua=(e='')=>form(cuerpo,...P,{inn:`<path d="M-120,-58Q-94,-72 -68,-61T-16,-61T36,-61T88,-61T140,-61V10H-120Z" fill="${F}"/>`+e});
const spina=at(4,-38,1.05,L('M-42,0H34',13)+L('M-42,0H34',6,'#DCEBF0')+[-26,-10,6].map(x=>L(`M${x},-16L${x+7},0L${x},16`,11)+L(`M${x},-16L${x+7},0L${x},16`,4.6,'#DCEBF0')).join('')+form('M-40,0L-62,-16L-56,0L-62,16Z','#DCEBF0','#8FB8C8','',{dx:-2,dy:-2,sw:5})+form('M22,-17C44,-18 58,-6 58,2C54,14 40,17 22,16Z','#DCEBF0','#8FB8C8','',{dx:-2,dy:-2,sw:5})+`<circle cx="38" cy="-3" r="5" fill="${O}"/>`,10);
const ondas=()=>u(-74,-118,.9,P[1])+u(78,-112,.9,P[1])+u(-40,-262,.9,P[1]);
// el mismo ojo redondo, con el párpado más caído y la mirada de frente
const mira=(px=0)=>ojazo(2,-164,37,px,4,P[0],{tilt:-4,lid:.46})+T(-46,-186,0,-212,46,-186,15);
// boca: ya no se ríe. Una línea pareja, con los dientes finos y largos
const fila=(xs,y,l,s)=>xs.map((x,i)=>`<path d="M${x-5.5},${y}L${x+(i%2?1:-1)},${y+s*(l+(i%3)*5)}L${x+5.5},${y}Z" fill="#F4F0DC" stroke="${O}" stroke-width="3.2" stroke-linejoin="round"/>`).join('');
const boca=()=>piv(0,-104,'mo',mouth('M-76,-98C-52,-122 -24,-124 0,-124C26,-124 54,-122 78,-98C60,-88 36,-84 0,-84C-36,-84 -58,-88 -76,-98Z',fila([-56,-44,-32,-20,-8,4,16,28,40,52],-121,14,1)+fila([-50,-38,-26,-14,-2,10,22,34,46],-83,9,-1)));
const cae=(d,x,y,r,w=13)=>hose(d,w)+zarpa(x,y,r,.95);
const gota=()=>piv(-150,-196,'fl',at(-146,-176,1.05,form('M0,14C-12,14 -17,5 -15,-3C-12,-13 -3,-18 0,-32C4,-18 13,-13 15,-3C17,5 12,14 0,14Z','#8CCBE4','#3A85AE','',{dx:-5,dy:-4,sw:6})+`<circle cx="0" cy="0" r="4" fill="${O}"/>`,-8));
// ---------- A: el de siempre, sin saludo ni carcajada ----------
art.MIZU_A=()=>{limb('#1F4F80','#0E2A48','#5E9CC8');
 return piv(-86,-90,'arm',cae('M-82,-92C-136,-106 -152,-60 -140,-24',-137,-12,186))+piv(86,-90,'arm',cae('M82,-92C136,-106 152,-60 140,-24',137,-12,174))+pies()+agua()+spina+ondas()+mira()+boca()+gota()+ofuda('水',-84,-24,32,44,-6)};
// ---------- B: además, lo que tragó todavía empuja desde adentro ----------
art.MIZU_B=()=>{limb('#1F4F80','#0E2A48','#5E9CC8');
 const m=(x,y,s,r)=>at(x,y,s,[[-20,-20,8],[-9,-32,8],[4,-35,8],[17,-28,8]].map(([a,b])=>L(`M${a*.35},-4L${a},${b}`,17,'#2C6E92')).join('')+L('M-14,2L-30,-8',16,'#2C6E92')+[[-20,-20],[-9,-32],[4,-35],[17,-28]].map(([a,b])=>L(`M${a*.35},-4L${a},${b}`,9.5,'#D6EAEE')).join('')+L('M-12,2L-30,-8',9,'#D6EAEE')+`<ellipse cx="0" cy="4" rx="17" ry="16" fill="#D6EAEE" stroke="#2C6E92" stroke-width="4"/>`+L('M-6,16L-8,50M8,16L8,50',4,'#2C6E92'),r);
 return piv(-86,-90,'arm',cae('M-82,-92C-136,-106 -152,-60 -140,-24',-137,-12,186))+piv(86,-90,'arm',cae('M82,-92C136,-106 152,-60 140,-24',137,-12,174))+pies()+agua(m(-14,-26,1,-8)+m(46,-24,.95,12))+ondas()+mira()+boca()+gota()+ofuda('水',-84,-24,32,44,-6)};
// ---------- C: como la A, y una mano que ya se estira hacia ti ----------
art.MIZU_C=()=>{limb('#1F4F80','#0E2A48','#5E9CC8');
 return piv(-86,-90,'arm',cae('M-82,-92C-136,-106 -152,-60 -140,-24',-137,-12,186))+pies()+agua()+spina+ondas()+mira(6)+boca()+piv(86,-90,'arm',cae('M84,-96C130,-116 154,-86 140,-56',134,-44,150,15).replace(/^/,''))+gota()+ofuda('水',-84,-24,32,44,-6)};
Object.assign(VBC,{MIZU_A:'-190 -304 380 332',MIZU_B:'-190 -304 380 332',MIZU_C:'-190 -304 380 332'});try{Object.assign(VB,VBC)}catch(e){}
})();
