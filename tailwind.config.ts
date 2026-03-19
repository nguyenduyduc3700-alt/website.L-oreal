import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        loreal: {
          white: '#FFFFFF',
          black: '#1a1a1a',
          gold: '#D4AF37',
          'light-gold': '#E8D7B8',
          taupe: '#F5F1ED',
          'light-taupe': '#FAFAF8',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
