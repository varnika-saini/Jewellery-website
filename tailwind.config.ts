import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Soft, premium handmade-jewellery palette.
        cream: "#FBF7F2",
        blush: "#FBE9E7",
        pink: {
          soft: "#F8D7D2",
          DEFAULT: "#E8A6A0",
          deep: "#C9817A",
        },
        rose: {
          gold: "#B76E79",
          light: "#E8C2C0",
        },
        ink: "#3A2E2A",
        muted: "#8A7A74",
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
