// Dependencies
import adapter from '@sveltejs/adapter-static';
import preprocessor from 'svelte-preprocess';
import path from 'path';
import { glob } from 'glob';
import { readLevelsMeta, readQuestionsMeta } from './tools/lib/manifest.js';

// Configuration
console.log(`[i] NODE_ENV ${process.env.NODE_ENV}`);

// Función para detectar rutas dinámicas
function isDynamicRoute(route) {
  return /\[.*?\]/.test(route);
}

// Do no touch :-)
const config = {
  kit: {
    adapter: adapter({ strict: false }),
    prerender: {
      entries: ['/']
    }
  },
  preprocess: preprocessor()
};

// ------------------------------------------------------------------
// Basic routes
const dirs = await glob('src/routes/**/*.svelte', { ignore: 'node_modules/**' });
dirs.forEach((dir) => {
  const appdir = path.dirname(path.relative('src/routes/', dir));
  if (appdir === '.' || isDynamicRoute(appdir) || process.env.NODE_ENV === 'production') return;

  config.kit.prerender.entries.push('/' + appdir);
});

// ------------------------------------------------------------------
// Modules, levels and questions

const moduleDirs = await glob('src/modules/*/', { onlyDirectories: true });

for (const moduleDir of moduleDirs) {
  const moduleName = path.basename(moduleDir);
  if (isDynamicRoute(moduleName)) continue;

  config.kit.prerender.entries.push('/' + moduleName);
  config.kit.prerender.entries.push('/' + moduleName + '/test');
  config.kit.prerender.entries.push('/' + moduleName + '/test/random');

  const subRoutes = await glob(`src/modules/${moduleName}/**/*.{svelte,+page.js}`, {
    nodir: true
  });
  subRoutes.forEach((file) => {
    const routePath = file
      .replace('src/modules', '') // Quitar prefijo base
      .replace(/\/index\.svelte$/, '') // Omitir index.svelte al final
      .replace(/\.svelte$/, '')
      .replace(/\/\+page\.js$/, '')
      .replace(/\\/g, '/'); // Normalizar slashes para Windows

    if (!isDynamicRoute(routePath)) {
      config.kit.prerender.entries.push(routePath);
    }
  });

  // Process levels from generated metadata
  try {
    const levelsArray = readLevelsMeta(moduleDir);
    if (levelsArray !== null) {
      for (let i = 0; i < levelsArray.length; i++) {
        const route = `/${moduleName}/${i}`;
        if (!isDynamicRoute(route)) {
          config.kit.prerender.entries.push(route);
        }
      }

      levelsArray.forEach((level) => {
        const { page, subpage, module: externalModule } = level;

        if (page && subpage && externalModule) {
          const entry = `/${externalModule}/${page}/${subpage}`;
          if (!isDynamicRoute(entry)) config.kit.prerender.entries.push(entry);
        } else if (page && subpage) {
          const entry = `/${moduleName}/${page}/${subpage}`;
          if (!isDynamicRoute(entry)) config.kit.prerender.entries.push(entry);
        } else if (page) {
          const entry = `/${moduleName}/${page}`;
          if (!isDynamicRoute(entry)) config.kit.prerender.entries.push(entry);
        }
      });
    }
  } catch (error) {
    console.error(`[!] Error parsing levels for ${moduleName}`, error);
    config.kit.prerender.entries.push('/' + moduleName + '/0');
  }

  // Process questions from generated metadata
  try {
    const questionCount = readQuestionsMeta(moduleDir);
    if (questionCount !== null) {
      for (let i = 1; i <= questionCount; i++) {
        const routeTest = `/${moduleName}/test/random/${i}`;
        const routeQuestion = `/${moduleName}/${i}`;
        if (!isDynamicRoute(routeTest)) config.kit.prerender.entries.push(routeTest);
        if (!isDynamicRoute(routeQuestion)) config.kit.prerender.entries.push(routeQuestion);
      }
    }
  } catch (error) {
    console.error(`[!] Error parsing questions for ${moduleName}`, error);
    config.kit.prerender.entries.push('/' + moduleName + '/test/random/0');
  }
}

// Unificar y exportar
config.kit.prerender.entries = [...new Set(config.kit.prerender.entries)];
console.dir(config.kit.prerender.entries, { maxArrayLength: null });
export default config;
