// Validation and error-path tests. They run without a database.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

let server, base;
before(() => new Promise((done) => {
  server = app.listen(0, () => { base = `http://localhost:${server.address().port}`; done(); });
}));
after(() => server.close());

const send = (path, method = 'GET', body) =>
  fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body });

test('rejects an empty application', async () => {
  const res = await send('/api/applications', 'POST', '{}');
  assert.equal(res.status, 400);
  assert.match((await res.json()).message, /Company is required/);
});

test('rejects an unknown status', async () => {
  const res = await send('/api/applications', 'POST', '{"company":"A","role":"B","status":"Nope"}');
  assert.equal(res.status, 400);
});

test('rejects notes longer than 500 characters', async () => {
  const body = JSON.stringify({
    company: 'A',
    role: 'B',
    notes: 'n'.repeat(501),
  });
  const res = await send('/api/applications', 'POST', body);
  assert.equal(res.status, 400);
});

test('rejects an unknown status filter', async () => {
  assert.equal((await send('/api/applications?status=Nope')).status, 400);
});

test('rejects an invalid id', async () => {
  assert.equal((await send('/api/applications/123', 'DELETE')).status, 400);
});

test('rejects malformed JSON', async () => {
  assert.equal((await send('/api/applications', 'POST', '{bad')).status, 400);
});

test('returns 404 for an unknown route', async () => {
  assert.equal((await send('/nope')).status, 404);
});
