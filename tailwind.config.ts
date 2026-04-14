import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Solo Leveling color system
        void: {
          50: "#f0e8ff",
          100: "#dfd1ff",
          200: "#c3a8ff",
          300: "#a87aff",
          400: "#8c4dff",
          500: "#7920ff",
          600: "#6010e6",
          700: "#4a0ab3",
          800: "#350780",
          900: "#20044d",
          950: "#0d0020",
        },
        neon: {
          blue: "#00d4ff",
          purple: "#bf00ff",
          violet: "#7c3aed",
          pink: "#ff006e",
          gold: "#ffd700",
          green: "#00ff88",
        },
        shadow: {
          100: "#1a1a2e",
          200: "#16213e",
          300: "#0f3460",
          400: "#533483",
          dark: "#0a0a0f",
          card: "#111128",
          glass: "rgba(255, 255, 255, 0.03)",
        },
        rank: {
          E: "#9ca3af",
          D: "#22c55e",
          C: "#3b82f6",
          B: "#8b5cf6",
          A: "#f59e0b",
          S: "#ef4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-orbitron)", "monospace"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "gradient-void": "linear-gradient(135deg, #0d0020 0%, #1a0040 50%, #0d0020 100%)",
        "gradient-shadow": "linear-gradient(180deg, #0a0a0f 0%, #111128 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(121, 32, 255, 0.1) 0%, rgba(0, 212, 255, 0.05) 100%)",
        "gradient-xp": "linear-gradient(90deg, #7920ff 0%, #00d4ff 100%)",
        "gradient-rank-S": "linear-gradient(135deg, #ef4444 0%, #ff6b6b 100%)",
        "gradient-rank-A": "linear-gradient(135deg, #f59e0b 0%, #fcd34d 100%)",
        "gradient-rank-B": "linear-gradient(135deg, #8b5cf6 0%, #c4b5fd 100%)",
        "gradient-rank-C": "linear-gradient(135deg, #3b82f6 0%, #93c5fd 100%)",
        "gradient-rank-D": "linear-gradient(135deg, #22c55e 0%, #86efac 100%)",
        "gradient-rank-E": "linear-gradient(135deg, #9ca3af 0%, #d1d5db 100%)",
        "glow-purple": "radial-gradient(circle, rgba(121, 32, 255, 0.3) 0%, transparent 70%)",
        "glow-blue": "radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-sm": "0 0 10px rgba(121, 32, 255, 0.4)",
        "glow-md": "0 0 20px rgba(121, 32, 255, 0.5), 0 0 40px rgba(121, 32, 255, 0.2)",
        "glow-lg": "0 0 30px rgba(121, 32, 255, 0.6), 0 0 60px rgba(121, 32, 255, 0.3)",
        "glow-blue": "0 0 20px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.2)",
        "glow-gold": "0 0 20px rgba(255, 215, 0, 0.5), 0 0 40px rgba(255, 215, 0, 0.2)",
        "glow-green": "0 0 20px rgba(0, 255, 136, 0.5), 0 0 40px rgba(0, 255, 136, 0.2)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(121, 32, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      },
      animation: {
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "xp-fill": "xpFill 1s ease-out forwards",
        "level-up": "levelUp 0.5s ease-out forwards",
        "fadeInUp": "fadeInUp 0.4s ease-out forwards",
        "scaleIn": "scaleIn 0.3s ease-out forwards",
        "glitch": "glitch 0.3s ease-in-out",
        "scanline": "scanline 4s linear infinite",
        "particle": "particle 1.5s ease-out forwards",
        "rank-glow": "rankGlow 3s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(121, 32, 255, 0.4)" },
          "50%": { boxShadow: "0 0 25px rgba(121, 32, 255, 0.8), 0 0 50px rgba(121, 32, 255, 0.4)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        xpFill: {
          "0%": { width: "0%" },
          "100%": { width: "var(--xp-percent)" },
        },
        levelUp: {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "60%": { transform: "scale(1.05)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        fadeInUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        particle: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "1" },
          "100%": { transform: "translateY(-80px) scale(0)", opacity: "0" },
        },
        rankGlow: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.02)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "safe-bottom": "env(safe-area-inset-bottom)",
      },
    },
  },
  plugins: [],
};

export default config;
