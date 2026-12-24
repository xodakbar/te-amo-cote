import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Genera un solo dist/index.html, listo para subir a cualquier hosting.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: { minify: false },
})
