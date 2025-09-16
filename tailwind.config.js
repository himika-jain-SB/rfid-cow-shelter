/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",   // 👈 add this line
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#273469",
          light: "#303a75",
          dark: "#1e2749"
        },
        periwinkle: "#e4d9ff",
        ghost: "#fafaff",
        gunmetal: "#30343f",
        space: "#1e2749"
      },
      boxShadow: {
        soft: "0 10px 25px -10px rgba(0,0,0,0.15)"
      },
      borderRadius: {
        xl2: "1rem",
        "2xl": "1.25rem"
      }
    },
  },
  plugins: [require('tailwind-scrollbar-hide')],
}
