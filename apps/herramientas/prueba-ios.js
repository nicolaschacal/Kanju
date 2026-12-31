// Solo para comprobar en el simulador de GitHub (apps-prueba.yml): se agrega a la copia de esa compilación, nunca a la app que se publica.
addEventListener('load', async () => {
  const w = ms => new Promise(r => setTimeout(r, ms)), di = (t, ok, x = '') => console.log('KANJU ' + (ok ? 'BIEN ' : 'MAL ') + t + (x ? ' · ' + x : ''));
  addEventListener('error', e => di('error: ' + e.message, false)); addEventListener('unhandledrejection', e => di('promesa: ' + e.reason, false));
  const P = Capacitor.Plugins.Preferences;
  try {
    if (sessionStorage.borre) { await w(2000); di('si el sistema borra el avance, vuelve de la copia', !!localStorage.getItem('kanjuu-cuento')); return console.log('KANJU FIN') }
    await w(9000);
    di('pantalla', true, innerWidth + 'x' + innerHeight + ' ' + (document.documentElement.className || 'telefono') + ' muesca ' + getComputedStyle(document.getElementById('seg')).padding);
    const l = await Promise.all([['400 40px "Potta One"', '木火'], ['700 20px "Zen Maru Gothic"', 'ねこ'], ['500 20px "Zen Maru Gothic"', 'Kanju'], ['900 20px "Zen Maru Gothic"', 'Kanju']].map(([f, t]) => document.fonts.load(f, t).then(x => x.length)));
    di('las letras vienen adentro', !l.includes(0), l.join());
    const i = await (await fetch('voz/voces.json')).json(), a = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 44100, 44100); let n = 0, m = [];
    for (const p in i) { const r = await fetch('voz/' + p + '.mp3'), b = await r.arrayBuffer(), k = Object.values(i[p])[0]; try { const d = await a.decodeAudioData(b.slice(k[0], k[0] + k[1])); d.duration > .05 ? n++ : m.push(p) } catch (e) { m.push(p) } }
    di('las voces se abren', !m.length, n + ' paquetes ' + m.join());
    di('la entrada con Apple responde', KanjuApp.entradas({ app: true, google: null }).apple && await Promise.race([Capacitor.Plugins.SocialLogin.initialize({ apple: { redirectUrl: '' } }).then(() => true), w(5000)]));
    document.querySelector('[aria-label="Toca la oscuridad"]').click(); console.log('KANJU TOCA'); await w(8000);
    di('empieza el primer cuento', !document.getElementById('juego').classList.contains('fuera'));
    di('guarda el avance', !!localStorage.getItem('kanjuu-cuento'));
    let c = 0; for (let q = 0; q < 12 && !c; q++) { c = !!(await P.get({ key: 'kanjuu-cuento' })).value; if (!c) await w(1500) }
    di('hay copia del avance en el teléfono', c);
    await w(4000); sessionStorage.borre = 1; localStorage.clear(); location.reload();
  } catch (e) { di('se cortó: ' + e.message, false); console.log('KANJU FIN') }
});
