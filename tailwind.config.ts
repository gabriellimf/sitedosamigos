import type { Config } from "tailwindcss";
import { confettiImage, fireworkImage } from "./src/tools/karaoke/effectImages";

/** Largest part of the screen width and height that the karaoke player takes, in percent. */
const playerShare = 70;

const raspberry = "#d41b6b";
const sun = "#ffe14d";
const mango = "#ff9f43";
const mint = "#5eead4";
const blossom = "#ff8ac2";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        short: { raw: "(orientation: landscape) and (max-height: 500px)" },
      },
      colors: {
        ink: "#120b2e",
        mist: "#cdc7ea",
        raspberry,
        grape: "#6d28d9",
        "night-light": "#2f2859",
        night: "#1f1942",
        sun,
        mango,
        mint,
        blossom,
        lagoon: "#0f766e",
        ocean: "#1d4ed8",
      },
      backgroundImage: {
        glow: "radial-gradient(circle at 100% 0%, #43208a, transparent 65%)",
        spotlight: "radial-gradient(closest-side, rgba(212, 27, 107, 0.55), transparent)",
        confetti: confettiImage([sun, raspberry, mint, "#fff", mango, blossom]),
        "firework-sun": fireworkImage(sun),
        "firework-mint": fireworkImage(mint),
        "firework-mango": fireworkImage(mango),
        "firework-blossom": fireworkImage(blossom),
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
        "tool-title": ["clamp(1.5rem, 1.2vw + 2.4vh, 6rem)", { lineHeight: "1.2" }],
        result: ["clamp(1.75rem, 2.4vw + 3.5vh, 12rem)", { lineHeight: "1.25" }],
        action: ["clamp(1.375rem, 1.2vw + 2vh, 6rem)", { lineHeight: "1.2" }],
        footnote: ["clamp(1rem, 0.6vw + 0.9vh, 3rem)", { lineHeight: "1.3" }],
        // The vw part keeps the text in the strip at the side of the player, the vh part keeps it in its row.
        reaction: ["clamp(1rem, min(1.5vw, 3vh), 5rem)", { lineHeight: "1.2" }],
        "reaction-name": ["clamp(1.25rem, min(1.9vw, 3.8vh), 6.5rem)", { lineHeight: "1.2" }],
        "reaction-long": ["clamp(0.875rem, min(1.2vw, 2.15vh), 4rem)", { lineHeight: "1.2" }],
        "reaction-long-name": ["clamp(1rem, min(1.5vw, 2.7vh), 5rem)", { lineHeight: "1.1" }],
      },
      spacing: {
        cube: "clamp(7rem, min(60vw, 37vh, 53vh - 7.6vw), 60rem)",
        "cube-short": "clamp(7rem, 47vh, 16rem)",
        "safe-x": "clamp(1.5rem, 5vw, 14rem)",
        "safe-y": "clamp(1.5rem, 5vh, 9rem)",
        gap: "clamp(1rem, 1vw + 1.2vh, 5rem)",
        card: "clamp(12rem, min(44vw, 54vh), 80rem)",
        "card-stacked": "clamp(11rem, 31vh, 24rem)",
        "card-padding": "clamp(1.25rem, 1.2vw + 1.6vh, 6rem)",
        icon: "clamp(4rem, 6vw + 12vh, 32rem)",
        "player-w": `min(${playerShare}vw, ${(playerShare * 16) / 9}vh)`,
        "player-h": `min(${(playerShare * 9) / 16}vw, ${playerShare}vh)`,
        "player-stacked": "56.25vw",
        "thumbnail-w": "clamp(5.75rem, min(15.8vh, 24vw), 21.3rem)",
        "thumbnail-h": "clamp(3.25rem, min(8.9vh, 13.5vw), 12rem)",
        confetti: "min(50vw, 32vh)",
        firework: "min(50vw, 34vh)",
      },
      keyframes: {
        "fade-in": { "0%": { opacity: "0" } },
        "fade-out": { "100%": { opacity: "0" } },
        // Chrome 85 runs a transform with a percentage on the main thread, and that is too slow for a TV.
        confetti: {
          "0%": {
            transform: "translate(0px, 0px) scale(0.05, 0.05) rotate(0deg)",
            animationTimingFunction: "ease-out",
          },
          "14%": {
            transform: "translate(0px, -5vh) scale(0.7, 0.9) rotate(0deg)",
            animationTimingFunction: "ease-in",
          },
          "75%": { opacity: "1" },
          "100%": {
            transform: "translate(var(--drift), 55vh) scale(1.2, 2.2) rotate(var(--spin))",
            opacity: "0",
          },
        },
        firework: {
          "0%": { transform: "translateY(0px) scale(0.04)", opacity: "0" },
          "4%": { opacity: "1" },
          "50%": { transform: "translateY(0px) scale(0.95)", opacity: "1" },
          "100%": { transform: "translateY(2.5vh) scale(1)", opacity: "0" },
        },
        rise: {
          "0%": { transform: "translateY(0px) rotate(var(--tilt))" },
          "25%": {
            transform: "translateY(calc(var(--rise) * 0.25)) rotate(calc(var(--tilt) * -1))",
          },
          "50%": { transform: "translateY(calc(var(--rise) * 0.5)) rotate(var(--tilt))" },
          "75%": {
            transform: "translateY(calc(var(--rise) * 0.75)) rotate(calc(var(--tilt) * -1))",
          },
          "100%": { transform: "translateY(var(--rise)) rotate(var(--tilt))" },
        },
      },
      animation: {
        "name-line": "fade-in 0.2s linear, fade-out 0.2s linear 2.8s forwards",
        confetti: "confetti 3s linear both",
        firework: "firework 1.9s ease-out both",
        rise: "rise 4s linear both",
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
