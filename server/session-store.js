import session from 'express-session';

export class SQLiteSessionStore extends session.Store {
  constructor(db) {
    super();
    this.db = db;
    this.db.exec(`CREATE TABLE IF NOT EXISTS sessions (
      sid TEXT PRIMARY KEY,
      sess TEXT NOT NULL,
      expires INTEGER NOT NULL
    ); CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires);`);
    this.getStatement = db.prepare('SELECT sess,expires FROM sessions WHERE sid=?');
    this.setStatement = db.prepare(`INSERT INTO sessions(sid,sess,expires) VALUES(?,?,?)
      ON CONFLICT(sid) DO UPDATE SET sess=excluded.sess,expires=excluded.expires`);
    this.touchStatement = db.prepare('UPDATE sessions SET expires=? WHERE sid=?');
    this.destroyStatement = db.prepare('DELETE FROM sessions WHERE sid=?');
    this.pruneStatement = db.prepare('DELETE FROM sessions WHERE expires<=?');
    this.pruneTimer = setInterval(() => this.pruneStatement.run(Date.now()), 15 * 60 * 1000);
    this.pruneTimer.unref();
  }

  get(sid, callback) {
    try {
      const row = this.getStatement.get(sid);
      if (!row) return callback(null, null);
      if (row.expires <= Date.now()) {
        this.destroyStatement.run(sid);
        return callback(null, null);
      }
      return callback(null, JSON.parse(row.sess));
    } catch (error) {
      return callback(error);
    }
  }

  set(sid, sess, callback = () => {}) {
    try {
      const expires = sess.cookie?.expires ? new Date(sess.cookie.expires).getTime() : Date.now() + 86400000;
      this.setStatement.run(sid, JSON.stringify(sess), expires);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  touch(sid, sess, callback = () => {}) {
    try {
      const expires = sess.cookie?.expires ? new Date(sess.cookie.expires).getTime() : Date.now() + 86400000;
      this.touchStatement.run(expires, sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  destroy(sid, callback = () => {}) {
    try {
      this.destroyStatement.run(sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }
}
