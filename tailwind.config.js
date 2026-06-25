/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      keyframes: {
        artworkEntrance: {
          '0%': { transform: 'scale(1.08)', filter: 'blur(20px)', opacity: '0' },
          '100%': { transform: 'scale(1)', filter: 'blur(0)', opacity: '1' },
        },
        badgeDrop: {
          '0%': { transform: 'translate(-50%, -120vh) rotate(-6deg)', opacity: '0' },
          '60%': { transform: 'translate(-50%, 10px) rotate(3deg)', opacity: '1' },
          '80%': { transform: 'translate(-50%, -6px) rotate(-1deg)' },
          '100%': { transform: 'translate(-50%, 0) rotate(0deg)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '0.9' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-1.5deg)' },
          '50%': { transform: 'rotate(1.5deg)' },
        },
      },
      animation: {
        artworkEntrance: 'artworkEntrance 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        badgeDrop: 'badgeDrop 1.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        glowPulse: 'glowPulse 6s ease-in-out infinite',
        sway: 'sway 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}