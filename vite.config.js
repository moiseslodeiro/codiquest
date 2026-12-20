import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import adapter from '@sveltejs/adapter-static';
import path from 'path';
import * as child from 'child_process';
import { glob } from 'glob';
import { readLevelsMeta, readQuestionsMeta } from './tools/lib/manifest.js';

const commitHash = child.execSync('git rev-parse --short HEAD').toString();

function isDynamicRoute(route) {
  return /\[.*?\]/.test(route);
}

async function buildPrerenderEntries() {
  const entries = ['/'];

  // Basic routes
  const dirs = await glob('src/routes/**/*.svelte', { ignore: 'node_modules/**' });
  dirs.forEach((dir) => {
    const appdir = path.dirname(path.relative('src/routes/', dir));
    if (appdir === '.' || isDynamicRoute(appdir) || process.env.NODE_ENV === 'production') return;
    entries.push('/' + appdir);
  });

  // Modules, levels and questions
  const moduleDirs = await glob('src/modules/*/', { onlyDirectories: true });
  for (const moduleDir of moduleDirs) {
    const moduleName = path.basename(moduleDir);
    if (isDynamicRoute(moduleName)) continue;

    entries.push('/' + moduleName);
    entries.push('/' + moduleName + '/test');
    entries.push('/' + moduleName + '/test/random');

    const subRoutes = await glob(`src/modules/${moduleName}/**/*.{svelte,+page.js}`, {
      nodir: true
    });
    subRoutes.forEach((file) => {
      const routePath = file
        .replace('src/modules', '')
        .replace(/\/index\.svelte$/, '')
        .replace(/\.svelte$/, '')
        .replace(/\/\+page\.js$/, '')
        .replace(/\\/g, '/');

      if (!isDynamicRoute(routePath)) entries.push(routePath);
    });

    try {
      const levelsArray = readLevelsMeta(moduleDir);
      if (levelsArray !== null) {
        for (let i = 0; i < levelsArray.length; i++) {
          const route = `/${moduleName}/${i}`;
          if (!isDynamicRoute(route)) entries.push(route);
        }

        levelsArray.forEach((level) => {
          const { page, subpage, module: externalModule } = level;
          if (page && subpage && externalModule) {
            const entry = `/${externalModule}/${page}/${subpage}`;
            if (!isDynamicRoute(entry)) entries.push(entry);
          } else if (page && subpage) {
            const entry = `/${moduleName}/${page}/${subpage}`;
            if (!isDynamicRoute(entry)) entries.push(entry);
          } else if (page) {
            const entry = `/${moduleName}/${page}`;
            if (!isDynamicRoute(entry)) entries.push(entry);
          }
        });
      }
    } catch (error) {
      console.error(`[!] Error parsing levels for ${moduleName}`, error);
      entries.push('/' + moduleName + '/0');
    }

    try {
      const questionCount = readQuestionsMeta(moduleDir);
      if (questionCount !== null) {
        for (let i = 1; i <= questionCount; i++) {
          const routeTest = `/${moduleName}/test/random/${i}`;
          const routeQuestion = `/${moduleName}/${i}`;
          if (!isDynamicRoute(routeTest)) entries.push(routeTest);
          if (!isDynamicRoute(routeQuestion)) entries.push(routeQuestion);
        }
      }
    } catch (error) {
      console.error(`[!] Error parsing questions for ${moduleName}`, error);
      entries.push('/' + moduleName + '/test/random/0');
    }
  }

  return [...new Set(entries)];
}

export default defineConfig(async () => {
  console.log(`[i] NODE_ENV ${process.env.NODE_ENV}`);
  const entries = await buildPrerenderEntries();
  console.dir(entries, { maxArrayLength: null });

  return {
    css: {
      lightningcss: {
        errorRecovery: true
      }
    },
    define: {
      __COMMIT_HASH__: JSON.stringify(commitHash)
    },
    plugins: [
      tailwindcss(),
      sveltekit({
        adapter: adapter({ strict: false }),
        prerender: { entries },
        preprocess: vitePreprocess()
      })
    ]
  };
});
