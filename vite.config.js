import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the build works both at the custom domain root
  // and under the GitHub Pages project path (/portfolio/).
  base: './',
  server: {
    port: 5173,
  },
})
