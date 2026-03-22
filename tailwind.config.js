/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        body:    ["'Jost'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        espresso:  "#0F0A07",
        roast:     "#1A1009",
        bark:      "#2C1A0E",
        mahogany:  "#3D2314",
        leather:   "#5C3520",
        amber:     "#C8862A",
        gold:      "#E4A94A",
        cream:     "#F5EDD8",
        "cream-2": "#EAD9BB",
        muted:     "#8B7355",
        rule:      "#2C1A0E",
        sage:      "#7A8C6E",
        terracotta:"#C4552A",
      },
      animation: {
        "fade-up":    "fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-in":    "fadeIn 1s ease forwards",
        marquee:      "marquee 25s linear infinite",
        float:        "float 7s ease-in-out infinite",
        "spin-slow":  "spin 30s linear infinite",
        flicker:      "flicker 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp:   { "0%": { opacity:0, transform:"translateY(30px)" }, "100%": { opacity:1, transform:"translateY(0)" } },
        fadeIn:   { "0%": { opacity:0 }, "100%": { opacity:1 } },
        marquee:  { "0%": { transform:"translateX(0)" }, "100%": { transform:"translateX(-50%)" } },
        float:    { "0%,100%": { transform:"translateY(0)" }, "50%": { transform:"translateY(-10px)" } },
        flicker:  { "0%,100%": { opacity:1 }, "50%": { opacity:0.85 }, "75%": { opacity:0.95 } },
      },
    },
  },
  plugins: [],
};
