import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export function createSandbox() {
  const root = mkdtempSync(join(tmpdir(), 'codiquest-tools-'));

  mkdirSync(join(root, 'tools'), { recursive: true });
  for (const script of ['module.js', 'convert.js']) {
    cpSync(join(repoRoot, 'tools', script), join(root, 'tools', script));
  }
  cpSync(join(repoRoot, 'tools', 'lib'), join(root, 'tools', 'lib'), {
    recursive: true,
    filter: (source) => !source.includes('__tests__')
  });
  cpSync(join(repoRoot, '.prettierrc'), join(root, '.prettierrc'));
  symlinkSync(join(repoRoot, 'node_modules'), join(root, 'node_modules'), 'dir');

  return {
    root,
    writeFile(relativePath, content) {
      const target = join(root, relativePath);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content, 'utf-8');
      return target;
    },
    readFile(relativePath) {
      return readFileSync(join(root, relativePath), 'utf-8');
    },
    exists(relativePath) {
      return existsSync(join(root, relativePath));
    },
    run(script, args = [], options = {}) {
      return spawnSync(process.execPath, [join(root, 'tools', script), ...args], {
        cwd: root,
        encoding: 'utf-8',
        env: { ...process.env, PUBLIC: '', ...options.env }
      });
    },
    snapshot(relativePath = '') {
      const snapshot = {};
      const walk = (dir) => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const fullPath = join(dir, entry.name);
          if (entry.isDirectory()) walk(fullPath);
          else snapshot[fullPath.slice(root.length + 1)] = readFileSync(fullPath, 'utf-8');
        }
      };
      walk(join(root, relativePath));
      return snapshot;
    },
    cleanup() {
      rmSync(root, { recursive: true, force: true });
    }
  };
}
