// The Lantern Keeper — Two Shores: hand-in program (Node 22, standard library only).
// It copies this repository's game/ and screenshots/ into the output directory and
// writes output/dossier.json with buildDossier from the vendored make.fun library.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

// Deterministic hand-in: report what landed, so the two grader runs can be
// compared byte for byte by whoever checks them.
if (process.exitCode !== 1) {
  const { readdirSync, statSync } = await import('node:fs');
  const countFiles = (dir) => {
    let total = 0;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      total += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
    }
    return total;
  };
  console.log(
    `main.ts: wrote ${countFiles(join(outDir, 'game'))} game files, ` +
    `${readdirSync(join(outDir, 'screenshots')).length} screenshots, ` +
    `dossier.json (${statSync(join(outDir, 'dossier.json')).size} bytes) to ${outDir}`,
  );
}
