/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { navy: "#0a1f44", brand: "#1e84dc", sky: "#4aa8ff", accent: "#f2a03d", paper: "#f6f9fd" },
      fontFamily: { sans: ["var(--font-poppins)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
