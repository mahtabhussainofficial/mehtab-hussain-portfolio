/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,mdx}',
    './components/**/*.{js,jsx,mdx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#9CE231',
          hover: '#86CC1E',
          active: '#72B314',
          foreground: '#0A0A0A',
        },
        surface: {
          dark: '#0A0A0A',
          'dark-elevated': '#121212',
          'dark-border': '#222222',
          light: '#FAFAFA',
          'light-elevated': '#FFFFFF',
          'light-border': '#E4E4E7',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
