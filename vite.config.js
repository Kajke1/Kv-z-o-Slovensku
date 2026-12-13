import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base: './' – relatívne cesty, aby stránka fungovala na GitHub Pages
// (https://<pouzivatel>.github.io/<repozitar>/) bez ohľadu na názov repozitára
export default defineConfig({
  base: './',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
