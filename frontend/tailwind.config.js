import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    path.resolve(__dirname, 'index.html'),
    path.resolve(__dirname, 'src/**/*.{js,ts,jsx,tsx}')
  ],
  theme: {
    extend: {
      colors: {
        pure: '#FFFFFF',
        studioGrey: '#F4F4F4',
        studioBorder: '#E6E6E6',
        midnight: '#0F172B',
        ink: '#111111',
        inkMuted: '#666666',
        warmAccent: '#C87D32',
        warmAccentLight: '#F9F1E7',
        emeraldAccent: '#13B75E'
      },
      fontFamily: {
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      opacity: {
        6: '0.06',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        92: '0.92',
        94: '0.94',
        96: '0.96'
      }
    }
  },
  plugins: []
};
