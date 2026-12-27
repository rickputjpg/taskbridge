'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const HomeyApp = require('homey/lib/App');
const root = path.resolve(__dirname, '..');
const allowed = /^(LICENSE|THIRD_PARTY_NOTICES\.md|app\.js|api\.js|app\.json|package(?:-lock)?\.json|README(?:\.[a-z]{2})?\.txt|(?:assets|lib|locales|settings)\/.*)$/;

async function check(directory = root) {
  const entries = await new HomeyApp(directory)._getAppSourceFiles();
  const files = [];
  for (const entry of entries) {
    const name = entry.replaceAll('\\', '/');
    if (!(await fs.stat(path.join(directory, entry))).isFile()) continue;
    if (!allowed.test(name)) throw new Error('Unexpected packaged file: ' + name);
    if (/\.(?:js|json|html|txt)$/i.test(name)) {
      const body = await fs.readFile(path.join(directory, entry), 'utf8');
      if (/GOCSPX-[A-Za-z0-9_-]+|ya29\.[A-Za-z0-9_-]+/.test(body)) {
        throw new Error('Credential-like value found in packaged file: ' + name);
      }
    }
    files.push(name);
  }
  for (const required of ['LICENSE', 'THIRD_PARTY_NOTICES.md', 'app.js', 'api.js', 'app.json', 'README.txt', 'README.nl.txt', 'locales/en.json', 'locales/nl.json', 'settings/index.html']) {
    if (!files.includes(required)) throw new Error('Missing packaged file: ' + required);
  }
  const app = JSON.parse(await fs.readFile(path.join(directory, 'app.json')));
  const pkg = JSON.parse(await fs.readFile(path.join(directory, 'package.json')));
  if (app.version !== pkg.version || app.id !== pkg.name) throw new Error('Package and app identity/version differ.');
  if (Object.keys(pkg.dependencies || {}).length) throw new Error('Review new runtime dependencies before staging a release.');
  return {version:app.version, id:app.id, files:files.sort()};
}
module.exports = {check};
if (require.main === module) check().then(report => {
  console.log(`Package contents checked: ${report.files.length} files, ${report.id} v${report.version}.`);
  console.log('No env, client credentials, recordings, backups, website, tests or developer scripts in the app source package.');
}).catch(error => { console.error(error.message); process.exitCode = 1; });
