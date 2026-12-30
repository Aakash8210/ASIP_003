// Publicly documented credentials are permitted only in an explicitly isolated demo.
import { hashPassword } from '../auth/password.js';
import { toBackendRole } from '../auth/roles.js';
import { createUser, createRecruiter, createCandidate, findUserByEmail } from './persistence.js';

export function assertDemoDatabase(env = process.env) {
  if (!env.MONGODB_DB_NAME?.endsWith('_demo') ||
      (env.NODE_ENV === 'production' && env.ASIP_DEMO_MODE !== 'true')) {
    throw new Error('Public demo credentials require a dedicated *_demo database and explicit ASIP_DEMO_MODE in production.');
  }
}

export async function seedDemoUsers() {
  assertDemoDatabase();
  const demos = [
    { name: 'HR Demo User', email: 'hr@demo.com', productRole: 'hr', company: 'Demo Corp' },
    { name: 'Interviewer Demo', email: 'interviewer@demo.com', productRole: 'interviewer' },
    { name: 'Candidate Demo', email: 'candidate@demo.com', productRole: 'interviewee' },
  ];
  for (const demo of demos) {
    if (await findUserByEmail(demo.email)) continue;
    const role = toBackendRole(demo.productRole);
    const passwordHash = await hashPassword('Demo123456');
    const user = await createUser({ name: demo.name, email: demo.email, passwordHash, role });
    if (role === 'recruiter') await createRecruiter({ userId: user._id, company: demo.company });
    if (role === 'candidate') await createCandidate({ userId: user._id });
    console.log(`[seed] created ${demo.email} (${demo.productRole})`);
  }
}
