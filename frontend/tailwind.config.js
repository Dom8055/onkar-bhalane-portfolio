/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Semantic editorial tokens — mapped to Warm Ivory (#F5F3EE) by default */
        obsidian: 'var(--bg-primary)',
        midnight: 'var(--bg-secondary)',
        surface: 'var(--bg-surface)',
        surfaceHover: 'var(--bg-surface-hover)',
        ivory: 'var(--text-primary)',
        slateMuted: 'var(--text-secondary)',
        hairline: 'var(--border-subtle)',
        paper: '#F5F3EE',
        stoneWarm: '#EBE8E1',
        ink: '#171717',
        inkMuted: '#77756F',
        rule: '#D9D5CB',
        electric: '#171717',
        gold: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-soft)',
          dark: '#6F5532',
          muted: 'var(--color-accent-muted)',
        },
      },
      fontFamily: {
        poster: ['"Anton"', '"Impact"', '"Manrope"', 'sans-serif'],
        display: ['"Manrope"', '"Inter"', 'system-ui', 'sans-serif'],
        heading: ['"Manrope"', '"DM Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', '"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        goldGlow: 'var(--shadow-subtle)',
        card: 'var(--shadow-elevated)',
        liquid: 'var(--shadow-subtle)',
      },
    },
  },
  plugins: [],
};
