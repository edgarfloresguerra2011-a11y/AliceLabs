/**
 * PAYDEX bar animation — animates the hero's PAYDEX progress bar from 0 to 82.
 * Triggers on window load.
 */

export function initPaydex(): void {
  const animateBar = (fillId: string, numId: string, delay = 600) => {
    setTimeout(() => {
      const fill = document.getElementById(fillId);
      const num = document.getElementById(numId);
      if (!fill) return;
      const target = 82;
      const duration = 2400;
      const t0 = performance.now();
      const step = (ts: number) => {
        const p = Math.min((ts - t0) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        const v = Math.round(ease * target);
        fill.style.width = `${(v / 100) * 100}%`;
        if (num) num.textContent = String(v);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
  };

  window.addEventListener('load', () => {
    animateBar('pF', 'pN', 800);
    animateBar('pFd', 'pNd', 1000);
  });
}
