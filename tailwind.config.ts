import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0f0d0b',
        panel: '#181310',
        panelSoft: '#221a16',
        accent: '#caa76a',
        accentSoft: '#f1dfbf',
        ink: '#f8f2e8',
        muted: '#b8a895',
        line: 'rgba(250, 238, 221, 0.12)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 60px rgba(202, 167, 106, 0.12)',
        panel: '0 30px 70px rgba(0, 0, 0, 0.32)',
      },
      backgroundImage: {
        'gold-radial':
          'radial-gradient(circle at top, rgba(202, 167, 106, 0.18), transparent 40%)',
        'hero-overlay':
          'linear-gradient(135deg, rgba(10, 8, 7, 0.94), rgba(10, 8, 7, 0.45))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
