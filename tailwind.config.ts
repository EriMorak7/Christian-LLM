import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FDFCF9',
          100: '#FAF8F5',
          200: '#F4EFEA',
          300: '#E9E2D8',
          400: '#D6CBBF',
          500: '#BDB0A2',
          600: '#8F8274',
          700: '#645A4F',
          800: '#3F3831',
          900: '#221E1A',
        },
        gold: {
          50: '#FAF6E9',
          100: '#F3E8C4',
          200: '#E9D48E',
          300: '#DEC058',
          400: '#D4AF37',
          500: '#B89324',
          600: '#947417',
          700: '#73570F',
          800: '#543E0A',
          900: '#382805',
        },
        sage: {
          50: '#F3F6F3',
          100: '#E4ECE5',
          200: '#C7D9C9',
          300: '#A3BEA6',
          400: '#799E7F',
          500: '#55805C',
          600: '#3E6544',
          700: '#2D4B32',
          800: '#1F3423',
          900: '#142116',
        },
        charcoal: {
          50: '#F6F7F9',
          100: '#ECEFF2',
          200: '#D5DAE0',
          300: '#B1B9C4',
          400: '#7F8A9A',
          500: '#566070',
          600: '#3E4654',
          700: '#2C323D',
          800: '#1E232B',
          900: '#13161C',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Merriweather', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 1px 2px 0 rgba(26, 28, 30, 0.04)',
        'soft-md': '0 4px 12px -1px rgba(26, 28, 30, 0.06), 0 2px 4px -2px rgba(26, 28, 30, 0.04)',
        'soft-lg': '0 10px 25px -3px rgba(26, 28, 30, 0.08), 0 4px 6px -4px rgba(26, 28, 30, 0.04)',
      },
    },
  },
  plugins: [],
};
export default config;
