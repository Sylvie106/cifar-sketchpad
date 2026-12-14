// Run using Node 18+ with no third-party packages.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const script = (html) => html.match(/<script>([\s\S]*?)<\/script>/)[1];
const html = read('index.html');
const data = html.match(/id="parameters">\s*([A-Za-z0-9+/=]+)/)[1];
const bytes = Buffer.from(data, 'base64');
assert.equal(bytes.length, 2180392);
assert.equal(
  createHash('sha256').update(bytes).digest('hex'),
  'cfde71a913434c31277fbfc92c6ee977fb4e70f2325a21ccaa3c299411d9fcb7',
);
const cnn = script(html);
new vm.Script(cnn);
const { pixels, predict } = vm.runInNewContext(
  cnn.split(/const el\s*=/)[0] + '\n({pixels,predict})',
  { atob, document: { getElementById: () => ({ textContent: data }) } },
);
for (const value of [0, 127, 255]) {
  const rgba = new Uint8Array(320 * 320 * 4).fill(value);
  const input = pixels({ getImageData: () => ({ data: rgba }) });
  const probs = predict(input);
  assert.equal(input.length, 3072);
  assert.equal(probs.length, 10);
  assert.ok(probs.every((p) => p >= 0 && p <= 1));
  assert.ok(Math.abs(probs.reduce((a, b) => a + b) - 1) < 1e-8);
}
console.log('Passed model integrity, preprocessing and inference checks.');
