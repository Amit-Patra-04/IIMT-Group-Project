/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101D35',
          950: '#091120',
          900: '#101D35',
          800: '#183D66',
        },
        institutional: {
          DEFAULT: '#183D66',
          light: '#245285',
        },
        ivory: {
          DEFAULT: '#F7F6F2',
          dark: '#EFECE4',
        },
        gold: {
          DEFAULT: '#C6A46A',
          light: '#D9BE8C',
          dark: '#A5854D',
        },
        charcoal: {
          DEFAULT: '#252A32',
          muted: '#555E6B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
      },
    },
  },
  plugins: [],
}
