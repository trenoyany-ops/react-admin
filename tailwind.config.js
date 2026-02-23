/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1677ff',
        sidebar: {
          50: '#f0f7ff',
          100: '#d6e7ff',
          200: '#a9cfff',
          300: '#73b1ff',
          400: '#3b8cff',
          500: '#1677ff',
          600: '#0e63d6',
          700: '#0a4fb0',
          800: '#083f8a',
          900: '#07326b',
        },
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false, // Disable preflight to avoid conflicts
  },
}
