/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050811",
        surface: "#0c1322",
        "surface-raised": "#121d33",
        "surface-card": "rgba(18, 29, 51, 0.75)",
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        sovereign: {
          emerald: '#10b981',
          cyan: '#06b6d4',
          blue: '#3b82f6',
          gold: '#eab308',
          slate: '#64748b',
          crimson: '#f43f5e'
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 40s linear infinite',
      }
    },
  },
  plugins: [],
}
