import path from 'node:path';
import { fileURLToPath } from 'node:url';

const localDatabasePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../data/study-hub.sqlite'
);

export function assertProductionConfiguration(env = process.env) {
  if (env.NODE_ENV !== 'production') return;

  const problems = [];
  const sessionSecret = env.SESSION_SECRET;
  const databasePath = env.DATABASE_PATH;
  const backupDirectory = env.DATABASE_BACKUP_DIR;
  const adminEmail = env.ADMIN_EMAIL;
  const adminPassword = env.ADMIN_PASSWORD;
  const ephemeralDev = env.STUDY_HUB_EPHEMERAL_DEV === 'true';

  if (typeof sessionSecret !== 'string' || Buffer.byteLength(sessionSecret) < 32 ||
      sessionSecret === 'development-only-secret-change-me') {
    problems.push('SESSION_SECRET must contain at least 32 bytes of private random data.');
  }
  if (typeof databasePath !== 'string' || !path.isAbsolute(databasePath)) {
    problems.push('DATABASE_PATH must be an absolute path.');
  } else if (!ephemeralDev && (path.resolve(databasePath) === localDatabasePath || path.resolve(databasePath).startsWith('/tmp/'))) {
    problems.push('Temporary or local DATABASE_PATH requires STUDY_HUB_EPHEMERAL_DEV=true.');
  }
  if (typeof backupDirectory !== 'string' || !path.isAbsolute(backupDirectory)) {
    problems.push('DATABASE_BACKUP_DIR must be an absolute path.');
  } else if (!ephemeralDev && path.resolve(backupDirectory).startsWith('/tmp/')) {
    problems.push('Temporary DATABASE_BACKUP_DIR requires STUDY_HUB_EPHEMERAL_DEV=true.');
  } else if (typeof databasePath === 'string' && path.resolve(backupDirectory) === path.resolve(databasePath)) {
    problems.push('DATABASE_BACKUP_DIR must be different from DATABASE_PATH.');
  }
  if (typeof adminEmail !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail.trim())) {
    problems.push('ADMIN_EMAIL must be a valid administrator email address.');
  }
  if (typeof adminPassword !== 'string' || adminPassword.length < 16) {
    problems.push('ADMIN_PASSWORD must contain at least 16 characters.');
  }
  if (env.PORT !== undefined && (!/^\d+$/.test(env.PORT) || Number(env.PORT) < 1 || Number(env.PORT) > 65535)) {
    problems.push('PORT must be an integer between 1 and 65535.');
  }

  if (problems.length) {
    throw new Error(`Invalid production configuration:\n- ${problems.join('\n- ')}`);
  }
}
