module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        crypto: {
          dark: '#0f172a',
          darker: '#0a0e27',
          accent: '#10b981',
          accentDark: '#059669',
          warning: '#f59e0b',
          danger: '#ef4444',
        },
      },
      backgroundImage: {
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
    },
  },
  plugins: [],
};