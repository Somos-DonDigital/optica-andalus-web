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

export function iniciarUI() {
  cabecera();
  menu();
  idioma();
}
