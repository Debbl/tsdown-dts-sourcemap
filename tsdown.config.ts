import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/foo.ts'],
  sourcemap: true,
  dts: { sourcemap: true },
  exports: true,
})
