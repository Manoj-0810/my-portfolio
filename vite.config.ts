import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('three') || id.includes('@react-three')) {
            return 'three';
          }
          if (id.includes('framer-motion')) {
            return 'motion';
          }
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
