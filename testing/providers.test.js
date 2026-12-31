import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { server } from '../backend/server.js';
import { createDatabase } from '../database/providers.js';
import { filterProviders } from '../frontend/filter.js';

let url;
before(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  url = 'http://127.0.0.1:' + server.address().port + '/api/providers';
});
after(() => server.close());

test('GET returns ten distinct providers as JSON', async () => {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const rows = await response.json();
  assert.equal(rows.length, 10);
  assert.equal(new Set(rows.map(p => p.id)).size, 10);
});

test('unsupported method and unknown route', async () => {
  assert.equal((await fetch(url, {method:'POST'})).status, 405);
  assert.equal((await fetch(url + '/unknown')).status, 404);
});

test('search ignores padding and case and respects category', async () => {
  const rows = await (await fetch(url)).json();
  assert.equal(filterProviders(rows, '  Mumbai  ', '').length, 2);
  assert.deepEqual(filterProviders(rows, ' muMBAi ', 'Cleaning').map(p => p.name), ['FreshNest']);
  assert.equal(filterProviders(rows, '   ', '').length, 10);
});

test('city-counts.sql counts every provider in the sample data', () => {
  const db = createDatabase();
  const sql = readFileSync(new URL('../database/city-counts.sql', import.meta.url), 'utf8');
  const results = db.prepare(sql).all();
  assert.deepEqual(results.map(r => [r.city, r.provider_count]), [
    ['Hyderabad', 3], ['Bengaluru', 2], ['Mumbai', 2], ['Pune', 2], ['Chennai', 1]
  ]);
  db.close();
});
