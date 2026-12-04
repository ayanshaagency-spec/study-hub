import fs from 'node:fs';
import path from 'node:path';
import { backup, DatabaseSync } from 'node:sqlite';

const retentionDays = 14;
const backupNamePattern = /^study-hub-\d{8}T\d{9}Z-\d+\.sqlite$/;

export async function createDatabaseBackup({
  databasePath = process.env.DATABASE_PATH,
  backupDirectory = process.env.DATABASE_BACKUP_DIR
} = {}) {
  if (!databasePath || !path.isAbsolute(databasePath)) {
    throw new Error('DATABASE_PATH must be an absolute path.');
  }
  if (!backupDirectory || !path.isAbsolute(backupDirectory)) {
    throw new Error('DATABASE_BACKUP_DIR must be an absolute path.');
  }
  const sourcePath = path.resolve(databasePath);
  const outputDirectory = path.resolve(backupDirectory);
  if (sourcePath === outputDirectory) {
    throw new Error('Backup directory must not be the database file.');
  }

  fs.mkdirSync(outputDirectory, { recursive: true, mode: 0o700 });
  fs.chmodSync(outputDirectory, 0o700);
  const timestamp = new Date().toISOString().replace(/[-:.]/g, '');
  const backupPath = path.join(outputDirectory, `study-hub-${timestamp}-${process.pid}.sqlite`);
  const source = new DatabaseSync(sourcePath, { readOnly: true, timeout: 5000 });
  try {
    await backup(source, backupPath);
    fs.chmodSync(backupPath, 0o600);
    const snapshot = new DatabaseSync(backupPath, { readOnly: true });
    try {
      const integrity = snapshot.prepare('PRAGMA integrity_check').all();
      const foreignKeyViolations = snapshot.prepare('PRAGMA foreign_key_check').all();
      if (integrity.length !== 1 || integrity[0].integrity_check !== 'ok' || foreignKeyViolations.length) {
        throw new Error('SQLite backup validation failed.');
      }
    } finally {
      snapshot.close();
    }
    removeExpiredBackups(outputDirectory);
    return backupPath;
  } catch (error) {
    fs.rmSync(backupPath, { force: true });
    throw error;
  } finally {
    source.close();
  }
}

function removeExpiredBackups(directory) {
  const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isFile() || !backupNamePattern.test(entry.name)) continue;
    const filePath = path.join(directory, entry.name);
    if (fs.statSync(filePath).mtimeMs < cutoff) fs.rmSync(filePath);
  }
}
