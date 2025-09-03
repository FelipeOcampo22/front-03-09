// vue.config.js
const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      '^/api/v2': {
        // Cambia esta URL por la dirección y puerto donde corre tu Laravel
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
});

