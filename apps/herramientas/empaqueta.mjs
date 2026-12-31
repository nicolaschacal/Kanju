// Arma el programa de escritorio en apps/dist: una carpeta por sistema, tal como la pide Steam (sin instalador).
//   npm run steam                  Windows y Linux (Steam Deck)
//   npm run steam -- win32         solo Windows
import { packager } from '@electron/packager';
import { readFileSync as lee, renameSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const A = fileURLToPath(new URL('..', import.meta.url)), pide = process.argv.slice(2);
if (!existsSync(A + 'www/index.html')) throw new Error('Falta www/: corre antes «npm run arma»');
const version = process.env.VERSION_NAME || JSON.parse(lee(A + 'package.json')).version;
for (const platform of pide.length ? pide : ['win32', 'linux']) {
  const [ruta] = await packager({
    dir: A + 'escritorio', out: A + 'dist', overwrite: true, platform, arch: 'x64', asar: true, prune: false,
    name: 'Kanju', executableName: platform === 'linux' ? 'kanju' : 'Kanju', appVersion: version, buildVersion: version,
    electronVersion: JSON.parse(lee(A + 'node_modules/electron/package.json')).version,
    icon: A + 'arte/icono.ico', extraResource: [A + 'www'], appCopyright: 'Chaccal Games',
    win32metadata: { CompanyName: 'Chaccal Games', ProductName: 'Kanju', FileDescription: 'Kanju' },
  });
  const sal = `${A}dist/${platform === 'win32' ? 'windows' : platform}`;
  rmSync(sal, { recursive: true, force: true }); renameSync(ruta, sal);
  console.log('Listo:', sal);
}
