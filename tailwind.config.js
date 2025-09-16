/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "rgb(107,6,6,1)",  
        beige: "rgba(243, 226, 213, 1)",
        lightBrown:"rgba(223,191,168,1)",
        darkBrown:"rgba(107,6,6,1)"
      },
      fontFamily:{
        custom: ["Imperial Script", "sans-serif"],
      }
    },
  },
  plugins: [],
}


