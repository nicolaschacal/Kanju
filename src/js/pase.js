// ================= Kanju completo: quién lo tiene, comprarlo y recuperarlo =================
// Nada de esto se ve si el juego se arma sin PAGO=1. El servidor decide: aquí solo se pregunta, se muestra y se guardan los cuentos que manda.
let PRE={precio:null,pide:0}; // lo que respondió GET /api/v1/pase
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],dia=t=>{const d=new Date(t);return`${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`};
const plata=p=>p.moneda+' '+(/^(JPY|KRW|CLP|VND)$/.test(p.moneda)?p.monto:(p.monto/100).toFixed(2));
const cadaCuanto=p=>{if(!p.cada)return'';const{n,que}=p.cada,q={day:['al día','días'],week:['por semana','semanas'],month:['al mes','meses'],year:['al año','años']}[que];return n===1?q[0]:`cada ${n} ${q[1]}`};
const veterano=()=>ORDEN.slice(1).some(h=>prog(h)>0);
async function cargaPrecio(){PRE.pide=1;try{const r=await pide('GET','pase');if(r.ok)PRE={...r.d,pide:0};else if(r.st===401)vencida()}catch(e){}PRE.pide=0}
const cierraCuentos=()=>{try{localStorage.removeItem(LLAVE_H)}catch(e){}location.reload()};
// Trae los cuentos si faltan o si cambiaron. Quedan en el dispositivo: después se juega igual sin conexión
async function traeCuentos(){const r=await pide('GET','cuentos?v='+HV);if(!r.ok)throw new Error('cuentos');if(!r.d.c)return;llena(r.d.c);HV=r.d.v;try{localStorage.setItem(LLAVE_H,JSON.stringify(r.d))}catch(e){}traduce();carga()}
async function alDia(){if(!COBRA)return;if(!CT.token){if(HV)cierraCuentos();return}
  const r=await pide('GET','pase');if(r.st===401){vencida();if(HV)cierraCuentos();return}if(!r.ok)return;PRE={...r.d,pide:0};
  // si venía de «Restaurar» o de comprar y la página se recargó con el avance de la cuenta, se termina de buscar su compra
  let busca=0;try{busca=sessionStorage.getItem('kanju-compra');sessionStorage.removeItem('kanju-compra')}catch(e){}if(busca&&!PRE.pase){const q=await pide('POST','pase');if(q.ok)PRE.pase=q.d.pase}
  CT.pase=PRE.pase;guardaCT();if(!CT.pase){if(HV)cierraCuentos();return}
  const antes=HV;await traeCuentos();if(!antes)CASA.refresca()}
async function iniciaPase(){if(!COBRA||TODO||!/^http/.test(location.protocol))return;try{await alDia()}catch(e){}}

// ---------- Comprar ----------
const abre_=async p=>{CT.pase=p;guardaCT();await traeCuentos();son('gran');CASA.abierto()};
async function compra(dibuja){if(!CT.token){if(!NUBE.google&&!NUBE.apple)return avisoRed();return entraCuenta({t:'Primero, tu cuenta',p:'Tu compra queda ahí y la tienes en cualquier teléfono.',luego:()=>compra(dibuja)})}
  const libre=()=>{PRE.pide=0;dibuja()};PRE.pide=1;dibuja();
  try{const r=await pide('POST','compra');if(r.st===409){PRE.pide=0;return await restaura()}if(r.st===401){vencida();PRE.pide=0;return compra(dibuja)}if(!r.ok)throw 0;
    if(!window.Paddle)await guion('https://cdn.paddle.com/paddle/v2/paddle.js');let pago=0;
    const aviso=ev=>{if(ev.name==='checkout.completed'){pago=1;confirma().finally(libre)}else if(ev.name==='checkout.closed'&&!pago)libre()};
    if(r.d.clave.startsWith('test_'))Paddle.Environment.set('sandbox');Paddle.Initialized?Paddle.Update({eventCallback:aviso}):Paddle.Initialize({token:r.d.clave,eventCallback:aviso});
    Paddle.Checkout.open({transactionId:r.d.id,settings:{displayMode:'overlay',theme:'light',locale:'es'}})}catch(e){libre();hoja('No pudimos abrir el pago. No se cobró nada: prueba de nuevo en un rato.',[])}}
// Pagado. El servidor lo confirma con Paddle, que a veces tarda unos segundos
async function confirma(){for(let i=0;i<10;i++){try{const r=await pide('POST','pase');if(r.ok&&r.d.pase){try{Paddle.Checkout.close()}catch(e){}return await abre_(r.d.pase)}}catch(e){}await new Promise(r=>setTimeout(r,1500))}
  try{Paddle.Checkout.close()}catch(e){}const h=hoja('Tu pago está en camino',[['Revisar otra vez',()=>restaura()]]);h.querySelector('h2').insertAdjacentHTML('afterend','<p>Puede tardar unos minutos en confirmarse. No hace falta pagar de nuevo.</p>')}
// «Restaurar»: la misma cuenta, la misma compra. También abre el regalo a quien ya jugaba
async function restaura(){if(!CT.token){if(!NUBE.google&&!NUBE.apple)return avisoRed();return entraCuenta(PRE.regalo&&veterano()?{t:'Guarda tu avance y sigue gratis',luego:restaura}:{t:'Entra con la cuenta de tu compra',p:'La misma de Google o de Apple.',luego:restaura})}
  let r;try{if(CT.sucio)await sube();r=await pide('POST','pase');if(r.ok&&r.d.pase)return await abre_(r.d.pase)}catch(e){r=null}if(!r?.ok)return avisoRed();
  hoja('No hay una compra en esta cuenta',[]).querySelector('h2').insertAdjacentHTML('afterend','<p>Si pagaste con otra, cierra sesión en tu perfil y entra con esa. Si no aparece, escribe a <a href="mailto:support@chaccal.com" style="color:inherit">support@chaccal.com</a>.</p>')}

// ---------- La fila del perfil ----------
function filaPase(f){if(!COBRA||TODO)return;const p=CT.pase,L=ORDEN.slice(1).filter(debe).length;
  if(!p){const q=()=>`${L} cuentos más`+(PRE.precio&&!(PRE.regalo&&veterano())?' · '+plata(PRE.precio)+(PRE.precio.cada?' '+cadaCuanto(PRE.precio):''):'');f(`<b>Kanju completo</b><small class="kc">${q()}</small>`,()=>CASA.muralla());
    if(!PRE.precio&&!PRE.pide)cargaPrecio().then(()=>{const e=document.querySelector('.kc');if(e)e.textContent=q()});return}
  f('<b>Kanju completo</b><small>'+(p.hasta?'Suscripción activa':'Ya es tuyo')+'</small>',()=>{const h=hoja('Kanju completo',p.recibo?[[p.hasta?'Administrar mi suscripción':'Ver mi recibo',recibo]]:[]);
    h.querySelector('h2').insertAdjacentHTML('afterend',`<p>${p.origen==='regalo'?'Ya jugabas antes de que se cobrara: es tuyo, con cada cuento nuevo.':p.hasta?`Tienes todos los cuentos hasta el ${dia(p.hasta)}. Ahí puedes cancelar o cambiar cómo pagas.`:`Lo compraste el ${dia(p.desde)}. Incluye cada cuento nuevo.`}</p>`)})}
async function recibo(){const v=open('','_blank');try{const r=await pide('GET','compra');if(!r.ok||!/^https:\/\//.test(r.d.url||''))throw 0;v?v.location=r.d.url:location.href=r.d.url}catch(e){v?.close();avisoRed()}}
