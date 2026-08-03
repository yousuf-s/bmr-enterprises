/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './app.vue',
    './data/**/*.{js,ts}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // "Controlled Atmosphere" palette
        sterile: {
          DEFAULT: '#F6F4EF', // near-white sterile base
          50: '#FCFBF8',
          100: '#F6F4EF',
          200: '#ECE8DE',
          300: '#DFDACB'
        },
        ink: {
          DEFAULT: '#101312', // near-black text
          700: '#1B1F1D',
          500: '#3A3F3C',
          300: '#6B7069'
        },
        clinical: {
          // deep clinical teal — primary accent
          DEFAULT: '#0E4B48',
          50: '#E6EEED',
          100: '#C2D8D6',
          300: '#5F8B87',
          500: '#0E4B48',
          600: '#0B3B39',
          700: '#082C2A'
        },
        oxide: {
          // oxidized copper/amber — secondary accent for warmth
          DEFAULT: '#B5652E',
          100: '#F1DCC9',
          300: '#D69A67',
          500: '#B5652E',
          700: '#7E4620'
        }
      },
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif']
      },
      letterSpacing: {
        widest2: '.28em'
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-6%,4%,0)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite alternate',
        marquee: 'marquee 30s linear infinite'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
}
