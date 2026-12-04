import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { backup, DatabaseSync } from 'node:sqlite';
import { createDatabaseBackup } from '../server/database-backup.js';

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'study-hub-backup-test-'));

after(() => fs.rmSync(tempDir, { recursive: true, force: true }));

test('creates and restores a protected backup including committed WAL data', async () => {
  const databasePath = path.join(tempDir, 'source.sqlite');
  const backupDirectory = path.join(tempDir, 'backups');
  const restoredPath = path.join(tempDir, 'restored.sqlite');
  const source = new DatabaseSync(databasePath);
  source.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE parents (id INTEGER PRIMARY KEY);
    CREATE TABLE children (parent_id INTEGER REFERENCES parents(id));
  `);
  source.prepare('INSERT INTO parents(id) VALUES (?)').run(7);
  source.prepare('INSERT INTO children(parent_id) VALUES (?)').run(7);

  const backupPath = await createDatabaseBackup({ databasePath, backupDirectory });
  const snapshot = new DatabaseSync(backupPath, { readOnly: true });
  try {
    assert.equal(snapshot.prepare('SELECT parent_id FROM children').get().parent_id, 7);
    assert.equal(snapshot.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
    assert.deepEqual(snapshot.prepare('PRAGMA foreign_key_check').all(), []);
    assert.equal(fs.statSync(backupPath).mode & 0o777, 0o600);
    assert.equal(fs.statSync(backupDirectory).mode & 0o777, 0o700);
    await backup(snapshot, restoredPath);
  } finally {
    snapshot.close();
    source.close();
  }
  const restored = new DatabaseSync(restoredPath, { readOnly: true });
  try {
    assert.equal(restored.prepare('SELECT parent_id FROM children').get().parent_id, 7);
    assert.equal(restored.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
    assert.deepEqual(restored.prepare('PRAGMA foreign_key_check').all(), []);
  } finally {
    restored.close();
  }
});
