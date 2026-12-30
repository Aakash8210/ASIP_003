import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'interview_monitoring';
const SERVER_SELECTION_TIMEOUT_MS = 5000;

let client = null;
let db = null;
let connectionState = 'disconnected';

export const getDatabaseName = () => process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;

// Atlas is required; an unset or invalid URI must never fall back to localhost.
export const getAtlasUri = (value = process.env.MONGODB_URI) => {
  const uri = value?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI is required. Set your MongoDB Atlas SRV connection string.');
  }

  let parsed;
  try {
    parsed = new URL(uri);
  } catch {
    throw new Error('MONGODB_URI must be a valid MongoDB Atlas SRV connection string.');
  }

  if (parsed.protocol !== 'mongodb+srv:' || !parsed.hostname.toLowerCase().endsWith('.mongodb.net') ||
      parsed.port || !parsed.username || !parsed.password ||
      /[<>]/.test(uri) || ['false', '0'].includes((parsed.searchParams.get('tls') || '').toLowerCase()) ||
      ['false', '0'].includes((parsed.searchParams.get('ssl') || '').toLowerCase())) {
    throw new Error('MONGODB_URI must be an authenticated MongoDB Atlas SRV connection string with TLS enabled.');
  }

  return uri;
};

export const sanitizeUri = (uri) => {
  try {
    const parsed = new URL(uri);
    if (parsed.username) parsed.username = '***';
    if (parsed.password) parsed.password = '***';
    return parsed.toString();
  } catch {
    return '<unparsed-uri>';
  }
};

export const connectDatabase = async () => {
  if (connectionState === 'connected' && db) return db;

  let uri;
  try {
    uri = getAtlasUri();
  } catch (error) {
    connectionState = 'disconnected';
    console.error(`[db] ${error.message}`);
    return null;
  }

  const dbName = getDatabaseName();
  connectionState = 'connecting';
  try {
    client = new MongoClient(uri, { serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS });
    await client.connect();
    db = client.db(dbName);
    connectionState = 'connected';
    console.log(`[db] MongoDB Atlas connected (database: ${dbName})`);
    return db;
  } catch (error) {
    db = null;
    connectionState = 'disconnected';
    // Avoid leaking credentials or the full connection string in cloud logs.
    console.error(`[db] MongoDB Atlas connection failed (${error.name}). Check credentials, network access, and cluster status.`);
    if (client) {
      await client.close().catch(() => {});
      client = null;
    }
    return null;
  }
};

export const getDatabase = () => db;

export const isDatabaseConnected = () => connectionState === 'connected' && db !== null;

export const getDatabaseState = () => ({
  state: connectionState,
  database: db ? db.databaseName : null,
});

export const requireDatabase = () => {
  if (!isDatabaseConnected()) {
    throw new Error('Database not connected. Call connectDatabase() first.');
  }
  return db;
};

export const closeDatabase = async () => {
  if (client) {
    try {
      await client.close();
      console.log('[db] MongoDB connection closed');
    } catch (error) {
      console.error(`[db] MongoDB close error: ${error.message}`);
    }
    client = null;
    db = null;
    connectionState = 'disconnected';
  }
};
