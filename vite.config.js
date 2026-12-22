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
