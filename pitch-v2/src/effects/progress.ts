/**
 * Progress bars — animate width to [data-progress] value when visible.
 * Hooks: [data-progress="50"] on `.pf` elements.
 */

export function initProgress(): void {
  const items = document.querySelectorAll<HTMLElement>('.pf[data-progress]');
  if (!items.length) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const width = el.dataset.progress || '0';
        if (reducedMotion) {
          el.style.width = `${width}%`;
        } else {
          setTimeout(() => {
            el.style.width = `${width}%`;
          }, 200);
        }
        observer.unobserve(el);
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((el) => observer.observe(el));
}
