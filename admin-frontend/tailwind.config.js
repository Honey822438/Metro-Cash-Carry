/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        metroBlue: "#003b95",
        metroYellow: "#ffcc00",
      }
    },
  },
  plugins: [],
}
