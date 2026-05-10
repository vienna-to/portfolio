import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        red: {
          DEFAULT: '#E63329',
          deep: '#B5251D',
        },
        ochre: '#E8B441',
        'ink-blue': '#1F3A8A',
        cream: '#FAF3E3',
        paper: '#FFFDF7',
        ink: '#16110D',
        gray: {
          warm: '#5A4F47',
        },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', '"Abril Fatface"', 'serif'],
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        script: ['Caveat', '"Homemade Apple"', 'cursive'],
      },
      fontSize: {
        'mega-1': ['clamp(4rem, 18vw, 22rem)', { lineHeight: '0.85', letterSpacing: '-0.02em' }],
        'mega-2': ['clamp(3rem, 12vw, 14rem)', { lineHeight: '0.9', letterSpacing: '-0.015em' }],
        'mega-3': ['clamp(2rem, 8vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        sticker: '4px 4px 0 0 rgba(22, 17, 13, 0.9)',
        card: '0 8px 32px -12px rgba(22, 17, 13, 0.18)',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'scroll-dot': {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '60%': { transform: 'translateY(8px)', opacity: '0.4' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        wiggle: 'wiggle 0.4s ease-in-out',
        'scroll-dot': 'scroll-dot 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
