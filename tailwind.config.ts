import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx,mdx}',
    './content/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: '#2563eb',
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #2563eb, #7c3aed)',
        'gradient-dark':   'linear-gradient(135deg, #1e293b, #1e3a8a)',
      },
    },
  },
  plugins: [typography],
};

export default config;
