/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}", "./public/*.html"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Ubuntu Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['"Ubuntu Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};
