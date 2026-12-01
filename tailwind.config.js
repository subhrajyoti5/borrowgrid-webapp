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
        'sans': ['Aspekta', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        'aspekta': ['Aspekta', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        'white-pure': '#121212',
        'white-warm': '#181817',
        'white-off': '#1c1c1b',
        'grey-light': '#242423',
        'grey-border': 'rgba(255, 255, 255, 0.12)',
        'grey-mid': '#7c7c78',
        'grey-muted': '#9a9a96',
        'charcoal': '#d4d4d0',
        'black-near': '#e5e5e0',
        'black-pure': '#f2f2ef',
      },
      borderRadius: {
        'pill': '0px',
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
