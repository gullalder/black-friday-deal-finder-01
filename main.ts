// One-shot hand-in. The development server is deliberately separate.
import { cpSync, mkdirSync, writeFileSync, readdirSync, statSync, rmSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repository = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputPath = resolve(destination);
if (outputPath === resolve(repository) || resolve(repository).startsWith(outputPath + sep)
  || ['app', 'screenshots', 'vendor'].some(folder => outputPath === join(repository, folder) || outputPath.startsWith(join(repository, folder) + sep))) {
  throw new Error('Output must not overwrite repository inputs');
}
// Validate required inputs before producing a package: never hand in a blank site.
for (const required of ['app/index.html', 'screenshots']) {
  const input = statSync(join(repository, required));
  if (required === 'screenshots' ? !input.isDirectory() : !input.isFile()) {
    throw new Error(`Invalid input: ${required}`);
  }
}
const pictures = readdirSync(join(repository, 'screenshots')).filter(name => /\.(png|jpe?g)$/i.test(name));
if (pictures.length < 3 || pictures.length > 4) throw new Error('Expected 3 or 4 browser screenshots');
mkdirSync(destination, { recursive: true });
for (const folder of ['app', 'screenshots']) {
  // Remove stale package files so repeat runs describe exactly the current inputs.
  rmSync(join(destination, folder), { recursive: true, force: true });
  cpSync(join(repository, folder), join(destination, folder), { recursive: true });
}
writeFileSync(join(destination, 'dossier.json'), buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
}));
