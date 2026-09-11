/**
 * AliceLabs Pitch v2 — main entry point
 *
 * Initializes all effect modules in the correct order:
 * 1. Nav behavior (scroll highlighting + mobile menu)
 * 2. Scroll reveal (elements with [data-reveal])
 * 3. Parallax (hero blobs)
 * 4. Counters (animated KPIs)
 * 5. Spotlight (radial gradient on cards following cursor)
 * 6. Progress bars (animated width when visible)
 * 7. PAYDEX bar (hero animation on load)
 * 8. Carousel (services carousel)
 * 9. Charts (Chart.js on intersection)
 *
 * NOTE: cursor.ts (terminal block cursor) was removed in v2 — the
 * original pitch deck uses a clean business aesthetic with the native
 * cursor. Keeping only subtle, professional effects.
 *
 * CSS is imported so Vite includes it in the bundle.
 */

import './styles.css';
import { initNav } from './effects/nav';
import { initReveal } from './effects/reveal';
import { initParallax } from './effects/parallax';
import { initCounters } from './effects/counters';
import { initSpotlight } from './effects/spotlight';
import { initProgress } from './effects/progress';
import { initPaydex } from './effects/paydex';
import { initCarousel } from './effects/carousel';
import { initCharts } from './charts';

function boot(): void {
  initNav();
  initReveal();
  initParallax();
  initCounters();
  initSpotlight();
  initProgress();
  initPaydex();
  initCarousel();
  initCharts();
}

// Run on DOMContentLoaded (already parsed because of `type="module"`)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
