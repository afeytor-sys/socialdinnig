import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B4A',
          50: '#FFF0ED',
          100: '#FFE0D9',
          200: '#FFC1B3',
          300: '#FFA28D',
          400: '#FF8367',
          500: '#FF6B4A',
          600: '#FF3D14',
          700: '#D62800',
          800: '#9E1D00',
          900: '#661300',
        },
        secondary: {
          DEFAULT: '#2D3436',
          50: '#F5F6F6',
          100: '#E8EAEA',
          200: '#C5CACA',
          300: '#A2AAAB',
          400: '#7F8A8B',
          500: '#5C6A6B',
          600: '#4A5556',
          700: '#3A4344',
          800: '#2D3436',
          900: '#1A1F20',
        },
        accent: {
          DEFAULT: '#FFD93D',
          50: '#FFFBEB',
          100: '#FFF3C4',
          200: '#FFE88A',
          300: '#FFD93D',
          400: '#FFC800',
          500: '#E6B400',
          600: '#CC9F00',
          700: '#A37F00',
          800: '#7A5F00',
          900: '#523F00',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}

export default config
