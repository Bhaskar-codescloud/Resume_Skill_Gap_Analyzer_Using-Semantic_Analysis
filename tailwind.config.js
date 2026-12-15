/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#050816",
        aurora: "#6d5efc",
        cyan: "#3fbdf1",
        card: "rgba(16, 24, 46, 0.68)",
        border: "rgba(137, 161, 255, 0.22)",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(137, 161, 255, 0.12), 0 18px 80px rgba(80, 108, 255, 0.18)",
        soft: "0 18px 60px rgba(10, 16, 34, 0.45)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(125, 144, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(125, 144, 255, 0.08) 1px, transparent 1px)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};
