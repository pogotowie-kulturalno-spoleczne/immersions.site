import defaultTheme from 'tailwindcss/defaultTheme'
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    'font-semibold',
  ],
  theme: {
    screens: {
      'xxs': '375px',
      'xs': '475px',
      ...defaultTheme.screens,
    },
    extend: {
      colors: {
        offwhite: 'var(--primary-color)',
      },
      fontFamily: {
        eina: ['var(--font-eina)'],
        arial: ['var(--font-arial)'],
        'euro-technic-extended': ['var(--font-euro-technic-extended)'],
        inter: ['var(--font-inter)'],
      },
      fontSize: {
        '10xl': '9rem',
        '11xl': '10rem',
        '12xl': '11rem',
      },
      spacing: {
        '38': '9.5rem',
      },
      maxWidth: {
        '8xl': '96rem',
      },
      lineHeight: {
        '11': '2.75rem',
        '12': '3rem',
      },
    },
  },
  plugins: [],
};
export default config;
