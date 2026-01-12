import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT for GitHub Pages:
// If your repo is https://github.com/<user>/<repo>
// set base to "/<repo>/"
export default defineConfig({
  plugins: [react()],
  base: './'
})
