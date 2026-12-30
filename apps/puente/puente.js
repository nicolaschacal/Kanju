// Lo que el juego necesita solo cuando vive en una app. En la web no se carga; en la computadora no hace nada.
(() => {
  const C = window.Capacitor;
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
})();
