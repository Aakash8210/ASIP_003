// Phase 6: seed synthetic demo accounts for local development/browser
// verification of authentication and role-aware routing.
//
// Usage:  node scripts/seed-demo-users.js   (configure a dedicated Atlas demo database)
//
// Creates (idempotently, in the development database):
//   hr@demo.com           HR Demo User        (recruiter)   + recruiter profile
//   interviewer@demo.com  Interviewer Demo    (interviewer)
//   candidate@demo.com    Candidate Demo      (interviewee) + candidate profile
// All demo passwords: Demo123456 (hashed with scrypt; plaintext never stored).

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { connectDatabase, closeDatabase } from '../backend/src/config/database.js';
import { ensureBaselineIndexes } from '../backend/src/db/indexes.js';
import { assertDemoDatabase, seedDemoUsers } from '../backend/src/db/demoSeed.js';

const rootDir = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  try {
    const raw = readFileSync(join(rootDir, '../backend/.env'), 'utf8');
    for (const line of raw.split('\n')) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && process.env[match[1]] === undefined) {
        process.env[match[1]] = match[2];
      }
    }
  } catch {
    // Environment variables may be supplied by the caller; no local MongoDB default.
  }
}

async function seed() {
  loadEnv();
  assertDemoDatabase();
  const db = await connectDatabase();
  if (!db) {
    console.error('[seed] MongoDB Atlas is not reachable. Check your demo database configuration and retry.');
    process.exit(1);
  }
  await ensureBaselineIndexes(db);

  await seedDemoUsers();

  await closeDatabase();
  console.log('[seed] done');
}

seed().catch((error) => {
  console.error(`[seed] failed: ${error.message}`);
  process.exit(1);
});
