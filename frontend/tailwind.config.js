/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102B49',
          dark: '#0A1C30',
          light: '#193C63',
        },
        steel: {
          DEFAULT: '#244D70',
          dark: '#1B3B56',
          light: '#33648E',
        },
        gold: {
          DEFAULT: '#D6A84B',
          hover: '#C5973A',
          soft: '#FBF5E8',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F4F6F8',
          subtle: '#E8EDF2',
        },
        ink: {
          DEFAULT: '#13202F',
          secondary: '#425466',
          muted: '#617182',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 43, 73, 0.06), 0 1px 2px rgba(16, 43, 73, 0.04)',
        'card-hover': '0 10px 24px -6px rgba(16, 43, 73, 0.12), 0 4px 8px -4px rgba(16, 43, 73, 0.06)',
      },
    },
  },
  plugins: [],
};
