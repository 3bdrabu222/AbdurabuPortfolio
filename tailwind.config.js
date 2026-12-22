const v = (n) => `rgb(var(--${n}) / <alpha-value>)`;
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { bg: v('bg'), panel: v('panel'), line: v('line'), ink: v('ink'), mute: v('mute'), mark: v('mark'), hi: v('hi'), quiet: v('quiet') },
      fontFamily: {
        display: ['"Alexandria Variable"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '76rem' },
    },
  },
  plugins: [],
};
