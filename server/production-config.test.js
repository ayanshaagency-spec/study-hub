import test from 'node:test';
import assert from 'node:assert/strict';
import { assertProductionConfiguration } from './production-config.js';

const base = {
  NODE_ENV: 'production',
  SESSION_SECRET: 'a'.repeat(48),
  DATABASE_PATH: '/tmp/study-hub-dev.sqlite',
  DATABASE_BACKUP_DIR: '/tmp/study-hub-dev-backups',
  ADMIN_EMAIL: 'demo-admin@example.com',
  ADMIN_PASSWORD: 'a-unique-demo-password-123',
  PORT: '3000'
};

test('accepts explicitly opted-in ephemeral free-dev storage', () => {
  assert.doesNotThrow(() => assertProductionConfiguration({
    ...base,
    STUDY_HUB_EPHEMERAL_DEV: 'true'
  }));
});

test('requires explicit opt-in for temporary storage paths', () => {
  assert.throws(() => assertProductionConfiguration({
    ...base,
    STUDY_HUB_EPHEMERAL_DEV: 'false'
  }), /STUDY_HUB_EPHEMERAL_DEV/);
});

test('still rejects weak session secrets in ephemeral mode', () => {
  assert.throws(() => assertProductionConfiguration({
    ...base,
    SESSION_SECRET: 'too-short',
    STUDY_HUB_EPHEMERAL_DEV: 'true'
  }), /SESSION_SECRET/);
});

test('still rejects invalid administrator credentials in ephemeral mode', () => {
  assert.throws(() => assertProductionConfiguration({
    ...base,
    ADMIN_PASSWORD: 'short',
    STUDY_HUB_EPHEMERAL_DEV: 'true'
  }), /ADMIN_PASSWORD/);
});
