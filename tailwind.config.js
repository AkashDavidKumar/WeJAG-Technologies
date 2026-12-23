/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#163A50',
          50: '#EAF1F5',
          100: '#D3E2EB',
          200: '#A7C5D7',
          300: '#7BA8C3',
          400: '#53758A',
          500: '#163A50',
          600: '#123042',
          700: '#0E2533',
          800: '#0A1A25',
          900: '#061017',
        },
        orange: {
          DEFAULT: '#FFA51F',
          50: '#FFF6E8',
          100: '#FFEBC9',
          200: '#FFD691',
          300: '#FFC059',
          400: '#FFA51F',
          500: '#E88B00',
          600: '#BF7200',
        },
        charcoal: {
          DEFAULT: '#111820',
          light: '#1B2531',
          muted: '#2A3644',
        },
        ice: '#EAF1F5',
        slate: {
          brand: '#53758A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glow-orange': '0 10px 35px -10px rgba(255, 165, 31, 0.45)',
        'glow-navy': '0 16px 40px -15px rgba(22, 58, 80, 0.25)',
        card: '0 4px 24px -4px rgba(17, 24, 32, 0.06), 0 1px 3px rgba(17, 24, 32, 0.04)',
        'card-hover': '0 20px 44px -12px rgba(22, 58, 80, 0.16), 0 4px 12px rgba(17, 24, 32, 0.05)',
      },
      backgroundImage: {
        'grid-subtle':
          'linear-gradient(to right, rgba(22, 58, 80, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 58, 80, 0.05) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
