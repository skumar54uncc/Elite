import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0a1628',
          DEFAULT: '#1a2744',
          light: '#2a3a5a',
        },
        accent: {
          blue: '#00b4d8',
          silver: '#c0c0c0',
          green: '#00ff88',
        },
        charcoal: '#1e1e1e',
        navy: '#0d1b2a',
      },
      fontFamily: {
        sans: ['Montserrat', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config

