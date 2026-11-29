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
        hir: {
          // Primary Brand Brown Palette
          deep: "#512117",        // Deep HIR Brown (Primary brand header, hero title, dark cards)
          supporting: "#70452F",  // Supporting Brown

          // Gold Accents
          gold: "#B99560",        // Muted Gold (Rule lines, badges, active states)
          "gold-light": "#D6B98E",// Gold Accent on Dark surfaces

          // Neutrals & Surfaces
          canvas: "#FAF8F5",      // Warm White / Clean paper reading canvas
          cream: "#EDE5DC",       // Soft Cream (Card panels & surfaces)
          "cream-light": "#F0E7DF", // Warm Off-White

          // Typography & High Contrast
          charcoal: "#24211F",    // High-contrast primary headings & dark text
          neutral: "#716A64",     // Secondary body copy & captions
          "neutral-dark": "#8B6848", // Eyebrow & category tags
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "hir-rule": "2px",
        "hir-card": "6px",
        "hir-panel": "8px",
      },
      spacing: {
        "hir-xs": "8px",
        "hir-sm": "12px",
        "hir-md": "16px",
        "hir-lg": "24px",
        "hir-xl": "32px",
        "hir-2xl": "48px",
        "hir-3xl": "64px",
        "hir-4xl": "80px",
      },
      maxWidth: {
        "desktop": "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
