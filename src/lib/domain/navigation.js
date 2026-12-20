export function findLevelIndexBySlug(levels, slug) {
  return levels.findIndex((level) => level.page === slug);
}

export function findLevelIndex(levels, pageId, subpage) {
  const slug = subpage ? `${pageId}/${subpage}` : pageId;
  return findLevelIndexBySlug(levels, slug);
}

export function resolveLevelIndex(levels, pageId, subpage) {
  if (isNaN(pageId)) {
    return findLevelIndex(levels, pageId, subpage);
  }
  return parseInt(pageId);
}

export function resolveNextLevelHref(levels, levelId, subpage) {
  let nextId;

  if (!parseInt(levelId) || isNaN(levelId)) {
    let slug = levelId;
    if (subpage != undefined) {
      slug = slug + '/' + subpage;
    }
    nextId = findLevelIndexBySlug(levels, slug) + 1;
  } else {
    nextId = parseInt(levelId) + 1;
  }

  const nextLevel = levels[nextId];
  if (nextLevel === undefined) return undefined;

  if (nextLevel.page != undefined) {
    return subpage == undefined ? `${nextLevel.page}` : `../${nextLevel.page}`;
  }
  if (nextLevel.module != undefined) {
    return `../${nextLevel.module}`;
  }
  return nextId;
}

export function resolvePreviousLevelHref(levels, index, path) {
  const prev = levels[index - 1];

  if (!prev || index - 1 <= 0) return null;

  if (prev.module && prev.page) {
    return `/${prev.module}/${prev.page}`;
  }
  if (prev.page) {
    return `/${path}/${prev.page}`;
  }
  return `/${path}/${index - 1}`;
}
