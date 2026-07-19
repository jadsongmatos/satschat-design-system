import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

// Design-system Vite config: minimal — tailwind + react.
// Storybook uses .storybook/vite.config.ts separately.
export default defineConfig({
  plugins: [
    tailwindcss(),
    viteReact({
      babel: { plugins: ['babel-plugin-react-compiler'] },
    }),
  ],
  build: {
    lib: {
      entry: 'src/components/storybook/index.ts',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom', '@base-ui/react', 'radix-ui'],
    },
  },
  test: {
    environment: 'jsdom',
  },
})
