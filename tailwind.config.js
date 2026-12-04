/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bueno-blue': '#1e3a8a',      // Bleu Bueno profond
        'bueno-blue-light': '#3b82f6', // Bleu Bueno clair
        'tampack-green': '#84cc16',    // Vert TAMPACK
        'tampack-green-dark': '#65a30d',
      },
      fontFamily: {
        'display': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'arabic': ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
