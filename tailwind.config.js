/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          base: '#050407',
          nle: '#0d0b12',
          player: '#14111d',
          card: '#1b1726',
          rose: '#f43f5e',
          purple: '#a855f7',
          amber: '#f59e0b',
          cyan: '#06b6d4',
          emerald: '#10b981',
          border: '#211d30',
          text: '#fdf4ff',
          muted: '#94a3b8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
