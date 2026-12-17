import test from 'node:test';
import assert from 'node:assert/strict';
import { diacritizeArabicText } from '../src/lib/mishkalEngine.ts';

const withFetch = async (impl) => {
  const original = globalThis.fetch;
  globalThis.fetch = impl;
  try {
    return await diacritizeArabicText('ذهب الولد');
  } finally {
    globalThis.fetch = original;
  }
};
const reply = (result) => async () => new Response(JSON.stringify({ result }));

test('uses HTTPS and accepts a real vocalization', async () => {
  let url;
  const r = await withFetch(async (u) => {
    url = u;
    return new Response(JSON.stringify({ result: 'ذَهَبَ الْوَلَدُ' }));
  });
  assert.ok(url.startsWith('https://'));
  assert.equal(r.ok, true);
});

test('network failure is reported as failure', async () => {
  assert.equal((await withFetch(async () => { throw new TypeError('down'); })).ok, false);
});
test('unchanged output is not success', async () => {
  assert.equal((await withFetch(reply('ذهب الولد'))).ok, false);
});
test('output with altered letters is rejected', async () => {
  assert.equal((await withFetch(reply('ذَهَبَتِ الْوَلَدُ'))).ok, false);
});
