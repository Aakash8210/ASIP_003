import { mockAtlasUri } from './atlas-fixture.js';
import { once } from "node:events";
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MongoClient } from 'mongodb';
import { randomUUID } from 'node:crypto';
import { connectDatabase, closeDatabase } from '../src/config/database.js';
import { signToken } from '../src/auth/tokens.js';
import { hashPassword } from '../src/auth/password.js';
import app from '../src/app.js';

test('profile updates and password-confirmed actions apply only to the signed-in user', async t => {
  const oldEnv = { ...process.env };
  process.env.JWT_SECRET = randomUUID();
  process.env.MONGODB_URI = mockAtlasUri();
  const password = randomUUID();
  const user = { _id: 'ash', role: 'interviewer', status: 'active', name: 'Ash', password_hash: await hashPassword(password) };
  const collection = {
    findOne: ({ _id }) => _id === user._id ? user : null,
    findOneAndUpdate({ _id }, { $set }) {
      assert.equal(_id, user._id);
      assert.deepEqual(Object.keys($set).sort(), ['name', 'profile.department', 'updated_at']);
      user.name = $set.name;
      user.profile = { department: $set['profile.department'] };
      return user;
    },
    updateOne({ _id }, { $set }) {
      assert.equal(_id, user._id);
      Object.assign(user, $set);
    },
  };
  t.mock.method(MongoClient.prototype, 'connect', async () => {});
  t.mock.method(MongoClient.prototype, 'db', () => ({ collection: () => collection }));
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    server.close();
    await closeDatabase();
    process.env = oldEnv;
  });
  await connectDatabase();
  const token = signToken({ sub: user._id });
  const request = (path, method, data) => fetch('http://127.0.0.1:' + server.address().port + '/api/auth/' + path, {
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    method, body: JSON.stringify(data),
  });
  const result = await request('me', 'PATCH', { name: 'Ash B', _id: 'other', profile: { department: 'engineering', role: 'admin' } });
  assert.equal(result.status, 200);
  const saved = (await (await request('me', 'GET')).json()).user;
  assert.equal(saved.name, 'Ash B');
  assert.equal(saved.role, 'interviewer');
  assert.equal(saved.profile.department, 'engineering');
  assert.equal(saved.password_hash, undefined);
  assert.equal((await request('account-action', 'POST', { action: 'Deactivate', password: 'wrong' })).status, 403);
  assert.equal((await request('account-action', 'POST', { action: 'Request data deletion', password })).status, 200);
  assert.ok(user.deletion_requested_at);
  assert.equal((await request('account-action', 'POST', { action: 'Deactivate', password })).status, 200);
  assert.equal((await request('me', 'GET')).status, 401);
});
