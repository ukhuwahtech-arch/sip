/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neu: {
          bg: 'var(--neu-bg-base)',
          primary: 'var(--neu-text-primary)',
          secondary: 'var(--neu-text-secondary)',
          inverse: 'var(--neu-text-inverse)',
          surface: {
            flat: 'var(--neu-surface-flat)',
            emboss: 'var(--neu-surface-emboss)',
            deboss: 'var(--neu-surface-deboss)',
          },
        },
      },
    },

  },
  plugins: [],
}