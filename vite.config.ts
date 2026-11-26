import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/absproxy/8080/',
  server: {
    host: '127.0.0.1',
    port: 8080,
    allowedHosts: ['82-202-136-95.sslip.io'],
    proxy: {
      '/absproxy/8080/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/absproxy\/8080\/api/, '')
      }
    }
  }
})