/**
 * Counters — animate numeric KPIs from 0 to their target value when they enter viewport.
 * Hooks: [data-counter] + [data-counter-value="50"] + [data-counter-pre="$"] + [data-counter-suf="K+"]
 */

interface CounterSpec {
  el: HTMLElement;
  value: number;
  pre: string;
  suf: string;
}

export function initCounters(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-counter]');
  if (!items.length) return;

  const specs: CounterSpec[] = [];
  items.forEach((el) => {
    const value = parseFloat(el.dataset.counterValue || '0');
    if (!Number.isNaN(value)) {
      specs.push({
        el,
        value,
        pre: el.dataset.counterPre || '',
        suf: el.dataset.counterSuf || '',
      });
    }
  });

  if (!specs.length) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animate = (spec: CounterSpec) => {
    if (reducedMotion) {
      spec.el.textContent = `${spec.pre}${spec.value}${spec.suf}`;
      return;
    }
    const duration = 1600;
    const start = performance.now();
    const step = (ts: number) => {
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      const v = Math.round(ease * spec.value);
      spec.el.textContent = `${spec.pre}${v}${spec.suf}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const spec = specs.find((s) => s.el === entry.target);
        if (spec) {
          animate(spec);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  specs.forEach((spec) => observer.observe(spec.el));
}
