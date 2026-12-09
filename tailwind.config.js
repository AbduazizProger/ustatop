/** @type {import('tailwindcss').Config} */
// Tokens follow the STROY brand guide v1.0 (yellow = action, navy = text/base).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Yellow is the ACTION colour only: buttons, active states, price tags.
        // Never use yellow as text on white (1.6:1 contrast).
        brand: { 50: '#FFF6CC', 100: '#FFEFA6', 200: '#FFE680', 300: '#FFDB4D', 400: '#FFC800', 500: '#F2BB00', 600: '#D9A600', 700: '#A85A00' },
        // Navy-based neutral scale. 800/900 = brand navy; 500 = secondary text; 400 = muted (AA on white).
        ink: { 50: '#F2F4F8', 100: '#E3E7EE', 200: '#CBD2DE', 300: '#8790A3', 400: '#66708A', 500: '#4E5A72', 600: '#3A4A68', 700: '#2A3B5E', 800: '#13233F', 900: '#13233F' },
        // Status colours are reserved for status only.
        ok: { DEFAULT: '#17864A', tint: '#E7F5EC' },
        warn: { DEFAULT: '#A85A00', tint: '#FFF1DD' },
        info: { DEFAULT: '#2456C9', tint: '#E8EFFD' },
        danger: { DEFAULT: '#C8322F', tint: '#FDECEC' },
      },
      fontFamily: {
        sans: ['Onest', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Archivo', 'Arial Narrow', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'Consolas', 'monospace'],
      },
      // radius: sm 10 / base 14 / lg 20
      borderRadius: { lg: '10px', xl: '14px', '2xl': '20px', '3xl': '20px' },
      // 4px spacing grid is Tailwind's default; shadows stay minimal.
      boxShadow: { card: '0 1px 2px rgba(19,35,63,.06)', 'card-hover': '0 2px 8px rgba(19,35,63,.10)' },
      minHeight: { tap: '44px' },
      minWidth: { tap: '44px' },
    },
  },
  plugins: [],
}
