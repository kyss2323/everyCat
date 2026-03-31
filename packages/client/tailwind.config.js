/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cat: {
          primary: '#FF6B6B',
          secondary: '#FFE66D',
          accent: '#4ECDC4',
          dark: '#2C3E50',
        },
      },
    },
  },
  plugins: [],
};
