/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        alabaster: {
          50: '#F7F7F5',
          100: '#EFEFED',
          200: '#E5E5E1',
          300: '#D4D4CE',
        },
        sage: {
          100: '#E5E9D9',
          200: '#D5DEC2',
          700: '#495632',
        },
        limevolt: {
          300: '#D2F56B',
          400: '#B8E93E',
          500: '#9ED428',
          600: '#7FB314',
        },
        ink: {
          950: '#111210',
          900: '#1C1D1B',
          800: '#272825',
          700: '#3B3D37',
          600: '#5C5E58',
          500: '#7A7C75',
        },
      },
      boxShadow: {
        glow: '0 14px 36px -10px rgba(158, 212, 40, 0.35)',
        glass: '0 12px 32px -12px rgba(28, 29, 27, 0.08)',
        card: '0 1px 3px rgba(28, 29, 27, 0.05), 0 8px 24px -16px rgba(28, 29, 27, 0.08)',
      },
    },
  },
  plugins: [],
};
