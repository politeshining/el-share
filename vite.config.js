import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],

  server: command === 'serve' ? {
    host: '0.0.0.0',

    https: {
      key: fs.readFileSync('./10.187.237.186+2-key.pem'),
      cert: fs.readFileSync('./10.187.237.186+2.pem'),
    },

    proxy: {
      '/el-share-api': {
        target: 'http://localhost',
        changeOrigin: true,
      },
    },
  } : undefined,
}))
