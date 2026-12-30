import { mockAtlasUri } from './atlas-fixture.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import { MongoClient } from 'mongodb';
import { connectDatabase, closeDatabase } from '../src/config/database.js';
import { seedDemoUsers } from '../src/db/demoSeed.js';
import app from '../src/app.js';

test('isolated demo seed is repeatable and authenticates all three roles', async t => {
  const env = { ...process.env };
  Object.assign(process.env, {
    NODE_ENV: 'production', ASIP_DEMO_MODE: 'true', JWT_SECRET: randomUUID(),
    MONGODB_DB_NAME: 'asip_test_demo', MONGODB_URI: mockAtlasUri(),
  });
  const collections = new Map();
  t.mock.method(MongoClient.prototype, 'connect', async () => {});
  t.mock.method(MongoClient.prototype, 'db', name => {
    assert.equal(name, 'asip_test_demo');
    return {
      collection(key) {
        if (!collections.has(key)) collections.set(key, []);
        const rows = collections.get(key);
        return {
          findOne: filter => rows.find(row => Object.entries(filter).every(([k, v]) => row[k] === v)),
          insertOne: row => rows.push(row),
        };
      },
    };
  });
  const server = app.listen(0, '127.0.0.1');
  t.after(async () => {
    server.close();
    await closeDatabase();
    process.env = env;
  });
  await once(server, 'listening');
  await connectDatabase();
  await seedDemoUsers();
  await seedDemoUsers();
  assert.deepEqual([...collections.values()].map(rows => rows.length).sort(), [1, 1, 3]);
  for (const [id, role] of [['hr', 'hr'], ['interviewer', 'interviewer'], ['candidate', 'interviewee']]) {
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: id + '@demo.com', password: 'Demo123456' }),
    });
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.user.role, role);
    assert.ok(body.token);
    assert.equal(body.user.password_hash, undefined);
  }
});
