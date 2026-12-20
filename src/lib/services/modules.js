import { buildSearchItems } from '#lib/domain/search.js';

const moduleLoaders = import.meta.glob('/src/modules/*.js');
const pageLoaders = import.meta.glob('/src/modules/**/*.svelte');
const autoLevelsLoaders = import.meta.glob('/src/modules/**/levels.auto.js');

function moduleKey(name) {
  return `/src/modules/${name}.js`;
}

function pageKey(moduleName, pagePath) {
  return `/src/modules/${moduleName}/${pagePath}.svelte`;
}

function moduleNameFromKey(key) {
  return key.replace(/^.*\//, '').replace(/\.js$/, '');
}

export function listModuleNames() {
  return Object.keys(moduleLoaders).map(moduleNameFromKey);
}

export function hasModule(name) {
  return Object.prototype.hasOwnProperty.call(moduleLoaders, moduleKey(name));
}

export async function loadModule(name) {
  const loader = moduleLoaders[moduleKey(name)];
  if (!loader) {
    throw new Error(`Módulo no encontrado: ${name}`);
  }
  return await loader();
}

export function hasPageComponent(moduleName, pagePath) {
  return Object.prototype.hasOwnProperty.call(pageLoaders, pageKey(moduleName, pagePath));
}

export async function loadPageComponent(moduleName, pagePath) {
  const key = pageKey(moduleName, pagePath);
  const loader = pageLoaders[key];
  if (!loader) {
    throw new Error(`Archivo no encontrado: ${key}`);
  }
  return await loader();
}

export async function loadSearchIndex() {
  const moduleEntries = await Promise.all(
    Object.entries(moduleLoaders).map(async ([key, load]) => {
      const mod = await load();
      if (!mod.moduleInfo) return null;
      return {
        moduleName: moduleNameFromKey(key),
        moduleInfo: mod.moduleInfo,
        levelsData: mod.levels || []
      };
    })
  );
  const modules = moduleEntries.filter(Boolean);

  const levelEntries = await Promise.all(
    Object.entries(autoLevelsLoaders).map(async ([key, load]) => {
      const mod = await load();
      const relativePath = key.replace('/src/modules/', '');
      const moduleName = relativePath.split('/')[0];
      return { moduleName, levels: mod.levels };
    })
  );

  for (const { moduleName, levels } of levelEntries) {
    const module = modules.find((entry) => entry.moduleName === moduleName);
    if (module) {
      module.levelsData = [...module.levelsData, ...levels];
    }
  }

  return buildSearchItems(modules);
}
