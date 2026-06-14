import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5219,
    proxy: {
      '/api': {
        target: 'http://localhost:3119',
        changeOrigin: true
      }
    }
  }
})
