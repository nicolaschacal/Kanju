// Lo que el juego necesita solo cuando vive en una app. En la web no se carga.
(() => {
  const C = window.Capacitor, PC = window.KanjuPC;
  if (PC) return computadora(PC);
  if (!C?.isNativePlatform?.()) return;
  const P = C.Plugins, LLAVE = 'kanjuu-cuento', MARCA = 'kanju-app';
  const local = k => { try { return localStorage.getItem(k) } catch (e) { return null } };

  // ---- El avance, con copia en el teléfono ----
  // El sistema puede vaciar el localStorage de una app si le falta espacio. Se guarda una copia en Preferences y,
  // si un día falta todo, se recupera. MARCA distingue eso de «Empezar de nuevo», que borra a propósito.
  if (P.Preferences) {
    let lista = 0, ultima;
    const copia = () => {
      if (!lista) return;
      const v = local(LLAVE);
      if (v === ultima || v === null && !local(MARCA)) return;
      ultima = v;
      (v === null ? P.Preferences.remove({ key: LLAVE }) : P.Preferences.set({ key: LLAVE, value: v })).catch(() => { ultima = undefined });
    };
    const empieza = () => { try { localStorage.setItem(MARCA, '1') } catch (e) {} lista = 1; copia() };
    if (local(MARCA) || local(LLAVE)) empieza();
    else P.Preferences.get({ key: LLAVE }).then(({ value }) => {
      if (!value || local(LLAVE)) return empieza();
      localStorage.setItem(LLAVE, value); localStorage.setItem(MARCA, '1'); location.reload();
    }).catch(empieza);
    setInterval(copia, 3000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) copia() });
  }

  // ---- Guardar con la cuenta del teléfono: Google y Apple en iPhone, Google en Android (la usa src/js/cuenta.js) ----
  // Los identificadores son públicos y salen de apps/cuentas.json. Sin ellos, el botón de Google no aparece.
  const ID = window.KANJU_IDS || {}, IOS = C.getPlatform() === 'ios', S = P.SocialLogin;
  if (S) {
    const google = !!ID.googleWeb && (!IOS || !!ID.googleIos);
    let lista = null;
    const prepara = () => lista ??= S.initialize({
      ...(google ? { google: { webClientId: ID.googleWeb, mode: 'online', ...(IOS ? { iOSClientId: ID.googleIos, iOSServerClientId: ID.googleWeb } : {}) } } : {}),
      ...(IOS ? { apple: { redirectUrl: '' } } : {}),
    }).catch(e => { lista = null; throw e });
    const pide = async p => { await prepara(); return (await S.login({ provider: p, options: p === 'apple' ? { scopes: [] } : {} }))?.result };
    window.KanjuApp = {
      web: 'https://kanju.chaccal.com',
      // d: lo que dice el servidor. «app» falta mientras la web publicada no acepte todavía a las apps
      entradas: d => ({ google: !!(d.app && d.google && google), apple: !!(d.app && IOS) }),
      // El identificador firmado por Google o Apple, o null si la persona se arrepintió
      entra: async p => { try { return (await pide(p))?.idToken || null } catch (e) { if (/cancel|1001|dismiss/i.test(String(e?.message || e?.code || e))) return null; throw e } },
      // Apple pide cortar su permiso al borrar la cuenta: hace falta un código nuevo. Si no se da, se borra igual
      antesDeBorrar: async p => { if (p !== 'apple' || !IOS) return; try { const c = (await pide('apple'))?.accessToken?.token; return c ? { appleCode: c } : undefined } catch (e) {} },
      sale: async () => { try { await prepara() } catch (e) { return } for (const p of [google && 'google', IOS && 'apple']) if (p) await S.logout({ provider: p }).catch(() => {}) },
    };
  }

  // ---- La pantalla de arranque se va cuando ya está la portada ----
  const t0 = Date.now(), mira = () => {
    if (document.querySelector('#st>div') || Date.now() - t0 > 4000) return P.SplashScreen?.hide().catch(() => {});
    setTimeout(mira, 50);
  };
  addEventListener('DOMContentLoaded', mira);

  // ---- El botón «atrás» de Android: hace lo mismo que la flecha o la cruz que se ve; en el inicio, sale ----
  if (C.getPlatform() === 'android') P.App?.addListener('backButton', () => {
    if (document.querySelector('.escudo')) return;
    const ju = document.getElementById('juego'), ve = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return !e.disabled && !e.closest('[inert],.copia,.vieja') && r.width > 4 && r.height > 4 && c.visibility !== 'hidden' && c.pointerEvents !== 'none' };
    const capa = document.querySelector('.hoja>div') || (ju.classList.contains('fuera') ? document.querySelector('#st>div:not(.vieja)') : [...ju.querySelectorAll('.sheet,.lay,.pan')].pop() || document.getElementById('app'));
    const b = [...(capa?.querySelectorAll('button') || [])].filter(ve), a = e => e.getAttribute('aria-label') || '';
    const sale = b.find(e => a(e) === 'Cerrar') || b.find(e => e.classList.contains('xx')) || b.find(e => a(e) === 'Volver al inicio') || b.find(e => /^(Cerrar|Ahora no|Mejor no)$/.test(e.textContent));
    sale ? sale.click() : P.App.minimizeApp();
  });

  // ---- En la computadora, el avance también va a un archivo, el que Steam lleva de una computadora a otra ----
  // El archivo manda si cambió desde la última vez que este programa lo tocó (Steam trajo otro): por eso cada copia lleva
  // un sello y aquí se recuerda el último visto. Todo es inmediato, antes de que el juego lea nada.
  function lejos(t) {
    let p; try { p = JSON.parse(t) || {} } catch (e) { return 0 }
    const n = x => Math.min(99, Math.max(0, Number(x) || 0)), largo = x => Array.isArray(x) ? x.length : x && typeof x === 'object' ? Object.keys(x).length : 0;
    return (n(p.mx) + Object.values(p.hs && typeof p.hs === 'object' ? p.hs : {}).reduce((s, h) => s + n(h?.mx), 0)) * 1e6 + Math.min(999, largo(p.aw)) * 1e3 + Math.min(999, largo(p.ph));
  }
  function computadora(PC) {
    // Se entra con las mismas cuentas de la web, en el navegador
    window.KanjuApp = { web: 'https://kanju.chaccal.com', navegador: true, entradas: d => ({ google: !!(d.app && d.google), apple: !!(d.app && d.apple) }), entra: p => PC.entra(p), antesDeBorrar: async () => {}, sale: async () => {} };
    const LLAVE = 'kanjuu-cuento', VISTO = 'kanju-archivo', L = localStorage;
    let ultima;
    const guarda = () => {
      const v = L.getItem(LLAVE);
      if (v === ultima) return;
      const sello = PC.guarda(v);
      if (sello) { ultima = v; L.setItem(VISTO, sello) }
    };
    try {
      const f = PC.lee();
      // Con cuenta, vale la regla de la cuenta: si el de Steam y el de aquí difieren, queda el que llegó más lejos (avance() de api/_lib/comun.js)
      const cuenta = JSON.parse(L.getItem('kanjuu-cuenta') || 'null');
      if (f && f.sello !== L.getItem(VISTO) && cuenta?.token && f.avance !== L.getItem(LLAVE)) {
        if (lejos(f.avance) > lejos(L.getItem(LLAVE))) { cuenta.sucio = (cuenta.sucio | 0) + 1; L.setItem('kanjuu-cuenta', JSON.stringify(cuenta)) }
        else L.setItem(VISTO, f.sello); // gana lo de aquí: abajo se vuelve a escribir el archivo
      }
      if (f && f.sello !== L.getItem(VISTO)) { f.avance === null ? L.removeItem(LLAVE) : L.setItem(LLAVE, f.avance); L.setItem(VISTO, f.sello); ultima = f.avance }
      else if (f && f.avance === L.getItem(LLAVE)) ultima = f.avance;
      else if (f || L.getItem(LLAVE)) guarda(); else ultima = null;
    } catch (e) {}
    setInterval(guarda, 2000);
    addEventListener('pagehide', guarda);
  }
})();
