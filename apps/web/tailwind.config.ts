import type { Config } from "tailwindcss";

/**
 * Tailwind configuration for the AccessPilot web demo.
 * TODO: Expand with custom colors that match OCBC guidelines.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#c8102e",
          dark: "#960c22"
        }
      }
    }
  },
  plugins: []
};

export default config;
