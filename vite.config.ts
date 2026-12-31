import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Keep the public analytics variable shared with the Next.js marketing sites.
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  build: {
    rollupOptions: {
      input: {
        'apple-log-to-rec709': resolve(__dirname, 'apple-log-to-rec709/index.html'),
        'make-a-cube-lut': resolve(__dirname, 'make-a-cube-lut/index.html'),
        main: resolve(__dirname, 'index.html'),
        support: resolve(__dirname, 'support/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
      },
    },
  },
})
