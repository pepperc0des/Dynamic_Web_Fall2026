import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // json-server rewrites db.json on every add/edit/delete. Without this,
    // Vite sees the file change and reloads the page, which wipes the store
    // and hides whether the reducers actually worked.
    watch: {
      ignored: ['**/db.json'],
    },
  },
})
