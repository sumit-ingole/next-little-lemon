/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Karla", "sans-serif"],
        serif: ["Markazi Text", "serif"],
        header: ["Roboto", "sans-serif"],
      },
      colors: {
        primary: "#495e57",
        secondary: "#f4ce14",
      },
    },
  },
  plugins: [],
};
