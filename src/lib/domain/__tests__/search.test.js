import { describe, expect, it } from 'vitest';
import { buildSearchItems, searchModules } from '../search.js';

const modules = [
  {
    moduleName: 'docs',
    moduleInfo: { title: 'Documentación' },
    levelsData: [
      { page: 'index' },
      { page: 'instalacion', title: 'Instalación en local', labels: ['inicio', 'local'] }
    ]
  },
  {
    moduleName: 'questions',
    moduleInfo: { title: 'Preguntas' },
    levelsData: [{ page: 'intro', title: 'Crear cuestionarios', labels: ['test'] }]
  }
];

describe('buildSearchItems', () => {
  it('flattens module levels into searchable items with module name, path, title and labels', () => {
    expect(buildSearchItems(modules)).toEqual([
      {
        module: { name: 'Documentación', path: 'docs' },
        page: 'index',
        title: '',
        labels: []
      },
      {
        module: { name: 'Documentación', path: 'docs' },
        page: 'instalacion',
        title: 'Instalación en local',
        labels: ['inicio', 'local']
      },
      {
        module: { name: 'Preguntas', path: 'questions' },
        page: 'intro',
        title: 'Crear cuestionarios',
        labels: ['test']
      }
    ]);
  });
});

describe('searchModules', () => {
  const items = buildSearchItems(modules);

  it('matches titles case-insensitively', () => {
    expect(searchModules(items, 'INSTALACIÓN')).toEqual([items[1]]);
  });

  it('matches labels case-insensitively', () => {
    expect(searchModules(items, 'local')).toEqual([items[1]]);
  });

  it('requires every word of a multi-word query to match title or labels', () => {
    expect(searchModules(items, 'crear test')).toEqual([items[2]]);
  });

  it('returns an empty list when no item matches', () => {
    expect(searchModules(items, 'no-existe')).toEqual([]);
  });

  it('returns an empty list for a blank keyword', () => {
    expect(searchModules(items, '   ')).toEqual([]);
  });
});
