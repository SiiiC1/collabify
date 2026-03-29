/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red:  '#fe2c55',
          cyan: '#25f4ee',
          dark: '#0a0a0a',
          card: '#141414',
          mid:  '#1a1a1a',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        heading: ['Syne', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSlow: {
          '0%,100%': { opacity: '0.5' },
          '50%':     { opacity: '0.9' },
        },
      },
      animation: {
        'fade-up':    'fadeUp 0.7s ease both',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
