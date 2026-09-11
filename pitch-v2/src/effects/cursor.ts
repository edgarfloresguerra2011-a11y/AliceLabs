/**
 * Custom Terminal Cursor — replaces native cursor with a blinking matrix-green block.
 * Adds a trailing ring that grows on interactive elements.
 * Respects prefers-reduced-motion and disables on touch devices.
 */

const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!isTouch && !reducedMotion) {
  const block = document.querySelector<HTMLElement>('.cursor-block');
  const trail = document.querySelector<HTMLElement>('.cursor-trail');
  if (!block || !trail) {
    // skip if missing
  } else {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let tx = mx;
    let ty = my;
    let visible = false;

    const updateBlock = (x: number, y: number) => {
      mx = x;
      my = y;
      block.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      if (!visible) {
        visible = true;
        block.style.opacity = '1';
        trail.style.opacity = '1';
      }
    };

    const animateTrail = () => {
      tx += (mx - tx) * 0.18;
      ty += (my - ty) * 0.18;
      trail.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%) scale(${trail.classList.contains('is-hover') ? 1.6 : 1})`;
      requestAnimationFrame(animateTrail);
    };

    window.addEventListener('mousemove', (e) => {
      updateBlock(e.clientX, e.clientY);
    });

    window.addEventListener('mouseleave', () => {
      block.style.opacity = '0';
      trail.style.opacity = '0';
      visible = false;
    });

    // Grow trail on interactive elements
    const interactiveSelector = 'a, button, [data-spotlight], .swslide, .card, .ncta, .ham';
    document.addEventListener('mouseover', (e) => {
      const target = (e.target as HTMLElement).closest(interactiveSelector);
      trail.classList.toggle('is-hover', !!target);
    });

    document.addEventListener('mouseleave', () => trail.classList.remove('is-hover'));

    animateTrail();
  }
}

export {};
