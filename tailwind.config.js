/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js}",
    "./dist/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        'ice-cream': {
          'vanilla': '#FFF8DC',
          'chocolate': '#D2691E',
          'strawberry': '#FFB6C1',
          'mint': '#98FB98'
        }
      },
      fontFamily: {
        'ice-cream': ['Comic Sans MS', 'cursive']
      }
    },
  },
  plugins: [],
}
