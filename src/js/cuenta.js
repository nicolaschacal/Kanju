// ================= Cuenta: guardar el avance con Google o Apple (opcional) =================
// Sin cuenta el juego funciona igual y todo queda en el dispositivo. Los botones solo aparecen si el servidor
// dice qué proveedores están configurados (GET /api/v1/config). Al servidor va el avance (con el nombre que la persona escribió en el juego) y nada más: ni correo ni nombre de la cuenta.
const LLAVE_C=TODO?'kanjuu-todo-cuenta':'kanjuu-cuenta',API='/api/v1/';let NUBE={},CT={};try{CT=JSON.parse(localStorage.getItem(LLAVE_C))||{}}catch(e){}
const guardaCT=()=>{try{CT.token?localStorage.setItem(LLAVE_C,JSON.stringify(CT)):localStorage.removeItem(LLAVE_C)}catch(e){}};
const pide=async(m,ruta,cuerpo,o={})=>{const r=await fetch(API+ruta,{method:m,headers:{...(cuerpo?{'Content-Type':'application/json'}:{}),...(CT.token?{Authorization:'Bearer '+CT.token}:{})},body:cuerpo?JSON.stringify(cuerpo):undefined,...o});const d=await r.json().catch(()=>({}));return{ok:r.ok,st:r.status,d}};
const local=()=>{try{return JSON.parse(localStorage.getItem(LLAVE))||{}}catch(e){return{}}};
// Reemplaza el avance de este dispositivo por el de la cuenta
const adopta=(p,v)=>{CT.ver=v;CT.sucio=0;guardaCT();try{localStorage.setItem(LLAVE,JSON.stringify(p||{}))}catch(e){}alGuardar=null;location.reload()};
const vencida=()=>{CT={};guardaCT()};
let subeT=0,subiendo=null;
function sube(o){clearTimeout(subeT);return subiendo??=(async()=>{const n=CT.sucio;const r=await pide('PUT','progreso',{progreso:local(),version:CT.ver|0},o);
  if(r.ok){CT.ver=r.d.version;if(CT.sucio===n)CT.sucio=0;guardaCT();if(CT.sucio)subeT=setTimeout(()=>sube().catch(()=>{}),2500);return true}
  if(r.st===409){if(r.d.gana==='cuenta'){adopta(r.d.progreso,r.d.version);return true}CT.ver=r.d.version;guardaCT();subeT=setTimeout(()=>sube().catch(()=>{}),300)}
  if(r.st===401)vencida();return false})().finally(()=>subiendo=null)}
async function iniciaCuenta(){if(TODO||!/^http/.test(location.protocol))return;
  alGuardar=()=>{if(!CT.token)return;CT.sucio=(CT.sucio|0)+1;guardaCT();clearTimeout(subeT);subeT=setTimeout(()=>sube().catch(()=>{}),2500)};
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&CT.token&&CT.sucio)sube({keepalive:true}).catch(()=>{})});
  try{const r=await pide('GET','config');if(r.ok)NUBE=r.d}catch(e){return}
  if(CT.token){try{if(CT.sucio)return await sube();const r=await pide('GET','progreso');if(r.st===401)vencida();else if(r.ok&&r.d.version!==CT.ver&&!CT.sucio)adopta(r.d.progreso,r.d.version)}catch(e){}return}
  CASA.ofrece()}
const guion=u=>new Promise((ok,mal)=>{const s=document.createElement('script');s.src=u;s.async=true;s.onload=ok;s.onerror=()=>{s.remove();mal(new Error('red'))};document.head.append(s)});
const PROV={google:'Google',apple:'Apple'};
// o: { t, p, luego } cuando se entra para otra cosa, como comprar
function entraCuenta(o={}){const h=hoja(o.t||'Guardar mi avance',[]),c=h.firstChild;c.querySelector('h2').insertAdjacentHTML('afterend','<p>'+(o.p||'Si cambias de teléfono, sigues donde ibas.')+' No guardamos tu correo.</p><div class="prov"></div><p class="av2" role="status"></p><p class="chico"><a href="/privacidad.html" target="_blank" rel="noopener">Privacidad</a></p>');
  const P=c.querySelector('.prov'),A=c.querySelector('.av2'),mal=t=>A.textContent=t||'No se pudo entrar. Prueba de nuevo.';let ocupado=0;
  const listo=async(proveedor,idToken)=>{if(ocupado||!idToken)return;ocupado=1;A.textContent='Guardando…';try{const r=await pide('POST','cuenta',{proveedor,idToken,progreso:local()});if(!r.ok)throw 0;CT={token:r.d.token,prov:proveedor,ver:r.d.version,sucio:0};guardaCT();if(r.d.gana==='cuenta'){if(o.luego)try{sessionStorage.setItem('kanju-compra','1')}catch(e){}return adopta(r.d.progreso,r.d.version)}h.remove();if(o.luego)return o.luego();if(COBRA)alDia().catch(()=>{});hoja('Listo, tu avance está guardado',[['Seguir',()=>{if(document.querySelector('.usu')){document.querySelector('.usu').closest('.pan').remove();usuario()}}]]).querySelector('.link')?.remove()}catch(e){mal()}ocupado=0};
  if(NUBE.google){const d=document.createElement('div');d.className='g';P.append(d);(window.google?.accounts?Promise.resolve():guion('https://accounts.google.com/gsi/client')).then(()=>{google.accounts.id.initialize({client_id:NUBE.google,callback:r=>listo('google',r.credential)});google.accounts.id.renderButton(d,{type:'standard',theme:'filled_black',shape:'pill',size:'large',text:'continue_with',locale:'es',width:280})}).catch(()=>mal('Sin conexión con Google. Prueba de nuevo.'))}
  if(NUBE.apple){const b=btn(P,'',async()=>{try{const r=await AppleID.auth.signIn();await listo('apple',r?.authorization?.id_token)}catch(e){if(!/cancel|closed/i.test(e?.error||''))mal()}},'manzana');b.disabled=true;b.innerHTML='<svg width="17" height="20" viewBox="0 0 17 20" fill="currentColor" aria-hidden="true"><path d="M13.9 10.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8C4.400 5.400 3 6.300 2.200 7.700.500 10.500 1.800 14.700 3.400 17c.8 1.100 1.700 2.400 3 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3.100.7 2.100-1.100 2.900-2.300c.9-1.300 1.300-2.600 1.300-2.600s-2.800-1.100-2.800-3.800zM11.600 3.700c.6-.8 1.100-1.900 1-3-.900 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1 .1 2.100-.5 2.700-1.300z"/></svg>Continuar con Apple';
    (window.AppleID?Promise.resolve():guion('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/es_ES/appleid.auth.js')).then(()=>{AppleID.auth.init({clientId:NUBE.apple,scope:'',redirectURI:location.origin+'/',usePopup:true});b.disabled=false}).catch(()=>mal('Sin conexión con Apple. Prueba de nuevo.'))}}
// La fila de «Usuario»: guardar, o ver con qué cuenta se guarda
function filaCuenta(f){if(CT.token)return f('Guardado con '+PROV[CT.prov],()=>hoja('Tu avance se guarda con '+PROV[CT.prov],[['Cerrar sesión en este dispositivo',saleCuenta],['Eliminar mi cuenta',()=>hoja(CT.pase?`Se borra tu cuenta, lo que guardaste en ella y tu Kanju completo.${CT.pase.hasta?' Tu suscripción se cancela.':''} No se puede recuperar.`:'Se borra tu cuenta y lo que guardaste en ella. Lo de este dispositivo se queda.',[['Mejor no',()=>{}],['Sí, eliminar',borraCuenta]])]]));
  if(NUBE.google||NUBE.apple)f('Guardar mi avance',()=>entraCuenta())}
const avisoRed=()=>hoja('Sin conexión. No cambiamos nada: prueba de nuevo en un rato.',[]);
async function saleCuenta(){try{if(CT.sucio&&!await sube())return avisoRed();await pide('DELETE','sesion')}catch(e){return avisoRed()}alGuardar=null;vencida();try{localStorage.removeItem(LLAVE);localStorage.removeItem(LLAVE_H)}catch(e){}location.reload()}
async function borraCuenta(){try{const r=await pide('DELETE','cuenta');if(!r.ok&&r.st!==401)return avisoRed()}catch(e){return avisoRed()}vencida();if(HV)return cierraCuentos();document.querySelector('.usu')?.closest('.pan').remove();usuario()}
// «Empezar de nuevo» también vacía la copia de la cuenta; si no, volvería sola al recargar
async function empiezaDeNuevo(){alGuardar=null;clearTimeout(subeT);if(CT.token){try{if(subiendo)await subiendo;let r=await pide('PUT','progreso',{progreso:{},version:CT.ver|0,fuerza:1});if(!r.ok&&r.st!==401)throw 0;CT.ver=r.d.version;CT.sucio=0;r.st===401?vencida():guardaCT()}catch(e){iniciaCuenta();return avisoRed()}}try{localStorage.removeItem(LLAVE)}catch(x){}location.reload()}
