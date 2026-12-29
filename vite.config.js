import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work at https://<user>.github.io/<repo>/
export default defineConfig({
  plugins: [react()],
  base: './',
  // privacy.html is a second page so that it is published next to the app (Play needs its link to open)
  build: { rollupOptions: { input: { main: 'index.html', privacy: 'privacy.html' } } },
})
