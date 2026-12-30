// ================= Teclado, en pantallas grandes =================
// Flechas para moverse, Enter para tocar, Escape para volver y Retroceso para despegar la última pieza
{const ve=e=>{if(e.disabled||e.closest('[inert],.copia,.vieja'))return false;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>4&&r.height>4&&c.visibility!=='hidden'&&c.pointerEvents!=='none'};
const capa=()=>document.querySelector('.hoja>div')||(JU.classList.contains('fuera')?document.querySelector('#st>div:not(.vieja)'):[...JU.querySelectorAll('.sheet,.lay,.pan')].pop()||document.getElementById('app'));
const botones=()=>[...(capa()?.querySelectorAll('button')||[])].filter(ve);
const va=d=>{const L=botones(),a=document.activeElement;if(!L.length)return;if(!L.includes(a)){const q=L.find(e=>e.dataset.sigue)||L.find(e=>e.closest('#tray'))||L.find(e=>e.closest('.rueda,article,.ops2'))||L[0];return q.focus({focusVisible:true})}
  const r=a.getBoundingClientRect(),X=r.x+r.width/2,Y=r.y+r.height/2;let m=null;for(const e of L){if(e===a)continue;const q=e.getBoundingClientRect(),dx=q.x+q.width/2-X,dy=q.y+q.height/2-Y,p=d==='x+'?dx:d==='x-'?-dx:d==='y+'?dy:-dy,o=Math.abs(d[0]==='x'?dy:dx);if(p<6||d[0]==='x'&&o>Math.max(r.height,q.height)*.7)continue;const z=p+o*(d[0]==='x'?3:.6);if(!m||z<m.z)m={z,e}}
  if(m){m.e.focus({focusVisible:true,preventScroll:true});m.e.scrollIntoView?.({block:'nearest',behavior:'smooth'})}};
addEventListener('keydown',v=>{if(!GR||v.target.tagName==='INPUT'||v.ctrlKey||v.metaKey||v.altKey)return;const D={ArrowRight:'x+',ArrowLeft:'x-',ArrowDown:'y+',ArrowUp:'y-'}[v.key],fuera=JU.classList.contains('fuera'),C=capa();
  if(document.querySelector('.escudo'))return v.preventDefault();
  if(D){v.preventDefault();const e=document.querySelector('#st>div:not(.vieja)');if(fuera&&e?.va&&D[0]==='x')return e.va(D==='x+'?1:-1);return va(D)}
  if(v.key==='Escape'){const b=botones();(b.find(e=>e.getAttribute('aria-label')==='Cerrar')||b.find(e=>e.classList.contains('xx'))||b.find(e=>e.getAttribute('aria-label')==='Volver al inicio')||b.find(e=>e.textContent==='Cerrar'))?.click();return}
  if(v.key==='Backspace'){const p=[...document.querySelectorAll('#ln [data-i]')].pop();if(p){v.preventDefault();p.click()}return}
  if((v.key==='Enter'||v.key===' ')&&!botones().includes(document.activeElement)){const b=fuera?botones().find(e=>e.dataset.sigue)||(botones().length===1?botones()[0]:null):null;if(b){v.preventDefault();b.click()}}})}
