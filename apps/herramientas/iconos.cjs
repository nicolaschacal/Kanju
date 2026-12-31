// Dibuja el ícono y la pantalla de arranque con los tres ojos de la portada, y los reparte en iOS, Android y escritorio.
//   npm run iconos      (después de npm run arma). Solo hace falta si cambia la portada.
const { app, BrowserWindow, nativeImage } = require('electron');
const { writeFileSync, mkdirSync, existsSync, readdirSync, rmSync, statSync } = require('node:fs');
const { join, dirname } = require('node:path');
const A = join(__dirname, '..'), RES = join(A, 'android/app/src/main/res'), IOS = join(A, 'ios/App/App/Assets.xcassets');
const { deflateSync, crc32 } = require('node:zlib');
// PNG sin canal alfa: el App Store rechaza un ícono que lo tenga
const sinAlfa = png => {
  const im = nativeImage.createFromBuffer(png), { width: w, height: h } = im.getSize(), b = im.toBitmap(), f = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, o = y * (w * 3 + 1) + 1 + x * 3; f[o] = b[i + 2]; f[o + 1] = b[i + 1]; f[o + 2] = b[i] }
  const trozo = (t, d) => { const c = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), r = Buffer.alloc(4); l.writeUInt32BE(d.length); r.writeUInt32BE(crc32(c)); return Buffer.concat([l, c, r]) };
  const cab = Buffer.alloc(13); cab.writeUInt32BE(w, 0); cab.writeUInt32BE(h, 4); cab[8] = 8; cab[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), trozo('IHDR', cab), trozo('IDAT', deflateSync(f, { level: 9 })), trozo('IEND', Buffer.alloc(0))]);
};
const pon = (f, b) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, b) }, w = ms => new Promise(r => setTimeout(r, ms));
app.commandLine.appendSwitch('force-device-scale-factor', '1');
app.whenReady().then(async () => {
  const v = new BrowserWindow({ width: 1280, height: 800, show: false, webPreferences: { offscreen: true } });
  await v.loadFile(join(A, 'www/index.html')); await w(3500);
  const ojos = await v.webContents.executeJavaScript(`[...document.querySelectorAll('#st svg.mira')].slice(0,3).map(s=>{const c=s.cloneNode(true);c.querySelectorAll('.hp').forEach(x=>x.remove());/* los párpados felices */return c.innerHTML})`);
  if (ojos.length !== 3) throw new Error('No encontré los tres ojos de la portada');
  // [x, y, radio] de cada ojo en un lienzo de 1024, en el mismo orden que en la portada: verde, rojo, azul
  const LUGAR = [[306, 312, 208], [736, 424, 208], [424, 734, 208]];
  const trio = LUGAR.map(([x, y, r], i) => `<g transform="translate(${x} ${y}) scale(${r / 30})">${ojos[i].replace(/id="(\w+)"/g, `id="$1x${i}"`).replace(/url\(#(\w+)\)/g, `url(#$1x${i})`)}</g>`).join('');
  // Dibuja el trío en un lienzo ancho × alto, con ese tamaño, centrado
  async function dibuja(ancho, alto, trioPx, fondo) {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${ancho}" height="${alto}">${fondo ? `<rect width="100%" height="100%" fill="${fondo}"/>` : ''}<svg x="${(ancho - trioPx) / 2}" y="${(alto - trioPx) / 2}" width="${trioPx}" height="${trioPx}" viewBox="0 0 1024 1024">${trio}</svg></svg>`;
    const d = await v.webContents.executeJavaScript(`new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=${ancho};c.height=${alto};c.getContext('2d').drawImage(i,0,0);ok(c.toDataURL('image/png'))};i.onerror=()=>no(new Error('svg'));i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(${JSON.stringify(s)})})`);
    return Buffer.from(d.split(',')[1], 'base64');
  }
  const N = '#17130F', DENS = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  pon(join(A, 'arte/icono.png'), sinAlfa(await dibuja(1024, 1024, 960, N)));
  pon(join(A, 'arte/arranque.png'), await dibuja(1290, 2796, 480, N));
  // iPhone y iPad
  for (const [c, f, n] of [['AppIcon.appiconset', 'AppIcon-1024.png', 0], ['Splash.imageset', 'arranque', 1]]) {
    const d = join(IOS, c); if (existsSync(d)) readdirSync(d).filter(x => x.endsWith('.png')).forEach(x => rmSync(join(d, x)));
    if (!n) { pon(join(d, f), sinAlfa(await dibuja(1024, 1024, 960, N))); pon(join(d, 'Contents.json'), JSON.stringify({ images: [{ filename: f, idiom: 'universal', platform: 'ios', size: '1024x1024' }], info: { author: 'xcode', version: 1 } }, null, 2) + '\n') }
    else { for (const k of [1, 2, 3]) pon(join(d, `${f}@${k}x.png`), await dibuja(160 * k, 160 * k, 160 * k)); pon(join(d, 'Contents.json'), JSON.stringify({ images: [1, 2, 3].map(k => ({ filename: `${f}@${k}x.png`, idiom: 'universal', scale: k + 'x' })), info: { author: 'xcode', version: 1 } }, null, 2) + '\n') }
  }
  // Android: ícono adaptativo (108 dp, visibles los 72 del centro), íconos viejos y arranque
  for (const [d, k] of Object.entries(DENS)) {
    const m = join(RES, 'mipmap-' + d), q = x => Math.round(x * k);
    pon(join(m, 'ic_launcher_foreground.png'), await dibuja(q(108), q(108), q(58)));
    const forma = async r => { const i = await dibuja(q(48), q(48), q(40), N); const u = await v.webContents.executeJavaScript(`new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=${q(48)};const x=c.getContext('2d');x.beginPath();x.roundRect(0,0,${q(48)},${q(48)},${q(48) * r});x.clip();x.drawImage(i,0,0);ok(c.toDataURL())};i.src='data:image/png;base64,${i.toString('base64')}'})`); return Buffer.from(u.split(',')[1], 'base64') };
    pon(join(m, 'ic_launcher.png'), await forma(.2)); pon(join(m, 'ic_launcher_round.png'), await forma(.5));
    pon(join(RES, 'drawable-' + d, 'arranque.png'), await dibuja(q(288), q(288), q(150)));
  }
  // Computadora
  pon(join(A, 'escritorio/icono.png'), await dibuja(512, 512, 480, N));
  const T = [16, 24, 32, 48, 64, 128, 256], P = []; for (const t of T) P.push(await dibuja(t, t, t * .94, N));
  const cab = Buffer.alloc(6 + 16 * T.length); cab.writeUInt16LE(1, 2); cab.writeUInt16LE(T.length, 4); let o = cab.length;
  T.forEach((t, i) => { const p = 6 + 16 * i; cab[p] = cab[p + 1] = t % 256; cab.writeUInt16LE(1, p + 4); cab.writeUInt16LE(32, p + 6); cab.writeUInt32LE(P[i].length, p + 8); cab.writeUInt32LE(o, p + 12); o += P[i].length });
  pon(join(A, 'arte/icono.ico'), Buffer.concat([cab, ...P]));
  console.log('Íconos y arranque listos'); app.exit(0);
}).catch(e => { console.error(e); app.exit(1) });
