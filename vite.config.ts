import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Chemins relatifs : le site fonctionne à la racine d'un domaine comme dans un sous-dossier (GitHub Pages).
  base: './',
})
