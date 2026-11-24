/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'manrope': ['Manrope', 'sans-serif'],
      },
      colors: {
        'white-pure': '#FFFFFF',
        'white-warm': '#FAFAF8',
        'white-off': '#F7F7F5',
        'grey-light': '#EAEAE7',
        'grey-border': '#DDDDDA',
        'grey-mid': '#BDBDB8',
        'grey-muted': '#777773',
        'charcoal': '#3A3A38',
        'black-near': '#222222',
        'black-pure': '#000000',
      },
      borderRadius: {
        'pill': '9999px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.05)',
      },
      spacing: {
        'tight': '8px',
        'default': '16px',
        'comfortable': '24px',
        'generous': '32px',
        'spacious': '48px',
      },
    },
  },
  plugins: [],
};
