import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    // Pre-bundle the lazily imported physics engine so triggering gravity
    // never causes a mid-session optimize-and-reload in dev.
    include: ['matter-js'],
  },
})
