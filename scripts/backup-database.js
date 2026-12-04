import 'dotenv/config';
import { createDatabaseBackup } from '../server/database-backup.js';

try {
  await createDatabaseBackup();
  console.info('SQLite backup created and integrity checks passed.');
} catch (error) {
  console.error('SQLite backup failed', { name: error.name, code: error.code });
  process.exitCode = 1;
}
