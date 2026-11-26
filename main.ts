// NusaData — a national statistics site for Indonesia, entered in
// best-national-statistics-site-20261126-0539.
//
// The site itself is plain static files in app/ (index.html, one stylesheet,
// and ES modules for the data, the SVG charts, the pages and the router).
// Nothing it runs, styles or shows loads over the network, so it works from
// any static file server with app/ at the root.
//
// This program hands the site in. It copies app/ and screenshots/ from this
// repository into the output directory and writes dossier.json there with
// buildDossier from the vendored make.fun library. The library file at
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer rebuilds
// the dossier with its own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no build step, no dependencies.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsInRepo = join(repoRoot, 'screenshots');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(shotsInRepo)) {
  cpSync(shotsInRepo, join(outDir, 'screenshots'), { recursive: true });
}

// Guard: an entry with no screenshots is not a real entry. Refuse to finish
// when the screenshots handed in are empty. This runs before the dossier
// build, because buildDossier itself refuses an empty screenshots/ first.
const shotsOut = join(outDir, 'screenshots');
const shotFiles = existsSync(shotsOut)
  ? readdirSync(shotsOut).filter((name) => statSync(join(shotsOut, name)).isFile())
  : [];
if (shotFiles.length === 0) {
  throw new Error(
    'no screenshots found in screenshots/ — the entry needs 3 or 4 real renders of the site',
  );
}

// Count the regular files under a directory, descending into subfolders.
function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    total += entry.isDirectory() ? countFiles(path) : 1;
  }
  return total;
}

// Caps from the competition's gate: at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and directories and 16 MiB in all; the
// dossier text at most 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

// Short build summary on stdout.
const appFiles = countFiles(join(outDir, 'app'));
console.log(
  `NusaData build: ${appFiles} app files, ${Buffer.byteLength(dossier, 'utf8')} dossier bytes, ${shotFiles.length} screenshots`,
);
