import bcrypt from 'bcryptjs';
import { createHash } from 'node:crypto';
import { validateEditorialReview } from './note-editorial.js';

const resources = {
  universities: { table: 'universities', fields: ['name', 'location'] },
  courses: { table: 'courses', fields: ['name'], parent: 'university_id' },
  years: { table: 'academic_years', fields: ['name'], parent: 'course_id' },
  semesters: { table: 'semesters', fields: ['name'], parent: 'year_id' },
  subjects: { table: 'subjects', fields: ['name', 'code'], parent: 'semester_id' },
  units: { table: 'units', fields: ['name', 'position'], parent: 'subject_id' },
  topics: { table: 'topics', fields: ['name', 'position'], parent: 'unit_id' },
  notes: { table: 'notes', fields: ['title', 'language', 'content', 'status', 'syllabus_status'], parent: 'topic_id' }
};

const noteSelect = `SELECT n.id,n.topic_id,n.title,n.language,n.content,n.status,n.syllabus_status,n.updated_at,
  COALESCE(editorial.editorial_status,'draft') AS editorial_status,
  COALESCE(editorial.authoring_method,'unknown') AS authoring_method,
  editorial.reviewed_at,editorial.approved_at,
  COALESCE(st.title,t.name) AS topic_name,COALESCE(su.title,u.name) AS unit_name,
  COALESCE(linked_subject.name,s.name) AS subject_name,s.id AS subject_id
  FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
  JOIN subjects s ON s.id=u.subject_id
  LEFT JOIN syllabus_resources note_resource ON note_resource.id=(
    SELECT resource.id FROM syllabus_resources resource
    WHERE resource.resource_type='notes' AND resource.resource_url='/notes/' || n.id
      AND resource.topic_id IS NOT NULL ORDER BY resource.id LIMIT 1
  )
  LEFT JOIN syllabus_topics st ON st.id=note_resource.topic_id
  LEFT JOIN syllabus_units su ON su.id=st.unit_id
  LEFT JOIN syllabus_papers linked_paper ON linked_paper.id=su.paper_id
  LEFT JOIN subjects linked_subject ON linked_subject.id=linked_paper.subject_id
  LEFT JOIN note_editorial_reviews editorial ON editorial.note_id=n.id`;

function requireUser(req, res, next) {
  if (!req.session.user) return res.status(401).json({ error: 'Please sign in to continue.' });
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user) return res.status(401).json({ error: 'Please sign in to continue.' });
  if (req.session.user.role !== 'admin') return res.status(403).json({ error: 'Administrator access required.' });
  next();
}

function cleanUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

function nonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function optionalText(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function positiveId(value) {
  return Number.isInteger(Number(value)) && Number(value) > 0;
}

function publishedNoteBelongsToSubject(db, noteId, subjectId) {
  return Boolean(db.prepare(`SELECT n.id FROM notes n
    JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
    WHERE n.id=? AND n.status='published' AND u.subject_id=?`).get(noteId, subjectId));
}

function validHttpUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function lectureSource(url, origin = '') {
  const parsed = new URL(url);
  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  const youtubeId = host === 'youtu.be'
    ? parsed.pathname.split('/').filter(Boolean)[0]
    : ['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)
      ? parsed.searchParams.get('v') || parsed.pathname.match(/\/(?:embed|shorts)\/([^/]+)/)?.[1]
      : null;
  if (youtubeId && /^[A-Za-z0-9_-]{11}$/.test(youtubeId)) {
    const params = new URLSearchParams({ playsinline: '1', enablejsapi: '1' });
    if (origin) params.set('origin', origin);
    return { kind: 'youtube', embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}?${params}` };
  }
  if (/\.(mp4|webm|ogg)$/i.test(parsed.pathname)) return { kind: 'direct', embedUrl: '' };
  return { kind: 'external', embedUrl: '' };
}

const lectureSelect = `SELECT vl.*,lp.title AS playlist_title,st.title AS topic_title,
  su.title AS unit_title,su.position AS unit_position,sp.id AS paper_id,sp.paper_title,sp.paper_code,
  s.id AS subject_id,s.name AS subject_name,se.id AS semester_id,se.name AS semester_name,
  c.id AS course_id,c.name AS course_name
  FROM video_lectures vl
  JOIN syllabus_units su ON su.id=vl.unit_id
  JOIN syllabus_papers sp ON sp.id=su.paper_id
  JOIN subjects s ON s.id=sp.subject_id
  JOIN semesters se ON se.id=s.semester_id
  JOIN academic_years y ON y.id=se.year_id
  JOIN courses c ON c.id=y.course_id
  LEFT JOIN syllabus_topics st ON st.id=vl.topic_id
  LEFT JOIN lecture_playlists lp ON lp.id=vl.playlist_id`;

function lecturePayload(row, origin = '') {
  return { ...row, source: lectureSource(row.video_url, origin) };
}

function validSession(value) {
  return typeof value === 'string' && /^\d{4}[-/]\d{2,4}$/.test(value.trim());
}

function validCoverage(value) {
  return ['pending', 'in_progress', 'covered'].includes(value);
}

function validatePaperVerification({ verificationStatus, paperTitle, academicSession, source, verificationNotes }) {
  if (verificationStatus !== 'verified') return null;
  if (!nonEmpty(paperTitle)) return 'Add the official paper title before marking it verified.';
  if (!validSession(academicSession)) return 'Add the academic session before marking this paper verified.';
  if (!source || source.source_status !== 'content_reviewed') return 'Review the source document first, then verify the paper.';
  if (!nonEmpty(verificationNotes)) return 'Add a verification note before marking this paper verified.';
  if (/pending official review/i.test(verificationNotes)) return 'Replace the pending-review note with details of the paper title, session, and source location checked.';
  return null;
}

const authRateLimitPolicies = {
  login: { maxAttempts: 10, windowMs: 15 * 60 * 1000, blockMs: 15 * 60 * 1000 },
  register: { maxAttempts: 5, windowMs: 60 * 60 * 1000, blockMs: 60 * 60 * 1000 }
};

function authRateLimitKey(req, action) {
  const clientAddress = req.ip || req.socket?.remoteAddress || 'unknown';
  return createHash('sha256').update(`${action}:${clientAddress}`).digest('hex');
}

function consumeAuthAttempt(db, req, action) {
  const policy = authRateLimitPolicies[action];
  const key = authRateLimitKey(req, action);
  const now = Date.now();
  const current = db.prepare('SELECT attempts,window_started_at,blocked_until FROM auth_rate_limits WHERE bucket_key=?').get(key);

  if (current?.blocked_until > now) {
    return Math.max(1, Math.ceil((current.blocked_until - now) / 1000));
  }

  if (!current || now - current.window_started_at >= policy.windowMs) {
    db.prepare(`INSERT INTO auth_rate_limits(bucket_key,attempts,window_started_at,blocked_until)
      VALUES(?,1,?,0) ON CONFLICT(bucket_key) DO UPDATE SET
      attempts=1,window_started_at=excluded.window_started_at,blocked_until=0`).run(key, now);
    return 0;
  }

  const attempts = current.attempts + 1;
  const blockedUntil = attempts > policy.maxAttempts ? now + policy.blockMs : 0;
  db.prepare('UPDATE auth_rate_limits SET attempts=?,blocked_until=? WHERE bucket_key=?')
    .run(attempts, blockedUntil, key);
  return blockedUntil ? Math.ceil(policy.blockMs / 1000) : 0;
}

function clearAuthAttempts(db, req, action) {
  db.prepare('DELETE FROM auth_rate_limits WHERE bucket_key=?').run(authRateLimitKey(req, action));
}

export function registerRoutes(app, db) {
  db.exec(`CREATE TABLE IF NOT EXISTS auth_rate_limits (
    bucket_key TEXT PRIMARY KEY,
    attempts INTEGER NOT NULL,
    window_started_at INTEGER NOT NULL,
    blocked_until INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS note_editorial_reviews (
    note_id INTEGER PRIMARY KEY REFERENCES notes(id) ON DELETE CASCADE,
    editorial_status TEXT NOT NULL DEFAULT 'draft' CHECK(editorial_status IN ('draft','reviewed','approved')),
    authoring_method TEXT NOT NULL DEFAULT 'unknown' CHECK(authoring_method IN ('ai_assisted','human_authored','mixed','unknown')),
    reviewer_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    reviewer_notes TEXT NOT NULL DEFAULT '',
    checklist_json TEXT NOT NULL DEFAULT '{}',
    reviewed_at TEXT,
    approved_at TEXT,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS note_editorial_history (
    id INTEGER PRIMARY KEY,
    note_id INTEGER NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
    previous_status TEXT,
    new_status TEXT NOT NULL,
    authoring_method TEXT NOT NULL,
    reviewer_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    reviewer_notes TEXT NOT NULL DEFAULT '',
    checklist_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_note_editorial_history_note ON note_editorial_history(note_id, id DESC);`);

  app.get('/api/health', (req, res) => res.json({ ok: true }));

  app.post('/api/auth/register', async (req, res, next) => {
    const retryAfter = consumeAuthAttempt(db, req, 'register');
    if (retryAfter) {
      res.set('Retry-After', String(retryAfter));
      return res.status(429).json({ error: 'Too many registration attempts. Please try again later.' });
    }
    try {
      const { name, email, password } = req.body ?? {};
      if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
        return res.status(400).json({ error: 'Name must be between 2 and 100 characters.' });
      }
      if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({ error: 'Enter a valid email address.' });
      }
      if (typeof password !== 'string' || password.length < 8 || password.length > 200) {
        return res.status(400).json({ error: 'Password must be at least 8 characters.' });
      }
      const hash = await bcrypt.hash(password, 12);
      const result = db.prepare('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)')
        .run(name.trim(), email.trim().toLowerCase(), hash);
      const user = { id: result.lastInsertRowid, name: name.trim(), email: email.trim().toLowerCase(), role: 'student' };
      req.session.regenerate((error) => {
        if (error) return next(error);
        req.session.user = user;
        return res.status(201).json({ user });
      });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'An account with that email already exists.' });
      next(error);
    }
  });

  app.post('/api/auth/login', async (req, res, next) => {
    const retryAfter = consumeAuthAttempt(db, req, 'login');
    if (retryAfter) {
      res.set('Retry-After', String(retryAfter));
      return res.status(429).json({ error: 'Too many sign-in attempts. Please try again later.' });
    }
    try {
      const { email, password } = req.body ?? {};
      if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ error: 'Email and password are required.' });
      }
      const user = db.prepare('SELECT * FROM users WHERE email=?').get(email.trim().toLowerCase());
      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ error: 'Email or password is incorrect.' });
      }
      req.session.regenerate((error) => {
        if (error) return next(error);
        req.session.user = cleanUser(user);
        clearAuthAttempts(db, req, 'login');
        return res.json({ user: req.session.user });
      });
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/auth/logout', (req, res, next) => {
    req.session.destroy((error) => {
      if (error) return next(error);
      res.clearCookie('connect.sid');
      res.json({ ok: true });
    });
  });

  app.get('/api/auth/me', (req, res) => res.json({ user: req.session.user || null }));

  app.get('/api/catalog', (req, res) => {
    const tree = db.prepare(`SELECT un.id AS university_id,un.name AS university_name,un.location,
      c.id AS course_id,c.name AS course_name,y.id AS year_id,y.name AS year_name,
      se.id AS semester_id,se.name AS semester_name,s.id AS subject_id,s.name AS subject_name,s.code
      FROM universities un LEFT JOIN courses c ON c.university_id=un.id
      LEFT JOIN academic_years y ON y.course_id=c.id LEFT JOIN semesters se ON se.year_id=y.id
      LEFT JOIN subjects s ON s.semester_id=se.id ORDER BY un.name,c.name,y.id,se.id,s.name`).all();
    const units = db.prepare(`SELECT u.id,u.subject_id,u.name,u.position,
      (SELECT COUNT(*) FROM notes n JOIN topics t ON t.id=n.topic_id WHERE t.unit_id=u.id AND n.status='published') AS note_count
      FROM units u ORDER BY u.position,u.id`).all();
    res.json({ tree, units });
  });

  app.get('/api/syllabus', requireUser, (req, res) => {
    const course = req.query.courseId
      ? db.prepare('SELECT id,name FROM courses WHERE id=?').get(Number(req.query.courseId))
      : db.prepare(`SELECT c.id,c.name FROM courses c JOIN universities u ON u.id=c.university_id
        WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR' LIMIT 1`).get();
    if (!course) return res.status(404).json({ error: 'Course not found.' });
    const semesters = db.prepare(`SELECT se.id,se.name,y.id AS year_id,y.name AS year_name FROM semesters se
      JOIN academic_years y ON y.id=se.year_id WHERE y.course_id=?
      ORDER BY CAST(substr(se.name,10) AS INTEGER),se.id`).all(course.id);
    const papers = db.prepare(`SELECT sp.*,s.name AS subject_name,s.id AS subject_id,se.id AS semester_id,
      se.name AS semester_name,sy.name AS year_name,src.document_title,src.source_url,
      src.source_page_url,src.academic_session AS source_session,src.source_status,
      src.source_notes,src.reviewed_at AS source_reviewed_at,
      (SELECT COUNT(*) FROM syllabus_units su WHERE su.paper_id=sp.id) AS unit_count,
      (SELECT COUNT(*) FROM syllabus_units su WHERE su.paper_id=sp.id AND su.coverage_status='covered') AS covered_units
      FROM syllabus_papers sp JOIN subjects s ON s.id=sp.subject_id
      JOIN semesters se ON se.id=s.semester_id JOIN academic_years sy ON sy.id=se.year_id
      LEFT JOIN syllabus_sources src ON src.id=sp.source_id
      WHERE sy.course_id=? ORDER BY CAST(substr(se.name,10) AS INTEGER),s.name,sp.id`).all(course.id);
    const unitRows = db.prepare(`SELECT su.*,
      (SELECT COUNT(*) FROM video_lectures vl WHERE vl.unit_id=su.id AND vl.status='published') AS lecture_count
      FROM syllabus_units su ORDER BY su.position,su.id`).all();
    const topicRows = db.prepare('SELECT * FROM syllabus_topics ORDER BY position,id').all();
    const resourceRows = db.prepare('SELECT * FROM syllabus_resources ORDER BY id').all();
    const topicsByUnit = new Map();
    for (const topic of topicRows) {
      topic.resources = resourceRows.filter((resource) => resource.topic_id === topic.id);
      if (!topicsByUnit.has(topic.unit_id)) topicsByUnit.set(topic.unit_id, []);
      topicsByUnit.get(topic.unit_id).push(topic);
    }
    const unitsByPaper = new Map();
    for (const unit of unitRows) {
      unit.topics = topicsByUnit.get(unit.id) || [];
      unit.resources = resourceRows.filter((resource) => resource.unit_id === unit.id);
      if (!unitsByPaper.has(unit.paper_id)) unitsByPaper.set(unit.paper_id, []);
      unitsByPaper.get(unit.paper_id).push(unit);
    }
    const papersBySemester = new Map();
    for (const paper of papers) {
      paper.units = unitsByPaper.get(paper.id) || [];
      paper.resources = resourceRows.filter((resource) => resource.paper_id === paper.id);
      if (!papersBySemester.has(paper.semester_id)) papersBySemester.set(paper.semester_id, []);
      papersBySemester.get(paper.semester_id).push(paper);
    }
    res.json({
      course,
      semesters: semesters.map((semester) => ({ ...semester, papers: papersBySemester.get(semester.id) || [] }))
    });
  });

  app.get('/api/syllabus/units/:unitId/lectures', requireUser, (req, res) => {
    const unitId = Number(req.params.unitId);
    const unit = db.prepare(`SELECT su.*,sp.paper_title,sp.paper_code,sp.paper_type,
      sp.verification_status,sp.source_locator AS paper_source_locator,s.id AS subject_id,s.name AS subject_name,
      se.id AS semester_id,se.name AS semester_name,c.name AS course_name
      FROM syllabus_units su JOIN syllabus_papers sp ON sp.id=su.paper_id
      JOIN subjects s ON s.id=sp.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id JOIN courses c ON c.id=y.course_id
      WHERE su.id=?`).get(unitId);
    if (!unit) return res.status(404).json({ error: 'Syllabus unit not found.' });
    const topics = db.prepare('SELECT * FROM syllabus_topics WHERE unit_id=? ORDER BY position,id').all(unitId);
    const resources = db.prepare(`SELECT * FROM syllabus_resources
      WHERE paper_id=? OR unit_id=? OR topic_id IN (SELECT id FROM syllabus_topics WHERE unit_id=?)
      ORDER BY id`).all(unit.paper_id, unitId, unitId);
    const videos = db.prepare(`${lectureSelect.replace('SELECT vl.*', 'SELECT vl.*,pr.last_position_seconds,pr.completed,bm.video_id AS bookmarked_video_id')}
      LEFT JOIN lecture_progress pr ON pr.video_id=vl.id AND pr.user_id=?
      LEFT JOIN lecture_bookmarks bm ON bm.video_id=vl.id AND bm.user_id=?
      WHERE vl.unit_id=? AND vl.status='published'
      ORDER BY vl.position,vl.id`).all(req.session.user.id, req.session.user.id, unitId)
      .map((row) => lecturePayload({
        ...row,
        last_position_seconds: row.last_position_seconds ?? 0,
        completed: Boolean(row.completed),
        bookmarked: Boolean(row.bookmarked_video_id)
      }, req.protocol + '://' + req.get('host')));
    const playlists = db.prepare('SELECT id,title FROM lecture_playlists WHERE unit_id=? ORDER BY id').all(unitId);
    res.json({
      unit: { ...unit, topics },
      videos,
      playlists,
      resources,
      progress: {
        total: videos.length,
        completed: videos.filter((video) => video.completed).length,
        percent: videos.length ? Math.round(videos.filter((video) => video.completed).length / videos.length * 100) : 0
      }
    });
  });

  app.get('/api/lectures/continue', requireUser, (req, res) => {
    const row = db.prepare(`${lectureSelect.replace('SELECT vl.*', 'SELECT vl.*,pr.last_position_seconds,pr.completed')}
      JOIN lecture_progress pr ON pr.video_id=vl.id
      WHERE pr.user_id=? AND pr.completed=0 AND pr.last_position_seconds>0 AND vl.status='published'
      ORDER BY pr.updated_at DESC LIMIT 1`).get(req.session.user.id);
    res.json({ lecture: row ? lecturePayload({ ...row, last_position_seconds: row.last_position_seconds, completed: false }) : null });
  });

  app.get('/api/lectures/library', requireUser, (req, res) => {
    const filters = [
      ['courseId', 'c.id'], ['yearId', 'y.id'], ['semesterId', 'se.id'], ['subjectId', 's.id'],
      ['paperId', 'sp.id'], ['unitId', 'su.id'], ['topicId', 'st.id']
    ];
    const conditions = ["vl.status='published'"];
    const values = [req.session.user.id, req.session.user.id];
    for (const [key, column] of filters) {
      if (req.query[key] === undefined || req.query[key] === '') continue;
      if (!positiveId(req.query[key])) return res.status(400).json({ error: `Invalid ${key} filter.` });
      conditions.push(`${column}=?`);
      values.push(Number(req.query[key]));
    }

    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    if (search.length > 200) return res.status(400).json({ error: 'Search must be 200 characters or fewer.' });
    if (search) {
      const pattern = `%${search}%`;
      conditions.push(`(vl.title LIKE ? COLLATE NOCASE OR vl.description LIKE ? COLLATE NOCASE
        OR st.title LIKE ? COLLATE NOCASE OR su.title LIKE ? COLLATE NOCASE
        OR s.name LIKE ? COLLATE NOCASE OR sp.paper_title LIKE ? COLLATE NOCASE)`);
      values.push(pattern, pattern, pattern, pattern, pattern, pattern);
    }

    const view = req.query.view || 'all';
    const views = {
      all: '',
      recent: '',
      continue: 'AND pr.last_position_seconds>0 AND pr.completed=0',
      completed: 'AND pr.completed=1',
      bookmarked: 'AND bm.video_id IS NOT NULL'
    };
    if (!Object.hasOwn(views, view)) return res.status(400).json({ error: 'Invalid lecture library view.' });
    const orderBy = view === 'recent'
      ? 'vl.created_at DESC,vl.id DESC'
      : view === 'continue'
        ? 'pr.updated_at DESC,vl.id DESC'
        : view === 'bookmarked'
          ? 'bm.created_at DESC,vl.id DESC'
          : 'se.id,s.name,sp.id,su.position,su.id,vl.position,vl.id';
    const rows = db.prepare(`${lectureSelect.replace('SELECT vl.*', 'SELECT vl.*,pr.last_position_seconds,pr.completed,bm.video_id AS bookmarked_video_id')}
      LEFT JOIN lecture_progress pr ON pr.video_id=vl.id AND pr.user_id=?
      LEFT JOIN lecture_bookmarks bm ON bm.video_id=vl.id AND bm.user_id=?
      WHERE ${conditions.join(' AND ')} ${views[view]}
      ORDER BY ${orderBy}`).all(...values)
      .map((row) => lecturePayload({
        ...row,
        last_position_seconds: row.last_position_seconds ?? 0,
        completed: Boolean(row.completed),
        bookmarked: Boolean(row.bookmarked_video_id)
      }, req.protocol + '://' + req.get('host')));
    res.json({ lectures: rows });
  });

  app.get('/api/lectures/progress', requireUser, (req, res) => {
    const subjects = db.prepare(`SELECT s.id AS subject_id,s.name AS subject_name,se.name AS semester_name,
      COUNT(vl.id) AS total,
      SUM(CASE WHEN pr.completed=1 THEN 1 ELSE 0 END) AS completed
      FROM video_lectures vl JOIN syllabus_units su ON su.id=vl.unit_id
      JOIN syllabus_papers sp ON sp.id=su.paper_id JOIN subjects s ON s.id=sp.subject_id
      JOIN semesters se ON se.id=s.semester_id
      LEFT JOIN lecture_progress pr ON pr.video_id=vl.id AND pr.user_id=?
      WHERE vl.status='published' GROUP BY s.id ORDER BY se.id,s.name`).all(req.session.user.id);
    res.json({ subjects: subjects.map((item) => ({ ...item, completed: item.completed || 0,
      percent: item.total ? Math.round((item.completed || 0) / item.total * 100) : 0 })) });
  });

  app.put('/api/lectures/:id/progress', requireUser, (req, res) => {
    const videoId = Number(req.params.id);
    const video = db.prepare("SELECT id,duration_seconds FROM video_lectures WHERE id=? AND status='published'").get(videoId);
    if (!video) return res.status(404).json({ error: 'Published lecture not found.' });
    const position = req.body?.lastPositionSeconds;
    const completed = req.body?.completed;
    if (position !== undefined && (!Number.isInteger(position) || position < 0 || position > 2147483647) ||
      (completed !== undefined && typeof completed !== 'boolean') ||
      (position === undefined && completed === undefined)) {
      return res.status(400).json({ error: 'Provide a valid playback position or completion status.' });
    }
    const current = db.prepare('SELECT last_position_seconds,completed FROM lecture_progress WHERE user_id=? AND video_id=?')
      .get(req.session.user.id, videoId);
    const nextPosition = position ?? current?.last_position_seconds ?? 0;
    const nextCompleted = completed === undefined ? current?.completed ?? 0 : Number(completed);
    db.prepare(`INSERT INTO lecture_progress(user_id,video_id,last_position_seconds,completed) VALUES(?,?,?,?)
      ON CONFLICT(user_id,video_id) DO UPDATE SET last_position_seconds=excluded.last_position_seconds,
      completed=excluded.completed,updated_at=CURRENT_TIMESTAMP`)
      .run(req.session.user.id, videoId, nextPosition, nextCompleted);
    res.json({ lastPositionSeconds: nextPosition, completed: Boolean(nextCompleted) });
  });

  app.put('/api/lecture-bookmarks/:id', requireUser, (req, res) => {
    const videoId = Number(req.params.id);
    if (!db.prepare("SELECT id FROM video_lectures WHERE id=? AND status='published'").get(videoId)) {
      return res.status(404).json({ error: 'Published lecture not found.' });
    }
    db.prepare('INSERT OR IGNORE INTO lecture_bookmarks(user_id,video_id) VALUES(?,?)').run(req.session.user.id, videoId);
    res.json({ bookmarked: true });
  });

  app.delete('/api/lecture-bookmarks/:id', requireUser, (req, res) => {
    db.prepare('DELETE FROM lecture_bookmarks WHERE user_id=? AND video_id=?').run(req.session.user.id, Number(req.params.id));
    res.json({ bookmarked: false });
  });

  app.get('/api/lecture-bookmarks', requireUser, (req, res) => {
    const lectures = db.prepare(`${lectureSelect}
      JOIN lecture_bookmarks bm ON bm.video_id=vl.id
      WHERE bm.user_id=? AND vl.status='published' ORDER BY bm.created_at DESC`).all(req.session.user.id)
      .map((row) => lecturePayload(row));
    res.json({ lectures });
  });

  app.get('/api/admin/lectures', requireAdmin, (req, res) => {
    const filters = [
      ['semesterId', 'se.id'], ['subjectId', 's.id'], ['unitId', 'su.id'], ['topicId', 'st.id']
    ];
    const conditions = [];
    const values = [];
    for (const [key, column] of filters) {
      if (req.query[key] === undefined || req.query[key] === '') continue;
      if (!positiveId(req.query[key])) return res.status(400).json({ error: `Invalid ${key} filter.` });
      conditions.push(`${column}=?`);
      values.push(Number(req.query[key]));
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const units = db.prepare(`SELECT su.id AS unit_id,su.title AS unit_title,su.position AS unit_position,
      sp.id AS paper_id,sp.paper_title,sp.paper_code,s.id AS subject_id,s.name AS subject_name,
      se.id AS semester_id,se.name AS semester_name,c.id AS course_id,c.name AS course_name
      FROM syllabus_units su JOIN syllabus_papers sp ON sp.id=su.paper_id
      JOIN subjects s ON s.id=sp.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id JOIN courses c ON c.id=y.course_id ORDER BY se.id,s.name,sp.id,su.position,su.id`).all();
    const topics = db.prepare(`SELECT st.id,st.unit_id,st.title,st.position FROM syllabus_topics st
      JOIN syllabus_units su ON su.id=st.unit_id JOIN syllabus_papers sp ON sp.id=su.paper_id
      JOIN subjects s ON s.id=sp.subject_id JOIN semesters se ON se.id=s.semester_id ORDER BY st.position,st.id`).all();
    const lectureRows = db.prepare(`${lectureSelect}
      ${where} ORDER BY se.id,s.name,su.position,su.id,vl.position,vl.id`).all(...values);
    const coverage = db.prepare(`SELECT su.id AS unit_id,su.title AS unit_title,su.position AS unit_position,
      sp.id AS paper_id,sp.paper_title,sp.paper_code,s.id AS subject_id,s.name AS subject_name,
      se.id AS semester_id,se.name AS semester_name,c.name AS course_name,
      COUNT(DISTINCT CASE WHEN vl.status='published' THEN vl.id END) AS published_count,
      COUNT(DISTINCT CASE WHEN st.id IS NOT NULL AND NOT EXISTS (
        SELECT 1 FROM video_lectures v2 WHERE v2.topic_id=st.id AND v2.status='published'
      ) THEN st.id END) AS missing_topics,
      COUNT(DISTINCT st.id) AS topic_count
      FROM syllabus_units su JOIN syllabus_papers sp ON sp.id=su.paper_id
      JOIN subjects s ON s.id=sp.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id JOIN courses c ON c.id=y.course_id
      LEFT JOIN syllabus_topics st ON st.unit_id=su.id
      LEFT JOIN video_lectures vl ON vl.unit_id=su.id
      ${where} GROUP BY su.id ORDER BY se.id,s.name,su.position,su.id`).all(...values);
    const playlistRows = db.prepare(`SELECT lp.* FROM lecture_playlists lp
      JOIN syllabus_units su ON su.id=lp.unit_id JOIN syllabus_papers sp ON sp.id=su.paper_id
      JOIN subjects s ON s.id=sp.subject_id JOIN semesters se ON se.id=s.semester_id
      LEFT JOIN syllabus_topics st ON st.unit_id=su.id ${where}
      ORDER BY lp.id`).all(...values);
    const summary = {
      total: db.prepare('SELECT COUNT(*) AS count FROM video_lectures').get().count,
      published: db.prepare("SELECT COUNT(*) AS count FROM video_lectures WHERE status='published'").get().count,
      draft: db.prepare("SELECT COUNT(*) AS count FROM video_lectures WHERE status='draft'").get().count,
      subjects: db.prepare(`SELECT s.name AS subject_name,
        COUNT(DISTINCT vl.id) AS total,
        COUNT(DISTINCT CASE WHEN vl.status='published' THEN vl.id END) AS published
        FROM courses c JOIN academic_years y ON y.course_id=c.id
        JOIN semesters se ON se.year_id=y.id JOIN subjects s ON s.semester_id=se.id
        LEFT JOIN syllabus_papers sp ON sp.subject_id=s.id
        LEFT JOIN syllabus_units su ON su.paper_id=sp.id
        LEFT JOIN video_lectures vl ON vl.unit_id=su.id
        WHERE c.name='B.Sc.' GROUP BY s.name ORDER BY s.name`).all(),
      semesters: db.prepare(`SELECT se.id AS semester_id,se.name AS semester_name,
        COUNT(DISTINCT vl.id) AS total,
        COUNT(DISTINCT CASE WHEN vl.status='published' THEN vl.id END) AS published
        FROM courses c JOIN academic_years y ON y.course_id=c.id
        JOIN semesters se ON se.year_id=y.id
        LEFT JOIN subjects s ON s.semester_id=se.id
        LEFT JOIN syllabus_papers sp ON sp.subject_id=s.id
        LEFT JOIN syllabus_units su ON su.paper_id=sp.id
        LEFT JOIN video_lectures vl ON vl.unit_id=su.id
        WHERE c.name='B.Sc.' GROUP BY se.id ORDER BY se.id`).all()
    };
    const recent = db.prepare(`${lectureSelect} ORDER BY vl.created_at DESC,vl.id DESC LIMIT 8`).all()
      .map((row) => lecturePayload(row));
    const unitOptions = units.filter((unit) =>
      (!req.query.semesterId || unit.semester_id === Number(req.query.semesterId)) &&
      (!req.query.subjectId || unit.subject_id === Number(req.query.subjectId)) &&
      (!req.query.unitId || unit.unit_id === Number(req.query.unitId))
    ).map((unit) => ({ ...unit, topics: topics.filter((topic) => topic.unit_id === unit.unit_id) }));
    const filterOptions = {
      semesters: [...new Map(units.map((unit) => [unit.semester_id, { id: unit.semester_id, name: unit.semester_name }])).values()],
      subjects: [...new Map(units.map((unit) => [unit.subject_id, {
        id: unit.subject_id, name: unit.subject_name, semester_id: unit.semester_id
      }])).values()]
    };
    res.json({
      lectures: lectureRows.map((row) => lecturePayload(row)),
      units: unitOptions,
      filterOptions,
      playlists: playlistRows,
      summary,
      recent,
      coverage: coverage.filter((unit) =>
        (!req.query.semesterId || unit.semester_id === Number(req.query.semesterId)) &&
        (!req.query.subjectId || unit.subject_id === Number(req.query.subjectId)) &&
        (!req.query.unitId || unit.unit_id === Number(req.query.unitId))
      ).map((unit) => ({ ...unit, hasCoverage: unit.published_count > 0 && unit.missing_topics === 0 }))
    });
  });

  app.post('/api/admin/lecture-playlists', requireAdmin, (req, res) => {
    const { unitId, title } = req.body ?? {};
    if (!positiveId(unitId) || !nonEmpty(title) || title.trim().length > 160) {
      return res.status(400).json({ error: 'Choose a unit and provide a playlist title under 160 characters.' });
    }
    if (!db.prepare('SELECT id FROM syllabus_units WHERE id=?').get(Number(unitId))) return res.status(404).json({ error: 'Syllabus unit not found.' });
    const result = db.prepare('INSERT INTO lecture_playlists(unit_id,title) VALUES(?,?)').run(Number(unitId), title.trim());
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.put('/api/admin/lecture-playlists/:id', requireAdmin, (req, res) => {
    const { title } = req.body ?? {};
    if (!nonEmpty(title) || title.trim().length > 160) return res.status(400).json({ error: 'Provide a playlist title under 160 characters.' });
    const result = db.prepare('UPDATE lecture_playlists SET title=? WHERE id=?').run(title.trim(), Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Lecture playlist not found.' });
    res.json({ ok: true });
  });

  app.delete('/api/admin/lecture-playlists/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM lecture_playlists WHERE id=?').run(Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Lecture playlist not found.' });
    res.json({ ok: true });
  });

  app.post('/api/admin/lectures', requireAdmin, (req, res) => {
    const { unitId, topicId = null, playlistId = null, title, description = '', instructorName = '', videoUrl,
      durationSeconds = null, language = 'en', position = 0, thumbnailUrl = '', status = 'draft' } = req.body ?? {};
    if (!positiveId(unitId) || !nonEmpty(title) || title.trim().length > 200 ||
      typeof description !== 'string' || description.length > 5000 ||
      typeof instructorName !== 'string' || instructorName.length > 160 ||
      !nonEmpty(videoUrl) || videoUrl.length > 2000 || !validHttpUrl(videoUrl) ||
      (thumbnailUrl && (!validHttpUrl(thumbnailUrl) || thumbnailUrl.length > 2000)) ||
      (durationSeconds !== null && durationSeconds !== '' && (!Number.isInteger(Number(durationSeconds)) || Number(durationSeconds) < 0 || Number(durationSeconds) > 2147483647)) ||
      !['en', 'hi', 'both', 'other'].includes(language) || !Number.isInteger(Number(position)) || Number(position) < 0 || Number(position) > 2147483647 ||
      !['draft', 'published'].includes(status) ||
      (topicId !== null && topicId !== '' && !positiveId(topicId)) ||
      (playlistId !== null && playlistId !== '' && !positiveId(playlistId))) {
      return res.status(400).json({ error: 'Invalid lecture fields. Check title, URL, language, sequence, and publication status.' });
    }
    if (!db.prepare('SELECT id FROM syllabus_units WHERE id=?').get(Number(unitId))) return res.status(404).json({ error: 'Syllabus unit not found.' });
    if (topicId && !db.prepare('SELECT id FROM syllabus_topics WHERE id=? AND unit_id=?').get(Number(topicId), Number(unitId))) {
      return res.status(400).json({ error: 'The selected topic does not belong to this unit.' });
    }
    if (playlistId && !db.prepare('SELECT id FROM lecture_playlists WHERE id=? AND unit_id=?').get(Number(playlistId), Number(unitId))) {
      return res.status(400).json({ error: 'The selected playlist does not belong to this unit.' });
    }
    const result = db.prepare(`INSERT INTO video_lectures(unit_id,topic_id,playlist_id,title,description,instructor_name,video_url,
      duration_seconds,language,position,thumbnail_url,status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`)
      .run(Number(unitId), topicId ? Number(topicId) : null, playlistId ? Number(playlistId) : null,
        title.trim(), description.trim(), instructorName.trim(), videoUrl.trim(),
        durationSeconds === null || durationSeconds === '' ? null : Number(durationSeconds), language, Number(position),
        String(thumbnailUrl).trim(), status);
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.put('/api/admin/lectures/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const current = db.prepare('SELECT * FROM video_lectures WHERE id=?').get(id);
    if (!current) return res.status(404).json({ error: 'Video lecture not found.' });
    const unitId = req.body?.unitId ?? current.unit_id;
    const topicId = req.body?.topicId === undefined ? current.topic_id : req.body.topicId;
    const playlistId = req.body?.playlistId === undefined ? current.playlist_id : req.body.playlistId;
    const title = req.body?.title ?? current.title;
    const description = req.body?.description ?? current.description;
    const instructorName = req.body?.instructorName ?? current.instructor_name;
    const videoUrl = req.body?.videoUrl ?? current.video_url;
    const durationSeconds = req.body?.durationSeconds === undefined ? current.duration_seconds : req.body.durationSeconds;
    const language = req.body?.language ?? current.language;
    const position = req.body?.position ?? current.position;
    const thumbnailUrl = req.body?.thumbnailUrl ?? current.thumbnail_url;
    const status = req.body?.status ?? current.status;
    if (!positiveId(unitId) || !nonEmpty(title) || title.trim().length > 200 ||
      typeof description !== 'string' || description.length > 5000 ||
      typeof instructorName !== 'string' || instructorName.length > 160 ||
      !nonEmpty(videoUrl) || videoUrl.length > 2000 || !validHttpUrl(videoUrl) ||
      (thumbnailUrl && (!validHttpUrl(thumbnailUrl) || thumbnailUrl.length > 2000)) ||
      (durationSeconds !== null && durationSeconds !== '' && (!Number.isInteger(Number(durationSeconds)) || Number(durationSeconds) < 0 || Number(durationSeconds) > 2147483647)) ||
      !['en', 'hi', 'both', 'other'].includes(language) || !Number.isInteger(Number(position)) || Number(position) < 0 || Number(position) > 2147483647 ||
      !['draft', 'published'].includes(status) ||
      (topicId !== null && topicId !== '' && !positiveId(topicId)) ||
      (playlistId !== null && playlistId !== '' && !positiveId(playlistId))) {
      return res.status(400).json({ error: 'Invalid lecture fields. Check title, URL, language, sequence, and publication status.' });
    }
    if (!db.prepare('SELECT id FROM syllabus_units WHERE id=?').get(Number(unitId))) return res.status(404).json({ error: 'Syllabus unit not found.' });
    if (topicId && !db.prepare('SELECT id FROM syllabus_topics WHERE id=? AND unit_id=?').get(Number(topicId), Number(unitId))) {
      return res.status(400).json({ error: 'The selected topic does not belong to this unit.' });
    }
    if (playlistId && !db.prepare('SELECT id FROM lecture_playlists WHERE id=? AND unit_id=?').get(Number(playlistId), Number(unitId))) {
      return res.status(400).json({ error: 'The selected playlist does not belong to this unit.' });
    }
    db.prepare(`UPDATE video_lectures SET unit_id=?,topic_id=?,playlist_id=?,title=?,description=?,instructor_name=?,video_url=?,
      duration_seconds=?,language=?,position=?,thumbnail_url=?,status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
      .run(Number(unitId), topicId ? Number(topicId) : null, playlistId ? Number(playlistId) : null,
        title.trim(), description.trim(), instructorName.trim(), videoUrl.trim(), durationSeconds === null || durationSeconds === '' ? null : Number(durationSeconds),
        language, Number(position), String(thumbnailUrl).trim(), status, id);
    res.json({ ok: true });
  });

  app.delete('/api/admin/lectures/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM video_lectures WHERE id=?').run(Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Video lecture not found.' });
    res.json({ ok: true });
  });

  app.get('/api/admin/syllabus', requireAdmin, (req, res) => {
    const sources = db.prepare(`SELECT src.*,u.name AS verified_by_name FROM syllabus_sources src
      LEFT JOIN users u ON u.id=src.reviewed_by ORDER BY src.id`).all();
    const subjects = db.prepare(`SELECT s.id,s.name AS subject_name,s.semester_id,se.name AS semester_name,
      y.name AS year_name,c.id AS course_id,c.name AS course_name FROM subjects s
      JOIN semesters se ON se.id=s.semester_id JOIN academic_years y ON y.id=se.year_id
      JOIN courses c ON c.id=y.course_id WHERE c.name='B.Sc.' ORDER BY CAST(substr(se.name,10) AS INTEGER),s.name`).all();
    const syllabus = db.prepare(`SELECT sp.*,s.name AS subject_name,se.name AS semester_name,se.id AS semester_id,
      y.name AS year_name,src.document_title,src.source_url,src.academic_session AS source_session,src.source_status,
      (SELECT COUNT(*) FROM syllabus_units su WHERE su.paper_id=sp.id) AS unit_count,
      (SELECT COUNT(*) FROM syllabus_units su WHERE su.paper_id=sp.id AND su.coverage_status='covered') AS covered_units
      FROM syllabus_papers sp JOIN subjects s ON s.id=sp.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id LEFT JOIN syllabus_sources src ON src.id=sp.source_id
      WHERE y.course_id=(SELECT id FROM courses WHERE name='B.Sc.' ORDER BY id LIMIT 1)
      ORDER BY CAST(substr(se.name,10) AS INTEGER),s.name,sp.id`).all();
    const units = db.prepare('SELECT * FROM syllabus_units ORDER BY position,id').all();
    const topics = db.prepare('SELECT * FROM syllabus_topics ORDER BY position,id').all();
    const resourcesForSyllabus = db.prepare('SELECT * FROM syllabus_resources ORDER BY id').all();
    const topicsByUnit = new Map();
    for (const topic of topics) {
      topic.resources = resourcesForSyllabus.filter((resource) => resource.topic_id === topic.id);
      if (!topicsByUnit.has(topic.unit_id)) topicsByUnit.set(topic.unit_id, []);
      topicsByUnit.get(topic.unit_id).push(topic);
    }
    const unitsByPaper = new Map();
    for (const unit of units) {
      unit.topics = topicsByUnit.get(unit.id) || [];
      unit.resources = resourcesForSyllabus.filter((resource) => resource.unit_id === unit.id);
      if (!unitsByPaper.has(unit.paper_id)) unitsByPaper.set(unit.paper_id, []);
      unitsByPaper.get(unit.paper_id).push(unit);
    }
    for (const paper of syllabus) {
      paper.units = unitsByPaper.get(paper.id) || [];
      paper.resources = resourcesForSyllabus.filter((resource) => resource.paper_id === paper.id);
    }
    res.json({ sources, subjects, papers: syllabus });
  });

  app.post('/api/admin/syllabus/sources', requireAdmin, (req, res) => {
    const { documentTitle, sourceUrl, sourcePageUrl, academicSession, sourceNotes = '' } = req.body ?? {};
    if (!nonEmpty(documentTitle) || !validHttpUrl(sourceUrl) || !validHttpUrl(sourcePageUrl) || !validSession(academicSession)) {
      return res.status(400).json({ error: 'Provide a document title, official source URL, source index URL, and academic session.' });
    }
    try {
      const university = db.prepare('SELECT id FROM universities WHERE name=?').get('MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR');
      const result = db.prepare(`INSERT INTO syllabus_sources(university_id,document_title,source_url,source_page_url,academic_session,source_notes)
        VALUES(?,?,?,?,?,?)`).run(university.id, documentTitle.trim(), sourceUrl.trim(), sourcePageUrl.trim(), academicSession.trim(), String(sourceNotes));
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (error) {
      if (error.code === 'ERR_SQLITE_ERROR' || error.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'That source URL is already registered.' });
      throw error;
    }
  });

  app.put('/api/admin/syllabus/sources/:id', requireAdmin, (req, res) => {
    const sourceId = Number(req.params.id);
    const current = db.prepare('SELECT * FROM syllabus_sources WHERE id=?').get(sourceId);
    if (!current) return res.status(404).json({ error: 'Syllabus source not found.' });
    const documentTitle = req.body?.documentTitle ?? current.document_title;
    const sourceUrl = req.body?.sourceUrl ?? current.source_url;
    const sourcePageUrl = req.body?.sourcePageUrl ?? current.source_page_url;
    const academicSession = req.body?.academicSession ?? current.academic_session;
    const sourceNotes = req.body?.sourceNotes ?? current.source_notes;
    const sourceStatus = req.body?.sourceStatus ?? current.source_status;
    if (!nonEmpty(documentTitle) || !validHttpUrl(sourceUrl) || !validHttpUrl(sourcePageUrl) ||
      !validSession(academicSession) || !['official_listed', 'content_reviewed', 'superseded'].includes(sourceStatus)) {
      return res.status(400).json({ error: 'Invalid source metadata or review status.' });
    }
    if (sourceStatus === 'content_reviewed' && !nonEmpty(sourceNotes)) {
      return res.status(400).json({ error: 'Add a review note before marking the document contents reviewed.' });
    }
    if (sourceStatus === 'content_reviewed' && sourceNotes.trim() === current.source_notes.trim()) {
      return res.status(400).json({ error: 'Replace the pending-review note with a substantive summary of the document pages and sections checked.' });
    }
    const reviewed = sourceStatus === 'content_reviewed';
    try {
      db.prepare(`UPDATE syllabus_sources SET document_title=?,source_url=?,source_page_url=?,academic_session=?,source_notes=?,
        source_status=?,reviewed_by=?,reviewed_at=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(
        documentTitle.trim(), sourceUrl.trim(), sourcePageUrl.trim(), academicSession.trim(), String(sourceNotes),
        sourceStatus, reviewed ? req.session.user.id : null, reviewed ? new Date().toISOString() : null, sourceId
      );
      res.json({ ok: true });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'That source URL is already registered.' });
      throw error;
    }
  });

  app.post('/api/admin/syllabus/papers', requireAdmin, (req, res) => {
    const { subjectId, sourceId = null, academicSession = '', paperTitle = '', paperCode = '', paperType = 'unclassified',
      verificationStatus = 'pending', sourceLocator = '', verificationNotes = '' } = req.body ?? {};
    if (!positiveId(subjectId) || (sourceId !== null && sourceId !== '' && !positiveId(sourceId)) ||
      !['theory', 'practical', 'project', 'unclassified'].includes(paperType) ||
      !['pending', 'provisional', 'verified'].includes(verificationStatus) ||
      (academicSession && !validSession(academicSession))) {
      return res.status(400).json({ error: 'Invalid syllabus paper fields.' });
    }
    const subject = db.prepare('SELECT id FROM subjects WHERE id=?').get(Number(subjectId));
    if (!subject) return res.status(404).json({ error: 'Subject not found.' });
    const source = sourceId ? db.prepare('SELECT * FROM syllabus_sources WHERE id=?').get(Number(sourceId)) : null;
    if (sourceId && !source) return res.status(404).json({ error: 'Syllabus source not found.' });
    const validation = validatePaperVerification({ verificationStatus, paperTitle, academicSession, source, verificationNotes });
    if (validation) return res.status(400).json({ error: validation });
    const result = db.prepare(`INSERT INTO syllabus_papers(subject_id,source_id,academic_session,paper_title,paper_code,paper_type,
      verification_status,source_locator,verification_notes,verified_by,verified_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?)`).run(Number(subjectId), source?.id ?? null, String(academicSession).trim(),
      optionalText(paperTitle), optionalText(paperCode), paperType, verificationStatus, String(sourceLocator).trim(),
      String(verificationNotes).trim(), verificationStatus === 'verified' ? req.session.user.id : null,
      verificationStatus === 'verified' ? new Date().toISOString() : null);
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.put('/api/admin/syllabus/papers/:id', requireAdmin, (req, res) => {
    const paperId = Number(req.params.id);
    const current = db.prepare('SELECT * FROM syllabus_papers WHERE id=?').get(paperId);
    if (!current) return res.status(404).json({ error: 'Syllabus paper not found.' });
    const subjectId = req.body?.subjectId ?? current.subject_id;
    const sourceId = req.body?.sourceId === undefined ? current.source_id : req.body.sourceId;
    const academicSession = req.body?.academicSession ?? current.academic_session;
    const paperTitle = req.body?.paperTitle ?? current.paper_title ?? '';
    const paperCode = req.body?.paperCode ?? current.paper_code ?? '';
    const paperType = req.body?.paperType ?? current.paper_type;
    const verificationStatus = req.body?.verificationStatus ?? current.verification_status;
    const sourceLocator = req.body?.sourceLocator ?? current.source_locator;
    const verificationNotes = req.body?.verificationNotes ?? current.verification_notes;
    if (!positiveId(subjectId) || (sourceId !== null && sourceId !== '' && !positiveId(sourceId)) ||
      !['theory', 'practical', 'project', 'unclassified'].includes(paperType) ||
      !['pending', 'provisional', 'verified'].includes(verificationStatus) ||
      (academicSession && !validSession(academicSession))) {
      return res.status(400).json({ error: 'Invalid syllabus paper fields.' });
    }
    const subject = db.prepare('SELECT id FROM subjects WHERE id=?').get(Number(subjectId));
    if (!subject) return res.status(404).json({ error: 'Subject not found.' });
    const source = sourceId ? db.prepare('SELECT * FROM syllabus_sources WHERE id=?').get(Number(sourceId)) : null;
    if (sourceId && !source) return res.status(404).json({ error: 'Syllabus source not found.' });
    const validation = validatePaperVerification({ verificationStatus, paperTitle, academicSession, source, verificationNotes });
    if (validation) return res.status(400).json({ error: validation });
    db.prepare(`UPDATE syllabus_papers SET subject_id=?,source_id=?,academic_session=?,paper_title=?,paper_code=?,paper_type=?,
      verification_status=?,source_locator=?,verification_notes=?,verified_by=?,verified_at=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
      .run(Number(subjectId), source?.id ?? null, String(academicSession).trim(), optionalText(paperTitle), optionalText(paperCode),
        paperType, verificationStatus, String(sourceLocator).trim(), String(verificationNotes).trim(),
        verificationStatus === 'verified' ? req.session.user.id : null,
        verificationStatus === 'verified' ? new Date().toISOString() : null, paperId);
    res.json({ ok: true });
  });

  app.delete('/api/admin/syllabus/papers/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM syllabus_papers WHERE id=?').run(Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Syllabus paper not found.' });
    res.json({ ok: true });
  });

  app.post('/api/admin/syllabus/units', requireAdmin, (req, res) => {
    const { paperId, title, position = 0, coverageStatus = 'pending', sourceLocator = '' } = req.body ?? {};
    if (!positiveId(paperId) || !nonEmpty(title) || !validCoverage(coverageStatus) || !Number.isInteger(Number(position))) {
      return res.status(400).json({ error: 'Provide a paper, unit title, position, and valid coverage status.' });
    }
    if (!db.prepare('SELECT id FROM syllabus_papers WHERE id=?').get(Number(paperId))) return res.status(404).json({ error: 'Syllabus paper not found.' });
    const result = db.prepare('INSERT INTO syllabus_units(paper_id,title,position,coverage_status,source_locator) VALUES(?,?,?,?,?)')
      .run(Number(paperId), title.trim(), Number(position), coverageStatus, String(sourceLocator).trim());
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.put('/api/admin/syllabus/units/:id', requireAdmin, (req, res) => {
    const unitId = Number(req.params.id);
    const current = db.prepare('SELECT * FROM syllabus_units WHERE id=?').get(unitId);
    if (!current) return res.status(404).json({ error: 'Syllabus unit not found.' });
    const title = req.body?.title ?? current.title;
    const position = req.body?.position ?? current.position;
    const coverageStatus = req.body?.coverageStatus ?? current.coverage_status;
    const sourceLocator = req.body?.sourceLocator ?? current.source_locator;
    if (!nonEmpty(title) || !Number.isInteger(Number(position)) || !validCoverage(coverageStatus)) return res.status(400).json({ error: 'Invalid unit fields.' });
    db.prepare(`UPDATE syllabus_units SET title=?,position=?,coverage_status=?,source_locator=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
      .run(title.trim(), Number(position), coverageStatus, String(sourceLocator).trim(), unitId);
    res.json({ ok: true });
  });

  app.delete('/api/admin/syllabus/units/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM syllabus_units WHERE id=?').run(Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Syllabus unit not found.' });
    res.json({ ok: true });
  });

  app.post('/api/admin/syllabus/topics', requireAdmin, (req, res) => {
    const { unitId, title, position = 0, coverageStatus = 'pending', sourceLocator = '' } = req.body ?? {};
    if (!positiveId(unitId) || !nonEmpty(title) || !validCoverage(coverageStatus) || !Number.isInteger(Number(position))) {
      return res.status(400).json({ error: 'Provide a unit, topic title, position, and valid coverage status.' });
    }
    if (!db.prepare('SELECT id FROM syllabus_units WHERE id=?').get(Number(unitId))) return res.status(404).json({ error: 'Syllabus unit not found.' });
    const result = db.prepare('INSERT INTO syllabus_topics(unit_id,title,position,coverage_status,source_locator) VALUES(?,?,?,?,?)')
      .run(Number(unitId), title.trim(), Number(position), coverageStatus, String(sourceLocator).trim());
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.put('/api/admin/syllabus/topics/:id', requireAdmin, (req, res) => {
    const topicId = Number(req.params.id);
    const current = db.prepare('SELECT * FROM syllabus_topics WHERE id=?').get(topicId);
    if (!current) return res.status(404).json({ error: 'Syllabus topic not found.' });
    const title = req.body?.title ?? current.title;
    const position = req.body?.position ?? current.position;
    const coverageStatus = req.body?.coverageStatus ?? current.coverage_status;
    const sourceLocator = req.body?.sourceLocator ?? current.source_locator;
    if (!nonEmpty(title) || !Number.isInteger(Number(position)) || !validCoverage(coverageStatus)) return res.status(400).json({ error: 'Invalid topic fields.' });
    db.prepare(`UPDATE syllabus_topics SET title=?,position=?,coverage_status=?,source_locator=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
      .run(title.trim(), Number(position), coverageStatus, String(sourceLocator).trim(), topicId);
    res.json({ ok: true });
  });

  app.delete('/api/admin/syllabus/topics/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM syllabus_topics WHERE id=?').run(Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Syllabus topic not found.' });
    res.json({ ok: true });
  });

  app.post('/api/admin/syllabus/resources', requireAdmin, (req, res) => {
    const { paperId = null, unitId = null, topicId = null, resourceType, label, resourceUrl = '' } = req.body ?? {};
    const targetIds = [paperId, unitId, topicId].filter((value) => value !== null && value !== '');
    if (targetIds.length !== 1 || targetIds.some((id) => !positiveId(id)) ||
      !['notes', 'pdf', 'audio', 'diagram', 'mcq', 'quiz'].includes(resourceType) || !nonEmpty(label) ||
      (resourceUrl && typeof resourceUrl !== 'string')) {
      return res.status(400).json({ error: 'Provide exactly one target, a resource type, and a label.' });
    }
    const columns = { paperId: 'syllabus_papers', unitId: 'syllabus_units', topicId: 'syllabus_topics' };
    const target = targetIds[0];
    const targetKey = ['paperId', 'unitId', 'topicId'].find((key) => req.body?.[key] !== null && req.body?.[key] !== undefined && req.body?.[key] !== '');
    if (!db.prepare(`SELECT id FROM ${columns[targetKey]} WHERE id=?`).get(Number(target))) return res.status(404).json({ error: 'Syllabus resource target not found.' });
    const result = db.prepare(`INSERT INTO syllabus_resources(${targetKey === 'paperId' ? 'paper_id' : targetKey === 'unitId' ? 'unit_id' : 'topic_id'},resource_type,label,resource_url)
      VALUES(?,?,?,?)`).run(Number(target), resourceType, label.trim(), String(resourceUrl).trim());
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.delete('/api/admin/syllabus/resources/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM syllabus_resources WHERE id=?').run(Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Syllabus resource link not found.' });
    res.json({ ok: true });
  });

  app.get('/api/admin/note-editorial', requireAdmin, (req, res) => {
    const allowed = ['draft', 'reviewed', 'approved'];
    const status = req.query.status;
    if (status && !allowed.includes(status)) return res.status(400).json({ error: 'Invalid editorial status filter.' });
    const conditions = [];
    const values = [];
    if (status) {
      conditions.push("COALESCE(editorial.editorial_status,'draft')=?");
      values.push(status);
    }
    if (req.query.subjectId !== undefined && req.query.subjectId !== '') {
      if (!positiveId(req.query.subjectId)) return res.status(400).json({ error: 'Invalid subject filter.' });
      conditions.push('s.id=?');
      values.push(Number(req.query.subjectId));
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const notes = db.prepare(`${noteSelect} ${where} ORDER BY editorial.updated_at DESC,n.updated_at DESC,n.id DESC`)
      .all(...values)
      .map((note) => {
        const review = db.prepare('SELECT reviewer_notes,checklist_json FROM note_editorial_reviews WHERE note_id=?').get(note.id);
        return {
          ...note,
          content: JSON.parse(note.content),
          reviewer_notes: review?.reviewer_notes || '',
          checklist: review?.checklist_json ? JSON.parse(review.checklist_json) : {}
        };
      });
    res.json({ notes });
  });

  app.get('/api/admin/note-editorial/:noteId/history', requireAdmin, (req, res) => {
    const noteId = Number(req.params.noteId);
    if (!positiveId(noteId)) return res.status(400).json({ error: 'Invalid note id.' });
    if (!db.prepare('SELECT id FROM notes WHERE id=?').get(noteId)) return res.status(404).json({ error: 'Note not found.' });
    const history = db.prepare(`SELECT h.id,h.previous_status,h.new_status,h.authoring_method,h.reviewer_notes,
      h.checklist_json,h.created_at,u.name AS reviewer_name
      FROM note_editorial_history h LEFT JOIN users u ON u.id=h.reviewer_id
      WHERE h.note_id=? ORDER BY h.id DESC`).all(noteId)
      .map((item) => ({ ...item, checklist: JSON.parse(item.checklist_json) }));
    res.json({ history });
  });

  app.put('/api/admin/notes/:noteId/editorial', requireAdmin, (req, res) => {
    const noteId = Number(req.params.noteId);
    if (!positiveId(noteId)) return res.status(400).json({ error: 'Invalid note id.' });
    if (!db.prepare('SELECT id FROM notes WHERE id=?').get(noteId)) return res.status(404).json({ error: 'Note not found.' });
    const validation = validateEditorialReview(req.body ?? {});
    if (validation.error) return res.status(400).json({ error: validation.error });
    const { editorialStatus, authoringMethod, reviewerNotes, checklist } = validation.value;
    const checklistJson = JSON.stringify(checklist);
    const current = db.prepare('SELECT editorial_status FROM note_editorial_reviews WHERE note_id=?').get(noteId);
    db.prepare(`INSERT INTO note_editorial_reviews(
      note_id,editorial_status,authoring_method,reviewer_id,reviewer_notes,checklist_json,reviewed_at,approved_at,updated_at
    ) VALUES(?,?,?,?,?,?,CASE WHEN ? IN ('reviewed','approved') THEN CURRENT_TIMESTAMP ELSE NULL END,
      CASE WHEN ?='approved' THEN CURRENT_TIMESTAMP ELSE NULL END,CURRENT_TIMESTAMP)
    ON CONFLICT(note_id) DO UPDATE SET editorial_status=excluded.editorial_status,
      authoring_method=excluded.authoring_method,reviewer_id=excluded.reviewer_id,
      reviewer_notes=excluded.reviewer_notes,checklist_json=excluded.checklist_json,
      reviewed_at=excluded.reviewed_at,approved_at=excluded.approved_at,updated_at=CURRENT_TIMESTAMP`)
      .run(noteId, editorialStatus, authoringMethod, req.session.user.id, reviewerNotes, checklistJson,
        editorialStatus, editorialStatus);
    db.prepare(`INSERT INTO note_editorial_history(
      note_id,previous_status,new_status,authoring_method,reviewer_id,reviewer_notes,checklist_json
    ) VALUES(?,?,?,?,?,?,?)`).run(noteId, current?.editorial_status ?? null, editorialStatus,
      authoringMethod, req.session.user.id, reviewerNotes, checklistJson);
    res.json({ ok: true, noteId, editorialStatus, authoringMethod });
  });

  app.get('/api/notes', (req, res) => {
    const params = [];
    let sql = `${noteSelect} WHERE n.status='published'`;
    if (req.query.subjectId) {
      sql += ' AND s.id=?';
      params.push(Number(req.query.subjectId));
    }
    if (typeof req.query.search === 'string' && req.query.search.trim()) {
      const term = `%${req.query.search.trim().slice(0, 100)}%`;
      sql += ' AND (n.title LIKE ? OR COALESCE(st.title,t.name) LIKE ? OR COALESCE(su.title,u.name) LIKE ? OR n.content LIKE ?)';
      params.push(term, term, term, term);
    }
    sql += ' ORDER BY COALESCE(su.position,u.position),t.position,n.title';
    const notes = db.prepare(sql).all(...params).map(({ content, ...note }) => note);
    res.json({ notes });
  });

  app.get('/api/notes/:id', (req, res) => {
    const note = db.prepare(`${noteSelect} WHERE n.id=? AND n.status='published'`).get(Number(req.params.id));
    if (!note) return res.status(404).json({ error: 'Note not found.' });
    res.json({ note: { ...note, content: JSON.parse(note.content) } });
  });

  app.get('/api/bookmarks', requireUser, (req, res) => {
    const notes = db.prepare(`${noteSelect} JOIN bookmarks b ON b.note_id=n.id WHERE b.user_id=? AND n.status='published' ORDER BY b.created_at DESC`)
      .all(req.session.user.id).map(({ content, ...note }) => note);
    res.json({ notes });
  });

  app.get('/api/progress/:noteId', requireUser, (req, res) => {
    const noteId = Number(req.params.noteId);
    const exists = db.prepare("SELECT id FROM notes WHERE id=? AND status='published'").get(noteId);
    if (!exists) return res.status(404).json({ error: 'Published note not found.' });
    const progress = db.prepare('SELECT completed FROM progress WHERE user_id=? AND note_id=?').get(req.session.user.id, noteId);
    res.json({ completed: Boolean(progress?.completed) });
  });

  app.put('/api/bookmarks/:noteId', requireUser, (req, res) => {
    const noteId = Number(req.params.noteId);
    const note = db.prepare("SELECT id FROM notes WHERE id=? AND status='published'").get(noteId);
    if (!note) return res.status(404).json({ error: 'Published note not found.' });
    db.prepare('INSERT OR IGNORE INTO bookmarks(user_id,note_id) VALUES(?,?)').run(req.session.user.id, noteId);
    res.json({ bookmarked: true });
  });

  app.delete('/api/bookmarks/:noteId', requireUser, (req, res) => {
    db.prepare('DELETE FROM bookmarks WHERE user_id=? AND note_id=?').run(req.session.user.id, Number(req.params.noteId));
    res.json({ bookmarked: false });
  });

  app.put('/api/progress/:noteId', requireUser, (req, res) => {
    const noteId = Number(req.params.noteId);
    if (typeof req.body?.completed !== 'boolean') {
      return res.status(400).json({ error: 'Completion status must be true or false.' });
    }
    const completed = Number(req.body.completed);
    const exists = db.prepare("SELECT id FROM notes WHERE id=? AND status='published'").get(noteId);
    if (!exists) return res.status(404).json({ error: 'Published note not found.' });
    db.prepare(`INSERT INTO progress(user_id,note_id,completed) VALUES(?,?,?)
      ON CONFLICT(user_id,note_id) DO UPDATE SET completed=excluded.completed,updated_at=CURRENT_TIMESTAMP`)
      .run(req.session.user.id, noteId, completed);
    res.json({ completed: Boolean(completed) });
  });

  app.get('/api/dashboard', requireUser, (req, res) => {
    const userId = req.session.user.id;
    const summary = db.prepare(`SELECT
      (SELECT COUNT(*) FROM notes WHERE status='published') AS available,
      (SELECT COUNT(*) FROM progress p JOIN notes n ON n.id=p.note_id WHERE p.user_id=? AND p.completed=1 AND n.status='published') AS completed,
      (SELECT COUNT(*) FROM bookmarks WHERE user_id=?) AS saved,
      (SELECT COUNT(*) FROM quiz_attempts WHERE user_id=?) AS quizzes`).get(userId, userId, userId);
    const recent = db.prepare(`SELECT n.id,n.title,p.updated_at FROM progress p JOIN notes n ON n.id=p.note_id
      WHERE p.user_id=? AND p.completed=1 AND n.status='published' ORDER BY p.updated_at DESC LIMIT 5`).all(userId);
    res.json({ summary, recent });
  });

  app.get('/api/subjects/:subjectId/questions', requireUser, (req, res) => {
    const subjectId = Number(req.params.subjectId);
    if (!positiveId(subjectId)) return res.status(400).json({ error: 'Invalid subjectId.' });
    const noteId = req.query.noteId === undefined ? null : Number(req.query.noteId);
    if (noteId !== null && !positiveId(noteId)) return res.status(400).json({ error: 'Invalid noteId filter.' });
    if (noteId !== null && !publishedNoteBelongsToSubject(db, noteId, subjectId)) {
      return res.status(404).json({ error: 'Published note not found for this subject.' });
    }
    const selectQuestions = noteId === null
      ? db.prepare('SELECT id,prompt,options,difficulty FROM questions WHERE subject_id=? ORDER BY id')
      : db.prepare('SELECT id,prompt,options,difficulty FROM questions WHERE subject_id=? AND note_id=? ORDER BY id');
    const rows = noteId === null ? selectQuestions.all(subjectId) : selectQuestions.all(subjectId, noteId);
    const questions = rows.map((question) => ({ ...question, options: JSON.parse(question.options) }));
    res.json({ questions });
  });

  app.post('/api/subjects/:subjectId/quiz-attempts', requireUser, (req, res) => {
    const subjectId = Number(req.params.subjectId);
    const noteId = req.body?.noteId ?? null;
    const answers = req.body?.answers;
    if (!positiveId(subjectId)) return res.status(400).json({ error: 'Invalid subjectId.' });
    if (noteId !== null && (!positiveId(noteId) || !publishedNoteBelongsToSubject(db, Number(noteId), subjectId))) {
      return res.status(400).json({ error: 'Choose a published note belonging to this subject.' });
    }
    if (!Array.isArray(answers) || answers.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 20)) {
      return res.status(400).json({ error: 'Answers must be an array of selected option indexes.' });
    }
    const selectQuestions = noteId === null
      ? db.prepare('SELECT id,options,answer_index,explanation FROM questions WHERE subject_id=? ORDER BY id')
      : db.prepare('SELECT id,options,answer_index,explanation FROM questions WHERE subject_id=? AND note_id=? ORDER BY id');
    const questions = noteId === null ? selectQuestions.all(subjectId) : selectQuestions.all(subjectId, Number(noteId));
    if (!questions.length) return res.status(404).json({ error: 'No practice questions are available yet.' });
    if (answers.length !== questions.length) return res.status(400).json({ error: 'Answer every question before submitting.' });
    if (answers.some((answer, index) => answer >= JSON.parse(questions[index].options).length)) {
      return res.status(400).json({ error: 'An answer index is outside the available options.' });
    }
    const score = questions.reduce((sum, question, index) => sum + (answers[index] === question.answer_index ? 1 : 0), 0);
    db.prepare('INSERT INTO quiz_attempts(user_id,subject_id,score,total,answers) VALUES(?,?,?,?,?)')
      .run(req.session.user.id, subjectId, score, questions.length, JSON.stringify(answers));
    res.json({ score, total: questions.length, results: questions.map((question, index) => ({
      correct: answers[index] === question.answer_index,
      answerIndex: question.answer_index,
      explanation: question.explanation
    })) });
  });

  app.get('/api/admin/content/:type', requireAdmin, (req, res) => {
    const resource = resources[req.params.type];
    if (!resource) return res.status(404).json({ error: 'Unknown content type.' });
    const rows = db.prepare(`SELECT * FROM ${resource.table} ORDER BY id DESC`).all();
    res.json({ items: rows });
  });

  app.post('/api/admin/assets', requireAdmin, (req, res) => {
    const { filename, contentType, data } = req.body ?? {};
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(contentType) || typeof data !== 'string' ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(data)) {
      return res.status(400).json({ error: 'Upload a PNG, JPEG, or WebP image.' });
    }
    const image = Buffer.from(data, 'base64');
    if (!image.length || image.length > 5 * 1024 * 1024 || image.toString('base64') !== data) {
      return res.status(400).json({ error: 'Image must be smaller than 5 MB and contain valid image data.' });
    }
    const validSignature = contentType === 'image/png'
      ? image.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
      : contentType === 'image/jpeg'
        ? image[0] === 255 && image[1] === 216 && image[2] === 255
        : image.subarray(0, 4).toString() === 'RIFF' && image.subarray(8, 12).toString() === 'WEBP';
    if (!validSignature) return res.status(400).json({ error: 'The image data does not match its file type.' });
    const result = db.prepare('INSERT INTO assets(filename,content_type,data,created_by) VALUES(?,?,?,?)')
      .run(String(filename || 'study-diagram').replace(/[\\/]/g, '_').slice(0, 120), contentType, image, req.session.user.id);
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.get('/api/assets/:id', (req, res) => {
    const asset = db.prepare('SELECT content_type,data FROM assets WHERE id=?').get(Number(req.params.id));
    if (!asset) return res.status(404).json({ error: 'Image not found.' });
    res.set('X-Content-Type-Options', 'nosniff');
    res.type(asset.content_type).send(Buffer.from(asset.data));
  });

  app.post('/api/admin/content/:type', requireAdmin, (req, res, next) => {
    try {
      const resource = resources[req.params.type];
      if (!resource) return res.status(404).json({ error: 'Unknown content type.' });
      const values = {};
      if (resource.parent) {
        const parentId = Number(req.body?.parentId);
        if (!Number.isInteger(parentId) || parentId < 1) return res.status(400).json({ error: 'Choose a valid parent item.' });
        values[resource.parent] = parentId;
      }
      for (const field of resource.fields) {
        let value = req.body?.[field];
        if (field === 'content' && Array.isArray(value)) value = JSON.stringify(value);
        if (field === 'position') value = Number(value || 0);
        if (typeof value !== 'string' && field !== 'position') return res.status(400).json({ error: `${field} is required.` });
        if (typeof value === 'string' && field !== 'content' && !value.trim()) return res.status(400).json({ error: `${field} is required.` });
        values[field] = field === 'content' ? (value || '[]') : (typeof value === 'string' ? value.trim() : value);
      }
      if (req.params.type === 'notes') {
        if (!['draft', 'published'].includes(values.status)) return res.status(400).json({ error: 'Status must be draft or published.' });
        if (!['en', 'hi', 'both'].includes(values.language)) return res.status(400).json({ error: 'Choose English, Hindi, or bilingual.' });
        if (!['provisional', 'verified'].includes(values.syllabus_status)) return res.status(400).json({ error: 'Syllabus status must be provisional or verified.' });
        try {
          if (!Array.isArray(JSON.parse(values.content))) throw new Error();
        } catch {
          return res.status(400).json({ error: 'Note content must be a valid list of content blocks.' });
        }
        if (values.status === 'published') {
          return res.status(400).json({ error: 'Approve the note through editorial review before publishing it.' });
        }
      }
      const columns = Object.keys(values);
      const insert = db.prepare(`INSERT INTO ${resource.table}(${columns.join(',')}) VALUES(${columns.map(() => '?').join(',')})`);
      const result = insert.run(...columns.map((column) => values[column]));
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (error) {
      if (error.code?.startsWith('SQLITE_CONSTRAINT')) return res.status(400).json({ error: 'The item conflicts with existing content or refers to a missing parent.' });
      next(error);
    }
  });

  app.put('/api/admin/content/:type/:id', requireAdmin, (req, res, next) => {
    try {
      const resource = resources[req.params.type];
      if (!resource) return res.status(404).json({ error: 'Unknown content type.' });
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: 'Invalid content id.' });
      const values = {};
      if (resource.parent && req.body?.parentId !== undefined) {
        const parentId = Number(req.body.parentId);
        if (!Number.isInteger(parentId) || parentId < 1) return res.status(400).json({ error: 'Choose a valid parent item.' });
        values[resource.parent] = parentId;
      }
      for (const field of resource.fields) {
        if (req.body?.[field] === undefined) continue;
        const value = req.body[field];
        if (field !== 'content' && field !== 'position' && typeof value !== 'string') return res.status(400).json({ error: `${field} must be text.` });
        values[field] = field === 'content' && Array.isArray(value) ? JSON.stringify(value) : field === 'position' ? Number(value) : value;
      }
      if (req.params.type === 'notes') {
        if (values.status !== undefined && !['draft', 'published'].includes(values.status)) return res.status(400).json({ error: 'Status must be draft or published.' });
        if (values.language !== undefined && !['en', 'hi', 'both'].includes(values.language)) return res.status(400).json({ error: 'Choose English, Hindi, or bilingual.' });
        if (values.syllabus_status !== undefined && !['provisional', 'verified'].includes(values.syllabus_status)) return res.status(400).json({ error: 'Syllabus status must be provisional or verified.' });
      }
      if (req.params.type === 'notes' && values.content !== undefined) {
        try {
          if (!Array.isArray(JSON.parse(values.content))) throw new Error();
        } catch {
          return res.status(400).json({ error: 'Note content must be a valid list of content blocks.' });
        }
      }
      if (req.params.type === 'notes' && values.status === 'published') {
        const existing = db.prepare('SELECT status FROM notes WHERE id=?').get(id);
        if (existing && existing.status !== 'published') {
          const editorial = db.prepare('SELECT editorial_status FROM note_editorial_reviews WHERE note_id=?').get(id);
          if (editorial?.editorial_status !== 'approved') {
            return res.status(400).json({ error: 'Approve the note through editorial review before publishing it.' });
          }
        }
      }
      const columns = Object.keys(values);
      if (!columns.length) return res.status(400).json({ error: 'Provide at least one field to update.' });
      const result = db.prepare(`UPDATE ${resource.table} SET ${columns.map((column) => `${column}=?`).join(',')}${req.params.type === 'notes' ? ',updated_at=CURRENT_TIMESTAMP' : ''} WHERE id=?`)
        .run(...columns.map((column) => values[column]), id);
      if (!result.changes) return res.status(404).json({ error: 'Content item not found.' });
      res.json({ ok: true });
    } catch (error) {
      if (error.code?.startsWith('SQLITE_CONSTRAINT')) return res.status(400).json({ error: 'The item conflicts with existing content or refers to a missing parent.' });
      next(error);
    }
  });

  app.delete('/api/admin/content/:type/:id', requireAdmin, (req, res, next) => {
    try {
      const resource = resources[req.params.type];
      if (!resource) return res.status(404).json({ error: 'Unknown content type.' });
      const result = db.prepare(`DELETE FROM ${resource.table} WHERE id=?`).run(Number(req.params.id));
      if (!result.changes) return res.status(404).json({ error: 'Content item not found.' });
      res.json({ ok: true });
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/admin/questions', requireAdmin, (req, res) => {
    const { subjectId, noteId = null, prompt, options, answerIndex, explanation = '', difficulty = 'medium' } = req.body ?? {};
    if (!Number.isInteger(Number(subjectId)) || !Number.isInteger(answerIndex) || typeof prompt !== 'string' ||
      !Array.isArray(options) || options.length < 2 || options.length > 8 ||
      options.some((option) => typeof option !== 'string' || !option.trim()) ||
      answerIndex < 0 || answerIndex >= options.length) {
      return res.status(400).json({ error: 'Provide a subject, question, at least two options, and a valid correct option.' });
    }
    const result = db.prepare(`INSERT INTO questions(subject_id,note_id,prompt,options,answer_index,explanation,difficulty)
      VALUES(?,?,?,?,?,?,?)`).run(Number(subjectId), noteId ? Number(noteId) : null, prompt.trim(), JSON.stringify(options), answerIndex, String(explanation), String(difficulty));
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.put('/api/admin/questions/:id', requireAdmin, (req, res) => {
    const { subjectId, noteId = null, prompt, options, answerIndex, explanation = '', difficulty = 'medium' } = req.body ?? {};
    if (!Number.isInteger(Number(subjectId)) || (noteId !== null && !Number.isInteger(Number(noteId))) ||
      !Number.isInteger(answerIndex) || typeof prompt !== 'string' || !prompt.trim() ||
      !Array.isArray(options) || options.length < 2 || options.length > 8 ||
      options.some((option) => typeof option !== 'string' || !option.trim()) ||
      answerIndex < 0 || answerIndex >= options.length || !['easy', 'medium', 'hard'].includes(difficulty)) {
      return res.status(400).json({ error: 'Provide a subject, question, at least two options, and a valid correct option.' });
    }
    const result = db.prepare(`UPDATE questions SET subject_id=?,note_id=?,prompt=?,options=?,answer_index=?,explanation=?,difficulty=?
      WHERE id=?`).run(Number(subjectId), noteId ? Number(noteId) : null, prompt.trim(), JSON.stringify(options), answerIndex, String(explanation), difficulty, Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Question not found.' });
    res.json({ ok: true });
  });

  app.get('/api/admin/questions', requireAdmin, (req, res) => {
    const questions = db.prepare('SELECT * FROM questions ORDER BY id DESC').all()
      .map((question) => ({ ...question, options: JSON.parse(question.options) }));
    res.json({ questions });
  });

  app.delete('/api/admin/questions/:id', requireAdmin, (req, res) => {
    const result = db.prepare('DELETE FROM questions WHERE id=?').run(Number(req.params.id));
    if (!result.changes) return res.status(404).json({ error: 'Question not found.' });
    res.json({ ok: true });
  });
}
