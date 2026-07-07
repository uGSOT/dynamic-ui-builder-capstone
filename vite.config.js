import { defineConfig, transformWithOxc } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite 8 uses Oxc for JS transforms and, unlike the old esbuild pipeline,
// it does NOT parse JSX inside `.js` files by default. This project keeps a
// lot of JSX (components and tests) in `.js` files, so we pre-transform them.
const jsxInJs = () => ({
  name: 'jsx-in-js',
  enforce: 'pre',
  async transform(code, id) {
    if (id.includes('/node_modules/')) return null
    if (!/\.js$/.test(id.split('?')[0])) return null
    return transformWithOxc(code, id, { lang: 'jsx' })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [jsxInJs(), react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: false,
    include: ['src/**/*.{test,spec}.{js,jsx}'],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      all: true,
      include: ['src/**/*.{js,jsx}'],
      exclude: [
        'src/**/*.{test,spec}.{js,jsx}',
        'src/test/**',
        'src/**/index.js',
      ],
      thresholds: {
        perFile: true,
        statements: 90,
        branches: 90,
        functions: 90,
        lines: 90,
      },
    },
  },
})
