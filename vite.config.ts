import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // Increased warning limit since vendor libs are bundled together
    chunkSizeWarningLimit: 300,
    // Manual chunk splitting for optimal caching
    rollupOptions: {
      output: {
        manualChunks: {
          // Core framework + animation (critical for Hero first paint)
          'vendor-core': ['react', 'react-dom', 'framer-motion'],
          // UI icon library
          'vendor-lucide': ['lucide-react'],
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
  // Optimize deps pre-bundling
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
})
