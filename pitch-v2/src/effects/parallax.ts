/**
 * Parallax — moves elements with [data-parallax="0.2"] at the given speed factor
 * relative to scroll. Used for hero blobs and mesh gradient.
 */

export function initParallax(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-parallax]');
  if (!items.length) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const factors: { el: HTMLElement; factor: number }[] = [];
  items.forEach((el) => {
    const factor = parseFloat(el.dataset.parallax || '0.1');
    if (!Number.isNaN(factor)) factors.push({ el, factor });
  });

  if (!factors.length) return;

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    factors.forEach(({ el, factor }) => {
      const parent = el.closest('section') || el.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      // Only animate when section is in viewport
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * factor;
        el.style.transform = `translate3d(0, ${-offset}px, 0)`;
      }
    });
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}
