import fs from 'fs';
import path from 'path';

const LEVELS_META_FILE = 'levels.meta.json';
const QUESTIONS_META_FILE = 'questions.meta.json';

export function levelsMetaContent(levels) {
  return JSON.stringify({ levels }, null, 2) + '\n';
}

export function questionsMetaContent(count) {
  return JSON.stringify({ count }, null, 2) + '\n';
}

export function writeLevelsMeta(moduleFolder, levels) {
  fs.writeFileSync(path.join(moduleFolder, LEVELS_META_FILE), levelsMetaContent(levels), 'utf-8');
}

export function writeQuestionsMeta(moduleFolder, count) {
  fs.writeFileSync(
    path.join(moduleFolder, QUESTIONS_META_FILE),
    questionsMetaContent(count),
    'utf-8'
  );
}

export function readLevelsMeta(moduleFolder) {
  const file = path.join(moduleFolder, LEVELS_META_FILE);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf-8')).levels;
}

export function readQuestionsMeta(moduleFolder) {
  const file = path.join(moduleFolder, QUESTIONS_META_FILE);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf-8')).count;
}
