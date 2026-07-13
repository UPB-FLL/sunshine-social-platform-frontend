module.exports = {
    style: {
      postcss: {
        plugins: [
          require('tailwindcss'),
          require('autoprefixer'),
        ],
      },
    },
    webpack: {
      configure: (webpackConfig) => {
        // Allow importing .mjs files from framer-motion
        webpackConfig.module.rules.push({
          test: /\.mjs$/,
          include: /node_modules\/framer-motion/,
          type: 'javascript/auto',
        });
        return webpackConfig;
      },
    },
  }
