export function buildSearchItems(modules) {
  return modules.flatMap((module) =>
    module.levelsData.map((level) => ({
      module: { name: module.moduleInfo.title, path: module.moduleName },
      page: level.page,
      title: level.title || '',
      labels: level.labels || []
    }))
  );
}

export function searchModules(items, keyword) {
  const trimmed = keyword.toLowerCase().trim();
  if (!trimmed) return [];
  const qWords = trimmed.split(/\s+/);
  return items.filter((item) => {
    const haystack = [
      item.title,
      item.page,
      item.module?.name,
      item.module?.path,
      ...(item.labels || [])
    ]
      .filter(Boolean)
      .map((text) => text.toLowerCase());
    return qWords.every((word) => haystack.some((text) => text.includes(word)));
  });
}
