/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: '#0A0E1A',
        card: '#111827',
        accent: '#00FF88',
        danger: '#FF3B3B',
        warning: '#FFB800',
      },
      fontFamily: {
        rajdhani: ['Rajdhani', 'sans-serif'],
      }
    }
  },
  plugins: [],
}

