import fs from 'node:fs';
import path from 'node:path';

function readMarkdownFiles(repoRoot) {
  const files = [path.join(repoRoot, 'README.md')];
  const docsDir = path.join(repoRoot, 'docs');
  for (const name of fs.readdirSync(docsDir)) {
    if (name.endsWith('.md')) files.push(path.join(docsDir, name));
  }
  return files;
}

function forEachProseLine(text, callback) {
  let fence = 0;
  const lines = text.split('\n');
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const match = line.match(/^\s*(`{3,})/);
    if (fence > 0) {
      if (match && match[1].length >= fence && /^\s*`{3,}\s*$/.test(line)) fence = 0;
      continue;
    }
    if (match) {
      fence = match[1].length;
      continue;
    }
    callback(line, index + 1);
  }
}

function existsRelativeToAny(candidates) {
  return candidates.some((candidate) => fs.existsSync(candidate));
}

export function collectDocsLinkViolations(repoRoot) {
  const violations = [];
  for (const file of readMarkdownFiles(repoRoot)) {
    const relativeFile = path.relative(repoRoot, file);
    const text = fs.readFileSync(file, 'utf-8');
    forEachProseLine(text, (line, lineNumber) => {
      for (const match of line.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
        if (match.index > 0 && line[match.index - 1] === '!') continue;
        const url = match[1];
        if (url.startsWith('http://') || url.startsWith('https://')) continue;
        if (url.startsWith('#') || url.startsWith('mailto:')) continue;
        if (url.startsWith('/')) continue;
        const target = url.split('#')[0];
        if (!target) continue;
        const candidates = [
          path.resolve(path.dirname(file), target),
          path.resolve(repoRoot, target)
        ];
        if (!existsRelativeToAny(candidates)) {
          violations.push(`${relativeFile}:${lineNumber} enlace roto: ${url}`);
        }
      }

      for (const match of line.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
        const url = match[1];
        if (url.startsWith('http://') || url.startsWith('https://')) continue;
        const target = url.split('?')[0];
        const stripped = target.replace(/^\/?static\//, '');
        const candidates = [
          path.resolve(path.dirname(file), target),
          path.resolve(repoRoot, target),
          path.resolve(repoRoot, 'static', stripped)
        ];
        if (!existsRelativeToAny(candidates)) {
          violations.push(`${relativeFile}:${lineNumber} imagen rota: ${url}`);
        }
      }
    });
  }
  return violations;
}

export function collectModulePageViolations(repoRoot) {
  const violations = [];
  const modulesDir = path.join(repoRoot, 'src', 'modules');
  for (const entry of fs.readdirSync(modulesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const moduleFolder = path.join(modulesDir, entry.name);
    const levelsMetaPath = path.join(moduleFolder, 'levels.meta.json');
    const questionsMetaPath = path.join(moduleFolder, 'questions.meta.json');
    const levelsAutoPath = path.join(moduleFolder, 'levels.auto.js');
    const questionsAutoPath = path.join(moduleFolder, 'questions.auto.js');

    if (fs.existsSync(levelsAutoPath) && !fs.existsSync(levelsMetaPath)) {
      violations.push(`src/modules/${entry.name}: falta levels.meta.json`);
    }
    if (fs.existsSync(questionsAutoPath) && !fs.existsSync(questionsMetaPath)) {
      violations.push(`src/modules/${entry.name}: falta questions.meta.json`);
    }
    if (!fs.existsSync(levelsMetaPath)) continue;

    try {
      const meta = JSON.parse(fs.readFileSync(levelsMetaPath, 'utf-8'));
      for (const level of meta.levels || []) {
        if (level.module || !level.page) continue;
        const pagePath = level.subpage ? `${level.page}/${level.subpage}` : level.page;
        const pageFile = path.join(moduleFolder, `${pagePath}.svelte`);
        if (!fs.existsSync(pageFile)) {
          violations.push(`src/modules/${entry.name}: falta la página ${pagePath}.svelte`);
        }
      }
    } catch (error) {
      violations.push(`src/modules/${entry.name}: levels.meta.json inválido (${error.message})`);
    }

    if (fs.existsSync(questionsMetaPath)) {
      try {
        const questionsMeta = JSON.parse(fs.readFileSync(questionsMetaPath, 'utf-8'));
        if (typeof questionsMeta.count !== 'number') {
          violations.push(`src/modules/${entry.name}: questions.meta.json sin count numérico`);
        }
      } catch (error) {
        violations.push(
          `src/modules/${entry.name}: questions.meta.json inválido (${error.message})`
        );
      }
    }
  }
  return violations;
}

export function collectContentViolations(repoRoot) {
  return [...collectDocsLinkViolations(repoRoot), ...collectModulePageViolations(repoRoot)];
}
