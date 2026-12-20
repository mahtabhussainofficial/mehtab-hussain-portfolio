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
          DEFAULT: '#E9B86C',
          hover: '#F7D293',
          active: '#CC9A52',
          foreground: '#110D09',
        },
        obsidian: {
          bg: '#110D09',
          bg2: '#18130E',
          card: '#1D1711',
          card2: '#241C15',
          text: '#F3EADB',
          muted: '#C8BAA4',
          tertiary: '#8E7D68',
          leaf: '#A7A987',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        urdu: ['var(--font-urdu)', 'var(--font-serif)', 'serif'],
      },
    },
  },
  plugins: [],
};
