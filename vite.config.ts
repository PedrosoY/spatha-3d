import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// O site fica em https://pedrosoy.github.io/spatha-3d/, por isso o base.
// Em domínio próprio (ex.: spatha.com.br), troque para '/'.
export default defineConfig({
  base: '/spatha-3d/',
  plugins: [react(), tailwindcss()],
  build: {
    // three.js sozinho passa de 500 kB; ele carrega depois do texto.
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) return 'tres'
        },
      },
    },
  },
})
