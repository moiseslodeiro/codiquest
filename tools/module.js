import { marked } from 'marked';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import {
  extractResourcesSection,
  isFillCodeBlock,
  isTestBlock,
  maskHashesInFileBlocks,
  parseBrowserBlocks,
  parseFillCodeBlock,
  parseImagesToModal,
  parseMessageBlocks,
  parseSections,
  parseTestBlock,
  removeResourcesSection
} from './lib/markdown.js';
import { configureMarked } from './lib/markdown-renderer.js';
import { formatGenerated } from './lib/format.js';
import { writeLevelsMeta, writeQuestionsMeta } from './lib/manifest.js';
import {
  buildLevelsArray,
  renderEmptyQuestionsFile,
  renderIndexFile,
  renderLevelsFile,
  renderMainModuleFile,
  renderPageFile,
  renderPrerenderPage
} from './lib/templates.js';

async function writeGenerated(filePath, content) {
  fs.writeFileSync(filePath, await formatGenerated(filePath, content), 'utf-8');
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const args = process.argv.slice(2);
console.log(process.argv);

if (args.length === 0) {
  console.log(
    `
Codiquest markdown module parser

Usage:
  node tools/module.js <path> [module_name] [public/private]

Example:
  node tools/module.js docs/modules
  node tools/module.js docs/publish publicar
  node tools/module.js docs/publish publicar private
  `.trim()
  );
  process.exit(0);
}

const inputPath = args[0];
const fullPath = path.join(__dirname, '..', inputPath);

if (!fs.existsSync(fullPath)) {
  console.error(`ಠᴥಠ ERROR: File not found: ${fullPath}`);
  process.exit(1);
}

let markdown = fs.readFileSync(fullPath, 'utf-8');
markdown = maskHashesInFileBlocks(markdown);
configureMarked(marked);

const sections = parseSections(markdown);

const [introSection, ...contentSections] = sections;
let moduleName = (args[1] || path.basename(fullPath, '.md')).replace('.module', '');

const moduleBaseDir = path.join(__dirname, '..', 'src', 'modules');
const moduleFolder = path.join(moduleBaseDir, moduleName);
fs.mkdirSync(moduleFolder, { recursive: true });
const outputDir = moduleFolder;

for (const [i, section] of contentSections.entries()) {
  const raw = section.content.trim();
  const resources = extractResourcesSection(raw);

  let parsed = '';

  if (isTestBlock(raw)) {
    parsed = parseTestBlock(raw, i);
  } else if (isFillCodeBlock(raw)) {
    parsed = parseFillCodeBlock(raw, section.title);
  } else {
    const enhanced = parseImagesToModal(
      parseMessageBlocks(parseBrowserBlocks(removeResourcesSection(raw)))
    );
    const resolveExpressions = [];
    const protectedHtml = marked
      .parse(enhanced)
      .trim()
      .replace(/\{resolve\('(?:[^'\\]|\\.)*'\)\}/g, (match) => {
        resolveExpressions.push(match);
        return `:::RESOLVE_EXPR_${resolveExpressions.length - 1}:::`;
      });
    const safeHtml = protectedHtml
      .replaceAll(/(?<!\\)\{/g, '&#123;')
      .replaceAll(/(?<!\\)\}/g, '&#125;')
      .replaceAll(/:::FILE_HASH:::/g, '#')
      .replaceAll(/:::FILE_2HASH:::/g, '##')
      .replaceAll(/:::FILE_3HASH:::/g, '###')
      .replaceAll(/:::FILE_4HASH:::/g, '####')
      .replaceAll(/:::FILE_IMG:::/g, '![')
      .replaceAll(/:::DOLLAR:::/g, '$')
      .replaceAll(/\\`/g, '`')
      // Fixes of shame
      .replaceAll(/(<p>)?:::BROWSER:::(<\/p>|<br>)?/g, '<Browser>')
      .replaceAll(/(<p>)?:::_BROWSER:::(<\/p>)?/g, '</Browser>')
      .replaceAll(':::BROWSER:::<br>', '<Browser>')
      .replaceAll(/<\/Message><\/Browser>\n?<\/blockquote>/gm, '</Message></blockquote></Browser>')
      .replaceAll('<p><Browser>', '<Browser><p>')
      .replaceAll('<br>:::_BROWSER:::</p>', '</p></Browser>')
      .replaceAll(/<Browser>(.*)?<\/p>/g, '<Browser><p>$1</p>')
      .replaceAll('&#123;base&#125;', '{base}')
      .replaceAll('\u2009', '&#8201;')
      .replace(/:::RESOLVE_EXPR_(\d+):::/g, (_, index) => resolveExpressions[Number(index)]);

    parsed = renderPageFile({ safeHtml, resources });
  }

  const outPath = path.join(outputDir, `${section.slug}.svelte`);
  await writeGenerated(outPath, parsed);
}

// index.svelte
const introRaw = introSection.content.trim();
const enhancedIntro = parseImagesToModal(parseMessageBlocks(introRaw));
const parsedIntroBody = marked.parse(enhancedIntro).trim().replaceAll('\u2009', '&#8201;');
const parsedIntro = renderIndexFile({ introBody: parsedIntroBody });
const indexPath = path.join(outputDir, 'index.svelte');
await writeGenerated(indexPath, parsedIntro);

// +page.js
const prerenderPagePath = path.join(moduleFolder, '+page.js');
await writeGenerated(prerenderPagePath, renderPrerenderPage());

// levels.auto.js
const levelsArray = buildLevelsArray(sections);
const levelsJsPath = path.join(moduleFolder, 'levels.auto.js');
await writeGenerated(levelsJsPath, renderLevelsFile(levelsArray));
await writeLevelsMeta(moduleFolder, levelsArray);

// questions.auto.js
const questionsJsPath = path.join(moduleFolder, 'questions.auto.js');
if (!fs.existsSync(questionsJsPath)) {
  await writeGenerated(questionsJsPath, renderEmptyQuestionsFile());
  await writeQuestionsMeta(moduleFolder, 0);
} else {
  console.info(
    `[+] File ` +
      questionsJsPath +
      ` already exists, skipping creation. If you want to recreate it, delete the file first or use convert.js script to parse the module questions`
  );
}

const mainModulePath = path.join(moduleBaseDir, `${moduleName}.js`);
if (!fs.existsSync(mainModulePath)) {
  const moduleJsContent = renderMainModuleFile({
    moduleName,
    isPublic: args[2] === 'public' || process.env.PUBLIC === 'true',
    headerSuffix: ','
  });

  await writeGenerated(mainModulePath, moduleJsContent);
}
