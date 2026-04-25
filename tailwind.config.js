/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        'primary-glow': 'var(--primary-glow)',
        secondary: 'var(--secondary)',
        accent: 'var(--accent)',
        bg: 'var(--bg)',
        'card-bg': 'var(--card-bg)',
        glass: 'var(--glass)',
        'glass-border': 'var(--glass-border)',
        text: 'var(--text)',
        'text-muted': 'var(--text-muted)'
      }
    },
  },
  plugins: [],
}
