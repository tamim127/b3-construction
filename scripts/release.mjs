import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SITE_ID = process.env.WIX_SITE_ID || '9a9fbbfa-ba3d-4888-acc2-3f0544a27065';
const AGENT_SLUG = 'antigravity/ide/gemini-4';
const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function getWixToken() {
  try {
    const out = execSync('npx --yes @wix/cli@latest token', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const token = out
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line.length > 20 && !line.startsWith('×') && !line.startsWith('!'));
    if (token) return token;
  } catch {
    // Not logged in or token expired; fall through to login
  }
  return null;
}

function ensureWixToken() {
  let token = getWixToken();
  if (token) return token;

  console.log('\n[release] Wix CLI not authenticated. Opening `npx @wix/cli@latest login`...');
  execSync('npx --yes @wix/cli@latest login', { stdio: 'inherit' });

  token = getWixToken();
  if (!token) {
    throw new Error('Could not obtain Wix access token after `npx @wix/cli@latest login`.');
  }
  return token;
}

function collectFiles(dir, baseDir = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, baseDir));
    } else if (entry.isFile()) {
      const relPath = path.relative(baseDir, fullPath).split(path.sep).join('/');
      results.push({ fullPath, relPath });
    }
  }
  return results;
}

function uploadToWix(token) {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Missing build directory: ${DIST_DIR}`);
  }

  const files = collectFiles(DIST_DIR);
  const totalBytes = files.reduce((sum, f) => sum + fs.statSync(f.fullPath).size, 0);
  const sizeMb = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(`\n[release] Uploading ${files.length} files (${sizeMb} MB) to Wix site ${SITE_ID}...`);

  const url = `https://www.wixapis.com/headless-business-setup/v1/headless-business/${SITE_ID}/drop?campaign=mcp&agent=${AGENT_SLUG}`;
  const curlBin = process.platform === 'win32' ? 'curl.exe' : 'curl';
  const args = ['-sS', '-X', 'POST', url, '-H', `Authorization: Bearer ${token}`];

  for (const file of files) {
    args.push('-F', `files=@${file.fullPath};filename=${file.relPath}`);
  }

  const responseText = execFileSync(curlBin, args, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  let data;
  try {
    data = JSON.parse(responseText);
  } catch {
    throw new Error(`Unexpected response from Wix: ${responseText}`);
  }

  if (!data.siteUrl && !data.uploadId) {
    throw new Error(`Wix upload failed: ${responseText}`);
  }

  console.log('\n[release] Deployed successfully!');
  console.log(`  Live URL : ${data.siteUrl || 'https://b3-construction-cmsscaleup-0f0a.wix-site-host.com/'}`);
  console.log(`  Dashboard: https://manage.wix.com/dashboard/${SITE_ID}`);
  if (data.uploadId) {
    console.log(`  Upload ID: ${data.uploadId}`);
  }
}

function main() {
  console.log('[release] Building production bundle...');
  execSync('npm run build', { stdio: 'inherit' });

  const token = ensureWixToken();
  uploadToWix(token);
}

try {
  main();
} catch (err) {
  console.error('\n[release] Error:', err.message);
  process.exit(1);
}
