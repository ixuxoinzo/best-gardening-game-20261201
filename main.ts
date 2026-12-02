// Sunpetal Hollow — entry program for make.fun.
// One clear job: hand the game in. It copies game/ and screenshots/ from
// this repository to the output directory and writes dossier.json there
// with buildDossier from vendor/makefun-game.ts. Node 22, stdlib only.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Fail loudly, before touching the output, when the game is not there.
if (!existsSync(join(repoRoot, 'game', 'index.html'))) {
  throw new Error('game/index.html is missing — nothing to hand in');
}

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  cpSync(from, to, { recursive: true, dereference: false });
}

// A clean output directory keeps the two grader runs byte-identical.
// Never remove the output directory itself: in the grader it is a mount
// point (/output) and removing it fails with EACCES. Create it if needed,
// then clear only its entries.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

// Read the dossier back and confirm the bytes on disk are the ones built:
// the grader runs this program twice and the two runs must match byte for
// byte, so a silent short write here would fail the entry later.
const written = readFileSync(join(outputDir, 'dossier.json'));
if (!written.equals(Buffer.from(dossier))) {
  throw new Error('dossier.json on disk does not match the built dossier');
}

console.log(`Sunpetal Hollow handed in: dossier.json (${dossier.length} bytes) in ${outputDir}`);
