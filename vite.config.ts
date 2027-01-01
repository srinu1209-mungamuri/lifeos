import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages serves the site from /lifeos/ (the repository name), so the
  // built site uses that address. "npm run dev" stays at http://localhost:5173.
  base: command === 'build' || isPreview ? '/lifeos/' : '/',
  plugins: [react()],
}))
