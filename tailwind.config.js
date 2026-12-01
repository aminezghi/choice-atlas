/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--rgb-canvas) / <alpha-value>)',
        surface: 'rgb(var(--rgb-surface) / <alpha-value>)',
        elevated: 'rgb(var(--rgb-elevated) / <alpha-value>)',
        glass: 'var(--bg-glass)',
        ink: 'rgb(var(--rgb-ink) / <alpha-value>)',
        secondary: 'rgb(var(--rgb-secondary) / <alpha-value>)',
        muted: 'rgb(var(--rgb-muted) / <alpha-value>)',
        hairline: 'rgb(var(--rgb-hairline) / <alpha-value>)',
        strong: 'rgb(var(--rgb-strong) / <alpha-value>)',
        brand: {
          DEFAULT: 'rgb(var(--rgb-brand) / <alpha-value>)',
          soft: 'var(--accent-primary-soft)',
          text: 'var(--accent-primary-text)',
        },
        teal: {
          DEFAULT: 'rgb(var(--rgb-teal) / <alpha-value>)',
          soft: 'var(--accent-teal-soft)',
        },
        amber: {
          DEFAULT: 'rgb(var(--rgb-amber) / <alpha-value>)',
          soft: 'var(--accent-amber-soft)',
        },
        crimson: {
          DEFAULT: 'rgb(var(--rgb-crimson) / <alpha-value>)',
          soft: 'var(--accent-crimson-soft)',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
