module.exports = {
  darkMode: 'class', // ✅ enable dark mode via class strategy
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
 theme: {
    extend: {
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        marquee: "marquee 15s linear infinite",
      },
    },
  },
  plugins: [],
};