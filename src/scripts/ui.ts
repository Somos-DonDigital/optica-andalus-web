/**
 * Comportamiento común: cabecera fija al hacer scroll, menú a pantalla completa
 * y memoria del idioma elegido (misma lógica que la web del Puerto).
 */
function cabecera() {
  const cab = document.querySelector<HTMLElement>('[data-cab]');
  if (!cab) return;
  const limite = () => (window.innerWidth > 900 ? 260 : 160);
  let pendiente = false;
  const actualizar = () => {
    pendiente = false;
    const y = window.scrollY;
    const fija = cab.classList.contains('cab--fija');
    if (!fija && y > limite()) {
      cab.classList.add('cab--sin-trans', 'cab--fija', 'cab--oculta');
      void cab.offsetHeight;
      cab.classList.remove('cab--sin-trans');
      requestAnimationFrame(() => cab.classList.remove('cab--oculta'));
    } else if (fija && y <= 4) {
      cab.classList.remove('cab--fija', 'cab--oculta');
    }
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } }, { passive: true });
  actualizar();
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
