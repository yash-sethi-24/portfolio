/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        space: {
          dark: '#040812',
          navy: '#080f1f',
          blue: '#0a1628',
          glow: '#4f8ef7',
          purple: '#7c3aed',
          cyan: '#22d3ee',
          star: '#e2e8f0',
        },
      },
      animation: {
        'twinkle': 'twinkle 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(79,142,247,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(79,142,247,0.6)' },
        },
      },
    },
  },
  plugins: [],
}
