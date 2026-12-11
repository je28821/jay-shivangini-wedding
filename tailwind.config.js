/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FFFEFA',
          100: '#FAF6F0',
          200: '#F5EFEB',
          300: '#EFE7E0',
        },
        champagne: {
          DEFAULT: '#F7E7CE',
          light: '#FBF3E8',
          dark: '#E2CCA6',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FAF4E8',
          200: '#F3E5C8',
          300: '#EBD4A4',
          400: '#DFBE76',
          500: '#D4AF37',
          600: '#B89225',
          700: '#8E6F18',
        },
        blush: {
          50: '#FDF8F9',
          100: '#FBEFF2',
          200: '#F7DDE3',
          300: '#EFAEC0',
          400: '#E88FA6',
          500: '#DE6F8B',
        },
        sage: {
          50: '#F6F8F5',
          100: '#ECF1EA',
          200: '#D9E3D6',
          300: '#BDCFB8',
          400: '#99A88C',
          500: '#7B8C6E',
        },
        weddingMint: {
          50: '#F0F9F8',
          100: '#E0F3F1',
          200: '#B2E5E0',
          300: '#80D1C9',
          400: '#4DB6AC',
          500: '#26A69A',
        },
        maroon: {
          50: '#FDF4F6',
          100: '#FAE6EA',
          200: '#F2C6D0',
          300: '#E298A8',
          400: '#C45972',
          500: '#9A2E47',
          600: '#7D1E34',
          700: '#641527',
          800: '#4E0F1E',
          900: '#380914',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Montserrat"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatRev 7s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'dance-sway': 'danceSway 4s ease-in-out infinite',
        'dance-groom': 'danceGroom 4s ease-in-out infinite',
        'dance-bride': 'danceBride 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(-3deg)' },
        },
        danceSway: {
          '0%, 100%': { transform: 'rotate(-2deg) translateY(0px)' },
          '50%': { transform: 'rotate(2deg) translateY(-8px)' },
        },
        danceGroom: {
          '0%, 100%': { transform: 'rotate(-1.5deg) translateX(-2px) translateY(0px)' },
          '50%': { transform: 'rotate(2deg) translateX(3px) translateY(-6px)' },
        },
        danceBride: {
          '0%, 100%': { transform: 'rotate(2deg) translateX(2px) translateY(0px)' },
          '50%': { transform: 'rotate(-1.5deg) translateX(-3px) translateY(-7px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
