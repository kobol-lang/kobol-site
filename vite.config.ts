import { defineConfig } from 'vite'
import type { UserConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = {
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    outDir: 'docs',
  },
  ssgOptions: {
    dirStyle: 'nested',
  },
} as UserConfig & { ssgOptions: { dirStyle: 'nested' } }

export default defineConfig(config)
