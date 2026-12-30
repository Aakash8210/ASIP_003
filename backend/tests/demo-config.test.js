import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertDemoDatabase } from '../src/db/demoSeed.js';

test('demo seeding is rejected in the live database even with demo mode enabled', () => {
  assert.throws(() => assertDemoDatabase({
    NODE_ENV: 'production', ASIP_DEMO_MODE: 'true', MONGODB_DB_NAME: 'interview_monitoring',
  }), /dedicated/);
});

test('production seeding requires an explicit opt-in', () => {
  assert.throws(() => assertDemoDatabase({
    NODE_ENV: 'production', MONGODB_DB_NAME: 'interview_monitoring_demo',
  }), /explicit/);
});

test('only an explicitly isolated demo database can be seeded in production', () => {
  assert.doesNotThrow(() => assertDemoDatabase({
    NODE_ENV: 'production', ASIP_DEMO_MODE: 'true', MONGODB_DB_NAME: 'interview_monitoring_demo',
  }));
});
