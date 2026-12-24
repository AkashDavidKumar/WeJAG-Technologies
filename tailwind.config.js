/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tealbrand: {
          DEFAULT: '#1B3B52',
          dark: '#112737',
          light: '#2E5670',
        },
        amberbrand: {
          DEFAULT: '#F5A623',
          hover: '#E09112',
        },
        darksurface: '#1A1E24',
        lightsurface: '#F8F9FA',
        mutedlight: '#64748B',
        muteddark: '#CBD5E1',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glow-amber': '0 10px 30px -8px rgba(245, 166, 35, 0.45)',
        'glow-teal': '0 16px 40px -15px rgba(17, 39, 55, 0.35)',
        card: '0 4px 24px -4px rgba(26, 30, 36, 0.06), 0 1px 3px rgba(26, 30, 36, 0.04)',
        'card-hover': '0 20px 44px -12px rgba(27, 59, 82, 0.16), 0 4px 12px rgba(26, 30, 36, 0.05)',
      },
      backgroundImage: {
        'grid-subtle':
          'linear-gradient(to right, rgba(27, 59, 82, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(27, 59, 82, 0.05) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
