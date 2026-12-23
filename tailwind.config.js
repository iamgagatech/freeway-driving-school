/** @type {import('tailwindcss').Config} */
export default {
  content: ['./*.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        // Small laptops, where the browser leaves little height for the first screen.
        short: { raw: '(min-width: 1024px) and (max-height: 43.75rem)' },
      },
      colors: {
        navy: {
          DEFAULT: '#121E33',
          deep: '#0C1526',
          soft: '#1D2B47',
        },
        orange: {
          DEFAULT: '#F09D34',
          pale: '#FBE3C0',
          deep: '#8F4A0C',
        },
        cream: {
          DEFAULT: '#F6F1E7',
          warm: '#EFE7D8',
          paper: '#FCF9F3',
        },
        muted: '#525B6B',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', '"Noto Serif"', 'serif'],
        sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(12, 21, 38, 0.05), 0 24px 56px -40px rgba(12, 21, 38, 0.22)',
      },
    },
  },
  plugins: [],
}
