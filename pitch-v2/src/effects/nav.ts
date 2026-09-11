/**
 * NAV behavior — scroll highlighting + mobile menu toggle.
 * - Highlight current section link in nav (terminal-style `act` class).
 * - Toggle mobile menu open/close on hamburger click.
 * - Add `scrolled` class to nav after threshold.
 */

export function initNav(): void {
  const nav = document.getElementById('nav');
  const ham = document.getElementById('ham');
  const mob = document.getElementById('mob');
  if (!nav) return;

  // Scroll: nav shadow + active section highlight
  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
        const sections = document.querySelectorAll<HTMLElement>('section[id]');
        const scrollY = window.scrollY;
        let activeId = '';
        sections.forEach((s) => {
          if (scrollY >= s.offsetTop - 80 && scrollY < s.offsetTop + s.offsetHeight - 80) {
            activeId = s.id;
          }
        });
        document.querySelectorAll<HTMLAnchorElement>('[data-nav], [data-nav-mobile]').forEach((a) => {
          const href = a.getAttribute('href');
          a.classList.toggle('act', href === `#${activeId}`);
        });
        ticking = false;
      });
      ticking = true;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  const toggleMobile = (open?: boolean) => {
    if (!mob || !ham) return;
    const willOpen = open ?? !mob.classList.contains('open');
    mob.classList.toggle('open', willOpen);
    const spans = ham.querySelectorAll('span');
    if (willOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  };

  ham?.addEventListener('click', () => toggleMobile());
  document.querySelectorAll<HTMLAnchorElement>('[data-nav-mobile]').forEach((a) => {
    a.addEventListener('click', () => toggleMobile(false));
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) toggleMobile(false);
  });
}
