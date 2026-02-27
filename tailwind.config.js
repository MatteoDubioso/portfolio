/** @type {import('tailwindcss').Config} */
export default {
  // Diciamo a Tailwind dove andare a cercare le nostre classi magiche
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}