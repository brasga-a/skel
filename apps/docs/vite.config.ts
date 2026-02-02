import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'

import { fileURLToPath } from 'node:url'


export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'solid',
      autoCodeSplitting: true,
    }),
    solid() as any,
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@skelsh/registry': fileURLToPath(new URL('../../registry', import.meta.url)),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    }
  },
})
