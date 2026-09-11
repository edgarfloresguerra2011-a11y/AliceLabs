/**
 * Chart.js setup — three charts:
 * 1. revC  — Revenue Proyectado (bar + line combo)
 * 2. donC  — Distribución de Ingresos (donut)
 * 3. pdxC  — Evolución PAYDEX (line + threshold)
 *
 * Theme: terminal/matrix green on dark.
 */

import {
  Chart,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  DoughnutController,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

Chart.register(
  BarController, BarElement,
  LineController, LineElement, PointElement,
  DoughnutController, ArcElement,
  CategoryScale, LinearScale,
  Tooltip, Legend, Filler,
);

// Chart.js theme: original palette (violet #7c3aed, emerald #059669, amber #d97706, sky #0284c7)
Chart.defaults.font.family = "'DM Sans', sans-serif";
Chart.defaults.color = '#6b6780';
Chart.defaults.borderColor = 'rgba(15, 14, 23, 0.05)';

export function initCharts(): void {
  const numSec = document.getElementById('numeros');
  if (!numSec) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        buildCharts();
        observer.disconnect();
      });
    },
    { threshold: 0.1 },
  );
  observer.observe(numSec);
}

function buildCharts(): void {
  // ── Revenue Bar + Line combo ──────────────────────────
  const rCtx = document.getElementById('revC') as HTMLCanvasElement | null;
  if (rCtx) {
    new Chart(rCtx, {
      type: 'bar',
      data: {
        labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M9', 'M12', 'M15', 'M18'],
        datasets: [
          {
            label: 'Revenue ($)',
            data: [900, 1800, 3500, 5000, 6500, 9000, 13500, 22000, 32000, 45000],
            backgroundColor: (ctx: any) => {
              const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 260);
              g.addColorStop(0, 'rgba(124, 58, 237, 0.85)');
              g.addColorStop(1, 'rgba(5, 150, 105, 0.45)');
              return g;
            },
            borderRadius: 7,
            borderSkipped: false,
            order: 2,
          },
          {
            label: 'Ganancia ($)',
            data: [875, 1740, 3400, 4850, 6300, 8700, 13000, 21000, 30800, 43500],
            type: 'line',
            borderColor: 'rgba(5, 150, 105, 0.80)',
            backgroundColor: 'rgba(5, 150, 105, 0.08)',
            borderWidth: 2.5,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#059669',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            fill: true,
            order: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 11, padding: 14, font: { size: 11 } } },
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: {
            grid: { color: 'rgba(15, 14, 23, 0.05)' },
            ticks: {
              font: { size: 10 },
              callback: (v: any) => (v >= 1000 ? `$${v / 1000}K` : `$${v}`),
            },
          },
        },
      },
    });
  }

  // ── Donut: distribución de ingresos ──────────────────
  const dCtx = document.getElementById('donC') as HTMLCanvasElement | null;
  if (dCtx) {
    new Chart(dCtx, {
      type: 'doughnut',
      data: {
        labels: ['Net 30 SaaS', 'eCommerce', 'Consultoría', 'KDP/Gumroad'],
        datasets: [{
          data: [55, 18, 20, 7],
          backgroundColor: ['#7c3aed', '#059669', '#d97706', '#0284c7'],
          borderWidth: 0,
          hoverOffset: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 11, padding: 12, font: { size: 11 } } },
        },
      },
    });
  }

  // ── Line: PAYDEX evolution + Tier 2 threshold ────────
  const pCtx = document.getElementById('pdxC') as HTMLCanvasElement | null;
  if (pCtx) {
    new Chart(pCtx, {
      type: 'line',
      data: {
        labels: ['M0', 'M1', 'M2', 'M3', 'M4', 'M6', 'M9', 'M12', 'M18'],
        datasets: [
          {
            label: 'PAYDEX',
            data: [0, 20, 40, 55, 65, 72, 78, 82, 85],
            borderColor: '#7c3aed',
            backgroundColor: 'rgba(124, 58, 237, 0.08)',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            pointRadius: 5,
            pointBackgroundColor: '#7c3aed',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
          },
          {
            label: 'Tier 2 (70)',
            data: [70, 70, 70, 70, 70, 70, 70, 70, 70],
            borderColor: '#d97706',
            borderDash: [5, 4],
            borderWidth: 2,
            pointRadius: 0,
            fill: false,
            backgroundColor: 'transparent',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 11, padding: 12, font: { size: 11 } } },
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: {
            min: 0,
            max: 100,
            grid: { color: 'rgba(15, 14, 23, 0.05)' },
            ticks: { font: { size: 10 }, stepSize: 20 },
          },
        },
      },
    });
  }
}
