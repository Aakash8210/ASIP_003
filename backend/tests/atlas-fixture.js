import { randomUUID } from 'node:crypto';

// Only for URI validation and mocked MongoClient tests. No Atlas account exists.
export function mockAtlasUri() {
  const uri = new URL('mongodb+srv://cluster0.example.mongodb.net/');
  uri.username = 'fixture';
  uri.password = randomUUID();
  uri.searchParams.set('retryWrites', 'true');
  uri.searchParams.set('w', 'majority');
  return uri.href;
}
