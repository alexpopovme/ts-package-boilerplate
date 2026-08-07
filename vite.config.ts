import dts from 'unplugin-dts/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [dts({ tsconfigPath: './tsconfig.lib.json', include: ['src/**/*.ts'] })],
  build: {
    lib: { entry: './src/index.ts', formats: ['es'], fileName: () => 'index.js' },
    target: 'es2022',
    sourcemap: true,
    minify: false,
    emptyOutDir: true,
    rolldownOptions: { output: { exports: 'named' } },
  },
})
