/** @type {import('tailwindcss').Config} */
export default {
  // Disable Preflight reset — we have our own reset in src/styles.css @layer base.
  // Tailwind v3 Preflight includes a rule `[hidden]:where(:not([hidden="until-found"]))`
  // which gets mangled by the autoprefixer/minifier pipeline and produces invalid CSS,
  // breaking the entire stylesheet parse. Disabling Preflight avoids the bug.
  corePlugins: {
    preflight: false,
  },
  content: ['./index.html', './src/**/*.{ts,js,html}'],
  theme: {
    extend: {
      colors: {
        bg: '#050505',
        panel: '#0a0d0a',
        panel2: '#0f1310',
        line: 'rgba(0,255,65,0.10)',
        line2: 'rgba(0,255,65,0.05)',
        matrix: '#00ff41',
        matrix2: '#00d97e',
        matrix3: '#4dff7a',
        matrix4: '#008f29',
        warn: '#ffcc00',
        danger: '#ff3355',
        ink: '#d4f5dd',
        mid: '#6b9c75',
        faint: '#3a5a3e'
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 14px rgba(0,255,65,0.35), 0 0 32px rgba(0,255,65,0.18)',
        glowSoft: '0 0 8px rgba(0,255,65,0.20)',
        innerGlow: 'inset 0 0 12px rgba(0,255,65,0.08)'
      },
      animation: {
        blink: 'blink 1s steps(2) infinite',
        scan: 'scan 6s linear infinite',
        flicker: 'flicker 4s linear infinite',
        mesh: 'mesh 18s ease-in-out infinite',
        ticker: 'ticker 32s linear infinite'
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100vh)' } },
        flicker: { '0%,100%': { opacity: '1' }, '41%': { opacity: '1' }, '42%': { opacity: '0.6' }, '43%': { opacity: '1' }, '45%': { opacity: '0.4' }, '46%': { opacity: '1' } },
        mesh: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(-3%,2%) scale(1.05)' } },
        ticker: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } }
      }
    }
  },
  plugins: []
};
