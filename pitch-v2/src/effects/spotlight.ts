/**
 * Spotlight — radial gradient follows cursor inside cards with [data-spotlight].
 * Uses CSS variables --mx and --my that the .card::before uses for background.
 */

export function initSpotlight(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-spotlight]');
  if (!items.length) return;

  const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isTouch) return;

  items.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x}%`);
      el.style.setProperty('--my', `${y}%`);
    });
  });
}
