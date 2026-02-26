/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      /* ===== Colors ===== */
      colors: {
        /* Direct utilities (fixes bg-brand-orange error) */
        "brand-orange": "#F97316",
        "brand-orange-light": "#FB923C",
        "brand-orange-dark": "#EA580C",

        "brand-green": "#16A34A",
        "brand-green-light": "#22C55E",
        "brand-green-dark": "#15803D",

        "brand-dark": "#0A0A0A",
        "brand-dark-2": "#111111",
        "brand-dark-3": "#1A1A1A",

        /* Optional grouped colors */
        brand: {
          orange: "#F97316",
          "orange-light": "#FB923C",
          "orange-dark": "#EA580C",
          green: "#16A34A",
          "green-light": "#22C55E",
          "green-dark": "#15803D",
          dark: "#0A0A0A",
          "dark-2": "#111111",
          "dark-3": "#1A1A1A",
        },
      },

      /* ===== Fonts ===== */
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        heading: ["Oswald", "sans-serif"],
        body: ["Nunito", "sans-serif"],
        script: ["Dancing Script", "cursive"],
      },

      /* ===== Animations ===== */
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-right": "slideRight 0.6s ease forwards",
        "pulse-slow": "pulse 3s infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-slow": "bounce 2s infinite",
        dust: "dust 3s ease-in-out infinite",
      },

      /* ===== Keyframes ===== */
      keyframes: {
        fadeUp: {
          from: {
            opacity: "0",
            transform: "translateY(30px)",
          },
          to: {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },

        slideRight: {
          from: {
            opacity: "0",
            transform: "translateX(-30px)",
          },
          to: {
            opacity: "1",
            transform: "translateX(0)",
          },
        },

        dust: {
          "0%,100%": {
            transform: "scale(1) rotate(0deg)",
            opacity: "0.3",
          },
          "50%": {
            transform: "scale(1.2) rotate(5deg)",
            opacity: "0.6",
          },
        },
      },

      /* ===== Backgrounds ===== */
      backgroundImage: {
        "hero-pattern":
          "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F97316' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },

  plugins: [],
};
