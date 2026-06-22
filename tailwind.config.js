/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C41E3A',
          dark: '#A01829',
        },
        secondary: '#8B4513',
        accent: '#D4AF37',
        background: '#FFF8F0',
        surface: '#FFFFFF',
        text: '#2C1810',
        muted: '#6B5D54',
        border: '#E8DDD3',
      },
      fontFamily: {
        sans: ['Noto Sans SC', 'sans-serif'],
        serif: ['Noto Serif SC', 'serif'],
        display: ['Playfair Display', 'serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      lineHeight: {
        tight: '1.1',
        relaxed: '1.7',
      },
      boxShadow: {
        'lg': '0 10px 30px rgba(196, 30, 58, 0.08)',
        '2xl': '0 20px 50px rgba(196, 30, 58, 0.15)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
