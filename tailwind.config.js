/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1D4A79',
          50: '#F1F5FA',
          100: '#DDE7F1',
          200: '#B9CEE2',
          300: '#8FAFCE',
          400: '#5C88B3',
          500: '#3568A0',
          600: '#1D4A79',
          700: '#173B60',
          800: '#112C48',
          900: '#0B1E31',
        },
        orange: {
          DEFAULT: '#EB8D2F',
          50: '#FDF4E8',
          100: '#FAE5C8',
          200: '#F5CB91',
          300: '#F0B05A',
          400: '#EB8D2F',
          500: '#D87918',
          600: '#B26214',
        },
        green: {
          DEFAULT: '#85BF42',
          50: '#F1F8E8',
          100: '#DCEDC2',
          200: '#BBDD8C',
          300: '#A0CE63',
          400: '#85BF42',
          500: '#6BA432',
          600: '#548126',
        },
        surface: '#F5F8FB',
        ink: '#1F2933',
        muted: '#5B6675',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      fontSize: {
        // Tighter heading scale for a refined editorial feel
        'display-xl': ['clamp(2.5rem, 5.5vw, 4.25rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.5rem, 2.4vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(17, 44, 72, 0.04), 0 8px 24px -12px rgba(17, 44, 72, 0.12)',
        card: '0 1px 2px rgba(17, 44, 72, 0.04), 0 12px 32px -16px rgba(17, 44, 72, 0.18)',
        lift: '0 20px 48px -24px rgba(17, 44, 72, 0.28)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(29, 74, 121, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 74, 121, 0.06) 1px, transparent 1px)',
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
