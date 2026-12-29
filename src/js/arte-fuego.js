// ================= El fuego y la montaña (29 dic 2026, elegidos por el dueño) =================
// El fuego lleva un solo ojo: es uno de los tres de la portada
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



const FU=['#E0442A','#8A1A18','#FF8A4C'],CEN=['#3A2D38','#1A131A','#76627A'],VIVA=['#FF9A2E','#E0531F','#FFE27A'],NEG='#1D0F14';
const chis=(x,y,z,r=0)=>at(x,y,z,form('M0,16C-19,16 -25,0 -19,-15C-16,-8 -13,-6 -10,-6C-10,-22 0,-29 2,-45C16,-31 27,-16 24,1C21,12 13,16 0,16Z',VIVA[0],VIVA[1],'',{dx:-5,dy:-4,sw:6.5/z})+pl('M1,10C-9,10 -11,0 -5,-8C1,-14 1,-18 2,-24C10,-14 14,-4 10,3C8,8 5,10 1,10Z',VIVA[2]),r);
// alguien hecho carbón: solo quedan los ojos y las brasas
const carbon=(x,y,z,r=0,ab=0)=>at(x,y,z,form('M-20,0C-24,-30 -22,-46 -14,-54C-30,-62 -30,-92 0,-94C30,-92 30,-62 14,-54C22,-46 24,-30 20,0Z','#2B2228','#120C10','',{dx:-3,dy:-3,sw:5.5})+L('M-10,-40l6,8l-5,9M9,-24l-6,8l5,8M4,-84l-5,8',3.2,'#FF7A1F')+(ab?`<circle cx="-9" cy="-72" r="6" fill="${AMA}"/><circle cx="10" cy="-72" r="6" fill="${AMA}"/><circle cx="-9" cy="-72" r="2.4" fill="${O}"/><circle cx="10" cy="-72" r="2.4" fill="${O}"/>`:L('M-14,-76l9,8M-5,-76l-9,8M5,-76l9,8M14,-76l-9,8',3.6,AMA)),r);
const humito=(x,y,z=1)=>at(x,y,z,L('M0,0c-14,-12 10,-20 -2,-38',13)+L('M0,0c-14,-12 10,-20 -2,-38',5.4,'#8C8490'));
// ojo hueco: no hay ojo, hay una luz al fondo
const hueco=(x,y,rx,ry,g=0,z=1)=>at(x,y,1,`<g class="pup">`+`<ellipse rx="${rx}" ry="${ry}" fill="${NEG}" stroke="${O}" stroke-width="5"/><circle cx="2" cy="3" r="${7*z}" fill="#FFE27A"/><circle cx="2" cy="3" r="${12*z}" fill="#FFB02E" opacity=".35"/></g>`,g);
// 火 B: ya lo abrazó. Está feliz y no se dio cuenta
art.F1=()=>{limb(...CEN);
 const b='M0,-8C-70,-8 -106,-44 -106,-106C-106,-150 -84,-166 -84,-204C-68,-194 -60,-180 -56,-166C-64,-212 -36,-240 -44,-290C-14,-280 -2,-268 6,-254C16,-276 12,-300 30,-326C58,-294 72,-250 62,-206C70,-216 76,-230 78,-248C102,-218 112,-166 106,-106C102,-44 66,-8 0,-8Z';
 return at(-42,0,1,form('M-22,-24C-26,-10 -28,0 -24,6L-8,3L2,11L12,3L24,9L34,1C32,-10 20,-16 16,-26Z',...CEN,{dx:-4,dy:-4}))+at(42,0,1,`<g transform="scale(-1 1)">`+form('M-22,-24C-26,-10 -28,0 -24,6L-8,3L2,11L12,3L24,9L34,1C32,-10 20,-16 16,-26Z',...CEN,{dx:-4,dy:-4})+`</g>`)+
 form(b,...FU,{inn:pl('M0,0C-76,-4 -90,-60 -80,-124C-74,-156 -50,-166 -44,-204C-22,-186 -10,-166 -6,-150C8,-176 18,-206 24,-240C42,-204 48,-180 46,-156C58,-164 66,-174 68,-186C92,-120 90,-20 0,0Z','#FF7A1F')+pl('M0,0C-60,-6 -68,-60 -58,-108C-48,-140 -26,-146 -18,-172C-2,-156 6,-146 8,-134C20,-146 28,-158 30,-174C58,-134 78,-20 0,0Z','#FFB02E')})+
 // el mismo ojo de la portada, contento
 eye(2,-184,36,36,-1,5,{lid:.1,tilt:0,c:FU[0],cut:-140,low:.16})+T(-38,-230,-2,-258,46,-234,12)+
 piv(4,-130,'mo',mouth('M-74,-144C-44,-124 52,-124 80,-144C78,-104 48,-88 4,-88C-40,-88 -72,-104 -74,-144Z',pl('M-64,-84C-54,-110 -40,-98 -28,-110C-16,-98 -4,-100 6,-114C18,-98 30,-98 42,-110C50,-98 62,-104 68,-84Z','#FFE27A')+[-60,-44,-27,-10,8,26,43,60].map((x,k)=>dte(x,-144+15*(1-(x-3)*(x-3)/6000),17,k%2?15:22)).join('')))+
 // el amigo
 carbon(2,-6,.9,-6,1)+
 // los brazos que lo rodean
 hose('M-98,-96C-134,-60 -100,-24 -38,-36',16)+hose('M98,-100C132,-60 100,-16 44,-20',16)+L('M-104,-66l9,2M106,-76l-9,3',3.6,'#FF9A2E')+zarpa(-30,-36,84,.8)+zarpa(36,-22,-84,.8)+
 piv(-124,-240,'fl',chis(-124,-234,.8,-10))+piv(128,-252,'fl f2',chis(128,-246,.66,10))+ofuda('火',-74,-8,30,42,-6)};

const NO=['#2C2A4A','#15132A','#5A578C'],BR2='#C9CCE4';
const seco=(x,y,z,m=1)=>at(x,y,z,`<g transform="scale(${m} 1)">`+L('M0,4C-2,-20 4,-40 0,-66M0,-30C-12,-38 -18,-48 -20,-60M2,-44C12,-50 18,-58 18,-72M-13,-44l-12,-2M12,-54l12,0',7,'#0D0B18')+`</g>`);
const luces=(L0)=>L0.map(([x,y,k])=>at(x,y,k||1,`<ellipse cx="-5" rx="3.6" ry="4.4" fill="${AMA}"/><ellipse cx="5" rx="3.6" ry="4.4" fill="${AMA}"/>`)).join('');
const pico=(d,c=NO)=>form(d,...c,{dx:-7,dy:-5});
const torii=(x,y,z,c='#C8402E')=>at(x,y,z,L('M-15,0L-13,-38M15,0L13,-38M-20,-28H20',13)+L('M-26,-43Q0,-37 26,-43',16)+L('M-15,0L-13,-38M15,0L13,-38M-20,-28H20',5,c)+L('M-26,-43Q0,-37 26,-43',7,c));
const banco=(d)=>pt(d,BR2,5);

const niebla=(d,o=1)=>`<path d="${d}" fill="#B9BBDA" opacity="${o}"/>`;
const farol=(x,y,z)=>at(x,y,z,`<circle r="9" fill="#FFB02E" opacity=".35"/><circle r="4.6" fill="#FFE27A" stroke="${O}" stroke-width="2.6"/>`);
const cuervo=(x,y,z)=>at(x,y,z,T(-20,-6,-10,-16,0,0,7)+T(0,0,10,-16,20,-6,7));
const bosque=(xs,y,h)=>xs.map((x,k)=>pl(`M${x-14},${y}L${x-6},${y-h*.45-k%3*6}L${x-9},${y-h*.42-k%3*6}L${x},${y-h-k%3*9}L${x+9},${y-h*.42-k%3*6}L${x+6},${y-h*.45-k%3*6}L${x+14},${y}Z`,'#0E0C1C')).join('');
// 山 B: la montaña está rajada de arriba abajo, y por la raja alguien la está abriendo
art.YAMA=()=>{const N1=['#3C4166','#171A33','#747AB0'],DE=['#C9C3D6','#7C7494','#F2EEF8'];
 const c='M-176,-6C-168,-50 -158,-96 -124,-150C-116,-160 -106,-156 -98,-140C-90,-128 -84,-130 -78,-144C-58,-194 -44,-250 -18,-304L-4,-290L8,-306C38,-256 52,-196 76,-144C82,-130 90,-128 98,-140C106,-156 116,-160 124,-150C158,-96 168,-50 176,-6Z';
 const raja='M-6,-292L-14,-262L4,-240L-18,-212L-28,-176L-18,-150L-36,-116L-26,-84L-38,-46L-30,-6H34L42,-44L28,-80L38,-114L22,-146L30,-178L18,-210L10,-238L16,-262Z';
 const dedo=(x,y,g,m)=>at(x,y,.95,`<g transform="scale(${m} 1)">`+form('M-22,-8C-14,-14 6,-12 20,-6C26,-2 26,6 18,8C4,10 -12,10 -22,8Z',...DE,X)+pt('M16,-6L38,4L16,8C20,3 20,-2 16,-6Z','#3A2D38',4)+L('M-2,-8Q2,0 -2,7M-9,-8Q-5,0 -9,7',3,DE[1])+`</g>`,g);
 return form(c,...N1,{dx:-9,dy:-4})+clip(c,pt('M-80,-214L-58,-226L-42,-204L-26,-232L-8,-206L10,-234L28,-206L46,-228L66,-212L90,-330H-90Z','#D3D6EC',4)+pt('M-160,-120L-136,-128L-122,-112L-108,-126L-86,-116L-96,-190H-160Z','#D3D6EC',4)+pt('M160,-120L136,-128L122,-112L108,-126L86,-116L96,-190H160Z','#D3D6EC',4))+
 [[-80,-120,-72,-90,-92,-56],[-120,-100,-116,-80,-132,-56],[84,-116,78,-90,96,-60],[124,-100,122,-76,136,-54],[-52,-176,-46,-160,-56,-138],[54,-180,50,-160,60,-140]].map(a=>T(...a,6,N1[1])).join('')+
 pt(raja,'#07060E',6)+
 // el ojo, de costado: no entra entero
 clip(raja,at(2,-158,1,`<ellipse rx="40" ry="33" fill="${AMA}" stroke="${O}" stroke-width="5"/>`+L('M-38,-6q12,2 18,-4M-36,8q10,4 14,0M36,-8q-10,4 -16,0M36,8q-8,-2 -14,2',2.6,'#C8482E')+`<g class="pup"><ellipse rx="10" ry="25" fill="${O}"/><circle cx="-3" cy="-10" r="4" fill="#fff"/></g>`))+`<path d="${raja}" fill="none" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>`+
 // dedos en el borde
 [[-30,-112,-10],[-38,-93,-2],[-38,-74,5],[-38,-56,12]].map(([x,y,g])=>dedo(x-3,y,g,-1)).join('')+[[40,-108,10],[38,-89,2],[38,-70,-5],[42,-52,-12]].map(([x,y,g])=>dedo(x+3,y,g,1)).join('')+
 pl('M-182,2V-32C-140,-44 -100,-24 -56,-32L-36,2ZM182,2V-32C140,-44 100,-24 60,-32L40,2Z','#0E0C1C')+bosque([-166,-146,-126,-104,-82,-62],-22,40)+bosque([66,86,108,130,150,168],-22,40)+
 luces([[-158,-30,.85],[-88,-24,.75],[92,-26,.75],[136,-32,.9]])+
 pt('M-30,4C-14,-8 -20,-14 -14,-24H20C24,-14 18,-8 36,4Z','#7F7BA8',4)+torii(3,4,1.02)+cuervo(-104,-228,1)+cuervo(112,-246,.8)+
 banco('M-184,4C-190,-12 -168,-20 -152,-13C-142,-24 -114,-22 -108,-10C-92,-18 -74,-8 -76,4Z')+banco('M184,4C190,-10 170,-20 154,-13C144,-24 116,-20 112,-9C100,-13 88,-6 90,4Z')+
 papelK('山',-128,-62,30,40,-5)};
Object.assign(VBC,{F1:'-176 -342 352 366',YAMA:'-200 -326 400 346'});
Object.assign(PS,{F1:[84,-232,1,10],YAMA:[-112,-150,1.2,-8]});
})();
