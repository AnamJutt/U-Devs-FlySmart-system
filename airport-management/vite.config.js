import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/U-Devs-FlySmart-system/',
  plugins: [react()],
})
