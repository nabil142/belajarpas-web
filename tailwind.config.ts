import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#1E3A8A',
          hover: '#1E40AF',
          soft: '#EFF6FF',
        },
        visual: {
          DEFAULT: '#2563EB',
          soft: '#EFF6FF',
          border: '#BFDBFE',
        },
        auditori: {
          DEFAULT: '#EA580C',
          soft: '#FFF7ED',
          border: '#FED7AA',
        },
        kinestetik: {
          DEFAULT: '#16A34A',
          soft: '#F0FDF4',
          border: '#BBF7D0',
        },
      },
    },
  },
  plugins: [],
};

export default config;
