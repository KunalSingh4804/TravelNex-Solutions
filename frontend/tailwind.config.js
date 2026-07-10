/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff5ff",
          100: "#deebff",
          200: "#c9dcff",
          300: "#9ec0ff",
          400: "#6f9fff",
          500: "#2b72ff",
          700: "#1f56d8",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        display: ["Fraunces", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 14px 36px rgba(12, 33, 64, 0.12)",
        premium: "0 28px 64px rgba(8, 27, 56, 0.24)",
      },
      backgroundImage: {
        "app-gradient":
          "radial-gradient(circle at 8% -8%, rgba(43,114,255,0.18) 0%, transparent 35%), radial-gradient(circle at 90% -8%, rgba(22,182,154,0.18) 0%, transparent 36%), linear-gradient(160deg, #eef5ff 0%, #f9fcff 100%)",
      },
    },
  },
  plugins: [],
}

