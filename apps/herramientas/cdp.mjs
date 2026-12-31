// Mira por dentro una app abierta con --remote-debugging-port (computadora) o con adb forward (Android).
export async function conecta(puerto, espera = 60000) {
  const t0 = Date.now(); let pag;
  while (!pag) {
    try { pag = (await (await fetch(`http://127.0.0.1:${puerto}/json`)).json()).find(p => p.type === 'page' && /kanju|localhost/.test(p.url)) } catch {}
    if (!pag) { if (Date.now() - t0 > espera) throw new Error('La app no abrió'); await new Promise(r => setTimeout(r, 500)) }
  }
  const ws = new WebSocket(pag.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no });
  // Al abrir, el juego le pregunta a su web si se puede guardar con cuenta. Sin internet, o si dice que no, sigue igual
  const SUYA = /https:\/\/kanju\.chaccal\.com\/api\//;
  let id = 0; const pend = new Map(), avisos = [];
  ws.onmessage = m => { const d = JSON.parse(m.data);
    if (d.id) { const [ok, no] = pend.get(d.id); pend.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result) }
    else if (d.method === 'Runtime.exceptionThrown') avisos.push('ERROR ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
    else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !SUYA.test(d.params.entry.text + d.params.entry.url)) avisos.push('ERROR ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
    else if (d.method === 'Network.requestWillBeSent' && /^https?:/.test(d.params.request.url) && !/^https?:\/\/localhost/.test(d.params.request.url) && !SUYA.test(d.params.request.url)) avisos.push('SALE A INTERNET ' + d.params.request.url) };
  const pide = (method, params = {}) => new Promise((ok, no) => { pend.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })) });
  for (const d of ['Runtime', 'Log', 'Network', 'Page']) await pide(d + '.enable');
  const js = async e => { const r = await pide('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value };
  const foto = async () => Buffer.from((await pide('Page.captureScreenshot', { format: 'png' })).data, 'base64');
  return { pide, js, foto, avisos, cierra: () => ws.close() };
}
