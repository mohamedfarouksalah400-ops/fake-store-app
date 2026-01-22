import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Get the repository name from environment variable
// For GitHub Pages: if repo is "username/repo-name", base should be "/repo-name/"
// IMPORTANT: Update the default value below to match your GitHub repository name
// Or set VITE_REPO_NAME environment variable when building
const repoName = process.env.VITE_REPO_NAME || process.env.GITHUB_REPOSITORY?.split('/')[1] || 'Fake-Store-Website'
const base = process.env.NODE_ENV === 'production' ? `/${repoName}/` : '/'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: base,
  build: {
    outDir: 'dist',
  },
})

