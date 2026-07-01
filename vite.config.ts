import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), cloudflare()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'framer-motion',
      'lucide-react',
      'swiper',
      'swiper/react',
      'swiper/modules',
      'react-countup',
      'react-hook-form',
      '@hookform/resolvers',
      'zod',
      'react-intersection-observer',
    ],
  },
  build: {
    // Increased warning limit since vendor libs are bundled together
    chunkSizeWarningLimit: 300,
    // Manual chunk splitting for optimal caching
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'app.html'),
      },
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/framer-motion/')) {
            return 'vendor-core';
          }
          if (id.includes('node_modules/lucide-react/')) {
            return 'vendor-lucide';
          }
        },
      },
    },
    // CSS code splitting for per-component CSS chunks
    cssCodeSplit: true,
    // Minify aggressively with built-in esbuild (no extra deps needed)
    minify: 'esbuild',
    // Generate source maps only in development
    sourcemap: false,
  },

})