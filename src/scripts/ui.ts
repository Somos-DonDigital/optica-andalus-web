/**
 * Comportamiento común: cabecera fija al hacer scroll, menú a pantalla completa
 * y memoria del idioma elegido (misma lógica que la web del Puerto).
 */
function cabecera() {
  const cab = document.querySelector<HTMLElement>('[data-cab]');
  if (!cab) return;
  // Pasado el hero, la cabecera pasa a píldora fija: entra deslizándose desde arriba y se queda visible.
  // Al volver arriba, la píldora sale hacia arriba y la cabecera normal aparece con un fundido (sin saltos).
  // Límite: justo cuando la cabecera normal sale de la pantalla (así nunca hay un tramo sin cabecera)
  let base = cab.offsetTop + cab.offsetHeight;
  addEventListener('resize', () => { if (!cab.classList.contains('cab--fija')) base = cab.offsetTop + cab.offsetHeight; });
  const limite = () => base;
  let pendiente = false, saliendo = 0;
  const sinTrans = (f: () => void) => { cab.classList.add('cab--sin-trans'); f(); void cab.offsetHeight; cab.classList.remove('cab--sin-trans'); };
  const actualizar = () => {
    pendiente = false;
    const y = window.scrollY;
    const fija = cab.classList.contains('cab--fija');
    if (!fija) {
      // Se fija escondida (sin transición) y en el siguiente fotograma entra deslizándose
      if (y > limite()) {
        sinTrans(() => cab.classList.add('cab--fija', 'cab--oculta'));
        requestAnimationFrame(() => requestAnimationFrame(() => { if (window.scrollY > limite()) cab.classList.remove('cab--oculta'); }));
      }
      return;
    }
    if (y <= limite()) {
      if (saliendo) return;
      cab.classList.add('cab--oculta');
      saliendo = window.setTimeout(() => {
        saliendo = 0;
        if (window.scrollY > limite()) return;
        sinTrans(() => cab.classList.remove('cab--fija', 'cab--oculta'));
        cab.classList.add('cab--aparece');
        void cab.offsetHeight;
        cab.classList.remove('cab--aparece');
      }, cab.classList.contains('cab--oculta') ? 0 : 380);
      return;
    }
    if (saliendo) { clearTimeout(saliendo); saliendo = 0; }
    cab.classList.remove('cab--oculta');
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } }, { passive: true });
  if (window.scrollY > limite()) sinTrans(() => cab.classList.add('cab--fija'));
}

function menu() {
  const m = document.getElementById('menu');
  const abrir = document.querySelector<HTMLButtonElement>('[data-menu-abrir]');
  if (!m || !abrir) return;
  const focables = () => [...m.querySelectorAll<HTMLElement>('a, button')];
  const cerrar = () => {
    m.hidden = true;
    document.documentElement.style.overflow = '';
    abrir.setAttribute('aria-expanded', 'false');
    abrir.focus();
  };
  abrir.addEventListener('click', () => {
    m.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    abrir.setAttribute('aria-expanded', 'true');
    m.querySelector<HTMLElement>('[data-menu-cerrar]')?.focus();
  });
  m.querySelector('[data-menu-cerrar]')?.addEventListener('click', cerrar);
  m.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrar();
    if (e.key !== 'Tab') return;
    const f = focables(), primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  });
  m.querySelectorAll('a[href*="#"]').forEach((a) => a.addEventListener('click', cerrar));
}

/** Si el visitante cambia de idioma a mano, se recuerda y no vuelve a salir el aviso. */
function idioma() {
  document.querySelectorAll<HTMLAnchorElement>('[data-idioma]').forEach((a) =>
    a.addEventListener('click', () => { try { localStorage.setItem('andalus-idioma', a.dataset.idioma!); } catch { /* */ } }),
  );
}

/**
 * Mega menú (Modern Web Guidance · navbar): popover nativo.
 * - aria-expanded sigue al evento toggle; el panel se coloca bajo la cabecera al abrirse.
 * - Hover solo con puntero fino: abre al entrar y cierra al salir si solo era vista previa;
 *   un clic durante la vista previa lo deja fijo. El teclado abre con Enter/Espacio.
 * - Se cierra al salir con el tabulador o al hacer scroll.
 */
function megaMenu() {
  const cab = document.querySelector<HTMLElement>('[data-cab]');
  const items = [...document.querySelectorAll<HTMLElement>('[data-mm]')];
  if (!cab || !items.length || !('popover' in HTMLElement.prototype)) return;
  const fino = matchMedia('(hover: hover) and (pointer: fine)');
  let y0 = window.scrollY;
  for (const li of items) {
    const btn = li.querySelector<HTMLButtonElement>('button[popovertarget]')!;
    const panel = li.querySelector<HTMLElement>('[popover]')!;
    let vistaPrevia = false, tCierre = 0;
    const colocar = () => panel.style.setProperty('--mm-top', `${Math.round(cab.getBoundingClientRect().bottom + 12)}px`);
    panel.addEventListener('beforetoggle', (e) => { if ((e as ToggleEvent).newState === 'open') { colocar(); y0 = window.scrollY; } });
    panel.addEventListener('toggle', (e) => {
      const abierto = (e as ToggleEvent).newState === 'open';
      btn.setAttribute('aria-expanded', String(abierto));
      if (!abierto) vistaPrevia = false;
    });
    li.addEventListener('pointerenter', (e) => {
      if (!fino.matches || e.pointerType === 'touch') return;
      clearTimeout(tCierre);
      if (!panel.matches(':popover-open')) { vistaPrevia = true; panel.showPopover(); }
    });
    li.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch' || !vistaPrevia) return;
      tCierre = window.setTimeout(() => { if (vistaPrevia && panel.matches(':popover-open')) panel.hidePopover(); }, 160);
    });
    btn.addEventListener('click', (e) => {
      if (vistaPrevia && panel.matches(':popover-open')) { e.preventDefault(); vistaPrevia = false; }
    });
    li.addEventListener('focusout', (e) => {
      const r = e.relatedTarget as Node | null;
      if (r && !li.contains(r) && panel.matches(':popover-open')) panel.hidePopover();
    });
  }
  addEventListener('scroll', () => {
    if (Math.abs(window.scrollY - y0) < 60) return;
    y0 = window.scrollY;
    items.forEach((li) => { const p = li.querySelector<HTMLElement>('[popover]'); if (p?.matches(':popover-open')) p.hidePopover(); });
  }, { passive: true });
  addEventListener('scrollend', () => { y0 = window.scrollY; });
}

export function iniciarUI() {
  cabecera();
  megaMenu();
  menu();
  idioma();
}
