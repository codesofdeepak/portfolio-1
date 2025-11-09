/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "space-black": "#0a0a0f",
        "space-gray": "#1a1a20",
        "neon-blue": "#00ffff",
        "purple-glow": "#8a2be2",
        "accent-pink": "#ff007f",
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 6s linear infinite",
      },
    },
  },
  plugins: [],
};
