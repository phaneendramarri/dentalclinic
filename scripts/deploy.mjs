import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';

/** Derive the GitHub Pages subpath from the origin remote, or '/' for user/custom domains. */
function detectBase() {
  if (process.env.VITE_BASE !== undefined) return process.env.VITE_BASE;
  try {
    const remote = execSync('git remote get-url origin', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const match = remote.match(/github\.com[:/]([^/]+)\/([^/.]+)(?:\.git)?\/?$/i);
    if (!match) return '/';
    const [, owner, repo] = match;
    return repo.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${repo}/`;
  } catch {
    return '/';
  }
}

function run(command, args, env = process.env) {
  const result = spawnSync(command, args, { stdio: 'inherit', env });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const base = detectBase();
console.log(`\nDeploying to GitHub Pages with base: ${base}\n`);

run(npmCmd, ['run', 'build'], { ...process.env, VITE_BASE: base });

if (!existsSync('dist/index.html')) {
  console.error('Build output dist/index.html not found.');
  process.exit(1);
}

// GitHub Pages serves 404.html for unknown paths — SPA fallback for React Router.
copyFileSync('dist/index.html', 'dist/404.html');

run(npxCmd, ['gh-pages', '-d', 'dist']);

console.log('\nGitHub Pages deploy complete. Enable Pages > Source: Deploy from a branch > gh-pages in your repo settings.\n');
