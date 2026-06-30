/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:    "#1A2B4A",   // deep navy – authority, trust
          gold:    "#D4840A",   // amber gold – premium accent
          steel:   "#2B5EA7",   // steel blue – CTA buttons
          concrete:"#E8E0D5",   // warm concrete – section bg
          charcoal:"#1A1A1A",   // near-black – text
          offwhite:"#F7F4F0",   // off-white – light bg
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body:    ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "hero-overlay": "linear-gradient(135deg, rgba(26,43,74,0.82) 0%, rgba(26,26,26,0.65) 100%)",
        "gold-shine":   "linear-gradient(90deg, #D4840A 0%, #F0A832 50%, #D4840A 100%)",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%":   { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulse2: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.6" },
        },
      },
      animation: {
        "fade-up":    "fadeUp 0.7s ease forwards",
        "fade-in":    "fadeIn 0.6s ease forwards",
        "slide-right":"slideRight 0.7s ease forwards",
        shimmer:      "shimmer 2.5s infinite linear",
        pulse2:       "pulse2 2s infinite",
      },
    },
  },
  plugins: [],
};
