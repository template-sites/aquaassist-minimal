import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // AquaAssist brand colors
        primary: {
          DEFAULT: '#00A0E9',
          50: '#E6F7FD',
          100: '#CCF0FB',
          200: '#99E0F7',
          300: '#66D1F3',
          400: '#33C1EF',
          500: '#00A0E9',
          600: '#0080BA',
          700: '#00608C',
          800: '#00405D',
          900: '#00202F',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#64748B',
          foreground: '#FFFFFF',
        },
        // Pool-themed accents
        pool: {
          blue: '#00A0E9',
          light: '#7DD3FC',
          dark: '#0369A1',
        },
        // Status colors
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
    },
  },
  plugins: [],
};

export default config;
