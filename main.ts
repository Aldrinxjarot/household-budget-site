// DompetKeluarga — entrypoint. One job: hand the site in. It copies app/ and
// screenshots/ from this repository to the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-frontend.ts.
// Node 22, standard library only; run twice, both runs write the same bytes.
import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Clear the output directory's contents without removing the directory
// itself: the grader bind-mounts the output directory, and removing a
// mount point fails with EBUSY (Device or resource busy).
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  const target = join(outDir, name);
  makeWritable(target);
  rmSync(target, { recursive: true, force: true });
}

/** Make a copied tree writable, so a re-run can clear it: cpSync keeps the
 * source files' (read-only) modes. Symbolic links are left alone. */
function makeWritable(target: string): void {
  const st = lstatSync(target);
  if (st.isSymbolicLink()) return;
  if (st.isDirectory()) {
    for (const name of readdirSync(target)) makeWritable(join(target, name));
  }
  chmodSync(target, 0o777);
}

cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});

writeFileSync(join(outDir, 'dossier.json'), dossier);

// Verify the hand-in is complete before reporting success: both copied
// trees and the dossier must be present, or the run has failed.
for (const needed of ['app', 'screenshots', 'dossier.json']) {
  if (!existsSync(join(outDir, needed))) {
    throw new Error(`main.ts: ${needed} missing from ${outDir} after copy`);
  }
}
const appBytes = statSync(join(outDir, 'app', 'index.html')).size;
console.log(`wrote ${outDir}/dossier.json (${dossier.length} bytes); app/index.html ${appBytes} bytes`);
