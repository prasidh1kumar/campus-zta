/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-deep': '#020617', // slate-950
        'navy-card': '#0f172a', // slate-900 
        'navy-card-hover': '#1e293b', // slate-800
        'border-glass': 'rgba(255, 255, 255, 0.1)',
        'neon-blue': '#38bdf8', // light blue neon
        'neon-blue-glow': 'rgba(56, 189, 248, 0.4)',
        'emerald-verified': '#10b981',
        'emerald-glow': 'rgba(16, 185, 129, 0.4)',
        'amber-unverified': '#f59e0b',
        'red-alert': '#ef4444',
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'ui-monospace', 'monospace']
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-glow-blue': 'glow-blue 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'glow-blue': {
          '0%': { boxShadow: '0 0 5px rgba(56, 189, 248, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(56, 189, 248, 0.6)' }
        }
      }
    },
  },
  plugins: [],
}
