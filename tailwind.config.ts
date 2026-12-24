import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#120b2e",
        mist: "#cdc7ea",
        raspberry: "#d41b6b",
        grape: "#6d28d9",
        "night-light": "#2f2859",
        night: "#1f1942",
        sun: "#ffe14d",
      },
      backgroundImage: {
        glow: "radial-gradient(circle at 100% 0%, #43208a, transparent 65%)",
      },
      fontFamily: {
        sans: ["var(--font-fredoka)", "sans-serif"],
      },
      // Chrome 85 drops a whole declaration that contains svh or dvh, so these use vh.
      fontSize: {
        title: ["clamp(2.25rem, 2.5vw + 3.5vh, 10rem)", { lineHeight: "1.25" }],
        subtitle: ["clamp(1.125rem, 1vw + 1.6vh, 5rem)", { lineHeight: "1.3" }],
        "card-name": ["clamp(1.75rem, 1.6vw + 2.3vh, 7rem)", { lineHeight: "1.25" }],
        "card-description": ["clamp(1.125rem, 0.8vw + 1.3vh, 4rem)", { lineHeight: "1.3" }],
      },
      spacing: {
        "safe-x": "clamp(1.5rem, 5vw, 14rem)",
        "safe-y": "clamp(1.5rem, 5vh, 9rem)",
        gap: "clamp(1rem, 1vw + 1.2vh, 5rem)",
        card: "clamp(12rem, min(44vw, 54vh), 80rem)",
        "card-stacked": "clamp(11rem, 31vh, 24rem)",
        "card-padding": "clamp(1.25rem, 1.2vw + 1.6vh, 6rem)",
        icon: "clamp(4rem, 6vw + 12vh, 32rem)",
      },
      borderRadius: {
        card: "clamp(1.5rem, 1.2vw + 1.5vh, 5rem)",
      },
      ringWidth: {
        focus: "clamp(6px, 0.3vw + 0.35vh, 20px)",
      },
    },
  },
};

export default config;
