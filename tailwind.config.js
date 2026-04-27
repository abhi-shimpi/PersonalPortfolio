/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        display: ["'Outfit'", "system-ui", "sans-serif"],
      },
      colors: {
        surface: {
          DEFAULT: "rgb(10 10 16 / 0.55)",
          hover: "rgb(18 18 30 / 0.65)",
        },
      },
      animation: {
        "blob-slow": "blob-float 28s ease-in-out infinite",
        "blob-slower": "blob-float 38s ease-in-out infinite",
        "blob-slowest": "blob-float 48s ease-in-out infinite",
      },
      keyframes: {
        "blob-float": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(3%, -4%) scale(1.04)" },
          "66%": { transform: "translate(-2%, 3%) scale(0.98)" },
        },
      },
    },
  },
  plugins: [],
};
