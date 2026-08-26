/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Muse design tokens — baby pink rose garden, but saturated and
        // confident rather than washed out. blush stays a near-white base
        // so cards/text pop; everything else got deeper and more vivid.
        blush: {
          DEFAULT: '#FFF1F5', // page background — warmer, pinker white
          50: '#FFFAFB',
          100: '#FFF1F5',
          200: '#FBDCE7',
        },
        petal: {
          DEFAULT: '#F5A8C4', // primary pink — noticeably more saturated
          light: '#FBDCE9',
          dark: '#EB7CA6',
        },
        rose: {
          DEFAULT: '#D6407C', // deep magenta-rose for CTAs / links
          dark: '#AD2C61',
        },
        bloom: {
          DEFAULT: '#FF3E7F', // hot-pink accent — sale badges, highlights, energy
          dark: '#E01862',
        },
        wine: {
          DEFAULT: '#6E2140', // deep rosewine — replaces plain black for moody overlays
          dark: '#3D1224',
        },
        plum: {
          DEFAULT: '#341F29', // ink / primary text — warm near-black, never pure black
          soft: '#6B4C58',
        },
        lilac: {
          DEFAULT: '#C98BDA', // secondary accent for tags / seller badges
          light: '#EED7F5',
        },
        gold: {
          DEFAULT: '#E8B347', // curated / featured accent
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"General Sans"', '"Inter"', 'ui-sans-serif', 'sans-serif'],
        tag: ['"Space Mono"', 'ui-monospace', 'monospace'],
        script: ['"Beau Rivage"', 'cursive'],
      },
      borderRadius: {
        pin: '999px',
        card: '1.25rem',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(122, 46, 69, 0.18)',
        pin: '0 4px 14px -2px rgba(122, 46, 69, 0.35)',
      },
      backgroundImage: {
        'rose-wall': "url('https://images.unsplash.com/photo-1582721175935-763a5600a75a?w=1600&q=80&auto=format&fit=crop')",
        'rose-texture': "url('https://images.unsplash.com/photo-1615919737249-965d68c7e439?w=1200&q=70&auto=format&fit=crop')",
        'rose-gradient': 'linear-gradient(135deg, #FF3E7F 0%, #D6407C 45%, #6E2140 100%)',
        'petal-gradient': 'linear-gradient(135deg, #FBDCE9 0%, #F5A8C4 100%)',
      },
    },
  },
  plugins: [],
};
