import { configDefaults, defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [sveltekit()],
  resolve: {
    alias: [
      {
        find: /^svelte$/,
        replacement: fileURLToPath(
          new URL('./node_modules/svelte/src/runtime/index.js', import.meta.url)
        )
      }
    ]
  },
  test: {
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, '.opencode/**']
  }
});
