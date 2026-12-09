import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // relative paths so it works on any static host / sub-path
  plugins: [react(), tailwindcss()],
})
