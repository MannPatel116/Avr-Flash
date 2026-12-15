// Vercel build step (vercel.json "buildCommand"): writes public/assets/js/repo.js with the GitHub
// repository this deployment comes from, so the Windows download buttons point to its Releases
// without editing any file. Uses Vercel's system environment variables; does nothing harmful
// elsewhere (an empty value makes the page use githubRepo from config.js).
import { writeFileSync } from 'node:fs';

const owner = process.env.VERCEL_GIT_REPO_OWNER || '';
const slug = process.env.VERCEL_GIT_REPO_SLUG || '';
const provider = (process.env.VERCEL_GIT_PROVIDER || 'github').toLowerCase();
const repo = owner && slug && provider === 'github' ? `${owner}/${slug}` : '';

writeFileSync(new URL('../public/assets/js/repo.js', import.meta.url),
  '// Written by scripts/write-repo.mjs during the Vercel build (GitHub repository of the deployment).\n' +
  `window.AVRFLASH_REPO = ${JSON.stringify(repo)};\n`);
console.log('GitHub repository for the Windows downloads: ' + (repo || '(not detected - config.js is used)'));
