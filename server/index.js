import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db } from './db.js';
import { createDatabaseBackup } from './database-backup.js';
import { SQLiteSessionStore } from './session-store.js';
import { registerRoutes } from './routes.js';

const app = express();
const port = Number(process.env.PORT || 3000);
const dirname = path.dirname(fileURLToPath(import.meta.url));

app.disable('x-powered-by');
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
app.use(express.json({ limit: '8mb' }));
app.use(session({
  store: new SQLiteSessionStore(db),
  secret: process.env.SESSION_SECRET || 'development-only-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 1000 * 60 * 60 * 24 * 7 }
}));

registerRoutes(app, db);

if (process.env.NODE_ENV === 'production') {
  const clientDist = path.resolve(dirname, '../dist');
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((error, req, res, next) => {
  if (process.env.NODE_ENV === 'production') {
    console.error('Request failed', { name: error.name, code: error.code });
  } else {
    console.error(error);
  }
  res.status(error.status || 500).json({ error: error.status ? error.message : 'Internal server error' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Study Hub API listening on http://0.0.0.0:${port}`);
  if (process.env.NODE_ENV === 'production') {
    let backupRunning = false;
    const backup = async () => {
      if (backupRunning) return;
      backupRunning = true;
      try {
        await createDatabaseBackup();
        console.info('Scheduled SQLite backup completed and verified.');
      } catch (error) {
        console.error('Scheduled SQLite backup failed', { name: error.name, code: error.code });
      } finally {
        backupRunning = false;
      }
    };
    void backup();
    const backupTimer = setInterval(backup, 24 * 60 * 60 * 1000);
    backupTimer.unref();
  }
});
