/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#FFF8E6', 100: '#FFEFC2', 200: '#FFDE85', 300: '#FFCB47', 400: '#F7B514', 500: '#E09A00', 600: '#B87800', 700: '#8A5A00' },
        ink: { 50: '#F5F6F8', 100: '#E8EAEE', 200: '#CDD1D9', 300: '#A3A9B6', 400: '#737B8C', 500: '#4F5767', 600: '#363D4B', 700: '#262C38', 800: '#1B2029', 900: '#12151C' },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: { card: '0 1px 2px rgba(18,21,28,.06), 0 8px 24px -12px rgba(18,21,28,.18)' },
    },
  },
  plugins: [],
}
