import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const mode = process.argv[2] || 'all';
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nextBin = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next');

if (!['all', 'server', 'static'].includes(mode)) {
  console.error(`Unknown build mode: ${mode}. Use "all", "server", or "static".`);
  process.exit(1);
}

function build(staticExport) {
  const label = staticExport ? 'static export (out/)' : 'Node.js production (.next/)';
  console.log(`\n▶ Building ${label}\n`);
  const env = { ...process.env };
  if (staticExport) env.STATIC_EXPORT = '1';
  else delete env.STATIC_EXPORT;

  const result = spawnSync(process.execPath, [nextBin, 'build'], {
    cwd: projectRoot,
    env,
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error(`\n✖ ${label} build failed with exit code ${result.status ?? 1}.`);
    process.exit(result.status ?? 1);
  }
}

if (mode === 'static' || mode === 'all') build(true);
if (mode === 'server' || mode === 'all') build(false);

console.log(`\n✓ Build complete (${mode}).`);
if (mode === 'all') {
  console.log('  Static deployment: out/');
  console.log('  Node deployment:   .next/ (start with npm start)');
} else if (mode === 'static') {
  console.log('  Static deployment: out/');
  console.log('  Note: .next/ now contains a static-export build. Run "npm run build:server" before "npm start".');
} else {
  console.log('  Node deployment: .next/ (start with npm start)');
}
