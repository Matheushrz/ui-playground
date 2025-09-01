/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: '#a855f7',
        darkbg: '#0a0014',
      },
    },
  },
  plugins: [],
}
