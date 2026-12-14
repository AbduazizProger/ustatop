import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // relative assets + HashRouter: the build works from any sub-path
  base: './',
  plugins: [react()],
})
