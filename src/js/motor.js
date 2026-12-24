
// ================= Pantallas =================
const top_=$('top'),stage=$('stage'),foot=$('foot');let run=0; // run: cancela lo que quedó de la pantalla anterior
const color=(bg,fg)=>{document.documentElement.style.setProperty('--bg',bg);document.documentElement.style.setProperty('--fg',fg)};
const scr=(a='',b='',c='')=>{document.querySelectorAll('.pan,.hoja,.sheet').forEach(e=>e.remove());foot.className='';foot.style.gap='';stage.className='';top_.innerHTML=a;stage.innerHTML=b;foot.innerHTML=c;return ++run};
const btn=(h,t,f,c='go')=>{const b=document.createElement('button');b.className=c;b.textContent=t;b.onclick=f;h.append(b);return b};
const EAR='<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8a5 5 0 010 8M18.5 5a9 9 0 010 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
addEventListener('pointermove',look);addEventListener('pointerdown',look);
function look(v){document.querySelectorAll('.cr').forEach(s=>{const r=s.getBoundingClientRect(),x=v.clientX-r.x-r.width/2,y=v.clientY-r.y-r.height*.55,l=Math.hypot(x,y)||1,m=Math.min(1,l/80);s.style.setProperty('--px',(x/l*7*m).toFixed(1));s.style.setProperty('--py',(y/l*5*m).toFixed(1))})}

// Diálogo que se escribe solo, con vocecita
function talk(who,lines,el,pitch=150){return new Promise(res=>{const id=run;foot.innerHTML='<button class="box"><small></small><span></span></button>';const bx=foot.firstChild,sp=bx.children[1];bx.children[0].textContent=who;let i=-1,tm,full='';
  const end=()=>{clearInterval(tm);tm=0;sp.textContent=full;el?.classList.remove('talk');if(!bx.querySelector('.nx'))bx.insertAdjacentHTML('beforeend','<b class="nx" aria-hidden="true">▼</b>')};
  const next=()=>{if(id!==run)return;if(tm)return end();if(++i>=lines.length)return res();bx.querySelector('.nx')?.remove();full=lines[i];let n=0;el?.classList.add('talk');tm=setInterval(()=>{if(id!==run)return clearInterval(tm);sp.textContent=full.slice(0,++n);if(n%3===1&&/\p{L}/u.test(full[n-1]))son('habla',0,1,1+Math.random()*.4);if(n>=full.length)end()},26)};
  bx.onclick=next;next()})}

// 1. Portada: ojos en la oscuridad
function title(){color('#17130F','#FFF8E6');scr('','<button id="dark" aria-label="Empezar"><h1 class="po">Kanju</h1></button>','<p style="margin:0 0 10px">Toca la oscuridad</p>');
  const e=[[14,16,'#9CC744',.3,-9],[58,30,'#F2542D',.42,9],[24,49,'#58B7E8',.72,-7]];
  e.forEach(([x,y,c,l,t],i)=>$('dark').insertAdjacentHTML('afterbegin',`<svg class="cr" style="left:${x}%;top:${y}%" viewBox="-40 -40 80 80" aria-hidden="true">${eye(0,0,30,30,0,4,{lid:l,tilt:t,c,cut:-140})}</svg>`));
  $('dark').querySelectorAll('.bl').forEach((b,i)=>b.style.animationDelay=-i*1.6+'s');
  $('dark').onclick=()=>{jin(220,277,330);S.k&&(S.done||S.mx)?inicio():S.k?story():S.kana?choose():intro()}}

// 2. Fude, el pincel de cien años
async function intro(){color('#8F2A20','#FFF8E6');const id=scr('','<div id="act"><div id="kj"><div id="cre"></div></div></div>');btn(top_,'Saltar',()=>choose(),'link').style.marginLeft='auto';
  const c=$('cre');mount(c,'FU');$('kj').classList.add('pop');
  await talk('???',['Shhh. No grites. ¿Me ves?','Me ves. Qué emoción. Hace cien años que nadie me ve.'],$('act'));if(id!==run)return;
  await talk('Fude, un pincel viejo',['Soy Fude. Un pincel. Yo escribía los nombres de los yokai.','Un yokai existe mientras alguien escriba su nombre. Si nadie lo escribe... puf.','Y mírame: me quedan tres pelos. Con esto no escribo ni la lista del mercado.','Pero tú tienes dedos. Dedos preciosos. ¿Cómo te llamas?'],$('act'));if(id!==run)return;
  foot.innerHTML='<form style="display:grid;gap:12px"><input id="nm" maxlength="14" autocomplete="off" autocapitalize="words" placeholder="Tu nombre" aria-label="Tu nombre"></form>';
  const f=foot.firstChild,ok=btn(f,'Me llamo así',()=>{});ok.type='submit';const no=btn(f,'Prefiero no decirlo',()=>go('トモダチ',1),'link');no.type='button';
  f.onsubmit=e=>{e.preventDefault();const k=kana($('nm').value);S.nom=$('nm').value.trim();k?go(k):$('nm').focus()};
  async function go(k,sec){S.kana=k;$('act').insertAdjacentHTML('beforeend','<div class="stk po pop" id="ks" style="position:absolute;left:50%;bottom:-4%;margin-left:-45%;width:90%;font-size:26px"></div>');$('ks').textContent=k;$('kj').classList.add('hop');jin(523,659,784);speak(k);
    await talk('Fude',[sec?`Un misterio. Me encanta. Te anoto como «${k}»: «amigo», en japonés.`:`«${k}». Así se escribe y suena tu nombre aquí, más o menos.`,'Escucha, no hay mucho tiempo. De todos los yokai quedan tres. Y me queda tinta para uno.'],$('act'));if(id===run)choose()}}

// Nombre en español → katakana
function kana(s){s=s.toLowerCase().normalize('NFD').replace(/n\u0303/g,'ñ').replace(/[\u0300-\u036f]/g,'').replace(/ph/g,'f').replace(/th/g,'t').replace(/sh/g,'S').replace(/ch/g,'C').replace(/ll/g,'Y').replace(/qu(?=[ei])/g,'k').replace(/gu(?=[ei])/g,'G').replace(/g(?=[ei])/g,'j').replace(/G/g,'g').replace(/c(?=[ei])/g,'s').replace(/h/g,'').replace(/[cq]/g,'k').replace(/z/g,'s').replace(/v/g,'b').replace(/w/g,'u').replace(/\bx/g,'j').replace(/x/g,'ks').replace(/l/g,'r').replace(/m(?=[bp])/g,'n').replace(/([^aeiouní])\1/g,'$1').replace(/y(?![aeiou])/g,'i');
  const T={'':'アイウエオ',k:'カキクケコ',s:'サシスセソ',t:'タ,ティ,トゥ,テ,ト',n:'ナニヌネノ',j:'ハヒフヘホ',f:'ファ,フィ,フ,フェ,フォ',m:'マミムメモ',y:'ヤ,イ,ユ,イェ,ヨ',r:'ラリルレロ',g:'ガギグゲゴ',d:'ダ,ディ,ドゥ,デ,ド',b:'バビブベボ',p:'パピプペポ',C:'チャ,チ,チュ,チェ,チョ',S:'シャ,シ,シュ,シェ,ショ',ñ:'ニャ,ニ,ニュ,ニェ,ニョ',Y:'ジャ,ジ,ジュ,ジェ,ジョ'},L={k:'ク',s:'ス',t:'ト',n:'ン',j:'',f:'フ',m:'ム',r:'ル',g:'グ',d:'ド',b:'ブ',p:'プ',C:'チ',S:'シュ',ñ:'ニュ',Y:'ル',y:'イ'};
  let o='';for(let i=0;i<s.length;i++){const c=s[i],v='aiueo'.indexOf(c),row=x=>T[x].includes(',')?T[x].split(','):[...T[x]];if(v>=0)o+=row('')[v];else if(c in L){const w='aiueo'.indexOf(s[i+1]||'-');if(w>=0){o+=row(c)[w];i++}else o+=L[c]}else if(/[\s-]/.test(c)&&o)o+='・'}return o.replace(/・+$/,'')}

// 3. Elegir
function choose(){const K=Object.keys(KJ);let i=0;scr('<h2 style="margin:auto">¿A cuál salvas?</h2>',`<div id="car">${K.map(k=>`<section aria-label="${KJ[k].n}"><button class="c" aria-label="Tocar a ${KJ[k].n}"></button></section>`).join('')}</div>`,'<div class="nav"><button aria-label="Anterior">◀</button><h2 class="po"></h2><button aria-label="Siguiente">▶</button></div><p style="margin:0;min-height:48px"></p>');
  const car=$('car'),[pv,nx]=foot.querySelectorAll('.nav button'),go=btn(foot,'',()=>wake(K[i]));
  car.querySelectorAll('.c').forEach((c,j)=>{mount(c,KJ[K[j]].a);c.onclick=()=>{S.k=K[j];speak(K[j]);boing();c.classList.remove('hop');void c.offsetWidth;c.classList.add('hop','talk');setTimeout(()=>c.classList.remove('hop','talk'),1100)}});
  const upd=()=>{const d=KJ[K[i]];color(d.bg,d.fg);foot.querySelector('h2').textContent=d.n;foot.querySelector('p').innerHTML=`${d.m[0].toUpperCase()+d.m.slice(1)}. ${d.q}`;const li=K[i]==='木';go.textContent=li?`Salvar a ${d.n}`:'Su cuento llega pronto';go.disabled=!li;pv.disabled=!i;nx.disabled=i===2};
  car.onscroll=()=>{const n=Math.round(car.scrollLeft/car.clientWidth);if(n!==i&&KJ[K[n]]){i=n;upd();son('toca')}};
  const to=n=>car.children[n]?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',inline:'center',block:'nearest'});pv.onclick=()=>to(i-1);nx.onclick=()=>to(i+1);
  car.tabIndex=0;car.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();to(i+d)}};upd()}

// 4. Despertarlo escribiendo su nombre: cada trazo devuelve una parte
async function wake(k){S.k=k;S.form=1;S.aw=[];S.ld='';S.sf=0;const d=KJ[k];color(d.bg,d.fg);const id=scr('',scene());world(k);const a=$('act');a.classList.add('wow');
  await wait(500);if(id!==run)return;a.classList.replace('wow','w0');son('baja');
  await talk('Fude',[`¡Se está borrando! ¡Rápido, escribe ${k}!`,'Cuatro trazos. Sigue la línea roja. No hay presión. Sí, hay presión.'],null);if(id!==run)return;
  await write(k,3,n=>{a.classList.remove('w'+(n-1));if(n<4)a.classList.add('w'+n);$('kj').classList.remove('pop');void $('kj').offsetWidth;$('kj').classList.add('pop')},['Ya tiene línea.','¡Volvió el color! Bueno, el gris.','¡Está durmiendo! Uno más.','']);if(id!==run)return;
  jin(523,659,784,1047);fx('hap',900);hop();speak(k);pf(d.r);
  await talk(d.n,[d.hi],a,d.v);if(id!==run)return;pact()}
function write(k,help,cb,msg){return new Promise(res=>{const D=STROKES[k];let i=0,miss=0,pts=null;foot.innerHTML=`<svg id="pad" viewBox="0 0 109 109" role="img" aria-label="Espacio para escribir ${k}"></svg><p id="es" role="status"></p>`;const pad=$('pad');
  const mk=d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);return p},sample=(d,n=20)=>{const p=mk(d),L=p.getTotalLength();return Array.from({length:n},(_,j)=>{const q=p.getPointAtLength(L*j/(n-1));return[q.x,q.y]})};
  const paint=()=>{const g=help||miss>1;let h='';D.forEach((d,j)=>{if(j<i)h+=`<path d="${d}" stroke="#17130F" stroke-width="8"/>`;else if(g)h+=`<path d="${d}" stroke="#E4D6B4" stroke-width="8"/>`});if(i<D.length&&(g||miss)){if(g)h+=`<path class="guide" style="--l:${mk(D[i]).getTotalLength()}" d="${D[i]}" stroke-width="3.4"/>`;const[x,y]=sample(D[i],2)[0];h+=`<circle cx="${x}" cy="${y}" r="4.6" fill="#D43C2A"/>`}pad.innerHTML=h+'<path id="nk" d="" stroke="#17130F" stroke-width="8"/>'};
  const pos=v=>{const r=pad.getBoundingClientRect(),t=16*0;const w=pad.clientWidth,h=pad.clientHeight,z=Math.min(w,h)/109,ox=(w-109*z)/2,oy=(h-109*z)/2;return[(v.clientX-r.x-pad.clientLeft-ox)/z,(v.clientY-r.y-pad.clientTop-oy)/z]},dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const rs=(p,n=20)=>{const a=[0];for(let j=1;j<p.length;j++)a.push(a[j-1]+dist(p[j],p[j-1]));const L=a[a.length-1]||1;let q=1;return Array.from({length:n},(_,j)=>{const t=L*j/(n-1);while(q<p.length-1&&a[q]<t)q++;const u=(t-a[q-1])/((a[q]-a[q-1])||1);return[p[q-1][0]+(p[q][0]-p[q-1][0])*u,p[q-1][1]+(p[q][1]-p[q-1][1])*u]})};
  pad.onpointerdown=v=>{if(i>=D.length)return;v.preventDefault();try{pad.setPointerCapture(v.pointerId)}catch(x){}pts=[pos(v)]};
  pad.onpointermove=v=>{if(pts){pts.push(pos(v));$('nk').setAttribute('d','M'+pts.map(p=>p.map(z=>z.toFixed(1))).join('L'))}};pad.onpointercancel=()=>{pts=null;paint()};
  pad.onpointerup=()=>{if(!pts)return;const p=pts;pts=null;if(p.length<2)return paint();const a=rs(p),b=sample(D[i]),m=a.reduce((z,q,j)=>z+dist(q,b[j]),0)/20;
    if(m<14&&dist(a[0],b[0])<23&&dist(a[19],b[19])<25){i++;miss=0;paint();son(i%2?'trazo':'trazo2');boing();$('es').textContent=msg?.[i-1]||'';cb?.(i);if(i===D.length)setTimeout(res,700)}
    else{miss++;son('mal');$('es').textContent=dist(a[0],b[19])<18&&dist(a[19],b[0])<18?'Al revés: empieza en el punto rojo.':miss>1?'Sigue la línea roja, sin apuro.':'Casi. Empieza en el punto rojo.';paint()}};paint()})}

// 5. Pacto
async function pact(){const d=KJ[S.k];if(!S.kana)S.kana='トモダチ';Object.assign(S,{h:'arbol',hs:{},el:{},p:0,b:0,fb:0,mx:0,vi:[],done:0,w:[],u:{},ph:{},aw:[],form:1,pk:0,fr:1,ins:0,ld:'',sf:0,les:[],lt:0,lp:0});save();const id=scr('',`<div id="pact" class="po pop" style="--n:${[...S.kana].length}"><div class="n"></div><div class="t">と</div><div class="k">${S.k}</div><i>友</i></div>`);$('pact').querySelector('.n').textContent=S.kana;setTimeout(()=>son('sello'),850);
  await talk('Fude',['Listo, sellado. と significa «y». Tú y '+d.n+'. El sello dice «amigo».','Ahora te va a seguir a todos lados. Al baño también. No es negociable.','Pero ojo: cada yokai tiene su historia, y solo entiende japonés. Suerte.','Una última cosa, y te dejo.'],null);if(id!==run)return;if(S.nv===undefined)await nivel();if(id!==run)return;story()}

// ================= Mundo: aquí las palabras hacen cosas =================
const txt=w=>S.nv===2?escr(w,1):w;
const slip=(a,o)=>({a,kj:wk(a),...o}); // un papelito listo para pegar
const scene=()=>'<div class="rain" id="rain" hidden></div><div id="act"><div id="kj"><button id="cre" aria-label="Tu Kanju"></button></div><div id="wat" class="spr off"></div><div id="fish" class="spr off"></div><div id="cat" class="spr off"></div></div><div id="ame" class="spr" hidden></div><div id="vb"></div>';
const wk=w=>w===S.k||S.aw.includes(w);let N;
// Quién va al frente. Se intercambia de lugar con el starter: sw() traduce palabra ↔ puesto en escena.
const lead=()=>S.k,sw=w=>w;
const face=w=>w===S.k?me():{a:KIN[w][1],k:KIN[w][0],r:KIN[w][2]};
function world(){const l=lead();N={k:l==='みず'?'水':l,cat:'off',fish:0,ck:0,sz:1,zc:0,cz:1,fz:1,wat:0,wz:1,fp:'',kp:'',md:{}};dress(S.k);skins();$('rain').innerHTML=Array.from({length:26},(_,i)=>`<i style="left:${i*4}%;animation-delay:${-Math.random()}s"></i>`).join('');$('cre').onclick=()=>{speak(face(l).r);if(l==='ねこ')meow();hop();fx('talk',600);pf(face(l).r)};paintW()}
// Mientras una palabra no despierta, el personaje es la palabra misma. Al escribir su kanji gana cuerpo.
const body=(h,z,m)=>{const w=sw(z);if(w===S.k)mount(h,me().a,22,m);else if(wk(w))mount(h,KIN[w][1],(BRD[KIN[w][1]]||15)*1.3,m);else{h.innerHTML='<b class="wd po" lang="ja"></b>';const b=h.firstChild;b.textContent=txt(w);b.style.setProperty('--c',m&&m.a==='あかい'&&!m.no?WD[m.a][1]:WD[w][1]);b.style.setProperty('--n',txt(w).length);if(m){const s=document.createElement('i');s.innerHTML=`<svg viewBox="-48 -20 96 70" aria-hidden="true">${paper(m.a,m)}</svg>`;b.append(s)}}};
// Viste a quien está en un puesto con el papelito que tenga (N.md)
const dress=w=>{const m=N.md[w];if(w===S.k){const l=lead();mount($('cre'),face(l).a,l==='ねこ'?9:l==='さかな'?7:17,m).setAttribute('preserveAspectRatio','xMidYMax meet')}else if(sky(w))$('ame').dataset.w='';else body($({ねこ:'cat',さかな:'fish',みず:'wat'}[w]),w,m)};
const skins=()=>{body($('cat'),'ねこ');body($('fish'),'さかな');body($('wat'),'みず');body($('ame'),'あめ')};
const paintW=()=>{const c=$('cat');if(!c)return;c.className='spr '+N.cat+(N.zc?' zz':'');c.style.scale=N.cz;$('fish').className='spr '+(N.fish?N.fp:'off')+(N.ck?' ck1':'');$('fish').style.scale=N.fz;$('wat').className='spr'+(N.wat?'':' off');$('wat').style.scale=N.wz;$('kj').style.scale=N.sz*(N.kp==='cat'?.42:1);$('kj').style.translate=N.kp==='cat'?'-44% -30%':''};
const again=(e,c,t)=>{if(!e)return;e.classList.remove(c);void e.offsetWidth;e.classList.add(c);setTimeout(()=>e.classList.remove(c),t)};
const hop=()=>again($('cre'),'hop',1150),fx=(c,t)=>again($('kj'),c,t);
const pf=(t,x=46,y=98)=>{const p=document.createElement('b');p.className='pf po';p.textContent=t;p.style.cssText=`left:${x}%;bottom:${y}%;`;$('act')?.append(p);setTimeout(()=>p.remove(),1300)};
const cl=v=>Math.max(.4,Math.min(1.24,v));
const drop=k=>{for(let i=0;i<7;i++){const x=document.createElement('div');x.className='xc';x.style.cssText=`left:${-14+i*18}%;bottom:${i%2*10}%;animation-delay:${i*.09}s`;$('act').append(x);body(x,k,N.md[k]);setTimeout(()=>x.remove(),2500)}};
let SKY='あめ';
const rain=(t=2600,up)=>{const q=$('rain'),a=$('ame');if(a.dataset.w!==SKY+wk(SKY)){a.dataset.w=SKY+wk(SKY);body(a,SKY,N.md[SKY])}q.classList.toggle('red',N.md[SKY]?.a==='あかい'&&!N.md[SKY].no);q.classList.toggle('snow',SKY==='ゆき');q.hidden=false;q.classList.toggle('up',!!up);a.hidden=false;clearTimeout(N.rt);N.rt=setTimeout(()=>{q.hidden=true;a.hidden=true},t);for(let i=0;i<9;i++)son('plop',i*.13,.3+Math.random()*.4,1.1+Math.random()*.7)};
const FX={
 木(){hop();fx('hap',1100)},ある(){FX.grr()},いる(){hop();fx('hap',1500);jin(523,659)},cerca(){N.sz=1.9;boing();const n=N;setTimeout(()=>{n.sz=1;if(n===N)paintW()},2300)},火(){hop();fx('hap',1100)},水(){hop();fx('hap',1100)},
 grr(){again($('cre'),'buz',1300);fx('talk',1200);son('golpe');if(N.cat!=='off')again($('cat'),'wow',900)},
 ねこ(){sw('ねこ')==='ねこ'?meow():boing();if(N.cat==='off')N.cat='near';else drop('ねこ')},くる(){FX.cerca()},
 さかな(){if(N.fish)drop('さかな');N.fish=1;N.fp='';N.ck=0;son('baja')},
 みず(){if(N.wat)drop('みず');N.wat=1;N.wz=1;son('plop')},
 だめ(){FX.grr();if(N.cat==='head')N.cat='near';N.kp=''},
 あつい(){again($('cre'),'buz',1300);son('vapor');if(N.fish)N.ck=1;pf('じゅう',62,30);pf('じゅう',20,60)},
 おいしい(){if(N.fish){N.fish=0;N.ck=0}fx('hap',1900);hop();again($('cat'),'hop',1100);jin(659,784,988)},
 のむ(){if(N.cat==='off')N.cat='near';again($('cat'),'shk',1100);[0,.18,.36].forEach(d=>son('traga',d));if(N.k==='水'){N.sz=cl(N.sz-.2);fx('wow',1200)}},
 たべる(){if(N.cat==='off')N.cat='near';again($('cat'),'hop',1100);chomp();N.fish=0},
 ちいさい(){N.sz=.46;son('chico');fx('wow',1000)},おおきい(){N.sz=1.22;son('golpe');again($('cat'),'wow',1500)},
 ゆき(){SKY='ゆき';rain(3600);if(N.k==='水'){N.sz=cl(N.sz-.18);again($('cre'),'buz',1300);fx('wow',1500);pf('さむい')}else if(N.k==='火'){N.sz=cl(N.sz-.3);fx('wow',1500);pf('じゅう')}else fx('hap',1500)},
 あめ(){SKY='あめ';rain();if(N.k==='水'){N.sz=cl(N.sz+.32);fx('hap',2000)}else if(N.k==='火'){N.sz=cl(N.sz-.3);fx('wow',1500)}},
 のぼる(){N.cat='head';N.zc=0;boing()},zcat(){if(N.cat==='off')N.cat='near';N.zc=1;pf('ぐう',60,102)},
 ねる(){fx('zz',3000);if(N.cat!=='off')nap();pf('ぐう',62,80);son('ronca')},
 ゆれる(){again($('cre'),'shk',1100);again($('cat'),'shk',1100);son('tiembla')},
 おちる(){if(N.cat==='head')catFall();else{again($('cre'),'fallen',1500);fx('wow',1500);son('baja')}}};
const chomp=()=>[0,.17,.34,.5].forEach(d=>son(alt('muerde','muerde2'),d));
const nap=()=>{N.zc=1;const n=N;setTimeout(()=>{n.zc=0;if(n===N)paintW()},3200)};
const catFall=()=>{N.cat='fall';N.zc=0;const n=N;setTimeout(()=>{n.cat='near';if(n===N){paintW();boing()}},800);son('baja')};
const act=w=>{FX[w]?.();paintW()};
// Un sticker. Si la palabra ya despertó, el sticker es el yokai.
function chip(w,h,small){const b=document.createElement('button'),yo=wk(w);b.lang='ja';b.dataset.w=w;
  if(PA[w])return pap(b,w,h);const n=S.u[w]||0;b.className=(yo?'yo':'stk po')+(n>=6&&!yo?' holo':'')+(small?' sm':'')+(yo&&n>=7?' solo':'');
  if(yo){const a=w===S.k?me().a:KIN[w][1],i=document.createElement('i');mount(i,a,BRD[a]?BRD[a]*1.5:a[0]==='V'?26:24);b.append(i);const t=document.createElement('span');t.textContent=w===S.k?me().r:KIN[w][2];if(S.nv===2)b.classList.add('solo');if(S.nv===0&&n<8&&h){const z=document.createElement('small');z.lang='es';z.textContent=roma(t.textContent);t.append(z)}b.append(t);b.setAttribute('aria-label',(w===S.k?me().k:KIN[w][0]));return b}
  b.style.setProperty('--c',WD[w][1]);b.append(txt(w));ayuda(b,w,h,n);return b}
function ayuda(b,w,h,n){const t=[S.nv===0&&n<6?roma(w):'',n<3&&S.nv!==2?WD[w][0]:''].filter(Boolean).join(' · ');if(h&&t){const s=document.createElement('span');s.lang='es';s.textContent=t;b.append(s)}}
// Adjetivos y adverbios: tiras de papel, no criaturas. Al aprender su kanji, la tira lo lleva escrito.
function pap(b,w,h){const v=VS[w],kj=wk(w);b.className='pap po'+(ADV[w]?' adv':'');b.style.setProperty('--p',PA[w][1]);const t=document.createElement('b');t.textContent=kj||S.nv===2&&KIN[w]?(v?v.ka+(isNa(w)?'':'い'):KIN[w][3]):w;b.append(t);if(h){if(S.nv===2)0;else if(kj&&(S.u[w]||0)>=3){const s=document.createElement('span');s.textContent=w;b.append(s)}else ayuda(b,w,h,S.u[w]||0)}b.setAttribute('aria-label',w);return b}
// la palabra vuela y se pega
function throwAt(b,w){const r=b.getBoundingClientRect(),t=$('cre').getBoundingClientRect(),c=b.cloneNode(true);c.classList.add('fly');c.style.cssText+=`left:${r.x}px;top:${r.y}px;width:${r.width}px`;document.body.append(c);void c.offsetWidth;c.style.transform=`translate(${t.x+t.width/2-r.x-r.width/2}px,${t.y+t.height*.55-r.y-r.height/2}px) rotate(-9deg) scale(1.25)`;son('vuela');speak(w);setTimeout(()=>{act(w);pegar()},400);setTimeout(()=>c.remove(),1250)}

// 6. Historia
async function story(){TALE=1;const k=S.k,d=KJ[k];color(d.bg,d.fg);let id=scr('',`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:0 24px"><p style="margin:0">Parte 1</p><h1 class="po pop" style="margin:0;font-size:44px;line-height:1.15;font-weight:400">${d.tt}</h1></div>`,'<p style="margin:0">Mira qué pasa y escucha. Cada palabra nueva es un sticker, y los stickers hacen cosas.</p>');
  await new Promise(r=>btn(foot,'Que empiece',r));if(id!==run)return;const pk=ws=>new Promise(r=>openPack(ws,r)),fal=a=>a.some(w=>!S.w.includes(w)&&w!=='が');if(fal(['ある','いる']))await pk(['ある','いる','が']);if(id!==run)return;
  id=scr('<span id="cnt"></span>',scene());btn(top_,'Saltar al cuento',()=>saltar(),'link');world(k);const L=ST[k];
  for(let i=0;i<L.length;i++){$('cnt').innerHTML=`<span class="dots" role="img" aria-label="Paso ${i+1} de ${L.length}">${L.map((_,j)=>`<i class="${j<=i?'f':''}" style="width:14px;height:14px;border-radius:5px"></i>`).join('')}</span>`;if(L[i].get==='くる'&&fal(['くる','ねる'])){await pk(['くる','ねる']);if(id!==run)return}await(L[i].ask?ask(L[i],id):beat(L[i],id));if(id!==run)return;if(L[i].di){await talk(d.n,[L[i].di],$('act'),d.v);if(id!==run)return}}
  fin()}
function beat(b,id){return new Promise(res=>{const t=b.w.join('');foot.innerHTML=`<div id="line" class="po" lang="ja"></div><p id="es"></p><div class="row"><button class="ear" aria-label="Escuchar otra vez">${EAR}</button></div>`;
  b.w.forEach(w=>{const x=document.createElement('button');x.innerHTML='<i style="font-style:normal"></i><span lang="es"></span>';x.firstChild.textContent=G[w]&&w!=='ある'?w:txt(w);if(w===S.k){x.firstChild.className='mini';mount(x.firstChild,me().a,26)}x.lastChild.textContent=S.nv===2?'':(S.nv===0?rop(w===S.k?me().r:w)+' · ':'')+(WD[w]?.[0]||G[w]);if(w===b.get)x.className='new on';x.onclick=()=>{x.classList.add('on');speak(w)};$('line').append(x)});
  const row=foot.querySelector('.row');row.firstChild.onclick=()=>speak(t);const es=btn(row,'En español',()=>{$('es').textContent=b.es;foot.querySelectorAll('#line button').forEach(x=>x.classList.add('on'))},'link');es.style.color='inherit';
  const g=btn(row,'Seguir',res);g.style.flex='1';speak(t);
  setTimeout(()=>{if(id!==run)return;(b.do||['hi']).forEach((w,i)=>setTimeout(()=>id===run&&act(w),i*700));if(b.me)fx('talk',1200);if(!b.do)hop()},450);
  })}
function ask(b,id){return new Promise(res=>{(b.pre||[]).forEach(act);foot.innerHTML=`<h2></h2><div class="ops"></div><p id="es" role="status"></p>`;foot.firstChild.textContent=b.ask;const o=foot.querySelector('.ops');let lock=0;
  rnd([b.ok,...b.no]).forEach(w=>{const c=chip(w);o.append(c);c.onclick=()=>{if(lock)return;lock=1;const was={...N};throwAt(c,w);
    if(w===b.ok){$('es').textContent=`¡${w}! «${WD[w][0].replace(/[¡!]/g,'')}». Eso era.`;setTimeout(()=>{if(id===run){jin(659,880);res()}},2700)}
    else{$('es').textContent=`Eso es «${WD[w][0].replace(/[¡!]/g,'')}». Mira lo que hiciste.`;setTimeout(()=>{if(id!==run)return;const rt=N.rt;Object.assign(N,was,{rt});paintW();c.style.visibility='hidden';$('es').textContent='Prueba con otro.';lock=0},2900)}}})})}
async function fin(){S.done=1;ST[S.k].forEach(b=>b.get&&!S.w.includes(b.get)&&S.w.push(b.get));if(!S.w.includes(S.k))S.w.unshift(S.k);if(S.mx<1)S.mx=1;S.p=S.mx;S.b=S.fb=0;save();jin(523,659,784,1047);lector([0],()=>S.mx===1?carta(1):inicio(),{fin:1})}

// ================= Formas de los verbos =================
// st: raíz en kana · ka: raíz escrita · e: las diez terminaciones, en pares sí/no
const RU=['る','ない','た','なかった','たい','たくない','ます','ません','ました','ませんでした'];
const VS={たべる:{st:'たべ',ka:'食べ',tail:'べ',k:'食',e:RU,c:'#97261C'},ねる:{st:'ね',ka:'寝',tail:'',k:'寝',e:RU,c:'#4F479F'},のむ:{st:'の',ka:'飲',tail:'',k:'飲',c:'#1C5E66',e:['む','まない','んだ','まなかった','みたい','みたくない','みます','みません','みました','みませんでした']}};
Object.assign(VS,{いく:{st:'い',ka:'行',tail:'',k:'行',c:'#8A5520',e:['く','かない','った','かなかった','きたい','きたくない','きます','きません','きました','きませんでした']},つくる:{st:'つく',ka:'作',tail:'',k:'作',c:'#8F4E10',e:['る','らない','った','らなかった','りたい','りたくない','ります','りません','りました','りませんでした']},いる:{st:'い',ka:'い',tail:'',c:'#54458E',e:RU}});
const ROWS=['Ahora','Pasado','Deseo','Cortés','Cortés, pasado','Y sigue…'],filaOn=i=>i===5?!!S.te:i<S.fr;
// て + sticker. VF es la forma de la acción; AF, la de «いる» cuando va detrás
const TE=20,AX=['いる','ください'],AUXF={0:10,1:11,6:12,7:14,2:15,3:16,8:17,9:18},NEGF=[11,14,16,18],PASF=[15,16,17,18],CORF=[12,14,17,18];let AF=0;
const auxDe=T=>{const n=T.length,w=T[n-1],v=T[n-2];return n>1&&AX.includes(w)&&VERB.includes(v)&&flex(v)?w:''},base=T=>auxDe(T)?T.slice(0,-1):T;
const efe=()=>{const a=auxDe(FR);return!a?VF:VF!==TE?TE:a==='ください'?13:AUXF[AF]??10};
Object.assign(VS,{おおきい:{st:'おおき',ka:'大き',tail:'き',k:'大',c:'#7A2F90'},あかい:{st:'あか',ka:'赤',tail:'',k:'赤',c:'#A81E16'},ちいさい:{st:'ちいさ',ka:'小さ',tail:'さ',k:'小',c:'#3F6E24'},あつい:{st:'あつ',ka:'熱',tail:'',k:'熱',c:'#A83514'},おいしい:{st:'おいし',ka:'おいし',tail:'',c:'#8E2A60'}});
['おおきい','ちいさい','あかい','あつい','おいしい'].forEach(a=>VS[a].e=['い','くない','かった','くなかった',,,'いです','くないです','かったです','くなかったです']);
VS.さむい={st:'さむ',ka:'寒',tail:'',k:'寒',c:'#2F6384',e:VS.あつい.e};VS.みる={st:'み',ka:'見',tail:'',k:'見',c:'#2F4A86',e:RU};VS.とける={st:'とけ',ka:'とけ',tail:'',c:'#2C6480',e:RU};
['げんき','しずか','きれい'].forEach((a,i)=>VS[a]={st:a,ka:['元気','静か','きれい'][i],tail:['','か',''][i],k:['元気','静',''][i],c:['#8A5A08','#3F5590','#8A3A6E'][i],e:['だ','じゃない','だった','じゃなかった',,,'です','じゃないです','でした','じゃなかったです']});
VS.くる={st:'く',ka:'く',tail:'',c:'#2C5E56',e:RU};VS.ふる={st:'ふ',ka:'ふ',tail:'',c:'#1F5C8C',e:VS.つくる.e};VS.のぼる={st:'のぼ',ka:'のぼ',tail:'',c:'#6E441C',e:VS.つくる.e};
const sF=(w,f=0)=>w==='くる'?f?f===1||f===3?'こ':'き':'く':VS[w].st,kF=(w,f=0)=>w==='くる'?sF(w,f):VS[w].ka;const negOK=()=>S.h!=='arbol'||S.mx>=2;
const VERB=['たべる','のむ','ねる','いく','つくる','いる','くる','ふる','みる','とける','のぼる'],VERBK=VERB.filter(v=>VS[v].k);
// Adverbios: papelitos sin pegamento. とても se pega a una cualidad; los otros, a la acción. No cambian de forma.
// «subir» cambia de terminación desde la historia del agua; ゆれる y おちる, nunca
const nieva=()=>S.h==='agua'||S.h==='nieve'||!!S.hs.agua?.mx;
const ADV={とても:'muy',ゆっくり:'despacio',はやく:'rápido'};
let VF=0; // forma elegida para el verbo de la frase
const flex=w=>!!VS[w]&&negOK()&&(S.h!=='arbol'?AA.includes(w)||VERB.includes(w)||w==='ある':wk(w)||!VS[w].k&&(VERB.includes(w)||(S.u[w]||0)>=2)||w==='ちいさい'&&S.mx>=5)&&(w!=='のぼる'||nieva()),kana2=(w,f=VF)=>f===-1||f===0&&FR.indexOf(w)<FR.length-1&&FR.includes(w)?(isNa(w)?w+'な':w):flex(w)?sF(w,f)+VS[w].e[f]:w;
// Lo único que cambia de terminación es lo que cierra la frase
const pred=()=>{const w=FR[FR.length-1];return flex(w)?w:FR.find(x=>VERB.includes(x)&&flex(x))};
const nForm=()=>Object.keys(S.ph).filter(k=>k.split('|')[4]).length;
const rowReady=()=>S.mx>=NP&&VERBK.some(wk)&&S.fr<5&&nForm()>=S.fr*3;

// El yokai del verbo flota en la escena y muestra el gesto de la forma elegida
function vb(){const e=$('vb');if(!e)return;const v=FR.find(w=>VERBK.includes(w)&&wk(w)&&flex(w)),a=FR.find(w=>w==='ゆっくり'||w==='はやく'),fv=(f=>f===TE||f===10||f===15?0:NEGF.includes(f)?1:f>9?6:f)(efe()),q=v?VS[v].k+fv+(a||''):'';if(e.dataset.q===q)return;e.dataset.q=q;stage.classList.toggle('hasv',!!v);e.className=a?ADV[a]:'';if(v){mount(e,'V'+VS[v].k+fv,17,a&&slip(a));again(e,'pop',500)}else e.innerHTML=''}
function sheet(v){document.querySelector('.sheet')?.remove();const s=document.createElement('div');s.className='sheet';s.setAttribute('role','dialog');s.setAttribute('aria-label','Formas');s.style.setProperty('--v',VS[v].c);
  const cell=f=>VS[v].e[f]===undefined?'<span></span>':`<button data-f="${f}" lang="ja" aria-pressed="${f===(auxDe(FR)&&v==='いる'?AF:VF)}">${kF(v,f)}<b>${VS[v].e[f]}</b></button>`;
  const ax=auxDe(FR)&&v==='いる',cual=()=>ax?AF:VF;
  s.innerHTML=`<div class="gr${v==='おいしい'?' lg':''}"><i></i><strong>Sí</strong><strong>No</strong>${ROWS.map((r,i)=>i===5?filaOn(5)&&!ax&&VS[v].e[TE]?`<span>${r}</span>${cell(TE).replace('<button','<button class="an"')}`:'':VS[v].e[i*2]===undefined||ax&&i===2?'':filaOn(i)?`<span>${r}</span>${cell(i*2)}${cell(i*2+1)}`:i===S.fr&&!ax?`<span>?</span><em>Se gana usando formas</em>`:'').join('')}</div><p role="status"></p>`;
  const tell=()=>s.querySelector('p').textContent=ax?es({v:FR[FR.length-2],s:S.k,f:AUXF[AF],solo:1}):VF===TE?`Falta algo detrás: pega «いる»${S.w.includes('ください')?' o «ください»':''}`:es({v,s:S.k,f:VF,solo:1});tell();
  s.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ax?AF=+b.dataset.f:VF=+b.dataset.f;s.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));tell();line();speak(kana2(v,cual()));boing()});
  btn(s,'Listo',()=>s.remove());$('app').append(s)}
function gotRow(){const n=ROWS[S.fr],i=S.fr*2;S.fr++;save();const vs=VERBK.filter(wk),l=layer('<div style="min-height:86vh;display:flex;flex-direction:column;justify-content:center;gap:18px;text-align:center"><h2></h2><div class="two"></div><p style="margin:0"></p></div>'),b=l.firstChild.firstChild,v=vs.find(w=>VS[w].e[i])||'たべる';
  b.children[0].textContent=`Fila nueva: ${n}`;[i,i+1].forEach(f=>{const d=document.createElement('div');d.innerHTML='<div class="im"></div><b class="big2" lang="ja"></b><span></span>';b.children[1].append(d);mount(d.firstChild,'V'+VS[v].k+f);d.children[1].innerHTML=`${VS[v].ka}<i>${VS[v].e[f]}</i>`;d.children[2].textContent=es({v,s:S.k,f,solo:1})});
  b.children[2].textContent=i===4?'Ojo con esta: quien desea va con «は».':'Sirve para todas tus palabras con cuerpo.';jin(523,659,784,1047);btn(b,'A mi pared',()=>{l.remove();ui()})}
// ================= Escena de la pared: solo aparece quien la frase nombra =================
const PL=['いえ','にわ','でんしゃ','はやし','もり','やま'],isPl=w=>PL.includes(w);
// La nieve es clima, salvo en su propia historia: ahí solo es clima cuando cae
const sky=(w,v)=>w==='あめ'||w==='ゆき'&&(S.k!=='ゆき'||v==='ふる');
const CIEL=['ひ','つき'];// viven arriba
const front=()=>S.ld&&S.aw.includes(S.ld)?S.ld:S.k;
const BRD={AME:14,IE:16,NIWA:18,DEN:18,Y2:18,Y3:20,YAMA:17,HI2:17,TSUKI:17,AKARI:18};
const wallScene=()=>'<div class="rain" id="rain" hidden></div><div id="sc"></div><div id="vb"></div>';
let CA={},C0={};// personajes en escena: palabra → {x,h,b,w}; C0: papeles
const ael=w=>CA[w]?.e,ain=w=>CA[w]?.e.firstChild;
const dib=w=>wk(w);const ratio=w=>{const v=(VB[dib(w)?face(w).a:'']||(dib(w)?VB.FU:'0 0 100 62')).split(' ');return v[2]/v[3]};
const mz=m=>!m||m.no?1:m.a==='おおきい'?(m.m?1.75:1.42):m.a==='ちいさい'?(m.m?.34:.54):1;
// Dónde va cada quien: x (centro, % del ancho), b (piso, % del alto), h (alto, %)
function plan(c0){const c={...c0};if(!c.p&&!isPl(c.d)){const w=[c.a_,c.de].find(isPl);if(w)c.d?c.p=w:c.d=w}if(c.q&&!c.o)c.o=c.q;else if(c.q&&!c.d)c.d=c.q;if(cosa(c.p)){if(!c.o)c.o=c.p;c.p=''}const o={},v=c.v,sk=w=>sky(w,c.act),kk=c.act==='ふる'&&sk(c.s)&&!c.d&&c.s!==S.k,tr=c.p==='でんしゃ'&&['いく','くる'].includes(c.act),pl=tr?c.d:(isPl(c.d)?c.d:c.p),x=[c.s,c.o,isPl(c.d)?'':c.d,kk?S.k:''].filter(Boolean),gr=x.filter(w=>!sk(w)&&!isPl(w));
  x.filter(sk).forEach((w,i)=>o[w]={x:x.length>1||v?(v?34:50):50,b:v&&!gr.length?22:w===S.k?40:58,h:gr.length?38:56,z:4});
  if(isPl(c.s))o[c.s]={x:v?42:50,b:2,h:v?66:84,z:1};
  if(tr){o['でんしゃ']={x:pl?34:46,b:0,h:44,z:1,mw:pl?62:84};if(pl)o[pl]={x:80,b:12,h:60,z:0,mw:44};gr.forEach((w,i)=>o[w]={x:(pl?22:33)+i*22,b:26,h:38,z:2})}
  else if(pl){if(c.act==='ふる'&&sk(c.s))o[c.s]={x:30,b:50,h:44,z:4};o[pl]={x:69,b:9,h:v?74:80,z:0,mw:62};gr.forEach((w,i)=>o[w]=i?{x:w===c.d?69:50,b:0,h:30,z:3}:{x:gr.length>1?21:26,b:0,h:gr.length>1?50:56,z:2})}
  else if(gr.length===1&&!isPl(c.s))o[gr[0]]={x:v?36:50,b:2,h:v?70:x.some(sk)?62:78,z:2};
  else if(isPl(c.s)&&gr.length){o[c.s]={x:66,b:2,h:v?62:78,z:1};gr.forEach(w=>o[w]={x:21,b:0,h:40,z:3})}
  else gr.forEach((w,i)=>o[w]=i?{x:v?68:75,b:1,h:v?34:42,z:3}:{x:v?28:32,b:2,h:v?64:74,z:2});
  if(!c.o||!CIEL.includes(c.s))CIEL.forEach(w=>{if(o[w]&&x.length>1)Object.assign(o[w],{b:44,h:46,x:Math.max(o[w].x,72)})});else if(CIEL.includes(c.s))Object.assign(o[c.s],{b:40,h:50});if(CIEL.includes(c.s)&&CIEL.includes(c.o)){Object.assign(o[c.s],{b:2,h:54});Object.assign(o[c.o],{x:74,b:44,h:46})}
  return o}
function put1(w,p,md){const a=CA[w],W=stage.clientWidth,H=stage.clientHeight,r=ratio(w),z=mz(md);const st=dib(w)&&!VB[face(w).a],k=!dib(w)?.56:st?1.27:1;let h=Math.min(p.h*z*k,st?124:102)/100*H,mw=(p.mw||(isPl(w)?86:70))/100*W*Math.max(1,z*.85)*(st?1.2:dib(w)?1:.8),wd=h*r;if(wd>mw){wd=mw;h=wd/r}if(wd>W*(st?1.15:.97)){wd=W*(st?1.15:.97);h=wd/r}
  let x=p.x/100*W;if(!p.out)x=Math.max(wd*(st?.4:.5)+3,Math.min(W-wd*(st?.4:.5)-3,x));Object.assign(a,p);a.px=x;a.ph=h;a.pw=wd;Object.assign(a.e.style,{width:wd+'px',height:h+'px',transform:`translate(${x-wd/2}px,${-p.b/100*H}px)`,zIndex:p.z})}
const skin=(w,m)=>{const a=CA[w],q=(dib(w)?face(w).a+wk(w):w)+(m?[m.a,m.no,m.pol,m.g,m.kj]:'');a.m=m;if(a.q===q)return;a.q=q;const h=a.e.firstChild;
  if(dib(w)){const f=face(w);mount(h,f.a,BRD[f.a]||17,m).setAttribute('preserveAspectRatio','xMidYMax meet')}else{h.innerHTML='<b class="wd po" lang="ja"></b>';const b=h.firstChild;b.textContent=txt(w);b.style.setProperty('--c',m&&m.a==='あかい'&&!m.no?WD[m.a][1]:WD[w][1]);b.style.setProperty('--n',txt(w).length);if(m){const s=document.createElement('i');s.innerHTML=`<svg viewBox="-48 -20 96 70" aria-hidden="true">${paper(m.a,m)}</svg>`;b.append(s)}}
  h.classList.toggle('gk',!!m&&!m.no&&m.a==='げんき');h.classList.toggle('sz',!!m&&!m.no&&m.a==='しずか')};
// Reparte los papeles: entra quien hace falta, se va quien ya no
function cast(c,md={}){C0=c;const p=plan(c),sc=$('sc');if(!sc)return;Object.keys(CA).forEach(w=>{if(!p[w]){const e=CA[w].e;delete CA[w];e.classList.add('bye');setTimeout(()=>e.remove(),260)}});
  Object.keys(p).forEach(w=>{let nw=0;if(!CA[w]){const e=document.createElement('button');e.className='ac';e.dataset.w=w;e.setAttribute('aria-label',w);e.innerHTML='<div class="in"></div>';e.onclick=()=>{speak(face0(w));w==='ねこ'?meow():boing();fxa(w,'hop',1150);fxa(w,'talk',600);say2(w,face0(w))};sc.append(e);CA[w]={e};nw=1}
    const m=md[w]&&slip(md[w].a,{...md[w],g:md[w].m?1.35:1});skin(w,m);if(nw){CA[w].e.style.transition='none';put1(w,p[w],m);void CA[w].e.offsetWidth;CA[w].e.style.transition='';fxa(w,'pop',500)}else put1(w,p[w],m)});
  const f=Object.keys(p).find(w=>sky(w,c.act));const lu=c.llueve||f&&c.act&&!c.pre&&c.act!=='ふる';$('rain').hidden=!lu;if(document.querySelector('.pan')===null){const q=c.llueve?'#7FB2C9':KJ[S.k].bg;if(document.documentElement.style.getPropertyValue('--bg')!==q)color(q,'#17130F')}if(f){$('rain').classList.toggle('snow',f==='ゆき');$('rain').classList.toggle('red',md[f]?.a==='あかい'&&!md[f].no)}stage.classList.toggle('tr',c.p==='でんしゃ'&&['いく','くる'].includes(c.act)&&!!c.v);stage.classList.toggle('pl',(Object.keys(p).some(w=>isPl(w)&&w!==c.s)||CIEL.includes(c.o))&&c.act&&!!c.v)}
const face0=w=>wk(w)?face(w).r:w;
const fxa=(w,c,t)=>again(ain(w),c,t);
const say2=(w,t)=>{const a=CA[w];if(!a)return;const p=document.createElement('b');p.className='pf po';p.textContent=t;const W=stage.clientWidth,H=stage.clientHeight;p.style.cssText=`left:${Math.max(4,Math.min(W-t.length*32-6,a.px-t.length*15))}px;bottom:${Math.min(H*.78,a.b/100*H+a.ph*.86)}px;z-index:8`;stage.append(p);setTimeout(()=>p.remove(),1300)};
const go2=(w,q,ms)=>{const a=CA[w];if(!a)return;if(ms)a.e.style.transitionDuration=ms+'ms';put1(w,{x:a.x,b:a.b,h:a.h,z:a.z,mw:a.mw,...q},a.m);if(ms)setTimeout(()=>a.e.style.transitionDuration='',ms+60)};
const jump0=(w,q)=>{const a=CA[w];if(!a)return;a.e.style.transition='none';put1(w,{x:a.x,b:a.b,h:a.h,z:a.z,mw:a.mw,...q},a.m);void a.e.offsetWidth;a.e.style.transition=''};
const walk=(w,t)=>{const h=ain(w);if(!h)return;pasos(Math.round(t/190),.19);h.classList.add('wlk');setTimeout(()=>h.classList.remove('wlk'),t)};
let RO;const relay=()=>{if($('sc'))Object.keys(CA).forEach(w=>{const a=CA[w];put1(w,{x:a.x,b:a.b,h:a.h,z:a.z,mw:a.mw},a.m)})};
function mundo(){CA={};C0={};$('sc').innerHTML='';if(!RO&&window.ResizeObserver){RO=new ResizeObserver(relay);RO.observe(stage)}$('rain').innerHTML=Array.from({length:26},(_,i)=>`<i style="left:${i*4}%;animation-delay:${-Math.random()}s"></i>`).join('');cast({s:front()})}
// Mientras armas la frase, entran a escena los que vas pegando
function preview(){const c={},md={},xs=[];FR.forEach((w,i)=>{if(AA.includes(w)&&isN(FR[i+1]))md[FR[i+1]]={a:w,...(FR[i-1]==='とても'?{m:1}:{})};if(!isN(w)||FR[i+1]==='の'||esHora(w))return;const p=FR[i+1],r={が:'s',は:'s',も:'s',を:'o',に:'d',へ:'d',で:'p',と:'q',から:'de',まで:'a_'}[p];if(r&&!c[r])c[r]=w;else xs.push(w)});
  if(!Object.keys(c).length&&!xs.length&&!FR.length)return;
  xs.forEach(w=>{for(const r of isPl(w)?['d','p','s']:['s','o','d'])if(!c[r]){c[r]=w;break}});c.act=FR.find(w=>VV.includes(w));c.v=!!FR.find(w=>VERB.includes(w)&&wk(w)&&flex(w)&&VS[w].k);
  if((VF===4||VF===5)&&c.s&&!c.o&&FR.includes('は')&&FR.includes('が')){c.o=FR[FR.indexOf('が')-1];c.s=FR[FR.indexOf('は')-1]}
  if(!c.s&&!c.o&&!c.d&&!c.p)c.s=front();else if(!c.s&&!c.o&&!(c.d&&c.p)&&FR.filter(isN).length===1&&!FR.some(isP)){c.s=c.d||c.p;c.d=c.p=''}c.pre=1;cast(c,md)}
// ---- el papelito que vuela y el que se despega ----
const papel=(a,o)=>`<svg viewBox="-48 -20 96 74" aria-hidden="true">${paper(a,slip(a,o))}</svg>`,head=w=>{const a=CA[w],H=stage.clientHeight;return a?[a.px,H-a.b/100*H-a.ph*.74]:[stage.clientWidth/2,H/2]};
function fly(w,a,o){const p=document.createElement('div');p.className='fly2';p.innerHTML=papel(a,o);stage.append(p);const [x,y]=head(w);p.animate([{left:'50%',top:'104%',scale:1.5,rotate:'-20deg'},{left:x+'px',top:y+'px',scale:1,rotate:'6deg'}],{duration:520,easing:'cubic-bezier(.3,.9,.4,1)',fill:'forwards'});setTimeout(()=>p.remove(),540)}
function peel(w,a,o){const p=document.createElement('div'),[x,y]=head(w);p.className='fly2 off';p.innerHTML=papel(a,o);p.style.left=x+'px';p.style.top=y+'px';stage.append(p);setTimeout(()=>p.remove(),950)}
const stars=w=>{const a=CA[w];if(!a)return;const H=stage.clientHeight;for(let i=0;i<7;i++){const s=document.createElement('i');s.className='st';s.style.cssText=`left:${a.px}px;bottom:${a.b/100*H+a.ph/2}px;--x:${Math.cos(i*.9)*a.pw*.8}px;--y:${Math.sin(i*.9)*a.ph*.7}px`;s.innerHTML='<svg viewBox="-20 -20 40 40"><path d="M0,-16Q2,-2 16,0Q2,2 0,16Q-2,2 -16,0Q-2,-2 0,-16Z" fill="#FFE27A" stroke="#17130F" stroke-width="4"/></svg>';stage.append(s);setTimeout(()=>s.remove(),900)}};
const FXA={おおきい:w=>{son('golpe');fxa(w,'wow',1200)},ちいさい:w=>{son('chico');fxa(w,'wow',1000)},あかい:w=>{jin(392,494,587);fxa(w,'pop',500)},あつい:w=>{son('vapor');fxa(w,'buz',1300);say2(w,'じゅう')},おいしい:w=>{jin(659,784,988);fxa(w,'hop',1100);say2(w,'じゅる')},
 げんき:w=>{jin(523,659,784,1047);say2(w,'わーい');fxa(w,'hap',1500)},しずか:w=>{say2(w,'しーん')},さむい:w=>{son('tiembla');fxa(w,'shk',1100);say2(w,'ぶるぶる')},きれい:w=>{jin(784,988,1319);stars(w);fxa(w,'hap',1500)}};
let PT=0;
const ALI={mueve:'いく',vuelve:'くる',come:'たべる'};
function perform({v,s,o,d,p,q:co,de,a_,f=0,a,md={}}){const vv=v,af=TAB[v]?.efecto;if(f>9)f=NEGF.includes(f)?1:0;v=ALI[af]||v;if(!d&&isPl(a_))d=a_;if(isPl(o)&&af==='mueve'){p=o;o=''}const tk=++PT,c={s,o,d,p,q:co,de,a_:d===a_?'':a_,act:v,llueve:v==='ふる'&&!(f%2)&&f!==4&&sky(s,v),v:VERB.includes(v)&&wk(v)&&flex(v)&&!!VS[v].k},lt=(g,t)=>setTimeout(()=>{if(tk===PT&&$('sc'))g()},t);cast(c,md);
  const slow=a==='ゆっくり',quick=a==='はやく',no=f%2,past=[2,3,8,9].includes(f),K=slow?1.8:quick?.5:1;stage.classList.toggle('slow',slow);stage.classList.toggle('quick',quick);if(slow||quick){lt(()=>stage.classList.remove('slow','quick'),3400);if(!flex(v))say2(s,a)}else stage.classList.remove('slow','quick');
  if(AA.includes(v)){const op={m:a==='とても'?1:0,no,pol:f>5};fly(s,v,op);son('vuela');
    lt(()=>{cast(c,{...md,[s]:{a:v,...op}});pegar();if(no){fxa(s,'shk',1100);son('mal',.1,.7)}else(FXA[v]||(w=>{jin(523,659);fxa(w,'hop',1100)}))(s);if(f>5)jin(523,659)},520);
    if(past)lt(()=>{peel(s,v,op);cast(c,(({[s]:_,...r})=>r)(md));son('despega')},1750);return}
  const pl=isPl(d)?d:p,D=CA[d],eat=v==='のむ'||v==='たべる';
  if(f===4||f===5||no){const des=f===4;lt(()=>{fxa(s,des?'hop':'shk',1100);fxa(s,des?'wow':'talk',1400);if(o)fxa(o,des?'wow':'hop',1100);if(des&&pl)fxa(pl,'hop',1100);say2(s,des?'…':TAB[vv]?kana2(vv,f):v==='くる'||v==='ふる'?kana2(v,f):VS[v].e[f]);des?jin(440,554):son('mal',0,.7)},300);return}
  if(f>5)lt(()=>jin(523,659),1300);
  lt(()=>{const A=CA[s];if(!A)return;
   if(v==='くる'||v==='いく'){const tr=p==='でんしゃ',T=Math.round(1000*K),end=D&&isPl(d)?{x:tr?64:54}:{};if(tr){son('campana');for(let i=0;i<6;i++)son('tren',.1+i*.16,i%2?.6:.9)}
     if(v==='くる'){[s,...(tr?[p]:[])].forEach(w=>{const q=CA[w];if(!q)return;const x=q.x,b=q.b;jump0(w,{x:-60,out:1});if(!tr)walk(w,T);go2(w,{x:D&&isPl(d)?Math.max(x,tr?x:44):x,b,out:0},T)});lt(()=>{s==='ねこ'?meow():boing();fxa(s,'hop',1100)},T)}
     else if(D&&isPl(d)){if(tr){go2(p,{x:44},T);go2(s,{x:33},T);lt(()=>{go2(s,{x:64,b:1,h:30,z:3},500);boing()},T)}else{walk(s,T);go2(s,{x:47,b:1,h:A.h*.62,z:3},T)}lt(()=>{fxa(d,'hop',600);fxa(s,'hap',900);boing()},T+(tr?450:0))}
     else{const g=[s,...(tr?[p]:[])];if(!tr)walk(s,T);g.forEach(w=>go2(w,{x:160,out:1},T));lt(()=>g.forEach(w=>jump0(w,{x:-60,out:1})),T+500);lt(()=>{const q=plan(c);g.forEach(w=>q[w]&&go2(w,{...q[w],out:0},700))},T+650)}}
   if(co&&CA[co])lt(()=>fxa(co,'hap',1500),500);
   if(TAB[vv])efecto(vv,af,s,o||co||(d&&!isPl(d)?d:''),D&&isPl(d)?d:p);if(TAB[vv]&&!ALI[af])return;
   if(v==='ある'){fxa(s,'pop',500);if(s===S.k&&!md[s]){say2(s,'！');fxa(s,'buz',1300);son('golpe')}else{ain(s).classList.add('zz');son('toca');say2(s,'…');lt(()=>ain(s)?.classList.remove('zz'),3400)}if(D)lt(()=>fxa(d,'hop',600),300)}
   if(v==='とける'){son('vapor',0,.5);[0,.4,.8].forEach(t=>son('plop',.3+t,.5));say2(s,'とろ…');fxa(s,'wow',1500);go2(s,{h:A.h*.58},1100)}
   if(v==='みる'){fxa(s,'hop',900);say2(s,'じー');if(CA[o])lt(()=>{fxa(o,'pop',500);stars(o);fxa(s,'hap',1300);jin(659,880)},700)}
   if(v==='ふる'){if(sky(s,v)){for(let i=0;i<10;i++)son('plop',i*.15,.3+Math.random()*.4,1.1+Math.random()*.7);fxa(s,'hop',1100);if(CA[S.k]){if(S.k==='火'){fxa(S.k,'wow',1500);say2(S.k,'じゅう');son('vapor',.3);lt(()=>go2(S.k,{h:CA[S.k].h*.6},900),500)}else fxa(S.k,'hap',2200)}if(D)lt(()=>fxa(d,'hop',900),700)}else{ael(s).style.opacity=0;const W=stage.clientWidth,H=stage.clientHeight;for(let i=0;i<8;i++){const x=document.createElement('div');x.className='cae';x.style.cssText=`left:${(i*37)%78}%;animation-delay:${i*.16}s`;stage.append(x);wk(s)?mount(x,face(s).a,14):x.innerHTML=cartel(s);setTimeout(()=>x.remove(),3200);son('golpe',.7+i*.16,.4,1.2)}s==='ねこ'&&meow();lt(()=>{const e=ael(s);if(e)e.style.opacity=''},2700)}}
   if(v==='いる'){fxa(s,'pop',500);say2(s,'いる');fxa(s,'hap',1200);if(D)lt(()=>fxa(d,'hop',600),300);jin(523,659)}
   if(v==='つくる'){const q=CA[o];if(q)q.e.style.opacity=0;[0,.35,.7].forEach(t=>son('martillo',t));again($('vb'),'maz',1100);fxa(s,'hop',1100);lt(()=>{const w=o||s;if(q)q.e.style.opacity='';fxa(w,'pop',500);stars(w);jin(659,784,988);fxa(s,'hap',1200)},1150)}
   if(v==='ねる'){say2(s,'ぐう');son('ronca');ain(s).classList.add('zz');lt(()=>ain(s)?.classList.remove('zz'),3400)}
   if(v==='ゆれる'){fxa(s,'shk',1100);son('tiembla');if(isPl(s))again(stage,'buz',900)}
   if(v==='おちる'){son('baja');son('golpe',.62,.5);const x=D?D.x:A.x;if(sky(s,v)){fxa(s,'hop',1100)}else{jump0(s,{x,b:120,z:5});go2(s,{x,b:D?Math.min(60,D.b+D.ph/stage.clientHeight*(wk(d)&&!VB[face(d).a]?50:70)):A.b},620);lt(()=>{fxa(s,'fallen',1200);fxa(s,'wow',1200);boing()},600)}if(D)lt(()=>{fxa(d,'buz',900);fxa(d,'wow',1300)},620)}
   if(v==='のぼる'){boing();if(CIEL.includes(s)&&!D){const b=A.b;jump0(s,{b:-24,h:A.h*.5});const h1=A.h*2;son('sube');go2(s,{b:Math.max(b,22),h:h1},1300);lt(()=>{stars(s);fxa(s,'hap',1500);jin(523,659,784)},1300)}else if(D&&!sky(s,v)){const H=stage.clientHeight;go2(s,{x:D.x,b:Math.min(66,D.b+D.ph/H*(wk(d)&&!VB[face(d).a]?60:82)),h:Math.min(A.h*.6,38),z:5},650);lt(()=>{fxa(d,'wow',1500);fxa(s,'hap',1200)},650)}else{fxa(s,'jump',1700);son('sube')}}
   if(eat){v==='のむ'?[0,.18,.36].forEach(q=>son('traga',q)):chomp();fxa(s,'hop',1100);fxa(s,'talk',1200);const q=CA[o];if(q&&!sky(o)){if(q.x>A.x+16)go2(s,{x:A.x+7},400);lt(()=>{if(o==='さかな'||o==='ごはん'||(v==='のむ'&&o==='みず')||(o===S.k&&o==='水')){fxa(o,'gulp',5000);jin(659,784)}else{fxa(o,'eaten',2000);lt(()=>{o==='ねこ'?meow():boing();fxa(s,'wow',900)},1200)}if((s==='火')&&(o==='みず')){say2(s,'じゅう');fxa(s,'wow',1500)}else fxa(s,'hap',1700)},650*Math.min(K,1.2))}else lt(()=>{if(q){$('rain').hidden=true}fxa(s,'hap',1500)},700)}
  },300)}
// Lo que hace cada verbo de la tabla: un gesto, un sonido y quién lo recibe
function efecto(v,ef,s,o,l){const lt=(g,t)=>setTimeout(()=>{if($('sc'))g()},t),B={abre:['ガチャ',()=>jin(523,784)],cierra:['ぱたん',()=>son('golpe',0,.6)],habla:['ぺらぺら',()=>jin(587,659,587)],oye:['ん？',()=>jin(784,698)],escribe:['かきかき',()=>son('rasga',0,.5)],lee:['ふむふむ',()=>jin(494,587)],compra:['ちゃりん',()=>jin(1175,1568)],da:['どうぞ',()=>jin(659,880)],recibe:['やった',()=>jin(784,1047)],pone:['とん',()=>son('toca')],toma:['ぱっ',()=>son('vuela')],lava:['ごしごし',()=>son('plop',0,.6)],espera:['…',()=>son('toca',0,.4)],ríe:['あはは',()=>jin(784,988,784)],llora:['えーん',()=>son('baja',0,.5)],canta:['らら',()=>jin(523,659,784,1047)],juega:['わーい',()=>jin(659,784,988)],prende:['ぱっ',()=>{jin(784,1175);again(stage,'claro',900)}],apaga:['ふっ',()=>{son('baja',0,.4);again(stage,'osc',1300)}],ladra:['わんわん',()=>{son('chico');son('chico',.25)}],empieza:['はい！',()=>jin(523,659,784)],para:['ぴたっ',()=>son('golpe',0,.6)],descansa:['ふう',()=>son('ronca',0,.4)],foto:['パシャ',()=>{jin(1568);again(stage,'claro',900)}],trabaja:['よいしょ',()=>son('martillo')]}[ef];
  if(ALI[ef])return;fxa(s,ef==='llora'?'shk':'hop',1100);say2(s,B?B[0]:kana2(v,0));B?B[1]():jin(523,659);lt(()=>{fxa(s,ef==='llora'?'wow':'hap',1300);if(o&&CA[o]){fxa(o,'pop',500);if(['da','recibe','compra','abre','hace','escribe'].includes(ef))stars(o)}if(l&&CA[l])fxa(l,'hop',600)},650)}
// ================= ¿Notaste algo? Reglas que salen de tus propias frases =================
const NA=['げんき','しずか','きれい'],isNa=w=>NA.includes(w);
// una frase como se escribe: el final lleva su terminación; un adjetivo な delante de alguien lleva な
const jpw=(w,i,T,f=0)=>{const la=i===T.length-1,y=PA[w]&&S.aw.includes(w);if(w===S.k)return[me().k,''];if(VS[w]){const kj=S.aw.includes(w)||!VS[w].k&&!isNa(w),q=kj?kF(w,la&&flex(w)?f:0):sF(w,la&&flex(w)?f:0);return la?[q,flex(w)?VS[w].e[f]||'':w.slice(VS[w].st.length)]:[q,isNa(w)?'な':VS[w].e[0]]}return[S.aw.includes(w)?(y?KIN[w][3]:KIN[w][0]):w,'']};
const phs=()=>Object.entries(S.ph).filter(([,t])=>Array.isArray(t)).map(([k,t])=>{const [v,s,o,d,f,a,m,p,h,x]=k.split('|'),E={};(x||'').split(',').filter(Boolean).forEach(z=>{const [i,b,c]=z.split('=');i==='n'?(E.po??={})[b]=c:E[{q:'q',k:'de',z:'a_',t:'tb',h:'h'}[i]]=b});return{...E,k,t,v,s,o,d,f:+f||0,a,md:unmd(m)||{},p,he:!!h}}).reverse();
const elige=(L,k,n=3)=>{const u=new Set;return L.filter(m=>{const q=k(m);if(u.has(q))return 0;u.add(q);return 1}).slice(0,n)},Ls=(L,n)=>L.length>=n?L:null,both=(...g)=>g.every(x=>x.length)?g.flat():null;
const end=(m,x)=>({m,hl:(i,T)=>i===T.length-1?x||'e':0}),glu=(m,...g)=>({m,hl:(i,T)=>g.includes(T[i])?'w':0});
const LES=[
 {id:'aru',n:'ある para cosas y plantas, いる para alguien',get:P=>both(elige(P.filter(m=>m.v==='ある'),m=>m.s,1),elige(P.filter(m=>m.v==='いる'),m=>m.s,1))?.map(m=>end(m,'w')),t:['En español todo es «hay». En japonés, <b lang="ja">いる</b> es para personas y animales. <b lang="ja">ある</b>, para las cosas y también para las plantas.','Fuera de estos cuentos, un árbol va con <b lang="ja">ある</b>. Ki lleva <b lang="ja">いる</b> porque es alguien. Y un pescado puede ser las dos: depende de si nada o está en el plato.']},
 {id:'fin',n:'Lo que pasa va al final',get:P=>Ls(elige(P.filter(m=>m.t.length>2),m=>m.v,3),3)?.map(m=>end(m,'w')),t:['Todas terminan en lo que pasa.','En japonés, la acción o la cualidad cierra la frase. Por eso hay que escuchar hasta el final.']},
 {id:'nai',n:'ない dice que no',get:P=>Ls(elige(P.filter(m=>VERB.includes(m.v)&&m.f===1),m=>m.v),3)?.map(m=>end(m,/ない$/)),t:['Los tres terminan en <b lang="ja">ない</b>. No te lo enseñé: lo usaste tres veces.','Algunos verbos se acomodan un poco antes, como <span lang="ja">飲む → 飲まない</span>.']},
 {id:'wo',n:'を marca lo que recibe la acción',get:P=>Ls(elige(P.filter(m=>m.t.includes('を')),m=>m.o+m.v),3)?.map(m=>glu(m,'を')),t:['Mira quién va siempre delante de <b lang="ja">を</b>: lo que se come, se bebe o se prepara.','Se dice «o», aunque se escriba distinto que <span lang="ja">お</span>.']},
 {id:'wa',n:'は sigue hablando de alguien',get:P=>Ls(elige(P.filter(m=>m.t.includes('は')),m=>m.s+m.v),2)?.map(m=>glu(m,'は')),t:['<b lang="ja">は</b> habla de alguien que ya conocemos: «En cuanto a Neko…».','<b lang="ja">が</b> trae a alguien por primera vez, o señala quién fue. Suele ser «un gato» con <b lang="ja">が</b> y «el gato» con <b lang="ja">は</b>. Y ojo: este <span lang="ja">は</span> se escribe «ha», pero se dice «wa».']},
 {id:'he',n:'へ y に: el camino y la llegada',get:P=>both(elige(P.filter(m=>m.he),m=>m.d,2),elige(P.filter(m=>m.d&&!m.he&&(m.v==='いく'||m.v==='くる')),m=>m.d,1))?.map(m=>glu(m,'へ','に')),t:['Las dos sirven para ir a un lugar. <b lang="ja">へ</b> mira el camino; <b lang="ja">に</b> mira la llegada.','Y otra trampa: este <span lang="ja">へ</span> se dice «e».']},
 {id:'de',n:'に es estar, で es hacer',get:P=>both(elige(P.filter(m=>m.v==='いる'&&m.d),m=>m.d,1),elige(P.filter(m=>isPl(m.p)&&!['いく','くる'].includes(m.v)),m=>m.p+m.v,2))?.map(m=>glu(m,'で','に')),t:['En español las dos son «en». En japonés, no.','Si solo está ahí, <b lang="ja">に</b>. Si hace algo ahí, <b lang="ja">で</b>.']},
 {id:'den',n:'で también es «con qué»',get:P=>both(elige(P.filter(m=>m.p==='でんしゃ'&&['いく','くる'].includes(m.v)),m=>m.v+m.d,2))?.map(m=>glu(m,'で')),t:['<b lang="ja">電車で</b> no es dónde: es en qué viajas.','<b lang="ja">で</b> marca lo que usas para hacer algo: un tren, unos palillos, un idioma.']},
 {id:'na',n:'Unos adjetivos piden な',get:P=>{const g=(q)=>elige(P.filter(m=>m.t.some((w,i)=>AA.includes(w)&&isNa(w)===q&&i<m.t.length-1)),m=>Object.values(m.md)[0]?.a,q?2:1);return both(g(true),g(false))?.map(m=>({m,hl:(i,T)=>AA.includes(T[i])&&i<T.length-1?'e':0}))},t:['Hay dos familias. <b lang="ja">大きい</b> ya termina en <span lang="ja">い</span> y se pega solo.','<b lang="ja">元気</b> y <b lang="ja">静か</b> necesitan un <b lang="ja">な</b> para pegarse a alguien. Sin el <span lang="ja">な</span>, se caen.']},
 {id:'ku',n:'い se vuelve くない',get:P=>Ls(elige(P.filter(m=>AA.includes(m.v)&&!isNa(m.v)&&m.f===1),m=>m.v),2)?.map(m=>end(m,/くない$/)),t:['Los adjetivos en <span lang="ja">い</span> niegan solos: sueltan la <span lang="ja">い</span> y ponen <b lang="ja">くない</b>.','¿Ves el mismo <span lang="ja">ない</span> de los verbos? Es el mismo «no».']},
 {id:'ja',n:'Los de な niegan con じゃない',get:P=>both(elige(P.filter(m=>isNa(m.v)&&m.f===1),m=>m.v,2),elige(P.filter(m=>AA.includes(m.v)&&!isNa(m.v)&&m.f===1),m=>m.v,1))?.map(m=>end(m,/(じゃ|く)ない$/)),t:['Dos familias, dos maneras de decir que no.','Los de <span lang="ja">い</span> usan <b lang="ja">くない</b>. Los de <span lang="ja">な</span>, <b lang="ja">じゃない</b>.']},
 {id:'ta',n:'た es que ya pasó',get:P=>Ls(elige(P.filter(m=>VERB.includes(m.v)&&m.f===2),m=>m.v),3)?.map(m=>end(m,/[ただ]$/)),t:['El pasado termina en <b lang="ja">た</b>. Ya pasó, ya está.','Con algunos verbos se ablanda y suena <b lang="ja">だ</b>, como en <span lang="ja">飲んだ</span>.']},
 {id:'masu',n:'ます es cortesía',get:P=>Ls(elige(P.filter(m=>VERB.includes(m.v)&&m.f===6),m=>m.v),3)?.map(m=>end(m,/ます$/)),t:['<b lang="ja">ます</b> no cambia lo que pasa. Cambia cómo se lo dices a alguien.','Úsalo con quien no conoces. Con tus amigos, la forma corta.']}];
const nPhr=()=>Object.keys(S.ph).length,lesson=()=>nPhr()<(S.lt||0)+2?null:(P=>LES.find(l=>!S.les.includes(l.id)&&l.get(P)))(phs());
const frase=(m,hl)=>m.t.map((w,i,T)=>{const [a,b]=jpw(w,i,T,m.f),h=hl?.(i,T);if(!h)return a+b;if(h==='w')return`<i>${a+b}</i>`;if(h==='e')return b?`${a}<i>${b}</i>`:`<i>${a}</i>`;return(a+b).replace(h,x=>`<i>${x}</i>`)}).join('<s></s>');
function leccion(l,again0){const ex=l.get(phs())||[];if(!again0){S.les.push(l.id);S.lt=nPhr();if(l.id==='nai')S.ins=1;save()}const y=layer(`<div class="les"><h2>¿Notaste algo?</h2><p class="sub">${again0?l.n:'Estas frases las hiciste tú.'}</p><div class="exs"></div>${l.t.map(t=>`<p>${t}</p>`).join('')}</div>`),b=y.firstChild.firstChild,E=b.querySelector('.exs');
  ex.slice(0,3).forEach(({m,hl})=>{const d=document.createElement('button');d.innerHTML=`<b class="po" lang="ja">${frase(m,hl)}</b><span></span>`;d.lastChild.textContent=es(m);d.onclick=()=>speak(m.t.map((w,i,T)=>kana2(w,i===T.length-1?m.f:-1)).join(''));E.append(d)});if(!again0)jin(659,784,988,1319);btn(b,again0?'Cerrar':'No me había dado cuenta',()=>{y.remove();if(!again0)ui()})}
// ================= Frases: el motor que las entiende =================
const NN=['木','火','ほのお','ねこ','さかな','あめ','みず','ゆき','いえ','にわ','でんしゃ','ごはん','はやし','もり','やま','つき','ひ','あかり'],VV=['ある','ふる','くる','いく','いる','のむ','たべる','つくる','のぼる','ねる','ゆれる','おちる','みる','とける'],AA=['おおきい','ちいさい','あかい','あつい','さむい','おいしい','げんき','しずか','きれい'],PP=['が','は','を','に','へ','で','の','と','も','から','まで'];
// las que llegan con el cuento: se quedan desde la primera frase que las usa
const usaP=b=>[b,...(b.op||[])].flatMap(m=>[m.con,m.q&&'と',m.de&&'から',m.a_&&'まで',m.po&&'の',m.he&&'へ']),dado=p=>S.gp?.includes(p)||ORDEN.some(h=>CUENTOS[h].pts.some((q,i)=>(i<prog(h)||h===S.h&&i===S.p)&&q.b?.some((b,j)=>(i<prog(h)||j<=S.b)&&usaP(b).includes(p))));
const pidePeg=()=>MI?[MI,...(MI.op||[])].flatMap(m=>[...usaP(m),!m.op&&'が',m.o&&'を',(m.d||m.h)&&(m.he?'へ':'に'),m.p&&'で']):[],glv=mix=>{const G=gl();if(G.length<7)return G;const n=G.filter(p=>pidePeg().includes(p)),r=G.filter(p=>!n.includes(p)),b=mix?rnd(r):r;return G.filter(p=>[...n,...b].slice(0,6).includes(p))};
const gl=()=>PP.filter(p=>p==='を'?S.w.some(w=>['たべる','のむ','つくる','みる'].includes(w)):p==='に'?S.w.some(w=>PL.includes(w)&&w!=='でんしゃ'):p==='は'?S.w.includes('おおきい'):['へ','の','と','も','から','まで'].includes(p)?dado(p):p==='で'?S.w.includes('つくる')||S.w.includes('でんしゃ'):1);
const isN=w=>w===S.k||NN.includes(w),isP=w=>PP.includes(w);
// sobres: dos palabras nuevas cada dos frases nuevas
const PACK={火:[['たべる','ちいさい'],['みず','のむ'],['ねる','おおきい'],['あめ','のぼる'],['ゆれる','おちる']],水:[['さかな','たべる'],['のぼる','おちる'],['ねる','あつい'],['おいしい','だめ'],['ゆれる']],木:[['おおきい','ちいさい'],['みず','のむ'],['さかな','たべる'],['あめ','おいしい'],['あつい','だめ']]};
Object.values(PACK).forEach(p=>{p.splice(2,0,['いえ','いく'],['ごはん','つくる'],['げんき','とても']);p.splice(6,0,['にわ','いる'],['でんしゃ','しずか']);p.push(['あかい','ゆっくり'],['ゆき','はやく'])});
const nextPack=()=>enHilo()?sobre():S.mx<NP?null:(PACK[S.k]||PACK.水).map(p=>p.filter(w=>!S.w.includes(w))).find(p=>p.length);
const NEED=6;
function initW(){if(!S.w.length)S.w=[S.k];if(0)S.w=[S.k,'ねこ',...ST[S.k].filter(b=>b.get&&b.get!==S.k&&b.get!=='ねこ').map(b=>b.get),'くる']}
const ES={木:()=>['el árbol','m'],火:()=>['el fuego','m'],ほのお:()=>['la llama','f'],ねこ:()=>['el gato','m'],さかな:()=>['el pescado','m'],あめ:()=>['la lluvia','f'],みず:()=>['el agua','f'],ゆき:()=>['la nieve','f'],いえ:()=>['la casa','f'],にわ:()=>['el jardín','m'],でんしゃ:()=>['el tren','m'],はやし:()=>['la arboleda','f'],もり:()=>['el bosque','m'],ごはん:()=>['la comida','f'],やま:()=>['la montaña','f'],つき:()=>['la luna','f'],ひ:()=>['el sol','m'],あかり:()=>['la luz','f']};
// El adjetivo va dentro del nombre: «el Neko muy grande»
let MD={},PO={};const aj=(a,g)=>({あつい:'caliente',ちいさい:g==='f'?'pequeña':'pequeño',おおきい:'grande',おいしい:g==='f'?'rica':'rico',あかい:g==='f'?'roja':'rojo',げんき:g==='f'?'enérgica':'enérgico',しずか:g==='f'?'tranquila':'tranquilo',きれい:g==='f'?'bonita':'bonito',さむい:g==='f'?'fría':'frío'}[a]||AJ[a]?.[g==='f'?1:0]);
// De un lugar se dice que es frío; alguien, en cambio, tiene frío
const tieneFrio=(a,s)=>a==='さむい'&&!isPl(s),ajN=(m,w,g)=>tieneFrio(m.a,w)?`con ${m.m?'mucho ':''}frío`:`${m.m?'muy ':''}${aj(m.a,g)}`;
const art1=t=>t.replace(/\bde el /g,'del ').replace(/\ba el /g,'al ');
const nom0=w=>w===S.k&&!KJ[w].kk?['el '+KJ[S.k].m,'m']:ES[w](),nomA=w=>{const [n,g]=w==='ひと'&&PO[w]==='おんな'?['la mujer','f']:nom0(w),m=MD[w];if(!m)return[n,g];if(RE.includes(m.a))return[`${aj(m.a,g)} ${n.replace(/^(el|la|los|las|mi) /,'')}`,g];const c=n.replace(/^(el|la|los|las|mi) /,'');return[`${g==='f'&&c!=='agua'?'la':'el'} ${c} ${ajN(m,w,g)}`,g]},nom=w=>{const q=nomA(w);if(w==='うしろ')return[PO[w]?art1(`detrás de ${nomA(PO[w])[0]}`):'atrás','m'];return PO[w]&&!(w==='ひと'&&PO[w]==='おんな')?[art1(`${q[0]} de ${nomA(PO[w])[0]}`),q[1]]:q},ob=w=>TIPO[w]==='ser'&&w!=='火'&&w!=='木'?aa(w):nom(w)[0],aa=w=>`a ${nom(w)[0]}`.replace('a el ','al ');
const seva=(f,no)=>[4,5].includes(f)?no+'quiere irse':no+'se '+([2,3,8,9].includes(f)?'fue':'va');const CJ={くる:['viene','vino','venir'],のむ:['bebe','bebió','beber'],たべる:['come','comió','comer'],ねる:['duerme','durmió','dormir'],いく:['va','fue','ir'],つくる:['prepara','preparó','preparar'],いる:['está','estaba','estar'],みる:['mira','miró','ver'],とける:['se derrite','se derritió','derretirse'],のぼる:['sube','subió','subir']};
const EST=['あつい','おいしい','げんき','しずか'],lug=(w,p)=>w==='うしろ'?nom(w)[0]:w==='いえ'&&!MD[w]?p+' casa':`${p} ${nom(w)[0]}`.replace(/^a el /,'al '),enp=(p,v)=>p==='でんしゃ'&&!MD[p]&&(['いく','くる'].includes(v)||TAB[v]?.efecto==='mueve')?'en tren':lug(p,'en'),dest=(w,he)=>he?lug(w,'hacia'):lug(w,'a');
const ESK={};
const es=m=>{const fija=!m.solo&&ESK[key(m)];if(fija)return fija;MD=m.md||{};PO=m.po||{};let t=es0(m);const a=m.a;MD={};PO={};if(a&&TAB[a]?.num&&m.v==='ある'){const n=nom0(m.s)[0].replace(/^\S+ /,''),k=TAB[a].num;return k===1?t:t.replace(indef[m.s],`${ADV[a]} ${n}${/[aeiouáéíó]$/.test(n)?'s':'es'}`)}if(a&&TAB[a]?.num&&m.o){const n=nom0(m.o)[0].replace(/^\S+ /,''),g=nom0(m.o)[1],k=TAB[a].num;return t.replace(nom0(m.o)[0],k===1?`${g==='f'?'una':'un'} ${n}`:`${ADV[a]} ${n}${/[aeiouáéíó]$/.test(n)?'s':'es'}`)}if(a&&TAB[a])return tiempoEs(t,a);if(!a)return t;if(tieneFrio(m.v,m.s))return t.replace(' frío',' mucho frío');if(AA.includes(m.v)){const i=Math.max(...[' es ',' está ',' era ',' estaba '].map(q=>t.lastIndexOf(q)>=0?t.lastIndexOf(q)+q.length:-1));return t.slice(0,i)+'muy '+t.slice(i)}const w=a==='はやく'&&m.v==='ねる'?'temprano':ADV[a];return /, con cort/.test(t)?t.replace(', con cort',` ${w}, con cort`):`${t} ${w}`};
const tiempoEs=(t,a)=>TAB[a].ini===0?(/, con cort/.test(t)?t.replace(', con cort',` ${ADV[a]}, con cort`):`${t} ${ADV[a]}`):ADV[a][0].toUpperCase()+ADV[a].slice(1)+' '+t[0].toLowerCase()+t.slice(1);
// Todo lo que entra por tabla, y las piezas nuevas (と も の から まで ている), se traduce aquí
// Acciones que cambian algo de golpe: con ている ya pasaron y siguen así (いっている: ya fue, y está allá)
const YA=['いく','くる','かえる','はいる','でる','つく','のる','おりる','おきる','おちる','わすれる','はじまる','おわる'],QUEDA={たつ:'está de pie',ならぶ:'está en fila'};
const IMP={está:'quédate',viene:'ven',va:'ve',hace:'haz',dice:'di',sale:'sal',tiene:'ten',pone:'pon'},TIL={a:'á',e:'é',i:'í',o:'ó',u:'ú'};
const orden=p=>{const se=p.startsWith('se '),[w,...x]=p.replace(/^se /,'').split(' ');let i=IMP[w];if(se)i=(i||w.replace(/[aeiou]+(?=[^aeiou]+[aeiou]+$)/,g=>{const k=Math.max(...['a','e','o'].map(c=>g.lastIndexOf(c))),j=k<0?g.length-1:k;return g.slice(0,j)+TIL[g[j]]+g.slice(j+1)}))+'te';return[i||w,...x].join(' ')};
function esX(M){const {v,s,o,d,p,q,de,a_,tb,he,f=0,solo}=M;const T=TAB[v]||{},cor=f===13?', por favor':CORF.includes(f)||f>5&&f<10?', con cortesía':'',no=f<10&&f%2||NEGF.includes(f)?'no ':'',tb1=tb?' también':'',C=CJ[v]||v==='ある'&&['hay','había','haber'],pas=[2,3,8,9,...PASF].includes(f),su=solo?'':f===13?nom(s)[0].replace(/^(el|la|los|las) /,'')+tb1+', ':nom(s)[0]+tb1+' ';let t;
  if(!C){const [n,g]=nom(s),est=EST.includes(v),ve=pas?(est?'estaba':'era'):est?'está':'es';t=tieneFrio(v,s)?`${n}${tb1} ${no}${pas?'tenía':'tiene'} frío`:`${n}${tb1} ${no}${ve} ${T.pred||aj(v,g)}`;t+=cor;return t[0].toUpperCase()+t.slice(1)}
  const se=/^se /.test(C[0]),inf=C[2],ge=C[3]||GE[v]||inf.replace(/ar(se)?$/,'ando$1').replace(/[ei]r(se)?$/,'iendo$1');
  const le=T.le&&d&&(!isPl(d)||d==='みせ')?'le ':'',rf=/^se /.test(C[0])&&/se$/.test(ge)?ge.replace(/se$/,'').replace(/á(ndo)$/,'a$1').replace(/é(ndo)$/,'e$1'):'',ct=v==='たべる'&&o?'se ':'';
  const vb=f===13?orden(C[0]):v==='いる'&&!solo&&!d&&!no&&!f?'':f>9?(YA.includes(v)&&!T.est?(no?'todavía no ':'ya ')+(le||ct)+C[1]:QUEDA[v]?no+(pas?QUEDA[v].replace('está','estaba'):QUEDA[v]):T.est?no+(pas?T.est.replace('está','estaba').replace('tiene','tenía'):T.est):rf?`${no}se ${pas?'estaba':'está'} ${rf}`:`${no}${le||ct}${pas?'estaba':'está'} ${ge}`):f===4||f===5?`${no}quiere ${inf}${le?'le':ct?'se':''}`:no+(v==='いる'?'':le||ct)+(pas?(v==='いる'?'estaba':C[1]):C[0]);
  if(!vb||v==='ある'){const g0=nom0(s)[1],m=MD[s];t=`${no?pas?'No había':'No hay':pas?'Había':'Hay'} ${no&&v==='ある'?(indef[s]||'algo').replace(/^una? /,''):indef[s]||'algo'}${m?' '+ajN(m,s,g0):''}${PO[s]?art1(' de '+nomA(PO[s])[0]):''}${tb1}`+(d?' '+lug(d,'en'):'');return t+cor}
  const at=v==='のむ'&&o==='みず'&&!MD[o]&&!PO[o]?' agua':v==='けす'&&o?' '+nom(o)[0]:TIPO[o]==='ser'||T.ob==='a'?' '+aa(o):T.ob&&o?art1(` ${T.ob} ${nom(o)[0]}`):o?' '+(v==='つくる'&&o==='ごはん'&&!MD[o]&&!PO[o]?'comida':nom(o)[0]):'',dd=d?' '+(T.pd&&!isPl(d)?art1(`${T.pd} ${nom(d)[0]}`):v==='いる'||T.d==='en'?lug(d,'en'):isPl(d)?dest(d,he):art1('a '+nom(d)[0])):'';
  t=su+vb+at+dd+(q?art1(` con ${nom(q)[0]}`):'')+(de?art1(` desde ${nom(de)[0]}`):'')+(a_?` hasta ${nom(a_)[0]}`:'')+(M.h?` a ${nom0(M.h)[0]}`:'')+(p?' '+enp(p,v):'');if(T.cola&&f>9&&f!==13)t+=' '+T.cola;return(t[0].toUpperCase()+t.slice(1)).trim()+cor}
const GE={たべる:'comiendo',のむ:'bebiendo',ねる:'durmiendo',いく:'yendo',くる:'viniendo',つくる:'preparando',みる:'mirando',とける:'derritiéndose',のぼる:'subiendo'};
function es0(M){const {v,s,o,d,p,he,f=0,solo}=M;if(TAB[v]||TAB[s]||TAB[o]||TAB[d]||TAB[p]||M.q||M.de||M.a_||M.tb||M.h||f>9||Object.keys(PO).length)if(CJ[v]||v==='ある'||AA.includes(v))return esX(M);
const cor=f>5?', con cortesía':'',dn=d?' en '+nom(d)[0]:'';if(v==='ある'){const m=MD[s];return`Hay ${(indef[s]||'algo')+(m?` ${ajN(m,s,nom0(s)[1])}`:'')}${dn}`}if(v==='ふる'){const n=f%2?'No ':'',ve=[2,3,8,9].includes(f)?'llovió':[4,5].includes(f)?'quiere llover':'llueve',t=n+(solo||s==='あめ'?ve:s==='ゆき'?ve.replace('llovió','nevó').replace('llueve','nieva').replace('llover','nevar'):ve.replace('llovió',s==='みず'||s==='ごはん'?'llovió':'llovieron').replace('llueve',s==='みず'||s==='ごはん'?'llueve':'llueven')+' '+(lluvia[s]||'cosas'))+dn;return t[0].toUpperCase()+t.slice(1)+cor}if(v==='いる'&&!solo&&!f&&(!(['ねこ','火'].includes(s)||(s==='みず'||s==='ゆき')&&S.k===s)||!d)){const m=MD[s];return`Hay ${indef[s]||'algo'}${m?` ${ajN(m,s,nom0(s)[1])}`:''}${dn}`}if(tieneFrio(v,solo?'':s)){const t=`${solo?'':nom(s)[0]+' '}${f%2?'no ':''}${[2,3,8,9].includes(f)?'tenía':'tiene'} frío${cor}`;return t[0].toUpperCase()+t.slice(1)}if((f||solo)&&AA.includes(v)){const [n,g]=solo?['','m']:nom(s),est=EST.includes(v),A=aj(v,g),ve=[2,3,8,9].includes(f)?(est?'estaba':'era'):(est?'está':'es'),t=`${n} ${f%2?'no ':''}${ve} ${A}${f>5?', con cortesía':''}`.trim();return t[0].toUpperCase()+t.slice(1)}
if(CJ[v]&&(v!=='のぼる'||f||solo||d==='やま')){let t;const [pr,q,inf]=CJ[v],no=f%2?'no ':'',mk=v==='つくる',se=o&&!mk&&v!=='みる'?'se ':'',x=(o?' '+(mk&&o==='ごはん'&&!MD[o]?'comida':ob(o)):'')+(d?' '+(v==='いる'?lug(d,'en'):dest(d,he)):'')+(p?' '+enp(p,v):'');t=(solo?'':nom(s)[0]+' ')+([4,5].includes(f)?`${no}quiere ${inf}${se?'se':''}`:`${no}${se}${[2,3,8,9].includes(f)?(v==='いる'?'estaba':q):pr}`)+x+(f>5?', con cortesía':'');if(v==='いく'&&!d&&!p&&!solo)t=nom(s)[0]+' '+seva(f,no)+(f>5?', con cortesía':'');if(v==='のむ'&&o==='みず'&&!MD[o])t=t.replace(/se (bebe|bebió) el agua/,'$1 agua').replace('beberse el agua','beber agua');return t[0].toUpperCase()+t.slice(1)}const [n,g]=nom(s),A=x=>g==='f'?x.replace(/o$/,'a'):x;let t;
  if(v==='くる')t=`${n} viene${d?' '+(isPl(d)?dest(d,he):'hacia '+nom(d)[0]):''}${p?' '+enp(p,v):''}`;else if(v==='ねる')t=`${n} duerme`;else if(v==='ゆれる')t=`${n} se sacude${p?' '+lug(p,'en'):''}`;else if(v==='おちる')t=`${n} se cae${d?' sobre '+nom(d)[0]:''}`;
  else if(v==='のぼる')t=d?`${n} se sube ${aa(d)}`:`${n} sube`;
  else if(v==='のむ')t=o?`${n} se bebe ${ob(o)}`:`${n} bebe`;else if(v==='たべる')t=o?`${n} se come ${ob(o)}`:`${n} come`;
  else t=`${n} ${EST.includes(v)?'está':'es'} ${aj(v,g)}`;
  return t[0].toUpperCase()+t.slice(1)}
function parse(T0){const er=m=>({err:m}),ax=auxDe(T0),n=T0.length,u=T0[n-1];
  if(ax){const v=T0[n-2];if(VF!==TE)return er(`Delante de «${ax}», la acción va en て. Toca la terminación de «${v}».`);if(v==='いる'&&ax==='いる')return er('«いる» detrás de «いる» no dice nada nuevo. Quita uno.');const f0=VF;VF=efe();const m=parse2(T0.slice(0,-1));VF=f0;return m}
  if(T0.includes('ください'))return er(n===1||u!=='ください'?'«ください» va al final, detrás de una acción en て.':'Aquí «ください» va detrás de una acción en て: たべて ください.');
  if(VF===TE&&u&&VERB.includes(u)&&flex(u))return er(`Con «て» la frase queda abierta. Pega detrás «いる» (está pasando)${S.w.includes('ください')?' o «ください» (por favor)':''}.`);
  return parse2(T0)}
function parse2(T0){const e=m=>({err:m}),T=[],md={},po={};let hr='';const L=T0.length-1,no=(q,x)=>q==='さむい'&&['ひ','あかり','ごはん','あめ'].includes(x)||q==='あつい'&&['ゆき','つき'].includes(x)||q==='おいしい'&&CIEL.concat('あかり').includes(x)||sky(x)&&['おおきい','ちいさい','げんき'].includes(q)||isPl(x)&&['あつい','おいしい','げんき'].includes(q)||x==='ごはん'&&isNa(q)&&q!=='きれい';let a='',ex=0;
  for(let i=0;i<=L;i++){const w=T0[i],x=T0[i+1];
    if(w==='とても'){if(!AA.includes(x))return e('«とても» es «muy». Pégalo justo antes de una cualidad.');ex=1;continue}
    if(ADV[w]){if(i===L)return e(`«${w}» no puede cerrar la frase. Va antes de lo que pasa.`);if(a)return e('Con un adverbio alcanza. Despega el otro.');if(isP(x))return e(`«${w}» no lleva pegamento. Sácalo de entre la palabra y «${x}».`);a=w;continue}
    if(AA.includes(w)&&i<L){
      if(AA.includes(x)||x==='とても')return e('Dos cualidades seguidas se unen de otra manera. Por ahora, un papelito por cabeza.');
      if(isP(x))return e(`«${w}» no lleva pegamento. Pégalo justo antes de alguien.`);
      if(!isN(x))return e(`«${w}» describe a alguien. Pégalo justo antes de su nombre.`);
      if(no(w,x))return e(`De «${x}» no se dice «${w}». Pégaselo a otro.`);
      md[x]={a:w,...(ex?{m:1}:{})};ex=0;continue}
    if(esHora(w)&&x==='に'){if(hr)return e('Con una hora alcanza.');hr=w;i++;continue}
    if(w==='の'){const y=T.pop();if(!isN(y))return e('«の» une dos nombres: el dueño va antes.');let j=i+1;if(AA.includes(T0[j]))j++;if(!isN(T0[j]))return e(`Falta de quién o de qué hablas, después de «${y}の».`);po[T0[j]]=y;continue}
    T.push(w)}
  const m=parse1(T);if(m.err)return m;const s0=sem(m,T);if(s0)return e(s0);if(a&&!TAB[a]&&m.v==='いる')return e('Estar no se hace rápido ni despacio. Se está.');const M={...(Object.keys(md).length?{md}:{}),...(Object.keys(po).length?{po}:{}),...(hr?{h:hr}:{})};if(a&&AA.includes(m.v)&&TAB[a]&&TAB[a].ini!==0)return{...m,a,...M};if(m.call)return a?e(`«${a}» dice cómo se hace algo. Falta la acción.`):{...m,...M};
  if(AA.includes(m.v)){const neg=flex(m.v)&&VF%2;
    if(a)return e(`«${a}» dice cómo se hace algo. Va con una acción.`);
    if(ex&&neg)return e('«とても» no va con un «no». Despégalo o cambia la terminación.');
    if(no(m.v,m.s))return e(`De «${m.s}» no se dice «${m.v}». Pégaselo a otro.`);
    if(md[m.s]?.a===m.v)return e('Eso ya lo dijiste al principio. Cambia una de las dos cualidades.')}
  return{...m,a:ex?'とても':a,...M}}
// Lo que la gramática deja pasar pero el japonés no
const RE=[];
const esHora=w=>TIPO[w]==='hora';
const cosa=w=>!!TAB[w]&&['cosa','comida','bebida'].includes(TIPO[w]);
function sem(M,T){const {v,s,o,d,p,he}=M;if(!v||AA.includes(v))return'';const q=w=>`«${w}»`;
  if(M.q&&M.q!=='みせ'&&(isPl(M.q)||cosa(M.q)))return`«と» aquí es «con alguien». ${q(M.q)} no acompaña mucho.`;if(M.q&&M.q===s)return'¿Consigo mismo? Cambia uno de los dos.';for(const w of [M.de,M.a_])if(w&&!isPl(w)&&!esHora(w))return`Delante de «${w===M.de?'から':'まで'}» va un lugar o una hora.`;
  if(M.de&&M.de===M.a_)return'¿Salir y llegar al mismo lugar? Cambia uno.';
  if(TAB[v]){const t=TAB[v];if((isPl(s)||cosa(s)||s==='ごはん'||s==='あかり')&&!t.sujetos?.includes(s))return`${q(s)} no hace eso. Pon a alguien.`;if(o&&t.objetos?.length&&!t.objetos.includes(o)&&(isPl(o)||TIPO[o]!=='ser'))return`${q(o)} no combina con ${q(v)}. Prueba con ${q(t.objetos.find(w=>S.w.includes(w))||t.objetos[0])}.`;if(p&&!isPl(p)&&!cosa(p))return`Delante de «で» va un lugar, o con qué lo haces.`;return''}
  if((v==='たべる'&&o&&TAB[o]&&!['comida','ser'].includes(TIPO[o]))||(v==='のむ'&&o&&TAB[o]&&TIPO[o]!=='bebida'))return`${q(o)} no va con ${q(v)}.`;if(v==='つくる'&&TAB[o]&&!isPl(o)&&TIPO[o]!=='ser')return'';if(v==='ある'&&TIPO[s]==='ser'&&TAB[s])return`${q(s)} es alguien. Para alguien se usa «いる».`;
  const th=isPl(s)&&s!=='みせ'||cosa(s)&&s!=='さら'||s==='ごはん'||s==='あかり',come=v==='のむ'||v==='たべる';
  if(v==='とける'&&!['ゆき','みず'].includes(s))return`${q(s)} no se derrite. Por suerte.`;if(v==='ある'&&(CIEL.includes(s)||s==='ゆき'&&S.k===s))return`${q(s)} es alguien. Para alguien se usa «いる».`;if(v==='ふる'&&(CIEL.includes(s)||s==='あかり'))return`${q(s)} ya está en el cielo. No hace falta que llueva.`;if(CIEL.includes(s)&&!['のぼる','くる','いく','いる','みる','ねる','おちる'].includes(v))return`${q(s)} no hace eso. Tiene mucho cielo que atender.`;if(come&&o&&(CIEL.includes(o)||o==='あかり'||o==='ゆき'&&S.k===o))return`${q(o)} no entra en ninguna boca.`;
  if(v==='いる'&&th)return'«いる» es para alguien. Las cosas usan «ある».';if(v==='ある'&&(s==='ねこ'||s==='さかな'&&wk(s)&&!sobreCena()))return`${q(s)} es alguien. Para alguien se usa «いる».`;if(v==='ある'&&sky(s))return'Para decir que llueve o nieva, usa «ふる».';if(v==='ふる'&&isPl(s))return`¿Que llueva eso? No entra en el cielo.`;if((v==='ある'||v==='ふる')&&d&&!isPl(d)&&!(v==='ある'&&['はこ','テーブル'].includes(d)))return'Delante de «に» va un lugar.';
  if(th&&!(v==='みる'&&s==='やま'||v==='ある'||v==='ふる'||v==='ゆれる'||s==='でんしゃ'&&(v==='くる'||v==='いく')||s==='ごはん'&&(v==='おちる'||v==='くる')))return`${q(s)} no hace eso. Todavía. Pon a alguien vivo.`;
  if(o&&v==='つくる'&&o!=='ごはん')return`${q(o)} no se prepara. Por ahora, solo «ごはん».`;
  if(o&&isPl(o)&&v!=='みる')return`${q(o)} no entra en ninguna boca.`;if(o==='ごはん'&&v==='のむ')return'«ごはん» se come. Cambia «のむ» por «たべる».';
  if(d&&['いく','くる','いる'].includes(v)&&!isPl(d)&&!(v==='いる'&&d==='しゃしん'))return`Pon un lugar delante de «${he?'へ':'に'}»: una casa, un jardín.`;
  if(p){if(!isPl(p))return`Delante de «で» va un lugar, o en qué viajas. ${q(p)} no es ninguno.`;if(v==='いる')return'Estar no es hacer. El lugar donde alguien está va con «に».';if((v==='いく'||v==='くる')&&p!=='でんしゃ')return'Para decir a dónde, usa «へ» o «に». «で» aquí dice en qué viajas.';if(v==='のぼる'||v==='おちる')return`Con ${q(v)} no va «で».`;if(p===s)return'¿Un tren dentro de sí mismo? Cambia uno.'}
  return''}
const sobreCena=()=>1;
function parse1(T){const e=m=>({err:m}),last=T[T.length-1],lab=w=>`«${w===S.k?me().r:w}»`;
  if(!T.length)return e('Pega al menos una palabra.');
  if(isP(T[0]))return e(`El pegamento va después de la palabra, no antes. Pon a alguien delante de «${T[0]}».`);
  if(isP(last))return e(`Quedó pegamento suelto al final. ¿Qué pasa después de «${last}»?`);
  if(T.length===1)return isN(last)?{call:last}:last==='だめ'?{call:last}:{v:last,s:front()};
  if(T.includes('だめ'))return e('«だめ» se grita solo. Despega el resto.');
  for(let i=0;i<T.length-1;i++)if(VV.includes(T[i])||AA.includes(T[i]))return e(`En japonés, lo que pasa va siempre al final. Mueve ${lab(T[i])} a la última posición.`);
  if(RE.includes(last))return e(`«${last}» va justo antes de una cosa, sin pegamento. No cierra la frase.`);
  if(isN(last))return e(`Falta qué pasa. Pega una acción o una cualidad después de ${lab(last)}.`);
  const R={};for(let i=0;i<T.length-1;i+=2){const n=T[i],p=T[i+1];if(isP(n))return e('Hay dos pegamentos juntos. Despega uno.');if(!isP(p)||i+1>=T.length-1)return e(`Falta pegamento entre ${lab(n)} y ${lab(T[i+1])}.`);if(R[p])return e(`Hay dos «${p}». Con uno alcanza.`);R[p]=n}
  const v=last,tr=['のむ','たべる','つくる','みる'].includes(v)||/を/.test(TAB[v]?.rige||'')||TAB[v]?.efecto==='mueve'&&isPl(R['を']),he=!!R['へ'],p=R['で']||'';let s=R['が'],o=R['を'],d=R['に']||R['へ'];if(he&&R['に'])return e('«へ» y «に» dicen a dónde. Con una alcanza.');if(he&&v!=='いく'&&v!=='くる'&&TAB[v]?.efecto!=='mueve')return e('«へ» es para moverse hacia un lugar. Va con «いく» o «くる».');
  if(R['に']&&!TAB[v]&&isPl(d)&&!['いく','くる','いる','ある','ふる','のぼる','おちる'].includes(v)&&VV.includes(v))return e('El lugar donde se hace algo va con «で», no con «に».');if(p&&AA.includes(v))return e('Una cualidad no necesita «で». Despégalo.');
  if(flex(v)&&VF===13&&s)return e(`A quien se lo pides va con «は». Cambia el «が» de ${lab(s)}.`);
  if(flex(v)&&(VF===4||VF===5)&&s){if(o||!tr)return e(!tr?`Quien desea va con «は». Cambia el «が» de ${lab(s)}.`:`Quien desea va con «は», no con «が». Cambia el de ${lab(s)}.`);o=s;s=R['は']||front();if(s===o)return e('¿A sí mismo? Qué fuerte. Cambia uno de los dos.');return{v,s,o,d,p,ga:1}}
  const X={...(R['と']?{q:R['と']}:{}),...(R['から']?{de:R['から']}:{}),...(R['まで']?{a_:R['まで']}:{}),...(R['も']?{tb:1}:{})};if(R['も']&&R['は'])return e('«も» ocupa el lugar de «は» o de «が». Deja uno.');if(R['も']){if(!s)s=R['も'];else if(tr&&!o)o=R['も'];else return e('«も» ocupa el lugar de «が» o de «は». Despega uno.')}
  if(R['は']){if(!s)s=R['は'];else if(tr&&!o)o=R['は'];else return e('Hay dos protagonistas: «が» y «は». Deja uno.')}
  if(o&&!tr)return e(`«を» marca lo que alguien come, bebe, prepara o mira. Con ${lab(v)} no va.`);
  if(d&&!TAB[v]&&!['のぼる','くる','おちる','いく','いる','ある','ふる'].includes(v))return e(`«に» marca a dónde. Con ${lab(v)} nadie va a ningún lado.`);
  s=s||front();if(s===o||s===d)return e('¿A sí mismo? Qué fuerte. Cambia uno de los dos.');
  return{v,s,o,d,p,...(he?{he:1}:{}),...X}}
const key=m=>{const q=[m.v,m.s,m.o||'',m.d||'',m.f||'',m.a||'',m.md?Object.keys(m.md).sort().map(w=>w+':'+m.md[w].a+(m.md[w].m?'+':'')).join(','):'',m.p||'',m.he?'e':'',[m.q&&'q='+m.q,m.de&&'k='+m.de,m.a_&&'z='+m.a_,m.tb&&'t=1',m.h&&'h='+m.h,...Object.entries(m.po||{}).map(([a,b])=>'n='+a+'='+b)].filter(Boolean).join(',')];while(q.length>4&&!q[q.length-1])q.pop();return q.join('|')};
const unmd=t=>t?Object.fromEntries(t.split(',').map(x=>{const [w,a]=x.split(':');return[w,{a:a.replace('+',''),...(a.endsWith('+')?{m:1}:{})}]})):undefined;
// ================= 7. El muro =================
let FR=[],MI=null,HAND=[];
// La mano: solo seis stickers a la vez. Siempre entra lo que hace falta para el pedido de Fude.
const HN=7;
const trasDe=m=>m.f===13?'ください':m.f>9?'いる':'';
function deal(mix,first=[]){const need=MI?[MI.s,MI.o,MI.d,MI.p,MI.a,MI.q,MI.de,MI.a_,MI.h,...Object.values(MI.po||{}),MI.v,trasDe(MI),...Object.values(MI.md||{}).flatMap(q=>[q.a,q.m&&'とても']),...(MI.op||[]).flatMap(q=>[q.s,q.o,q.d,q.p,q.v,trasDe(q),q.a,q.q,q.de,q.a_,q.h,...Object.values(q.po||{}),...Object.values(q.md||{}).map(z=>z.a)])].filter(Boolean):[S.k,'ねこ'],old=HAND.filter(w=>S.w.includes(w)),rest=rnd(S.w.filter(w=>!old.includes(w))).sort((a,b)=>(S.u[a]||0)-(S.u[b]||0));
  HAND=[...new Set([...need,...first,...(mix?[...rest,...rnd(old)]:[...old,...rest])])].filter(w=>S.w.includes(w)).slice(0,HNN())}
const ACT=['たべる','のむ','ねる','つくる','みる','よむ','かく','はなす','あらう','まつ','わらう','かぞえる'];
function missions(){const have=S.w,ns=have.filter(isN),out=[],guarda=enHilo()?parte().b.slice(S.b).flatMap(b=>b.op||(b.v?[b]:[])).map(key):[];
  const G=gl(),pl=have.filter(w=>isPl(w)&&w!=='うしろ'),liv=ns.filter(w=>!isPl(w)&&!(w==='しっぽ'&&sinSorpresa())&&!cosa(w)&&!esHora(w)&&w!=='ごはん'&&w!=='あかり'&&!CIEL.includes(w)&&(w!=='みず'||S.k===w)&&(w!=='さかな'||wk(w))),old=[],NOA=(a,w)=>esHora(w)||TAB[w]?.art===''?1:TAB[a]?.c==='r'?!cosa(w):TAB[a]?!TAB[a].de?.includes(w):TAB[w]?!(TIPO[w]==='ser'&&['おおきい','ちいさい','げんき'].includes(a)||TIPO[w]==='comida'&&a==='おいしい'||['cosa','lugar'].includes(TIPO[w])&&['おおきい','ちいさい'].includes(a)):a==='さむい'&&(!(liv.includes(w)||w==='やま')||sky(w))||a==='あつい'&&['ゆき','つき'].includes(w)||a==='きれい'&&w==='さかな'||a==='げんき'&&w==='つき'||w==='みず'&&S.k!==w&&['おおきい','ちいさい','げんき'].includes(a)||sky(w)&&['おおきい','ちいさい','げんき'].includes(a)||isPl(w)&&['あつい','おいしい','げんき'].includes(a)||w==='ごはん'&&isNa(a)||a==='おいしい'&&!['さかな','ごはん'].includes(w);
  have.forEach(v=>{if(RE.includes(v))return;if(VV.includes(v)||AA.includes(v))ns.forEach(s=>{const T=[],lv=liv.includes(s)&&!sky(s,v),at=G.includes('で')?pl:[],tn=at.includes('でんしゃ')?'でんしゃ':'';
    if(AA.includes(v)){if(!NOA(v,s))T.push({v,s})}
    else if(TAB[v]){const t=TAB[v],R=t.rige||'';if(t.sujetos?.includes(s)&&!(s==='しっぽ'&&sinSorpresa())&&(!sky(s)||S.k===s)){const O=(t.objetos||[]).filter(w=>ns.includes(w)&&w!==s);if(R.includes('を'))O.forEach(o=>T.push({v,s,o}));else if(R.includes('に')&&!R.includes('が')){const D=O.length?O:pl.filter(w=>w!=='でんしゃ');D.forEach(d=>T.push({v,s,d}))}else T.push({v,s})}}
    else if(TAB[s]&&(isPl(s)||cosa(s)||esHora(s))&&v!=='ある'){}
    else if(v==='ある'){if(['さかな','みず','ごはん','木','火'].includes(s)||isPl(s)||cosa(s))T.push({v,s});if(['さかな','みず','ごはん'].includes(s))pl.filter(d=>d!=='でんしゃ').forEach(d=>T.push({v,s,d}))}else if(v==='とける'){if(s==='ゆき'&&S.k===s)T.push({v,s})}
    else if(v==='みる'){if(lv||CIEL.includes(s)||s==='やま')ns.filter(o=>['ゆき','つき','ひ','やま','あかり','ねこ','火','木','みず'].includes(o)&&!(sky(o))).forEach(o=>{T.push({v,s,o});if(lv&&isPl(o)===false)at.filter(p=>p==='いえ'||p==='やま').forEach(p=>T.push({v,s,o,p}))})}
    else if(v==='ふる'){if(sky(s,v)){T.push({v,s});pl.filter(d=>d!=='でんしゃ').forEach(d=>T.push({v,s,d}))}else if(s==='ねこ'||s==='さかな')T.push({v,s})}
    else if(v==='のむ'){if(lv&&s!=='みず')ns.filter(o=>o==='みず'||o==='水'||TAB[o]&&TIPO[o]==='bebida').forEach(o=>T.push({v,s,o}))}
    else if(v==='たべる'){if(lv&&s!=='みず')ns.filter(o=>o==='さかな'||o==='ねこ'&&!TAB[s]||o==='ごはん'||TAB[o]&&TIPO[o]==='comida').forEach(o=>{T.push({v,s,o});if(o==='ごはん')at.forEach(p=>T.push({v,s,o,p}))})}
    else if(v==='つくる'){if(lv&&have.includes('ごはん')){T.push({v,s,o:'ごはん'});at.filter(p=>p!=='でんしゃ').forEach(p=>T.push({v,s,o:'ごはん',p}))}}
    else if(v==='のぼる'){if(CIEL.includes(s))T.push({v,s});if(lv)[S.k==='みず'||S.k==='ゆき'?'木':S.k,'ねこ',...pl.filter(p=>p==='いえ'||p==='やま')].forEach(d=>T.push({v,s,d}))}
    else if(v==='いく'||v==='くる'){if(lv){if(v==='くる')T.push({v,s});pl.filter(d=>d!=='でんしゃ'&&d!=='れいぞうこ'&&d!=='コップ').forEach(d=>{T.push({v,s,d});if(G.includes('へ'))T.push({v,s,d,he:1});if(tn&&d!=='だいどころ')T.push({v,s,d,p:tn})})}else if(s==='でんしゃ')v==='くる'&&T.push({v,s})}
    else if(v==='いる'){if(lv){T.push({v,s});pl.forEach(d=>T.push({v,s,d}))}}
    else if(v==='ねる'){if(lv){T.push({v,s});at.forEach(p=>T.push({v,s,p}))}}
    else if(!TAB[v]&&v==='ゆれる'&&!CIEL.includes(s)&&s!=='あかり'&&s!=='やま'||lv||sky(s,v))T.push({v,s});if(flex(v))[...T].forEach(m=>{for(let f=1;f<S.fr*2;f++)if(!(f>3&&f<6&&(TAB[v]&&m.o||cosa(m.s)))&&(!sky(m.s,v)||v==='ふる'&&f<4)&&!(m.p&&f>2)&&!((v==='くる'||v==='とける'||v==='ふる'||v==='いる'&&!m.d)&&f>3&&f<6)&&VS[v].e[f])T.push({...m,f})});if(S.te&&ACT.includes(v)&&flex(v)&&have.includes('いる'))T.filter(m=>!m.f&&(liv.includes(m.s)||m.s===S.k)).forEach(m=>(S.fr>3?[10,11,12,14]:[10,11]).forEach(f=>T.push({...m,f})));if(have.includes('ください')&&flex(v)&&VS[v].e[13]&&!['いる','ふる','みる','ある'].includes(v))T.filter(m=>!m.f&&(m.o||m.d)&&!m.p&&(m.s==='ねこ'||m.s==='いぬ')).forEach(m=>T.push({...m,f:13,con:'は'}));const h=w=>have.includes(w),b0=T.filter(m=>!m.f);T.slice().forEach(m=>{if(sky(m.s,v))return;if(AA.includes(v)){if(h('とても')&&!m.f)T.push({...m,a:'とても'})}else if(!m.f&&!m.p&&v!=='ゆれる'&&v!=='いる'&&v!=='ある'&&v!=='ふる'&&v!=='とける'&&v!=='みる')['ゆっくり','はやく'].forEach(a=>h(a)&&!cosa(m.s)&&v!=='まつ'&&!(a==='はやく'&&v==='ねる')&&T.push({...m,a}))});
    if(VV.includes(v)&&v!=='ふる')b0.forEach(m=>AA.filter(a=>h(a)&&(S.u[a]||0)>0).forEach(a=>[m.s,m.o].filter(w=>w&&!NOA(a,w)&&!m.p).forEach(w=>{T.push({...m,md:{[w]:{a}}});if(h('とても'))T.push({...m,md:{[w]:{a,m:1}}});if(m.o&&w===m.s)AA.filter(b=>b!==a&&h(b)&&(S.u[b]||0)>0&&!NOA(b,m.o)).forEach(b=>T.push({...m,md:{[w]:{a},[m.o]:{a:b}}}))})));
    T.forEach(m=>{if(m.s!==m.o&&m.s!==m.d&&m.s!==m.p&&!guarda.includes(key(m)))(S.ph[key(m)]?old:out).push(S.ph[key(m)]?{...m,re:1}:m)})})});
  // Fude varía: evita lo que acabas de decir y empuja lo que menos usaste
  const PH=Object.keys(S.ph).map(k=>k.split('|')),rec=PH.slice(-5).reverse(),cF={},cV={};PH.forEach(q=>{if(q[4]){cF[q[4]]=(cF[q[4]]||0)+1;cV[q[0]+q[4]]=1}});const nMd=PH.filter(q=>q[6]).length,nPl=PH.filter(q=>q.some(x=>PL.includes(x))).length;
  const lo=m=>{const u=S.u[m.v]||0,k=key(m).split('|');let z=Math.min(8,u)*.4+Math.random()*1.6;if(VS[m.v]&&!wk(m.v)&&VS[m.v].k&&u)z-=1.5;
    rec.forEach((q,i)=>{const w=1-i*.17;if(q[0]===m.v)z+=2.4*w;if(q[1]===m.s)z+=.7*w;['3','7'].forEach(j=>{if(k[j]&&(q[3]===k[j]||q[7]===k[j]))z+=1.1*w});if(q[4]&&q[4]===(k[4]||''))z+=.8*w});
    if(m.f)z+=.4+Math.min(3,(cF[m.f]||0)*.2)+(cV[m.v+m.f]?.8:-.4);if(m.md)z+=Math.min(2.5,nMd*.25)-.6+Object.keys(m.md).length*.4;if(m.p||isPl(m.d))z+=Math.min(2,nPl*.15)-.8;if(m.a)z+=Math.min(3,(S.u[m.a]||0)*.6)-.4;if(m.re)z+=1.2;if(enHilo()&&CU.muro){const P=palabrasCU();z-=[...new Set([m.v,m.s,m.o,m.d,m.p,m.a])].filter(w=>P.includes(w)).length*.5;z+=PH.filter(q=>q[0]===m.v&&q[1]===m.s).length*.9;if(m.f>1&&S.mx>=CU.pasado)z-=1.3;if(CU.fila===3&&S.fr>2&&m.f===4)z-=1.4;if(CU.cortes&&S.fr>3&&(m.f===6||m.f===7))z-=1.5}return z};return(out.length>3&&!FOCO?out:[...out,...old]).map(m=>[lo(m),m]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
const nPh=()=>Object.keys(S.ph).length,nK=()=>Object.keys(S.ph).filter(k=>k.split('|').slice(1).includes(S.k)).length;
// Un sobre cada cinco frases nuevas; el primero, a las tres
const pkN=()=>5,packReady=()=>enHilo()?!!sobre():!!nextPack()&&nPh()>=S.lp+pkN();
const HNN=()=>enHilo()?6:HN;
const sleepy=()=>enHilo()&&(S.tot||0)<(S.ul||0)+2&&S.ul?undefined:[...Object.keys(VS).filter(w=>VS[w].k),'はやく',...NN].find(n=>S.w.includes(n)&&KIN[n]&&!wk(n)&&(S.u[n]||0)>=(VS[n]||ADV[n]?2:3));
async function home(first,llevar){TALE=0;busy=0;const k=S.k,d=KJ[k];initW();save();const id=scr('<button class="xx" aria-label="Volver al inicio">'+EQ+'</button><span class="pts"></span>',wallScene(),'');color(d.bg,d.fg);top_.firstChild.onclick=inicio;puntos();mundo();
  if(first&&!S.w.includes('ねこ')){await talk('Fude',['Este es tu muro. Aquí se pegan palabras, y lo que pegas pasa de verdad.','¿Ves ese sobre? Te lo manda alguien. Córtalo.'],null);if(id!==run)return}
  const B=enHilo()&&parte().b[S.b];if(B?.fr)S.fr=Math.max(S.fr,B.fr);if(B?.te&&!S.te){S.te=1;save()}if(B?.ini&&S.fb>=(B.n??2)&&!S.vi.includes(visto())){await dice('Fude',B.ini);if(id!==run)return;S.vi.push(visto());save()}
  foot.innerHTML='<div class="arr"><p id="say" role="status"></p><div id="mis"></div></div><div id="ln" aria-label="Tu frase"></div><div id="tray" aria-label="Tus stickers"></div><div id="bot"></div>';foot.className='muro';avisa($('say'));
  btn($('bot'),'Decir',sayIt);FR=[];MI=null;FOCO=llevar||FOCO;ui(0,llevar?[llevar]:[])}
// Lo que pasó se lee en el lugar del pedido y se va solo
function avisa(e){let t;new MutationObserver(()=>{clearTimeout(t);if(e.textContent)t=setTimeout(()=>e.textContent='',1100+e.textContent.length*34)}).observe(e,{childList:true,characterData:true,subtree:true})}
function piece(w){let b;if(isP(w)){b=document.createElement('button');b.className='glue po';b.lang='ja';b.dataset.w=w;b.textContent=w;const s=document.createElement('span');s.lang='es';s.innerHTML=(S.nv===0?`<small>${rop(w)}</small>`:'')+G[w];S.nv!==2&&b.append(s)}else b=chip(w,1);grab(b,w);return b}
function ui(mix,first){if(FOCO&&wk(FOCO))FOCO='';const tq=FOCO?null:toca();if(tq){if(tq.ini&&!S.vi.includes(visto())){if(!FR.length&&!busy)return home()}MI=tq}else if(!MI||MI.hilo||S.ph[key(MI)]&&!MI.re){const M=missions();MI=FOCO&&M.find(m=>usa(m,FOCO))||M[0]||null}puntos();deal(mix,first);if(!FR.length)VF=AF=0;const G=glv(mix),B=$('bot');if([...B.querySelectorAll('.glue')].map(e=>e.dataset.w).join()!==G.join()){B.querySelectorAll('.glue').forEach(e=>e.remove());G.slice().reverse().forEach(p=>B.prepend(piece(p)));B.classList.toggle('six',G.length>4)}
  const t=$('tray');t.innerHTML='';[...HAND].sort((a,b)=>(isN(b)-isN(a))).forEach(w=>t.append(piece(w)));if(S.w.length>HNN()){const b=btn(t,'',()=>{son('mezcla');ui(1)},'mix');b.setAttribute('aria-label','Cambiar stickers');b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9a8 8 0 0114-3l2 2M20 3v5h-5M20 15a8 8 0 01-14 3l-2-2M4 21v-5h5"/></svg><span>Otros</span>'}line();banner()}
function line(){const l=$('ln');l.innerHTML='';l.classList.toggle('many',FR.length>3);const lar=FR.length+(auxDe(FR)?1:0);l.classList.toggle('full',lar>5);l.classList.toggle('xf',lar>6);const au=auxDe(FR),pv=au?FR[FR.length-2]:pred();if(!pv)VF=0;if(!au)AF=0;FR.forEach((w,i)=>{const b=piece(w),A=FR[i-1],nx=FR[i+1];b.dataset.i=i;l.append(b);
  if(PA[w]){b.classList.add('on');if(w==='とても'||(AA.includes(w)&&nx&&!isP(nx)))b.classList.add('stick');if(A==='とても')b.classList.add('muy')}
  // el adjetivo cambia al sticker que tiene delante
  if(isN(w)&&AA.includes(A)){b.classList.add(A==='おおきい'?'gd':A==='ちいさい'?'ch':'eq');if(FR[i-2]==='とても')b.classList.add('muy');const h=b.querySelector('i');if(h)mount(h,face(w).a,BRD[face(w).a]*1.6||22,{...slip(A),g:1.3})}
  if(VERB.includes(w)&&flex(w)){const a=FR.find(x=>x==='ゆっくり'||x==='はやく');if(a)b.classList.add(ADV[a])}
  if(isNa(w)&&i<FR.length-1)b.firstChild.insertAdjacentHTML('beforeend','<u>な</u>');
  const detras=au==='いる'&&i===FR.length-1;if(detras||w===pv&&!(au&&i===FR.length-1)&&(VERB.includes(w)||i===FR.length-1)){const vf=detras?AF:VF;const q=wk(w)&&!PA[w]&&b.querySelector('span');if(q)q.textContent=sF(w,vf);if(PA[w])b.firstChild.textContent=S.nv===2?VS[w].ka:(wk(w)&&VS[w].k?VS[w].k:VS[w].st);else if(!wk(w))b.firstChild.textContent=S.nv===2?(w==='くる'?'来':VS[w].ka):sF(w,vf);if(!VS[w].e[vf])detras?AF=0:VF=0;const x=document.createElement('button');x.className='end po';x.lang='ja';x.style.setProperty('--c',VS[w].c);x.textContent=(wk(w)?VS[w].tail:'')+VS[w].e[detras?AF:VF];x.setAttribute('aria-label','Cambiar la terminación');x.onclick=()=>sheet(w);l.append(x)}});vb();preview();if(!FR.length)l.innerHTML='<span style="opacity:.75;font-size:15px">Pega aquí tu frase</span>'}
function banner(){const m=$('mis');if(!m)return;if(PRU){m.innerHTML='<p><span></span></p>';m.querySelector('span').textContent=MI?es(MI)+'.':'';m.className='';return}const set=(h,p,t,f,c)=>{m.innerHTML='<p><small></small><span></span></p>';m.querySelector('small').textContent=h;m.classList.toggle('con',c==='go');m.querySelector('span').textContent=p;if(MI?.con&&MI.hilo&&c==='nada')m.querySelector('p').insertAdjacentHTML('beforeend','<em lang="es">con '+MI.con+'</em>');btn(m,t,f,c)};const z=FOCO?falta(FOCO)===0?FOCO:null:sleepy();
  const le=lesson();if(le)return set('Fude','Espera. ¿Tú también lo viste?','¿Qué cosa?',()=>leccion(le),'go');
  if(rowReady())return set('Fude',`Ganaste formas nuevas: ${ROWS[S.fr].toLowerCase()}.`,'Ver',gotRow,'go');

  if(z&&PA[z])return set('Fude',S.nv===2?`Ya puedes pintar «${txt(z)}».`:`«${z}» ya puede llevar su kanji.`,'Escribir',()=>awake(z),'go');
  if(z)return set('Un sticker se mueve',`«${txt(z)}» quiere un cuerpo.`,'Despertar',()=>awake(z),'go');
  if(packReady())return set('Fude',enHilo()?'Llegó un sobre.':`${nPh()} frases. Te ganaste un sobre.`,'Abrir',openPack,'go');
  if(MI?.fus)return set('',MI.pide+'.','Fusionar',()=>fusion(MI),'go');if(MI?.op){m.className='';m.innerHTML='<p class="elige"><small>Tú decides qué pasa</small><span></span><i>o</i><span></span></p>';m.querySelectorAll('span').forEach((x,i)=>x.textContent=es(MI.op[i])+'.');return}if(MI?.hilo)return set('',es(MI)+'.','',()=>{},'nada');
  if(MI)set('',es(MI)+'.','Otra',()=>{const a=missions().filter(q=>key(q)!==key(MI));MI=a[Math.random()*Math.min(5,a.length)|0]||MI;ui()},'link');else m.innerHTML='<p><small>Fude</small>Hiciste todo lo que se me ocurrió. Ahora sorpréndeme.</p>'}
// Tocar pega o despega. Arrastrar también, y reordena.
function grab(b,w){let sx,sy,g=null,ok=0;const inL=()=>b.dataset.i!==undefined;
  b.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;ok=1};
  b.onpointermove=e=>{if(!ok)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!g&&(Math.abs(dy)>9||Math.abs(dx)>9)){const r=b.getBoundingClientRect();g=b.cloneNode(true);g.classList.add('drag');g.ox=sx-r.x;g.oy=sy-r.y;document.body.append(g);b.classList.add('gone');try{b.setPointerCapture(e.pointerId)}catch(x){}}
    if(g){g.style.left=e.clientX-g.ox+'px';g.style.top=e.clientY-g.oy+'px';$('ln').classList.toggle('hot',over(e))}};
  const over=e=>{const r=$('ln').getBoundingClientRect();return e.clientY>r.top-34&&e.clientY<r.bottom+16};
  const end=e=>{if(!g){ok=0;return}g.remove();g=null;ok=0;b.dgd=1;setTimeout(()=>b.dgd=0,60);b.classList.remove('gone');$('ln').classList.remove('hot');const was=inL()?+b.dataset.i:-1;
    if(e.type==='pointerup'&&over(e)){let at=[...$('ln').querySelectorAll('[data-i]')].filter(x=>{const r=x.getBoundingClientRect();return r.x+r.width/2<e.clientX}).length;if(was>=0){FR.splice(was,1);if(at>was)at--}if(FR.length<9)FR.splice(at,0,w);stuck(w)}else if(was>=0&&e.type==='pointerup'){FR.splice(was,1);son('despega');line()}};
  b.onpointerup=end;b.onpointercancel=end;
  b.onclick=()=>{if(b.dgd)return;if(inL()){FR.splice(+b.dataset.i,1);son('despega');line()}else if(FR.length<9){FR.push(w);stuck(w)}else $('say').textContent='Ya no cabe nada más. Despega algo.'}}
const dicho=()=>{const B=base(FR),a=auxDe(FR);return B.map((w,i)=>w==='は'?'わ':w==='へ'?'え':kana2(w,i===B.length-1?VF:-1)).join('')+(a==='いる'?kana2(a,AF):a)};
const stuck=w=>{speak(w==='は'?'わ':w==='へ'?'え':auxDe(FR)?w:kana2(w,w===pred()?VF:-1));if(auxDe(FR)&&VF!==TE)$('say').textContent=`Delante de «${w}», la acción va en て. Toca su terminación.`;else if(flex(w)&&VERB.includes(w)&&S.fr===1&&!nForm())$('say').textContent='Toca su terminación para cambiarla.';pegar();line();const x=$('ln').lastElementChild;x&&again(x,'pop',500)};
let busy=0;
function sayIt(){if(busy)return;const m=parse(FR);if(m.v&&flex(m.v))m.f=efe();if(!m.err&&MI?.con&&!FR.includes(MI.con)&&m.v===MI.v&&m.s===MI.s)m.err=MI.con==='も'?'Aquí es «también»: cambia el pegamento por «も».':'«が» trae a alguien nuevo. Para hablar de alguien que ya conocemos, usa «は».';if(m.err){$('say').textContent=m.err;again($('ln'),'bad',400);son('mal');return}
  document.querySelector('.sheet')?.remove();speak(dicho());again($('ln'),'go1',500);
  if(m.call){++PT;if(m.call!=='だめ'){cast({s:m.call},m.md||{});MD=m.md||{};fxa(m.call,'hop',1150);m.call==='ねこ'?meow():boing();say2(m.call,face0(m.call))}else{Object.keys(CA).forEach(w=>{fxa(w,'buz',1300);fxa(w,'wow',1300)});son('golpe')}if(m.call!=='だめ')$('say').textContent=`Llamaste ${aa(m.call)}. ¿Y qué hace? Agrega pegamento y una acción.`,MD={};else $('say').textContent='¡No! Todos quietos.';return}
  busy=1;const t=es(m);perform(m);if(PRU){const ok=key(MI)===key(m)||es(MI)===es(m);$('say').textContent='…';const id=run;return setTimeout(()=>{if(id!==run)return;busy=0;$('say').textContent=ok?'¡Eso!':`Eso es «${t}».`;ok?jin(784,988,1175):son('mal');FR=[];line();sigueP(ok)},1500)}$('say').textContent='…';const id=run,k=key(m),nw=!S.ph[k];
  if(nw){S.ph[k]=base(FR).slice();if(m.ga)$('say').textContent='';new Set(FR).forEach(w=>{if(!isP(w))S.u[w]=(S.u[w]||0)+1});save()}
  if(MI?.op){const j=MI.op.findIndex(q=>key(q)===k);if(j>=0){S.el[MI.k]=j;MI={...MI.op[j],hilo:1}}}if(MI?.hilo&&!MI.op&&key(MI)!==k&&(m.v==='ある'||m.v==='いる')&&es(m)===es(MI)){busy=0;$('say').textContent=MI.v==='いる'?'Casi. Ese es alguien: usa «いる».':'Casi. Esa vez es una cosa: usa «ある».';return}const hit=MI&&!MI.fus&&!MI.op&&(key(MI)===k||!MI.hilo&&es(MI)===es(m)),hilo=hit&&MI.hilo?MI:null;if(!nw&&hit){new Set(FR).forEach(w=>{if(!isP(w))S.u[w]=(S.u[w]||0)+1})}if(nw||hit){if(!hilo)S.fb++;S.tot=(S.tot||0)+1;save()}
  setTimeout(()=>{if(id!==run)return;busy=0;$('say').textContent=`${t}. ${hit?'¡Eso!':nw?'¡Frase nueva!':'Esa ya la tenías.'}`;if(nw||hit){jin(784,988);if(hit)jin(784,988,1175,1568);FR=[];if(hit&&!hilo)MI=null;hilo?avanza(hilo):ui()}},m.v==='ふる'?2600:1900)}
// Abrir un sobre
function layer(h){const l=document.createElement('div');l.className='lay';l.setAttribute('role','dialog');l.innerHTML='<div></div>';l.firstChild.innerHTML=h;document.body.append(l);return l}
function openPack(dar,luego){dar=Array.isArray(dar)?dar:null;const l=layer('<div class="abre"><h2>Un sobre de Fude</h2><button class="sob" aria-label="Sobre cerrado. Córtalo por arriba"><span class="cue"></span><span class="pack po"><i></i><b>Kanju</b></span><span class="tira a"></span><span class="tira b"></span><span class="tira c"></span><span class="filo"></span></button><p>Pasa el dedo por la línea para cortarlo.</p></div>'),box=l.firstChild.firstChild,s=l.querySelector('.sob'),[A,B,C]=s.querySelectorAll('.tira'),F=s.querySelector('.filo');mount(s.querySelector('.pack i'),'FU');let lo=null,hi=null,on=0,done=0,last=0;
  const pinta=()=>{const a=lo??0,b=hi??0;A.style.clipPath=`inset(-20px ${100-a}% -2px -20px)`;B.style.clipPath=`inset(-20px ${100-b}% -2px ${a}%)`;C.style.clipPath=`inset(-20px -20px -2px ${b}%)`;if(lo===null){B.style.opacity=0;C.style.clipPath='none'}else B.style.opacity=1;F.style.left=a+'%';F.style.width=b-a+'%'};pinta();
  const mv=e=>{if(!on||done)return;const r=s.getBoundingClientRect(),x=Math.max(0,Math.min(100,(e.clientX-r.x)/r.width*100)),y=(e.clientY-r.y)/r.height;if(y<-.18||y>.36)return;if(lo===null)lo=hi=x;lo=Math.min(lo,x);hi=Math.max(hi,x);if(lo<7)lo=0;if(hi>93)hi=100;const w=hi-lo;if(w-last>5){last=w;son('rasga');s.classList.toggle('tie')}pinta();if(w>=86)abre()};
  s.onpointerdown=e=>{on=1;try{s.setPointerCapture(e.pointerId)}catch(x){}mv(e)};s.onpointermove=mv;s.onpointerup=s.onpointercancel=()=>{on=0;if(!done&&last<12){again(s,'no',500);l.querySelector('p').textContent='Más arriba: sigue la línea punteada con el dedo.'}};s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abre()}};
  function abre(){if(done)return;done=1;lo=0;hi=100;pinta();const g0=gl(),ws=dar||nextPack()||[];if(!dar){S.pk++;S.lp=nPh()}ws.forEach(w=>S.w.includes(w)||isP(w)||EXT[w]||dar&&TAB[w]?.sube||S.w.push(w));save();const g1=dar?[]:gl().filter(p=>!g0.includes(p)),all=[...ws,...g1];
    s.classList.add('roto');son('corte');l.querySelector('p').textContent='';l.querySelector('h2').textContent='';
    const m=document.createElement('div');m.className='mazo';box.append(m);all.forEach((w,j)=>{const c=document.createElement('div'),k=isP(w)?piece(w):EXT[w]?ficha1(w):chip(w,1);c.className='suelta';c.style.cssText=`--j:${j-(all.length-1)/2};--d:${.45+j*.45}s`;k.onpointerdown=k.onpointermove=null;k.onclick=()=>{speak(w==='へ'?'え':w);again(c,'toca',400)};c.append(k);m.append(c);setTimeout(()=>{son('vuela');speak(w==='へ'?'え':w)},480+j*450+(j?250*j:0));setTimeout(()=>pegar(),850+j*450)});
    const tx=[ws.includes('が')?'«が» es pegamento: va detrás de quien hace algo.':'',dar&&EXT[ws[0]]?'Son para leer. Las vas a ver en el cuento.':'',...g1.map(p=>({を:'«を» va detrás de lo que alguien come o bebe. Se dice «o».',に:'«に» va detrás de un lugar: dónde está, o adónde va.',は:'«は» habla de alguien que ya conocemos. Se dice «wa».',へ:'«へ» va después de un lugar y dice hacia dónde. Suena «e».',で:'«で» dice dónde haces algo, o con qué.'}[p])),ws.includes('ふる')?'En japonés la lluvia no viene: cae. Por eso «あめが ふる».':'',ws.includes('ちいさい')?'Esta tira de papel no es alguien. Pégala justo antes de alguien, sin pegamento.':'',ws.some(isNa)?`«${ws.find(isNa)}» es un adjetivo de otra familia: para pegarse a alguien pide un «な».`:''].filter(Boolean);
    setTimeout(()=>{if(!l.isConnected)return;s.remove();l.querySelector('h2').textContent=all.length>1?'¡Palabras nuevas!':'¡Palabra nueva!';l.querySelector('p').remove();tx.forEach(t=>{const p=document.createElement('p');p.textContent=t;box.append(p)});btn(box,dar?'Seguir':'Pegarlas en el muro',()=>{l.remove();if(luego)return luego();ui(0,ws);if(!nPh())$('say').textContent='Palabra, pegamento, palabra. Lo que pasa va siempre al final.'})},1300+all.length*450)}}
const kjs=k=>[...k].filter(c=>STROKES[c]),nst=k=>kjs(k).reduce((a,c)=>a+STROKES[c].length,0),wrall=async(k,cb)=>{let z=0;for(const c of kjs(k)){const b=z;await write(c,3,i=>cb(b+i));z+=STROKES[c].length}};
// Despertar una palabra: escribes su kanji y deja de ser texto
async function awake(w){if(PA[w])return awakeP(w);const vv=!!VS[w],[k,a,rd,nm]=KIN[w],d=KJ[S.k];const id=scr('<h2 style="margin:auto"></h2>',`<div style="position:absolute;inset:0;display:grid;place-items:center"><div id="aw" class="w0" style="width:min(62cqw,86cqh);aspect-ratio:1"></div></div>`);top_.firstChild.textContent=`${w} tiene kanji: ${vv?VS[w].ka+VS[w].e[0]:k}`;foot.style.gap='12px';mount($('aw'),a,BRD[a]||17);const n=nst(k),A=$('aw');speak(w);
  await wrall(k,i=>{const st=i>=n?4:1+Math.floor((i-1)/(n-1)*2.999);A.className=st<4?'w'+st:'';if(i<n)$('es').textContent=`${n-i===1?'Falta 1 trazo':'Faltan '+(n-i)+' trazos'}`});if(id!==run)return;
  S.aw.push(w);S.ul=S.tot||0;if(!S.w.includes(w))S.w.push(w);const pri=vv&&VERBK.filter(wk).length===1;save();jin(523,659,784,1047);A.className='hop';speak(k);
  await talk(nm,[{ねこ:'Por fin, un cuerpo. Ser dos letras era humillante.',さかな:'¿Tengo cuerpo? Qué bien. Un momento. ¿Tengo cuerpo de pescado?',あめ:'Vengo a arruinar el día. De nada.',みず:'¿Otra vez trabajo?',ゆき:'Soy la misma lluvia, pero con mejor prensa.',たべる:'¡HAMBRE! Perdón. Buenas tardes. ¡HAMBRE!',のむ:'Un sorbito y me voy. Eso dije hace cien años.',ねる:'Cinco minutos más.',いく:'¿A dónde? No importa. Ya salí.',つくる:'¡Pum! Sopa. ¡Pum! Silla. Perdón, me emociono.',いえ:'Límpiate los pies. Los vi.',くる:'',にわ:'Me regaron ayer. Fue el mejor día de mi vida.',やま:'…Hola. (Pausa de cien años.) …Linda letra.',つき:'No hacía falta un cuerpo entero. Con medio alcanzaba. Según el día.',ひ:'¡Hola! ¡Mírame! No, espera, no me mires. ¡Pero hola!',みる:'Te estoy viendo. No es una amenaza. Es literalmente lo único que hago.',でんしゃ:'Salgo en tres segundos. No espero a nadie. Bueno, a ti sí.',ごはん:'Me van a comer, ¿no? Está bien. Nací para esto.',はな:'Corté amarras. Bueno, raíces. Es lo mismo, pero duele más.',かわ:'¿Se te cayó algo? Ya no está aquí. Va por el puente, más o menos.',うみ:'¿Este barco es tuyo? Lo encontré. No estaba perdido, pero lo encontré.',えき:'Próxima parada: adentro.',くも:'¡PUM! Perdón. Estoy aprendiendo a tocar despacio.',てがみ:'Querido quien sea: tengo cien años de cosas que contarte. Uno.',まど:'No te estamos mirando. Bueno. Uno de nosotros, no.',たまご:'¿Ya es martes?',おんな:'Disculpa, ¿viste mi cuerpo? Estaba justo aquí abajo.',こ:'Bu. …¿Nada? Bu.',まつ:'¿Eres tú? No. Está bien. Sigo.',はしる:'¡HOLA! ¡CHAU! ¡HOLA OTRA VEZ!',しょくどう:'¿Mesa para cuántos? Da igual. Ya está puesta.',かみ:'Lea esto, por favor. Gracias. Ahora dé vuelta la hoja, por favor.',て:'Mucho gusto. Te daría la mano, pero soy todo lo que tengo.',にく:'…¿Me hablaste? No. Yo no tengo cara. Sigue mirando.',おちゃ:'Sopla. No tan fuerte. Me estás corriendo la cara.',しお:'Una pizquita, tesoro. Nunca me sobra. Cada vez queda menos de mí.',あらう:'¿Eso que tienes ahí es una mancha? No la mires. La estamos mirando nosotras.',かぞえる:'Ciento siete. Me falta una. ¿Qué tienes en el bolsillo?',けす:'Fuuu. Listo. ¿Ves? Ahora ya no ves. Yo sí.',よむ:'Silencio, por favor. Estoy en la parte buena.',かく:'Ay, perdón. ¿Esa camisa era blanca?',きく:'¿Qué? …No, si te oí. Es que me gusta que me lo cuenten dos veces.',あける:'¡PASEN! ¡Pasen todos! ¿No eran más?',わらう:'¡Ja! …Perdón. Es que recién ahora lo entendí.',たつ:'Me caí. No, no me caí. Ya estoy parado, ¿ves?',かう:'¿Cuánto cuesta? Lo llevo. ¿Qué es?',うる:'Uno, dos, tres… Me hablaste. Uno, dos, tres…',はなす:'¿Hola? ¿Hola? No cuelgues. Te cuento tres cosas. Las tres a la vez.'}[w],vv?`(${rd} ya no es solo una palabra. Es un objeto con ganas de ${CJ[w][2]}.)`:`(Desde ahora, ${isPl(w)?`${rd} ya no es una palabra. Ahora puedes entrar.`:`${rd} ya no es una palabra. Soy yo.`})`],A,220);if(id!==run)return;if(pri)await talk('Fude',['Un verbo con cuerpo. Eso cambia todo.','Pégalo en una frase y toca su terminación. El kanji queda quieto; lo que cuelga, cambia.','Empiezas con dos: que pase y que no pase.'],null);if(id===run)home()}
// Un papelito no despierta: aprende a escribirse. Quien habla es quien lo lleva puesto.
async function awakeP(w){const [k,,rd,ka]=KIN[w],l=face(front()),nm=front()===S.k?KJ[S.k].n:KIN[front()][3],adj=AA.includes(w),bd=17;const id=scr('<h2 style="margin:auto"></h2>',`<div style="position:absolute;inset:0;display:grid;place-items:center"><div id="aw" style="width:min(62cqw,80cqh);aspect-ratio:1"></div></div>`),A=$('aw');top_.firstChild.textContent=`${rd} se escribe ${ka}`;foot.style.gap='12px';A.style.transition='scale .6s cubic-bezier(.3,1.7,.5,1)';mount(A,l.a,bd,{a:w,no:0,off:1});speak(rd);const n=nst(k);
  await wrall(k,i=>{if(i<n)$('es').textContent=n-i===1?'Falta 1 trazo':`Faltan ${n-i} trazos`;again(A,'pop',500)});if(id!==run)return;const pri=!S.aw.some(x=>PA[x]);S.aw.push(w);S.ul=S.tot||0;save();mount(A,l.a,bd,{a:w,kj:1});A.style.scale={おおきい:1.25,ちいさい:.5}[w]||1;jin(523,659,784,1047);if(w==='はやく')again(A,'buz',900);speak(rd);
  await talk(nm,[{おおきい:'Desde aquí arriba se ve todo. Hasta tu falta de sueño.',ちいさい:'¿Por qué crecieron todos menos yo?',あかい:'No estoy enojado. Es el papel.',あつい:'¿Alguien puede abrir una ventana?',はやく:'Ya está. ¿Ya está? Ya está.',げんき:'¡Podría levantar una montaña! ¡O dos! ¿Dónde hay montañas?',しずか:'…',さむい:'¿Alguien dejó abierta la puerta del invierno?'}[w]],A,220);if(id!==run)return;
  if(isNa(w)&&!S.aw.some(x=>x!==w&&isNa(x)))await talk('Fude',[`Este es de otra familia. Para pegarse a alguien pide un な: ${ka}な猫.`,`Y si cierra la frase, usa だ, y para negar, じゃない: ${ka}じゃない.`],null);else if(pri)await talk('Fude',adj?['¿Ves? No llegó nadie nuevo. Un papelito solo cambia al que ya estaba.',`Va justo antes de alguien, sin pegamento. ${ka}猫: un gato ${aj(w,'m')}.`,'Y si cierra la frase, le cambia la cola, igual que a los verbos.']:['Este papelito se le pega a lo que pasa, no a alguien.'],null);if(id===run)home()}
