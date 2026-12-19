/**
 * La mirada del símbolo: los iris siguen al cursor (GSAP quickTo) y parpadean
 * cada pocos segundos. En táctil se pasean solos. Respeta el movimiento reducido.
 */
import { gsap } from 'gsap';

export function iniciarMirada() {
  const svg = document.querySelector<SVGSVGElement>('[data-mirada]');
  if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const iris = [...svg.querySelectorAll<SVGGElement>('[data-iris]')];
  const parpados = [...svg.querySelectorAll<SVGRectElement>('[data-parpado]')];
  const MAX = 6.5; // desplazamiento máximo del iris dentro de la lente (unidades del viewBox)
  const movs = iris.map((g) => ({ x: gsap.quickTo(g, 'x', { duration: 0.6, ease: 'power3.out' }), y: gsap.quickTo(g, 'y', { duration: 0.6, ease: 'power3.out' }) }));

  const mirar = (cx: number, cy: number) => {
    const r = svg.getBoundingClientRect();
    const esc = r.width / svg.viewBox.baseVal.width;
    iris.forEach((g, i) => {
      const ojoX = r.left + (i === 0 ? 30.8 : 117.8) * esc;
      const ojoY = r.top + 55.2 * esc;
      const dx = cx - ojoX, dy = cy - ojoY;
      const dist = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, dist / (r.width * 0.9));
      movs[i].x((dx / dist) * MAX * k);
      movs[i].y((dy / dist) * MAX * k);
    });
  };

  const fino = matchMedia('(pointer: fine)').matches;
  if (fino) addEventListener('pointermove', (e) => mirar(e.clientX, e.clientY), { passive: true });
  else {
    // Paseo automático
    const r = () => svg.getBoundingClientRect();
    const pasear = () => {
      const b = r();
      mirar(b.left + Math.random() * b.width * 1.6 - b.width * 0.3, b.top + Math.random() * b.height * 2 - b.height * 0.5);
      gsap.delayedCall(1.4 + Math.random() * 1.6, pasear);
    };
    pasear();
  }

  // Parpadeo
  let parpadeos = 0;
  const parpadear = () => {
    gsap.timeline()
      .to(parpados, { scaleY: 1, duration: 0.09, ease: 'power2.in' })
      .to(parpados, { scaleY: 0, duration: 0.16, ease: 'power2.out' });
    // Parpadea unas pocas veces y se queda quieto: nada se mueve solo indefinidamente (WCAG 2.2.2)
    if (++parpadeos < 4) gsap.delayedCall(2.5 + Math.random() * 3.5, parpadear);
  };
  gsap.delayedCall(1.8, parpadear);

  // Entrada: el símbolo aparece y los ojos se abren
  gsap.from(svg, { opacity: 0, scale: 0.92, duration: 1.6, ease: 'expo.out', delay: 0.2 });
  gsap.fromTo(parpados, { scaleY: 1 }, { scaleY: 0, duration: 0.5, ease: 'power2.out', delay: 1 });
}
