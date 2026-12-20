import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectContentViolations } from './lib/content-check.js';

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const violations = collectContentViolations(repoRoot);

if (violations.length > 0) {
  for (const violation of violations) console.error(`[x] ${violation}`);
  process.exit(1);
}

console.log('[ok] Contenido y documentación sin problemas.');
