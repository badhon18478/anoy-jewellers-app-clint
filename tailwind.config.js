/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDF8EC',
          100: '#F8ECC8',
          200: '#F0D580',
          300: '#E8CC7A',
          400: '#D4A843',
          DEFAULT: '#C9A84C',
          600: '#B8962F',
          700: '#9A7A2E',
          800: '#7A5F1E',
          900: '#5A4210',
        },
        ink: {
          DEFAULT: '#080A0E',
          50: '#0E1118',
          100: '#111520',
          200: '#181D2E',
          300: '#222840',
          400: '#2E3550',
          500: '#3A3D50',
          600: '#4A4D5A',
          700: '#7A7D8E',
          800: '#9CA0B0',
          900: '#C8CCE0',
        },
        cream: '#F2EDE4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(.22,1,.36,1) both',
        'fade-in': 'fadeIn 0.6s ease both',
        'slide-left': 'slideLeft 0.7s cubic-bezier(.22,1,.36,1) both',
        marquee: 'marquee 35s linear infinite',
        marquee2: 'marquee 25s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 25s linear infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
        shimmer: 'shimmerMove 2.5s linear infinite',
        'scroll-line': 'scrollLine 2s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideLeft: {
          from: { opacity: '0', transform: 'translateX(-24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0)' },
          '50%': { boxShadow: '0 0 24px 4px rgba(201,168,76,0.18)' },
        },
        shimmerMove: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        scrollLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
        glow: {
          from: { filter: 'brightness(1)' },
          to: {
            filter:
              'brightness(1.25) drop-shadow(0 0 14px rgba(201,168,76,0.4))',
          },
        },
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #C9A84C 0%, #E8CC7A 50%, #9A7A2E 100%)',
        'gold-shine':
          'linear-gradient(90deg, transparent, rgba(201,168,76,0.12), transparent)',
      },
      boxShadow: {
        'gold-sm': '0 4px 20px rgba(201,168,76,0.12)',
        'gold-md': '0 8px 40px rgba(201,168,76,0.18)',
        'gold-lg': '0 16px 60px rgba(201,168,76,0.25)',
      },
    },
  },
  plugins: [],
};
