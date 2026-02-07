import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  minify: true,
  external: ['react', 'react-native', '@verbadev/js', '@verbadev/react', 'expo-localization', 'react-native-localize'],
})
