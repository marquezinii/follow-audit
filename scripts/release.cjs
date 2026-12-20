/**
 * Prepares a release: npm run release -- 3.2.0
 * Sets the version in package.json, package-lock.json and src/version.ts, stamps today's date (UTC) as RELEASED,
 * turns the "## Unreleased" CHANGELOG section into "## 3.2.0 — YYYY-MM-DD" and rebuilds the distributables.
 * It does not commit, tag or push: it prints those commands. Pushing the tag runs .github/workflows/release.yml.
 */
const { execSync } = require('node:child_process');
const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const next = process.argv[2];
const fail = (message) => { console.error(message); process.exit(1); };

if (!/^\d+\.\d+\.\d+$/.test(next ?? '')) fail('Usage: npm run release -- <major.minor.patch>, for example npm run release -- 3.2.0');

const file = (name) => join(root, name);
const pkg = JSON.parse(readFileSync(file('package.json'), 'utf8'));
const newer = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  const i = x.findIndex((part, index) => part !== y[index]);
  return i !== -1 && x[i] > y[i];
};
if (!newer(next, pkg.version)) fail(`${next} is not newer than the current version ${pkg.version}.`);

const changelog = readFileSync(file('CHANGELOG.md'), 'utf8');
const unreleased = /^## Unreleased[ \t]*$/m;
if (!unreleased.test(changelog)) fail('CHANGELOG.md has no "## Unreleased" section. Describe the changes there first; it becomes the release notes.');

const today = new Date().toISOString().slice(0, 10);
const replaceOnce = (text, pattern, replacement, name) => {
  if (!pattern.test(text)) fail(`Could not find ${pattern} in ${name}.`);
  return text.replace(pattern, replacement);
};

writeFileSync(file('CHANGELOG.md'), changelog.replace(unreleased, `## ${next} — ${today}`));

pkg.version = next;
writeFileSync(file('package.json'), `${JSON.stringify(pkg, null, 2)}\n`);

const lock = JSON.parse(readFileSync(file('package-lock.json'), 'utf8'));
lock.version = next;
if (lock.packages?.['']) lock.packages[''].version = next;
writeFileSync(file('package-lock.json'), `${JSON.stringify(lock, null, 2)}\n`);

let source = readFileSync(file('src/version.ts'), 'utf8');
source = replaceOnce(source, /export const VERSION = '[^']+';/, `export const VERSION = '${next}';`, 'src/version.ts');
source = replaceOnce(source, /export const RELEASED = '[^']+';/, `export const RELEASED = '${today}';`, 'src/version.ts');
writeFileSync(file('src/version.ts'), source);

execSync('npm run build', { cwd: root, stdio: 'inherit' });

console.log(`
FollowAudit ${next} is ready. Review the diff, then:

  git commit -am "release: ${next}"
  git tag v${next}
  git push --follow-tags

The tag starts the Release workflow, which checks everything again and publishes the GitHub Release with the store packages.`);
