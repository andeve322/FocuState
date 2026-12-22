import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  base: '/FocuState/',
  plugins: [react()],
  define: {
    global: 'window',
  },
  worker: {
    format: 'es',
  },
})
