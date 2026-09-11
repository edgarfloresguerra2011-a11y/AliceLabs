/**
 * AliceLabs Pitch v2 — main entry point
 *
 * Initializes all effect modules in the correct order:
 * 1. Nav behavior (scroll highlighting + mobile menu)
 * 2. Scroll reveal (elements with [data-reveal])
 * 3. Parallax (hero blobs + mesh gradient)
 * 4. Counters (animated KPIs)
 * 5. Spotlight (radial gradient on cards following cursor)
 * 6. Progress bars (animated width when visible)
 * 7. PAYDEX bar (hero animation on load)
 * 8. Carousel (services carousel)
 * 9. Charts (Chart.js on intersection)
 * 10. Custom cursor (terminal block + trail)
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
import './effects/cursor';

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
