import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path is configurable so the same code deploys either at a domain root
// (Netlify / Vercel / custom domain — the default `/`) or under a GitHub Pages
// project subpath (set VITE_BASE=/your-repo-name/ in the deploy workflow).
// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
