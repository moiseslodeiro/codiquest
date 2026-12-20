import { describe, expect, it } from 'vitest';
import {
  hasModule,
  hasPageComponent,
  listModuleNames,
  loadModule,
  loadPageComponent,
  loadSearchIndex
} from '../modules.js';

describe('module loader service', () => {
  it('lists the available modules and rejects unknown names', () => {
    const names = listModuleNames();
    expect(names).toContain('docs');
    expect(hasModule('docs')).toBe(true);
    expect(hasModule('../docs')).toBe(false);
    expect(hasModule('missing')).toBe(false);
  });

  it('loads a known module by name', async () => {
    const mod = await loadModule('docs');
    expect(mod.moduleInfo.title).toBeTruthy();
    expect(Array.isArray(mod.levels)).toBe(true);
  });

  it('rejects a module name outside the generated map', async () => {
    await expect(loadModule('../docs')).rejects.toThrow('Módulo no encontrado');
  });

  it('loads a page component for a known module and page', async () => {
    expect(hasPageComponent('docs', 'instalacion-en-local')).toBe(true);
    const component = await loadPageComponent('docs', 'instalacion-en-local');
    expect(typeof component.default).not.toBe('undefined');
  });

  it('rejects a page path outside the generated map', async () => {
    await expect(loadPageComponent('docs', '../docs/index')).rejects.toThrow(
      'Archivo no encontrado'
    );
  });

  it('builds a search index from modules and generated levels', async () => {
    const index = await loadSearchIndex();
    expect(index.some((item) => item.module.path === 'docs' && item.page === 'index')).toBe(true);
  });

  it('every listed module exports moduleInfo, levels and questions arrays', async () => {
    const violations = [];
    for (const name of listModuleNames()) {
      const mod = await loadModule(name);
      if (!mod.moduleInfo || typeof mod.moduleInfo !== 'object')
        violations.push(`${name}: moduleInfo`);
      if (!Array.isArray(mod.levels)) violations.push(`${name}: levels`);
      if (!Array.isArray(mod.questions)) violations.push(`${name}: questions`);
    }
    expect(violations).toEqual([]);
  });
});
