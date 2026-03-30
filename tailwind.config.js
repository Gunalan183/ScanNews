module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#1E88E5',
        secondary: '#2E7D32',
        dark: {
          bg: '#121212',
          card: '#1E1E1E',
          text: '#E0E0E0'
        }
      },
      borderRadius: {
        'card': '16px'
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0,0,0,0.1)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.15)'
      }
    },
  },
  plugins: [],
};
