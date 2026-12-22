/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#181D1A',
          deep: '#111512',
          soft: '#232A25',
        },
        amber: {
          brand: '#E9A825',
          bright: '#F5BD3B',
          pale: '#F8E4B5',
          ink: '#6B4800',
        },
        ivory: {
          DEFAULT: '#F6F1E7',
          warm: '#EFE7D8',
          paper: '#FCF9F3',
        },
        sand: '#E9DFC9',
        ink: '#181D1A',
        muted: '#5D615A',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '76rem',
      },
      boxShadow: {
        card: '0 24px 70px -32px rgba(24, 29, 26, 0.28)',
        lift: '0 18px 50px -24px rgba(17, 21, 18, 0.35)',
      },
      backgroundImage: {
        'road-grain': 'radial-gradient(circle at 15% 20%, rgba(233,168,37,0.12), transparent 30%), radial-gradient(circle at 90% 0%, rgba(246,241,231,0.06), transparent 25%)',
      },
    },
  },
  plugins: [],
}
