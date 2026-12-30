import { mockAtlasUri } from './atlas-fixture.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getAtlasUri, connectDatabase, isDatabaseConnected } from '../src/config/database.js';

const valid = mockAtlasUri();

test('accepts an authenticated Atlas SRV URI', () => {
  assert.equal(getAtlasUri(valid), valid);
});

test('rejects missing, local, malformed and insecure connection strings', () => {
  for (const uri of [
    '',
    '   ',
    'mongodb://127.0.0.1:27017',
    'mongodb://localhost:27017',
    valid.replace('cluster0.example.mongodb.net', 'localhost'),
    'mongodb+srv://cluster0.example.mongodb.net',
    valid.replace(new URL(valid).password, '<password>'),
    valid + '&tls=false',
    'not a URI',
  ]) {
    assert.throws(() => getAtlasUri(uri), /MONGODB_URI/);
  }
});

test('missing configuration fails safely without attempting a local connection', async () => {
  const previous = process.env.MONGODB_URI;
  try {
    delete process.env.MONGODB_URI;
    assert.equal(await connectDatabase(), null);
    assert.equal(isDatabaseConnected(), false);
  } finally {
    if (previous === undefined) delete process.env.MONGODB_URI;
    else process.env.MONGODB_URI = previous;
  }
});
