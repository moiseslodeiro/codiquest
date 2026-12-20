import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseQuestionFile, renderQuestionsModule } from './lib/questions.js';
import { writeLevelsMeta, writeQuestionsMeta } from './lib/manifest.js';
import { renderLevelsFile, renderMainModuleFile } from './lib/templates.js';
import { formatGenerated } from './lib/format.js';

if (process.argv.length <= 2 || process.argv.length > 4) {
  console.error('Use: node convert.js <input.md>');
  process.exit(1);
}

const inputFilePath = process.argv[2];
const args = process.argv.slice(2);
const inputPath = args[0];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fullPath = path.join(__dirname, '..', inputPath);

const moduleName = args[1] || path.basename(fullPath, '.md');
const moduleBaseDir = path.join(__dirname, '..', 'src', 'modules');
const moduleFolder = path.join(moduleBaseDir, moduleName);
fs.mkdirSync(moduleFolder, { recursive: true });

const parsedQuestions = parseQuestionFile(fs.readFileSync(inputFilePath, 'utf-8'));
const questionsPath = moduleFolder + '/questions.auto.js';
fs.writeFileSync(
  questionsPath,
  await formatGenerated(questionsPath, renderQuestionsModule(parsedQuestions)),
  'utf-8'
);
await writeQuestionsMeta(moduleFolder, parsedQuestions[0].levels.length);

const mainModulePath = path.join(moduleBaseDir, `${moduleName}.js`);
if (!fs.existsSync(mainModulePath)) {
  const moduleJsContent = renderMainModuleFile({
    moduleName,
    isPublic: args[2] === 'public'
  });

  fs.writeFileSync(mainModulePath, await formatGenerated(mainModulePath, moduleJsContent), 'utf-8');
}

const levelsPath = path.join(moduleFolder, 'levels.auto.js');
if (!fs.existsSync(levelsPath)) {
  fs.writeFileSync(levelsPath, await formatGenerated(levelsPath, renderLevelsFile([])), 'utf-8');
  await writeLevelsMeta(moduleFolder, []);
} else {
  console.info(
    `[+] File ` +
      levelsPath +
      ` already exists, skipping creation. If you want to recreate it, delete the file first or use convert.js script to parse the module questions`
  );
}
