/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0fafa',
          100: '#d4f1f4',
          200: '#cbe8e8',
          500: '#0A6E6E',
          600: '#0D8A8A',
          700: '#075252',
          900: '#062828',
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
