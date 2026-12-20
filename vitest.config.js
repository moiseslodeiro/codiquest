import { configDefaults, defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [sveltekit({ alias: { $lib: 'src/lib' } })],
  resolve: {
    conditions: ['browser'],
    alias: [
      {
        find: /^prettier$/,
        replacement: fileURLToPath(new URL('./node_modules/prettier/index.mjs', import.meta.url))
      }
    ]
  },
  test: {
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, '.opencode/**']
  }
});
