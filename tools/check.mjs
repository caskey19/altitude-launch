// Checks the static site before GitHub Pages publishes dist/.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';

const base = new URL('../dist/', import.meta.url);
const html = fs.readFileSync(new URL('index.html', base), 'utf8');

const ids = [...html.matchAll(/(?<![\w-])id="([^"$]+)"/g)].map(m => m[1]);
assert.equal(ids.length, new Set(ids).size, 'Page ids are unique');

for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#')) { if (url.length > 1) assert(ids.includes(url.slice(1)), `Missing anchor ${url}`); }
  else if (!/^(https?:|data:|mailto:)/.test(url)) assert(fs.existsSync(new URL(url, base)), `Missing asset ${url}`);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'altitude-check-'));
const scripts = [...html.matchAll(/<script(?: type="(module)")?>([\s\S]*?)<\/script>/g)];
assert(scripts.length >= 2, 'Page scripts found');
scripts.forEach(([, mod, code], i) => {
  const file = path.join(tmp, `script-${i}.${mod ? 'mjs' : 'js'}`);
  fs.writeFileSync(file, code);
  execFileSync(process.execPath, ['--check', file]);
});
JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]);

assert(/<title>[^<]+<\/title>/.test(html), 'Page has a title');
assert(html.includes('id="gate"'), '21+ age gate is present');
for (const w of ['For use only by adults 21 years of age and older. Keep out of reach of children and pets.', 'Please consume responsibly.', 'OCM-RETL-24-000141'])
  assert(html.includes(w), `Required warning or license text: ${w}`);
assert(/Concept/.test(html) && html.includes('Not the official Altitude Ithaca website'), 'Concept notice is present');
console.log(JSON.stringify({status: 'passed', checks: ['unique ids', 'local assets and anchors', 'script syntax', 'import map', 'title', 'age gate', 'NY warnings and license', 'concept notice']}, null, 2));
