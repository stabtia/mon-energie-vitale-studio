export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mev: {
          green: '#7A8D35',
          clay: '#BC6C26',
          gold: '#DDAE5E',
          bg: '#F7F1E8',
          text: '#2F2A25',
          white: '#FFFDF8',
          'green-light': '#e8ecd4',
          'clay-light': '#f5e0d0',
          'gold-light': '#f7edcf',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
