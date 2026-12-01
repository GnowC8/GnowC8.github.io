import fs from 'node:fs/promises';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DEPLOY_DIR = path.join(ROOT_DIR, 'deploy-pages');
const TARGET_REMOTE = 'https://github.com/GnowC8/GnowC8.github.io.git';

async function main() {
  console.log('[1/3] Preparing deploy-pages directory from dist/...');
  await fs.rm(DEPLOY_DIR, { recursive: true, force: true });
  await fs.mkdir(DEPLOY_DIR, { recursive: true });
  await fs.cp(DIST_DIR, DEPLOY_DIR, { recursive: true });
  await fs.writeFile(path.join(DEPLOY_DIR, '.nojekyll'), '');

  const today = new Date().toISOString().slice(0, 10);

  console.log('[2/3] Initializing Git and committing static build...');
  execSync('git init -b main', { cwd: DEPLOY_DIR, stdio: 'inherit' });
  execSync(`git remote add origin ${TARGET_REMOTE}`, { cwd: DEPLOY_DIR, stdio: 'inherit' });
  execSync('git add -A', { cwd: DEPLOY_DIR, stdio: 'inherit' });
  execSync(`git commit -m "Deploy personal website + 3D Lab Tour (${today})"`, {
    cwd: DEPLOY_DIR,
    stdio: 'inherit',
  });

  console.log('[3/3] Pushing built site to origin/main...');
  execSync('git push -f origin main', { cwd: DEPLOY_DIR, stdio: 'inherit' });
  console.log('Successfully deployed to https://gnowc8.github.io/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
