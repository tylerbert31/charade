import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site is served from https://tylerbert31.github.io/charade/
export default defineConfig({
  base: '/charade/',
  plugins: [react()],
})
