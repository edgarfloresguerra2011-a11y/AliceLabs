/**
 * Carousel — services carousel with dots, prev/next, touch swipe.
 */

export function initCarousel(): void {
  const sw = document.getElementById('sw');
  const sdd = document.getElementById('sdd');
  const prev = document.getElementById('swPrev');
  const next = document.getElementById('swNext');
  if (!sw || !sdd) return;

  let currentIdx = 0;

  const buildDots = () => {
    const slides = sw.querySelectorAll('.swslide');
    sdd.innerHTML = '';
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.className = 'swdot' + (i === 0 ? ' on' : '');
      b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.addEventListener('click', () => goTo(i));
      sdd!.appendChild(b);
    });
  };

  const updateDots = () => {
    sdd.querySelectorAll('.swdot').forEach((d, i) => {
      d.classList.toggle('on', i === currentIdx);
    });
  };

  const goTo = (idx: number) => {
    const slides = sw.querySelectorAll<HTMLElement>('.swslide');
    if (!slides[idx]) return;
    sw.scrollTo({ left: slides[idx].offsetLeft, behavior: 'smooth' });
    currentIdx = idx;
    updateDots();
  };

  prev?.addEventListener('click', () => goTo(Math.max(currentIdx - 1, 0)));
  next?.addEventListener('click', () => {
    const total = sw.querySelectorAll('.swslide').length;
    goTo(Math.min(currentIdx + 1, total - 1));
  });

  // Update idx on scroll
  let scrollTicking = false;
  sw.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        const slides = sw.querySelectorAll<HTMLElement>('.swslide');
        let closest = 0;
        let minDist = Infinity;
        slides.forEach((it, i) => {
          const d = Math.abs(it.offsetLeft - sw.scrollLeft);
          if (d < minDist) {
            minDist = d;
            closest = i;
          }
        });
        if (closest !== currentIdx) {
          currentIdx = closest;
          updateDots();
        }
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  // Touch swipe
  let touchStartX = 0;
  sw.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  sw.addEventListener('touchend', (e) => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(dx) < 50) return;
    const total = sw.querySelectorAll('.swslide').length;
    if (dx > 0) goTo(Math.min(currentIdx + 1, total - 1));
    else goTo(Math.max(currentIdx - 1, 0));
  }, { passive: true });

  buildDots();
}
