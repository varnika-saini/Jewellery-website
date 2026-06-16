import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Lavender & silver palette — soft, dreamy and premium.
        // (Token names are kept the same so every component updates at once;
        //  only the color values below change the look.)
        cream: "#FAF8FD", // page background — soft lilac white
        blush: "#F0EBFA", // light lavender panels & section backgrounds
        pink: {
          soft: "#DED5F0", // light lavender borders
          DEFAULT: "#A99AD4", // mid lavender
          deep: "#5E4F94", // deep lavender — button hover
        },
        rose: {
          gold: "#7C6BB0", // PRIMARY accent — buttons, logo, highlights
          light: "#C9BEE6", // soft lavender tint
        },
        ink: "#2D2A3A", // main text — deep plum-grey
        muted: "#7A7488", // secondary text — silver-grey
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(183, 110, 121, 0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
