// ================= Muebles: palabras sin kanji de este nivel. Se pintan en kana =================
// Trazos: KanjiVG, (c) Ulrich Apel, CC BY-SA 3.0
Object.assign(STROKES,{"い": ["M21.5,29.66c2.01,2.17,2.61,4.68,2.17,7.43c-3.09,19.16-1.03,32.01,7.93,41.45c6.12,6.45,6.26,3.14,7.04-5.21", "M72.96,36.51c9.44,8.05,17.79,18.82,18.41,33.83"], "す": ["M15.5,37.12c2.88,2.12,6.94,1.51,12.75,0.25c16.12-3.5,36.14-5.38,46.62-6.5c7-0.75,11.88-0.62,17.75,0.12", "M57.62,13.38c2,1.5,2.75,3.25,2.75,5.88c0,10.38,0,35.12,0,40.75c0,14.62-15.62,16.38-15.62,1.75c0-14.25,18-14.12,18,6.38c0,13.25-7.75,21.5-16,28.38"], "テ": ["M36.5,21.5c2.12,1.25,4.38,1.59,7.25,1.25c10.62-1.25,16.88-2.25,24.62-3.25c3.73-0.48,5.63-0.5,8.13-0.25", "M20,44.12c2.88,1,5.26,1.05,7.5,0.75c22.38-3,37-5.62,54.13-6.12c5.62-0.16,7.75,0,10.38,0.62", "M58,43.25c0.88,1,1.32,2.63,1.12,4.38c-1.74,15.37-11.62,34.99-24.62,41.87"], "ー": ["M14.5,53c5.75-0.75,11.62-0.95,14.5-1c21.62-0.38,40.75-1.62,45.38-1.62c4.63,0,16.75-0.62,20.12-0.62"], "ブ": ["M24.5,30c1.88,1.88,3.5,2.04,6.5,1.62c14.5-2,29-4.38,43.75-6.88c6.82-1.16,10.58,2.29,6.88,9.12c-10.38,19.14-21.25,39.52-50.01,53.64", "M86,15.63c2.61,1.93,5.7,5.93,7.36,9.37", "M92.06,10.5c2.82,1.78,6.15,5.48,7.94,8.66"], "ル": ["M34.38,31.88c1.12,1.5,1.72,3,1.62,4.88c-1.12,22.88-8.88,40.62-17.5,49.5", "M56.51,19.62c1.5,1.25,2.38,3.12,2.38,5.38c0,2.26-0.12,47.62-0.12,51.62c0,10.5,0.52,10.21,9.38,2.75c9.5-8,16.5-14.62,26.38-25.62"]});
// El papelito, en vertical: la raya larga también se para
const papelK=(t,x,y,w,h,r)=>{const e=(h-14)/t.length,z=Math.min(w-7,e+2);return at(x,y,1,`<path d="M${-w/2+4},${-h/2+5}h${w}v${h}l${-w/4},-5l${-w/4},4l${-w/4},-4l${-w/4},5Z" fill="${O}" opacity=".45"/><path d="M${-w/2},${-h/2}h${w}v${h}l${-w/4},-5l${-w/4},4l${-w/4},-4l${-w/4},5Z" fill="${W}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M${-w/2+4},${-h/2+5}h${w-8}" stroke="#D43C2A" stroke-width="4"/>`+[...t].map((k,i)=>{const cy=-h/2+11+e*(i+.5);return`<g transform="translate(0 ${cy}) ${k==='ー'?'rotate(90) ':''}scale(${z/109}) translate(-54.5 -54.5)">${STROKES[k].map(d=>L(d,12)).join('')}</g>`}).join(''),r)};
// ---------- いす: el asiento es la boca. Te espera ----------
art.ISU=()=>{const M=['#94502F','#4C2212','#D08A5C'],D=['#6E371E','#35160B',''],i='is'+(++id);
 const diente=(x,y,w,h)=>`<path d="M${x-w/2},${y}Q${x-w/6},${y+h*.5} ${x},${y+h}Q${x+w/6},${y+h*.5} ${x+w/2},${y}Z" fill="#FFF6DC" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
 const pata=(x,y,c,m)=>`<g transform="translate(${m*x} 0) scale(${m} 1)">`+form(`M-15,${y}H15L11,-30C24,-28 36,-16 34,0C34,4 30,5 26,5H-12C-17,5 -18,0 -16,-6C-14,-14 -12,-22 -11,-30Z`,...c,{dx:-4,dy:-4})+L('M10,4v-9M22,4v-9',3.8)+`</g>`;
 const parante=m=>`<g transform="scale(${m} 1)">`+form('M70,-300C70,-306 94,-306 94,-300L88,-118H66Z',...M,{dx:m*-4,dy:-3})+`<circle cx="82" cy="-312" r="15" fill="${M[0]}" stroke="${O}" stroke-width="6.6"/>`+T(75,-319,80,-323,86,-321,4.4,M[2])+`</g>`;
 const ojo=(x,y,r,p)=>at(x,y,1,`<path d="M-19,0C-13,-13 13,-13 19,0C13,13 -13,13 -19,0Z" fill="${AMA}"/><g class="pup"><circle cx="${p}" cy="2" r="6" fill="${O}"/><circle cx="${p-2}" cy="0" r="1.8" fill="#fff"/></g><path d="M-21,1C-14,-16 14,-16 21,1L13,-4C5,-7 -5,-7 -13,-4Z" fill="#3A1A12"/>`,r);
 return pata(60,-96,D,-1)+pata(60,-96,D,1)+
 // detrás de las tablas hay alguien
 `<path d="M-72,-290H72L68,-116H-68Z" fill="${O}"/>`+ojo(-28,-206,-7,5)+ojo(28,-206,7,5)+
 [-52,0,52].map(x=>form(`M${x-8},-278H${x+8}L${x*.97+8},-120H${x*.97-8}Z`,...M,{dx:-3,dy:-3,sw:6})).join('')+
 parante(-1)+parante(1)+
 form('M-88,-290C-58,-322 58,-322 88,-290C92,-274 88,-262 84,-254C52,-268 -52,-268 -84,-254C-88,-262 -92,-274 -88,-290Z',...M)+T(-54,-298,-6,-314,40,-304,5,M[2])+L('M-46,-284q9,-7 17,0t17,0M22,-288q8,-6 15,0',3.6,M[1])+
 // el asiento abierto
 `<path d="M-88,-132C-50,-142 50,-142 88,-132L112,-84C60,-74 -60,-74 -112,-84Z" fill="#5A1420" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><path d="M-84,-126C-50,-134 50,-134 84,-126L88,-116C50,-124 -50,-124 -88,-116Z" fill="#2E070E"/>`+
 [-72,-48,-24,0,24,48,72].map((x,k)=>diente(x,-135+x*x/1500,22,k%2?25:17)).join('')+
 [-92,-70,70,92].map((x,k)=>diente(x,-82,20,k%3?-19:-24)).join('')+
 // borde de adelante, de una pieza
 form('M-118,-88C-60,-76 60,-76 118,-88C122,-78 120,-64 114,-56C60,-46 -60,-46 -114,-56C-120,-64 -122,-78 -118,-88Z',...M,{dx:-4,dy:-5})+T(-98,-76,-70,-71,-52,-70,4.6,M[2])+
 pata(96,-56,M,-1)+pata(96,-56,M,1)+
 // la lengua hace de almohadón
 piv(0,-104,'mo',form('M-48,-106C-30,-118 30,-118 48,-106C58,-78 54,-34 30,-20C12,-10 -12,-10 -30,-20C-54,-34 -58,-78 -48,-106Z','#E0607A','#99304A','#FFA3B2')+T(0,-100,4,-72,0,-42,5,'#99304A')+T(-34,-96,-38,-74,-32,-52,6,'#FFB4C0'))+
 papelK('いす',58,-254,34,56,6)};
// ---------- テーブル: puesta para uno. Abajo hay más ----------
art.TEBURU=()=>{const P=['#F6EEDA','#BCAC88',''],M=['#7F4D2C','#43230F','#C08355'],R='#C8372D',i='tb'+(++id);
 const ojos=[[-98,-58,15,-8],[-58,-34,10,6],[-22,-62,18,-4],[20,-36,12,8],[58,-64,15,-6],[100,-46,16,5]];
 const ojo=([x,y,r,g],k)=>at(x,y,1,`<ellipse rx="${r}" ry="${(r*.8).toFixed(1)}" fill="${k%3===1?'#FFD84D':AMA}"/><g class="pup"><ellipse cx="${k%2?-2:3}" rx="${(r*.25).toFixed(1)}" ry="${(r*.64).toFixed(1)}" fill="${O}"/></g><circle cx="${(-r*.35).toFixed(1)}" cy="${(-r*.3).toFixed(1)}" r="${(r*.15).toFixed(1)}" fill="#fff"/>`,g);
 const pata=m=>`<g transform="translate(${m*148} 0) scale(${m} 1)">`+form('M-14,-140H14L10,-30C24,-28 32,-14 30,0C30,4 26,5 22,5H-14C-20,5 -20,-2 -18,-8C-16,-16 -12,-22 -10,-30Z',...M,{dx:-4,dy:-4})+L('M6,4v-9M18,4v-9',3.8)+`</g>`;
 // la caída del mantel: ocho ondas iguales
 let on='M-176,-172H176L192,-104';const n=8,w=384/n;for(let k=0;k<n;k++){const x=192-k*w;on+=`C${x-4},-74 ${x-w+4},-74 ${x-w},-104`}on+='Z';
 const tapa='M-132,-236H132C140,-236 146,-233 150,-227L184,-180C190,-171 186,-164 176,-164H-176C-186,-164 -190,-171 -184,-180L-150,-227C-146,-233 -140,-236 -132,-236Z';
 const cub=(x,y,r,d)=>at(x,y,1,L(d,11)+L(d,4.8,'#E3E9EE'),r);
 return `<path d="M-146,-140H146V0C80,8 -80,8 -146,0Z" fill="${O}"/>`+ojos.map(ojo).join('')+pata(-1)+pata(1)+
 form(on,...P,{dx:-4,dy:-6})+
 `<clipPath id="${i}"><path d="${on}"/></clipPath><g clip-path="url(#${i})">`+[-3,-2,-1,0,1,2,3].map(k=>`<path d="M${k*48-11},-172H${k*48+11}L${k*52+12},-70H${k*52-12}Z" fill="${R}" opacity=".85"/>`).join('')+`<path d="M-200,-142H200V-124H-200Z" fill="${R}" opacity=".5"/></g><path d="${on}" fill="none" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>`+
 // la tabla, vista un poco desde arriba
 form(tapa,...P,{dx:-3,dy:-5})+
 `<clipPath id="${i}b"><path d="${tapa}"/></clipPath><g clip-path="url(#${i}b)">`+[-3,-2,-1,0,1,2,3].map(k=>`<path d="M${k*37-8},-240H${k*37+8}L${k*48+11},-160H${k*48-11}Z" fill="${R}" opacity=".85"/>`).join('')+`<path d="M-200,-212H200V-196H-200Z" fill="${R}" opacity=".5"/></g><path d="${tapa}" fill="none" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>`+
 // el plato, vacío
 `<ellipse cx="4" cy="-197" rx="70" ry="25" fill="${O}" opacity=".28"/><ellipse cx="0" cy="-204" rx="68" ry="25" fill="#FDFEFF" stroke="${O}" stroke-width="6.6"/><path d="M-62,-198C-44,-180 44,-180 62,-198C46,-188 -46,-188 -62,-198Z" fill="#A9B6C3"/><ellipse cx="0" cy="-206" rx="42" ry="14" fill="#DCE4EB" stroke="#93A1B0" stroke-width="3.6"/>`+T(-28,-209,-16,-216,2,-216,4,'#fff')+
 cub(-104,-202,8,'M2,22L-2,-8M-12,-26C-14,-8 8,-8 6,-26M-3,-26V-10')+cub(104,-202,-8,'M-2,22L2,-2M2,-2C12,-6 12,-22 4,-28Z')+
 papelK('テーブル',122,-128,27,72,5)};
Object.assign(VBT,{ISU:'-154 -344 308 360',TEBURU:'-212 -254 424 272'});
