import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standalone preview build for Jhigu Casa.
// Kept intentionally minimal so this experience can be lifted into the
// main application later with almost no configuration friction.
export default defineConfig({
  plugins: [react()],
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5273,
    host: true,
  },
})
