/** @type {import('tailwindcss').Config} */
export default {
content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#f59e0b',
        card: 'rgba(255,255,255,0.05)',
        secondary: '#94a3b8',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        'dm-mono': ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

