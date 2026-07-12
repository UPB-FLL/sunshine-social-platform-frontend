module.exports = {
  purge: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  darkMode: false, // or 'class' if you want class-based dark mode
  theme: {
    extend: {
      colors: {
        sunrise: {
          orange: '#FF6B35',
          yellow: '#FFB800',
        },
        ocean: {
          DEFAULT: '#072F4F',
          light: '#0a3d63',
        },
        radiant: {
          pink: '#FF4D8B',
        },
        sky: {
          blue: '#00B4D8',
        },
        cream: '#FAF7F2',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Space Mono', 'monospace'],
      },
      spacing: {
        '128': '32rem',
        'section': '4rem',
      },
      maxWidth: {
        'container': '1280px',
      },
      borderRadius: {
        'card': '16px',
        'button': '8px',
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [
    require('tailwindcss-invalid-variant-plugin'),
  ],
};
