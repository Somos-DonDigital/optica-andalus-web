/**
 * Animaciones con GSAP + ScrollTrigger y desplazamiento suave con Lenis.
 * Se declaran en el HTML con atributos:
 *  data-a="hero-img"   imagen del hero (zoom de entrada + parallax)
 *  data-a="linea"      líneas del título (suben desde su máscara .ln)
 *  data-a="aparece"    aparición escalonada al cargar
 *  data-r              aparece al entrar en pantalla (los hermanos, escalonados)
 *  data-a="recorte"    sección que se abre con clip-path al hacer scroll
 *  data-a="cinta"      marquesina infinita (data-dir="-1" para invertir)
 *  data-cuenta="1145"  contador animado
 *  data-a="dibuja"     el símbolo «ó–a» se dibuja con su trazo y se rellena
 *  data-paralaje="8"   parallax vertical ligado al scroll
 *  data-a="foto"       la foto se descubre con una cortina y un leve zoom al entrar
 *
 * Sin parpadeos: Base.astro pone la clase .anim en <html> antes de pintar y el
 * CSS deja los elementos en su estado inicial; aquí se animan hasta el final.
 * Si este script no llega a ejecutarse, la clase se retira sola a los 4 s.
 * Se respeta prefers-reduced-motion: sin animaciones, todo visible.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import Lenis from 'lenis';

const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Curvas comunes: todas las animaciones comparten las mismas para que se sientan de una pieza. */
const SALIDA = 'expo.out';
const ENTRADA_SALIDA = 'expo.inOut';

/** Altura de la cabecera fija + aire, para que los anclas no queden tapados. */
const desfase = () => -((document.querySelector('[data-cab]') as HTMLElement | null)?.offsetHeight ?? 76) - 24;

export function iniciarAnimaciones() {
  const html = document.documentElement;
  (window as unknown as { __anim?: boolean }).__anim = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { html.classList.remove('anim'); return; }

  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MorphSVGPlugin);
  gsap.defaults({ ease: SALIDA });
  const $ = (s: string, raiz: ParentNode = document) => [...raiz.querySelectorAll<HTMLElement>(s)];

  /* ── Desplazamiento suave ─────────────────────────────────────────── */
  const lenis = new Lenis({
    lerp: 0.085,               // inercia suave pero con respuesta inmediata
    wheelMultiplier: 1,
    smoothWheel: true,         // en táctil se mantiene el scroll nativo del sistema
    anchors: false,            // los anclas los gestionamos abajo (con desfase de cabecera)
    // Listas con scroll propio (p. ej. las del plano): se desplazan ellas y, al llegar
    // al final, sigue la página sin tirones. El mapa ya no corta la rueda.
    allowNestedScroll: true,
    prevent: (n: HTMLElement) => !!n.closest?.('.swal2-container, [data-lenis-prevent], .menu'),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { lenis?: Lenis }).lenis = lenis;

  const irA = (destino: HTMLElement, inmediato = false) =>
    lenis.scrollTo(destino, { offset: desfase(), duration: inmediato ? 0 : 1.4, immediate: inmediato, easing: (x) => 1 - Math.pow(1 - x, 4) });

  // Enlaces internos (#ancla o /misma-pagina/#ancla)
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || e.defaultPrevented || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === '#') return;
    const destino = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!destino) return;
    e.preventDefault();
    history.pushState(null, '', url.hash);
    irA(destino);
  });
  // Llegar a una página con #ancla: colocar bien una vez cargada (fuentes e imágenes ya medidas)
  if (location.hash) {
    const destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (destino) addEventListener('load', () => requestAnimationFrame(() => irA(destino, true)), { once: true });
  }

  // Bloqueos de scroll: menú a pantalla completa (overflow en <html>) y modales (SweetAlert)
  const revisarBloqueo = () => {
    const bloqueado = html.style.overflow === 'hidden' || document.body.classList.contains('swal2-shown');
    if (bloqueado) lenis.stop(); else lenis.start();
  };
  new MutationObserver(revisarBloqueo).observe(html, { attributes: true, attributeFilter: ['style'] });
  new MutationObserver(revisarBloqueo).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  /* ── Entrada del hero ─────────────────────────────────────────────── */
  const heroImg = $('[data-a="hero-img"]');
  if (heroImg.length) {
    gsap.fromTo(heroImg, { scale: 1.16 }, { scale: 1, duration: 2.4 });
    gsap.to(heroImg, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: heroImg[0].parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  }
  gsap.to($('[data-a="linea"]'), { y: 0, duration: 1.3, stagger: 0.12, delay: 0.1 });
  gsap.to($('[data-a="aparece"]'), { y: 0, opacity: 1, duration: 1.2, stagger: 0.09, delay: 0.45 });

  /* ── Apariciones al hacer scroll ──────────────────────────────────── */
  // Por lotes: lo que entra a la vez aparece escalonado, de izquierda a derecha
  ScrollTrigger.batch('[data-r]', {
    start: 'top 92%',
    once: true,
    onEnter: (lote) => gsap.to(lote, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, overwrite: true }),
  });

  // Fotos que se descubren con cortina
  $('[data-a="foto"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    tl.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: ENTRADA_SALIDA });
    if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.8 }, 0);
  });

  // Secciones que se abren con clip-path, ligadas al scroll
  $('[data-a="recorte"]').forEach((el) =>
    gsap.fromTo(el, { clipPath: 'inset(8% 5% 8% 5%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 20%', scrub: 0.6 } }),
  );

  /* ── Frases que se iluminan palabra a palabra al hacer scroll ─────── */
  $('[data-palabras]').forEach((el) => {
    gsap.to(el.querySelectorAll('.mp'), { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: true } });
  });

  /* ── Contadores ───────────────────────────────────────────────────── */
  $('[data-cuenta]').forEach((el) => {
    const n = Number(el.dataset.cuenta), o = { v: 0 };
    el.textContent = '0';
    gsap.to(o, { v: n, duration: 2.4, ease: 'power3.out', onUpdate: () => (el.textContent = miles(o.v)), scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  /* ── Marquesinas: solo se mueven mientras se ven ──────────────────── */
  $('[data-a="cinta"]').forEach((el) => {
    const dir = Number(el.dataset.dir || 1);
    const dur = Number(el.dataset.dur || 34);
    const tw = gsap.fromTo(el, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: dur, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tw.play() : tw.pause()) });
  });

  /* ── Símbolo «ó–a» que se dibuja: primero el trazo, luego se rellena ── */
  $('[data-a="dibuja"]').forEach((svg) => {
    const path = svg.querySelector<SVGPathElement>('path');
    if (!path) return;
    const largo = path.getTotalLength();
    const grosor = (svg as unknown as SVGSVGElement).viewBox.baseVal.width / 160;
    gsap.set(path, { attr: { stroke: 'currentColor', 'stroke-width': grosor }, strokeDasharray: largo, strokeDashoffset: largo, fillOpacity: 0 });
    gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 88%', once: true } })
      .to(path, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' })
      .to(path, { fillOpacity: 1, duration: 0.9, ease: 'power1.out' }, '-=0.7')
      .set(path, { attr: { 'stroke-width': 0 } });
  });

  /* ── Parallax suave en elementos marcados ──────────────────────────── */
  $('[data-paralaje]').forEach((el) =>
    gsap.fromTo(el, { yPercent: -Number(el.dataset.paralaje || 8) }, { yPercent: Number(el.dataset.paralaje || 8), ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }),
  );

  /* ── Pie: aparece por debajo de la página (sube más despacio y se asienta) ── */
  // Logo del pie: el símbolo se descubre, la tilde cae y las letras suben una a una (una vez, al verlo)
  const logoPie = document.querySelector<SVGSVGElement>('[data-logo-pie]');
  if (logoPie) {
    const cuerpo = logoPie.querySelectorAll('[data-logo-cuerpo]');
    const tilde = logoPie.querySelector('[data-logo-tilde]');
    const letras = logoPie.querySelectorAll('[data-logo-letra]');
    gsap.set(cuerpo, { clipPath: 'inset(0% 100% 0% 0%)' });
    gsap.set(tilde, { y: -40, opacity: 0 });
    gsap.set(letras, { y: 70 });
    gsap.timeline({ scrollTrigger: { trigger: logoPie, start: 'top 92%', once: true } })
      .to(cuerpo, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' })
      .to(tilde, { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(3)' }, '-=0.35')
      .to(letras, { y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.045 }, '-=0.9')
      .add(() => {
        gsap.set(cuerpo, { clearProps: 'clipPath' });
        historiaLogo(logoPie);
      });
  }

  const pie = document.querySelector<HTMLElement>('[data-pie]');
  if (pie) {
    // El pie sale de debajo de la página. El desplazamiento se limita a la altura de pantalla y termina
    // cuando su parte de arriba está a la vista: así en móvil (pie muy alto) la cabecera del pie no queda oculta.
    gsap.fromTo(pie, { y: () => -Math.min(pie.offsetHeight * 0.22, innerHeight * 0.3) }, { y: 0, ease: 'none', scrollTrigger: { trigger: pie, start: 'top bottom', end: 'top 35%', scrub: true, invalidateOnRefresh: true } });
  }

  /* ── Medidas siempre al día ───────────────────────────────────────── */
  // Las imágenes diferidas y las fuentes cambian la altura de la página:
  // se recalculan los puntos de disparo cuando terminan de cargar.
  let pendiente = 0;
  const recalcular = () => { cancelAnimationFrame(pendiente); pendiente = requestAnimationFrame(() => ScrollTrigger.refresh()); };
  addEventListener('load', recalcular, { once: true });
  document.fonts?.ready.then(recalcular);
  $('img[loading="lazy"]').forEach((img) => { if (!(img as HTMLImageElement).complete) img.addEventListener('load', recalcular, { once: true }); });
  new ResizeObserver(recalcular).observe(document.body);

  html.classList.add('anim-lista');
}

/**
 * La historia del logo del pie, en bucle mientras se ve (nunca con movimiento reducido):
 * le salen ojos y mira, se le caen las gafas y fuerza la vista, las gafas vuelven y ve bien,
 * los dos aros se abrazan (la tilde se hace corazón) y todo vuelve a ser el logo.
 */
function historiaLogo(svg: SVGSVGElement) {
  const q = <T extends Element>(s: string) => [...svg.querySelectorAll<T>(s)];
  const ojos = q('[data-logo-ojo]'), iris = q('[data-logo-iris]');
  // Párpados: la propia forma del ojo (el recorte) se estrecha; así no quedan filos
  const parp = q<SVGEllipseElement>('[data-logo-parpado]');
  const abre = (k: number) => ({ attr: { ry: (_: number, el: SVGEllipseElement) => Number(el.dataset.ry) * k } });
  const o = q('[data-logo-o]'), a = q('[data-logo-a]'), puente = q('[data-logo-puente]');
  const tilde = svg.querySelector('[data-logo-tilde]')!, brazos = q('[data-logo-brazo]'), cabezas = q('[data-logo-cabeza]');
  const gafas = [...o, ...a, ...puente.map((p) => p.parentElement!), tilde];
  const tildeD = tilde.getAttribute('d')!;
  const corazon = 'M35.9 18 C26 11 25 3.5 30.6 1.6 C33.4 0.7 35.9 2.6 35.9 5 C35.9 2.6 38.4 0.7 41.2 1.6 C46.8 3.5 45.8 11 35.9 18 Z';

  gsap.set([...ojos, ...iris], { transformOrigin: '50% 50%' });
  gsap.set(ojos, { opacity: 0 });
  gsap.set(parp, abre(0.03));
  gsap.set(puente, { svgOrigin: '75 50' });
  gsap.set(o, { svgOrigin: '30.8 88' });
  gsap.set(a, { svgOrigin: '118 88' });
  gsap.set(cabezas, { scale: 0, opacity: 1, transformOrigin: '50% 100%' });
  gsap.set(brazos, { drawSVG: '0%', opacity: 1 });
  gsap.set(svg.querySelector('[data-logo-ojos]'), { opacity: 1 });

  const h = gsap.timeline({ repeat: -1, repeatDelay: 4, delay: 1.5, defaults: { ease: 'power2.inOut' } })
    // 1. Abre los ojos y mira a un lado y a otro
    .to(ojos, { opacity: 1, duration: 0.12 })
    .to(parp, { ...abre(1), duration: 0.45, ease: 'power3.out', stagger: 0.06 }, '<')
    .to(parp, { ...abre(0.05), duration: 0.1 }, '+=0.35')
    .to(parp, { ...abre(1), duration: 0.16 })
    .to(iris, { x: -6, duration: 0.35 }, '+=0.15')
    .to(iris, { x: 6, duration: 0.45 }, '+=0.35')
    .to(iris, { x: 0, duration: 0.3 }, '+=0.3')
    // 2. Se le caen las gafas… y los ojos las siguen hacia abajo
    .to(gafas, { y: 48, rotation: 9, opacity: 0, duration: 0.6, ease: 'power2.in' }, '+=0.2')
    .to(iris, { y: 7, duration: 0.4, ease: 'power2.out' }, '<0.1')
    // 3. Sin gafas no ve: frunce y fuerza la vista
    .to(iris, { y: 0, duration: 0.3 }, '+=0.1')
    .to(parp, { ...abre(0.3), duration: 0.35 }, '<')
    .to(iris, { scale: 0.82, duration: 0.35 }, '<')
    .to(ojos, { scale: 1.08, duration: 0.5 }, '<')
    .to(ojos, { x: '+=0.9', duration: 0.06, repeat: 11, yoyo: true, ease: 'none' })
    // 4. Las gafas vuelven desde arriba (los ojos las miran llegar) y caen en su sitio
    .set(gafas, { y: -48, rotation: -6, opacity: 1 })
    .to(parp, { ...abre(0.8), duration: 0.2 })
    .to(iris, { y: -7, scale: 1, duration: 0.25 }, '<')
    .to(gafas, { y: 0, rotation: 0, duration: 0.8, ease: 'bounce.out' }, '<')
    // 5. ¡Ahora sí ve bien! Ojos de par en par
    .to(iris, { y: 0, duration: 0.2 }, '-=0.4')
    .to(parp, { ...abre(1), duration: 0.22, ease: 'power3.out' }, '<')
    .to(ojos, { scale: 1, x: 0, duration: 0.3 }, '<')
    .to(iris, { scale: 1.2, duration: 0.25, ease: 'back.out(3)' }, '<')
    .to(iris, { scale: 1, duration: 0.4 }, '+=0.4')
    // Cierra los ojos, contento
    .to(parp, { ...abre(0.03), duration: 0.3, stagger: 0.05 }, '+=0.2')
    .to(ojos, { opacity: 0, duration: 0.12 }, '-=0.12')
    // 6. Los aros se hacen personas: les sale la cabeza, la tilde se hace corazón, se acercan y se abrazan
    .to(tilde, { x: 38, y: -7, morphSVG: corazon, duration: 0.6, ease: 'back.out(1.6)' }, '+=0.1')
    .to(cabezas, { scale: 1, duration: 0.5, ease: 'back.out(2.5)', stagger: 0.08 }, '<0.15')
    .to(puente, { scaleX: 0, duration: 0.35 }, '<')
    .to(o, { x: 7, rotation: 5, duration: 0.7, ease: 'power3.inOut' }, '<0.1')
    .to(a, { x: -7, rotation: -5, duration: 0.7, ease: 'power3.inOut' }, '<')
    .to(brazos, { drawSVG: '100%', duration: 0.45, stagger: 0.12, ease: 'power2.out' }, '-=0.25')
    .to([...o, ...a], { scale: 1.03, duration: 0.32, yoyo: true, repeat: 3, ease: 'sine.inOut' }, '+=0.05')
    .to(tilde, { scale: 1.25, transformOrigin: '50% 60%', duration: 0.32, yoyo: true, repeat: 3, ease: 'sine.inOut' }, '<')
    // 7. Se sueltan y todo vuelve a ser el logo
    .to(brazos, { drawSVG: '0%', duration: 0.35, stagger: 0.08 }, '+=0.3')
    .to(o, { x: 0, rotation: 0, duration: 0.6, ease: 'power3.inOut' }, '<0.1')
    .to(a, { x: 0, rotation: 0, duration: 0.6, ease: 'power3.inOut' }, '<')
    .to(cabezas, { scale: 0, duration: 0.35, ease: 'back.in(2)' }, '<0.1')
    .to(tilde, { x: 0, y: 0, scale: 1, morphSVG: tildeD, duration: 0.6, ease: 'power3.inOut' }, '<0.15')
    .to(puente, { scaleX: 1, duration: 0.4, ease: 'power3.out' }, '-=0.3');

  ScrollTrigger.create({ trigger: svg, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? h.play() : h.pause()) });
}
