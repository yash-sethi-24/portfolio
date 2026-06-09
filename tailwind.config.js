/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        accent: '#6366f1',
        'accent-light': '#818cf8',
        surface: '#111111',
        border: '#1f1f1f',
      },
    },
  },
  plugins: [],
}
