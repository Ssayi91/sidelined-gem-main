/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F1E8", 
        charcoal: "#222222", 
        lime: "#A3C94A", 
        orange: "#D97A2B", 
      },
      fontFamily: {
        // We removed var(--font-playfair) so Georgia is now the primary serif font
        serif: ["Georgia", "serif"], 
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}