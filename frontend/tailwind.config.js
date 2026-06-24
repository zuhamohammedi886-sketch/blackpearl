/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#181614",
        textLight: "#FDFBF7",
        primary: "#E6D5B8",
        primaryDark: "#D4C3A3",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Clash Display', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
