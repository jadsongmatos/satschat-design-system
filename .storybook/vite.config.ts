import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Storybook-only Vite config: the app's vite.config.ts carries TanStack Start
// plugins whose client-manifest step rejects Storybook's multi-entry build.
export default defineConfig({
  plugins: [tailwindcss(), viteReact()],
})
