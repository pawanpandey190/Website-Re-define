/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#ffffff",
        surface: {
          subtle: "#f8fafc",
          card: "#ffffff",
          muted: "#f1f5f9",
          border: "#e2e8f0",
          "border-strong": "#cbd5e1",
        },
        ink: {
          primary: "#0f172a", // Deep Navy Slate (16:1 contrast against white)
          secondary: "#334155", // High-legibility Charcoal (9:1 contrast)
          muted: "#64748b", // Clear technical slate (5:1 contrast)
        },
        trust: {
          50: '#ecfdf5',
          100: '#d1fae5',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        sovereign: {
          emerald: '#047857',
          blue: '#1d4ed8',
          teal: '#0f766e',
          slate: '#334155',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif']
      },
      fontSize: {
        'body-lg': ['1.125rem', { lineHeight: '1.75', letterSpacing: '-0.015em' }], // 18px
        'body': ['1rem', { lineHeight: '1.65', letterSpacing: '-0.011em' }], // 16px
        'body-sm': ['0.9375rem', { lineHeight: '1.6', letterSpacing: '-0.006em' }], // 15px
        'telemetry': ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.04em' }], // 13px Mono
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 40s linear infinite',
      }
    },
  },
  plugins: [],
}
