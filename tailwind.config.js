/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        display: ["Sora", "sans-serif"]
      },
      colors: {
        surface: "#050816",
        "surface-soft": "#101631",
        neon: "#06b6d4",
        accent: "#8b5cf6",
        glass: "rgba(255,255,255,0.08)"
      },
      boxShadow: {
        glow: "0 0 35px rgba(6,182,212,0.35)"
      },
      animation: {
        float: "float 4s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        }
      }
    }
  },
  plugins: []
};
