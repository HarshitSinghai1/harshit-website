import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/harshit-website/', // Must be exactly this
  plugins: [react()],
})