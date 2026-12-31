// Kanju en la computadora (Steam): una ventana con el mismo juego de la web, sin conexión.
const { app, BrowserWindow, ipcMain, Menu, protocol, net, session, shell, screen } = require('electron');
const { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } = require('node:fs');
const { randomBytes, randomUUID } = require('node:crypto');
const { createServer } = require('node:http');
const { dirname, join, normalize, sep } = require('node:path');
const { pathToFileURL } = require('node:url');

const WWW = app.isPackaged ? join(process.resourcesPath, 'www') : join(__dirname, '..', 'www');
// El avance queda atado a esta dirección (app://kanju): no cambiarla nunca
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
const REGLAS = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self' https://kanju.chaccal.com; object-src 'none'; base-uri 'none'; frame-src 'none'";

// Nada de buscar actualizaciones ni diccionarios: el juego solo se conecta para guardar con cuenta
for (const s of ['disable-component-update', 'disable-background-networking']) app.commandLine.appendSwitch(s);

if (!app.requestSingleInstanceLock()) app.quit();
else {
  let v = null;
  const DECK = process.env.SteamDeck === '1' || process.env.SteamGamepadUI === '1', MEDIDAS = () => join(app.getPath('userData'), 'ventana.json');

  // El avance en un archivo, para que Steam lo lleve de una computadora a otra (Auto-Cloud, ver docs/apps.md).
  // Se escribe al lado y después se cambia de nombre: si se corta la luz, queda el anterior entero
  const AVANCE = () => join(app.getPath('userData'), 'avance', 'kanju.json');
  ipcMain.on('avance-lee', e => { let f = null; try { const d = JSON.parse(readFileSync(AVANCE(), 'utf8')); if (typeof d.sello === 'string' && (d.avance === null || typeof d.avance === 'string')) f = d } catch {} e.returnValue = f });
  ipcMain.on('avance-guarda', (e, avance) => {
    e.returnValue = null;
    if (avance !== null && typeof avance !== 'string') return;
    try { const sello = randomUUID(), f = AVANCE(); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f + '.nuevo', JSON.stringify({ sello, avance })); renameSync(f + '.nuevo', f); e.returnValue = sello } catch {}
  });

  // Entrar con Google o Apple. Google no deja hacerlo dentro de una ventana del programa: se abre el navegador de la persona en
  // nuestra web (src/paginas/entrar.html) y la sesión vuelve a una puerta que este programa abre solo para sí mismo, en esta
  // computadora y por cinco minutos. «estado» asegura que lo que llega es la respuesta a este pedido
  let corta = null;
  ipcMain.handle('entra', (e, prov) => { corta?.(); if (prov !== 'google' && prov !== 'apple') return null; return new Promise((ok, no) => {
    const estado = randomBytes(24).toString('hex'), pagina = t => `<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>Kanju</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#17130F;color:#FFF1CF;font:22px system-ui,sans-serif;text-align:center"><p>${t}</p>`;
    const s = createServer((q, r) => {
      let d = ''; const di = (n, t) => { r.writeHead(n, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', connection: 'close' }); r.end(pagina(t)) };
      if (q.method !== 'POST') return di(404, 'Vuelve a Kanju.');
      q.on('data', c => { d += c; if (d.length > 4000) q.destroy() }); q.on('end', () => {
        const f = new URLSearchParams(d), sesion = f.get('sesion') || '';
        if (f.get('estado') !== estado || !/^[\w-]{20,100}$/.test(sesion)) return di(400, 'No se pudo entrar. Vuelve a Kanju y prueba de nuevo.');
        di(200, 'Listo. Ya puedes volver a Kanju.'); acaba({ sesion }); if (v) { if (v.isMinimized()) v.restore(); v.show(); v.focus() }
      });
    });
    const reloj = setTimeout(() => acaba(null), 3e5), acaba = x => { clearTimeout(reloj); s.close(); if (corta === fuera) corta = null; ok(x) }, fuera = () => acaba(null); corta = fuera;
    s.on('error', no); s.listen(0, '127.0.0.1', () => shell.openExternal(`https://kanju.chaccal.com/entrar.html?con=${prov}&puerto=${s.address().port}&estado=${estado}`).catch(x => { acaba(null); no(x) }));
  }) });

  function abre() {
    const pantalla = screen.getPrimaryDisplay().workAreaSize;
    let m = {}; try { m = JSON.parse(readFileSync(MEDIDAS(), 'utf8')) } catch {}
    v = new BrowserWindow({
      width: Math.min(m.w || 1280, pantalla.width), height: Math.min(m.h || 800, pantalla.height), minWidth: 480, minHeight: 480,
      fullscreen: DECK || !!m.completa, show: false, autoHideMenuBar: true, backgroundColor: '#17130F', title: 'Kanju',
      icon: join(__dirname, 'icono.png'),
      webPreferences: { preload: join(__dirname, 'previo.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false, backgroundThrottling: false },
    });
    if (m.max && !v.isFullScreen()) v.maximize();
    v.once('ready-to-show', () => v.show());
    v.on('close', () => { try { const b = v.getNormalBounds(); writeFileSync(MEDIDAS(), JSON.stringify({ w: b.width, h: b.height, max: v.isMaximized(), completa: v.isFullScreen() && !DECK })) } catch {} });
    // F11 o Alt+Enter: pantalla completa
    v.webContents.on('before-input-event', (e, t) => { if (t.type === 'keyDown' && !t.isAutoRepeat && (t.key === 'F11' || t.alt && t.key === 'Enter')) { e.preventDefault(); v.setFullScreen(!v.isFullScreen()) } });
    // Nada sale del juego: un enlace de internet se abre en el navegador de la persona
    v.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' } });
    v.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://kanju/')) e.preventDefault() });
    v.loadURL('app://kanju/index.html' + (process.argv.includes('--todo') && !app.isPackaged ? '?todo' : ''));
  }

  app.on('second-instance', () => { if (v) { if (v.isMinimized()) v.restore(); v.focus() } });
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    session.defaultSession.setSpellCheckerEnabled(false);
    session.defaultSession.setPermissionRequestHandler((w, p, responde) => responde(false));
    protocol.handle('app', async p => {
      const u = new URL(p.url), f = normalize(join(WWW, decodeURIComponent(u.pathname)));
      if (u.host !== 'kanju' || !f.startsWith(WWW + sep) || !existsSync(f)) return new Response('', { status: 404 });
      const r = await net.fetch(pathToFileURL(f).href);
      if (!f.endsWith('.html')) return r;
      return new Response(r.body, { headers: { 'content-type': 'text/html; charset=utf-8', 'content-security-policy': REGLAS } });
    });
    abre();
  });
}
