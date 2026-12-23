import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

function resolveSslConfig(host) {
  if (process.env.DB_SSL === 'false') return undefined;

  const isLocalHost = !host || host === '127.0.0.1' || host === 'localhost';
  const shouldUseTls = !isLocalHost || process.env.DB_SSL === 'true';
  if (!shouldUseTls) return undefined;

  // GoDaddy Managed MySQL requires TLS without verifyIdentity; defaults to rejectUnauthorized: true
  return {
    rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false'
  };
}

export function buildDbConfig() {
  const connectionUri = process.env.DATABASE_URL || process.env.MYSQL_URL;

  if (connectionUri) {
    try {
      const parsed = new URL(connectionUri);
      const sslConfig = resolveSslConfig(parsed.hostname);
      return {
        host: parsed.hostname,
        port: parseInt(parsed.port || '3306', 10),
        user: decodeURIComponent(parsed.username),
        password: decodeURIComponent(parsed.password),
        database: parsed.pathname.replace(/^\//, ''),
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        enableKeepAlive: true,
        keepAliveInitialDelay: 0,
        multipleStatements: true,
        ...(sslConfig ? { ssl: sslConfig } : {})
      };
    } catch (err) {
      console.warn('[MySQL] Invalid DATABASE_URL, falling back to DB_* vars:', err.message);
    }
  }

  const host = process.env.DB_HOST || '127.0.0.1';
  const sslConfig = resolveSslConfig(host);

  return {
    host,
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'the_artihc_studio',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
    multipleStatements: true,
    ...(sslConfig ? { ssl: sslConfig } : {})
  };
}

export const dbConfig = buildDbConfig();
export const pool = mysql.createPool(dbConfig);

/**
 * Ensures all required production tables and baseline admin user exist without seeding dummy content.
 */
export async function ensureSchema() {
  const schemaPath = path.resolve(__dirname, '../database/schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  await pool.query(schemaSql);

  await pool.query(
    `INSERT INTO admin_users (name, email, password, role)
     VALUES ('Principal Architect', 'admin@artihcstudio.com', 'artihc2026', 'owner')
     ON DUPLICATE KEY UPDATE name = VALUES(name);`
  );
}

export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log(
      `[MySQL] Successfully connected to database '${dbConfig.database}' on ${dbConfig.host}:${dbConfig.port} (TLS: ${Boolean(dbConfig.ssl)})`
    );
    connection.release();
    await ensureSchema();
    console.log('[MySQL] Database tables verified.');
    return { ok: true };
  } catch (err) {
    console.error('[MySQL Connection Error]:', err.message);
    return { ok: false, error: err.message };
  }
}

export default pool;
