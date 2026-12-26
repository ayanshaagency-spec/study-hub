import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, BookMarked, BookOpen, Bookmark, Check, ChevronDown, CircleHelp, ClipboardList, GraduationCap,
  Clapperboard, LayoutDashboard, LogOut, Menu, Plus, Printer, Search, Settings, Sparkles, Target, X
} from 'lucide-react';
import { api, errorMessage } from './api.js';
import Notebook, { BlockEditor } from './Notebook.jsx';
import { adjacentTopicNotes } from './note-reader.js';
import { SyllabusManagerPage, SyllabusPage } from './Syllabus.jsx';
import { LectureLibraryPage, LectureManagerPage, UnitLecturesPage } from './Lectures.jsx';

const resourceInfo = {
  universities: { label: 'Universities', fields: ['name', 'location'] },
  courses: { label: 'Courses', fields: ['name'], parent: 'universities', parentLabel: 'University' },
  years: { label: 'Years', fields: ['name'], parent: 'courses', parentLabel: 'Course' },
  semesters: { label: 'Semesters', fields: ['name'], parent: 'years', parentLabel: 'Year' },
  subjects: { label: 'Subjects', fields: ['name', 'code'], parent: 'semesters', parentLabel: 'Semester' },
  units: { label: 'Units', fields: ['name', 'position'], parent: 'subjects', parentLabel: 'Subject' },
  topics: { label: 'Topics', fields: ['name', 'position'], parent: 'units', parentLabel: 'Unit' },
  notes: { label: 'Notes', fields: ['title', 'language', 'status', 'syllabus_status'], parent: 'topics', parentLabel: 'Topic' }
};

function App() {
  const [user, setUser] = useState(undefined);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api('/auth/me').then(({ user: current }) => setUser(current)).catch(() => setUser(null));
  }, []);

  async function logout() {
    try {
      await api('/auth/logout', { method: 'POST' });
      setUser(null);
      navigate('/auth');
    } catch (error) {
      setNotice(errorMessage(error));
    }
  }

  if (user === undefined) return <div className="loading-screen">Opening your study desk…</div>;
  if (!user) return <Routes><Route path="*" element={<AuthPage onLogin={setUser} />} /></Routes>;

  return (
    <div className="app-shell">
      <button className="mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={21} /></button>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-icon"><GraduationCap size={22} /></div><div><strong>Study Hub</strong><small>Learn with clarity</small></div><button className="close-menu" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={20} /></button></div>
        <div className="nav-caption">LEARN</div>
        <nav className="side-nav">
          <NavLink onClick={() => setMobileOpen(false)} to="/" end><LayoutDashboard size={18} />Overview</NavLink>
          <NavLink onClick={() => setMobileOpen(false)} to="/catalog"><BookOpen size={18} />Study library</NavLink>
          <NavLink onClick={() => setMobileOpen(false)} to="/syllabus"><ClipboardList size={18} />B.Sc. syllabus</NavLink>
          <NavLink onClick={() => setMobileOpen(false)} to="/lectures"><Clapperboard size={18} />Video lectures</NavLink>
          <NavLink onClick={() => setMobileOpen(false)} to="/saved"><BookMarked size={18} />Saved notes</NavLink>
          <NavLink onClick={() => setMobileOpen(false)} to="/practice"><Target size={18} />Practice</NavLink>
        </nav>
        {user.role === 'admin' && <><div className="nav-caption admin-caption">MANAGE</div><nav className="side-nav"><NavLink onClick={() => setMobileOpen(false)} to="/admin"><Settings size={18} />Content studio</NavLink><NavLink onClick={() => setMobileOpen(false)} to="/admin/syllabus"><ClipboardList size={18} />Syllabus manager</NavLink><NavLink onClick={() => setMobileOpen(false)} to="/admin/lectures"><Clapperboard size={18} />Video lectures</NavLink></nav></>}
        <div className="sidebar-bottom"><div className="profile-dot">{user.name?.slice(0, 1).toUpperCase()}</div><div className="profile-copy"><strong>{user.name}</strong><small>{user.role === 'admin' ? 'Administrator' : 'Student'}</small></div><button className="icon-button" title="Sign out" onClick={logout}><LogOut size={17} /></button></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div className="crumb">MAA SHAKUMBHARI UNIVERSITY <span>·</span> STUDY SPACE</div><div className="topbar-right"><span className="user-greeting">Hello, {user.name.split(' ')[0]}</span><div className="profile-dot small-dot">{user.name?.slice(0, 1).toUpperCase()}</div></div></header>
        {notice && <div className="global-notice" role="alert">{notice}<button onClick={() => setNotice('')}><X size={16} /></button></div>}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<DashboardPage user={user} />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/syllabus" element={<SyllabusPage />} />
            <Route path="/lectures" element={<LectureLibraryPage />} />
            <Route path="/lectures/units/:unitId" element={<UnitLecturesPage />} />
            <Route path="/admin/syllabus" element={user.role === 'admin' ? <SyllabusManagerPage /> : <AccessDenied />} />
            <Route path="/admin/lectures" element={user.role === 'admin' ? <LectureManagerPage /> : <AccessDenied />} />
            <Route path="/notes/:id" element={<NotePage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/practice" element={<QuizPage />} />
            <Route path="/admin" element={user.role === 'admin' ? <AdminPage /> : <AccessDenied />} />
            <Route path="*" element={<DashboardPage user={user} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { user } = await api(`/auth/${mode === 'login' ? 'login' : 'register'}`, { method: 'POST', body: JSON.stringify(form) });
      onLogin(user);
      navigate('/');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-page">
      <section className="auth-story"><div className="brand auth-brand"><div className="brand-icon"><GraduationCap size={22} /></div><div><strong>Study Hub</strong><small>Your learning, organized</small></div></div><div className="auth-story-copy"><span className="eyebrow"><Sparkles size={14} /> A calmer way to study</span><h1>Make every study session <em>count.</em></h1><p>Thoughtful notes, a clear path through your course, and steady progress — all in one place.</p><div className="story-notebook"><div className="story-line blue-line">Sets, relations &amp; functions</div><div className="story-line">A ∪ B = {`{x : x ∈ A or x ∈ B}`}</div><div className="story-line green-line">One clear step at a time ✓</div></div></div><small className="auth-foot">Built for curious minds · Saharanpur, India</small></section>
      <section className="auth-form-side"><form className="auth-form" onSubmit={submit}><div className="auth-mobile-brand"><GraduationCap /> Study Hub</div><span className="eyebrow">WELCOME {mode === 'login' ? 'BACK' : 'ABOARD'}</span><h2>{mode === 'login' ? 'Sign in to learn' : 'Create your account'}</h2><p className="muted">{mode === 'login' ? 'Pick up right where you left off.' : 'Your personal study space is one step away.'}</p>
        {mode === 'register' && <label>Full name<input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required minLength="2" /></label>}
        <label>Email address<input type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
        <label>Password<input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength="8" /><small>At least 8 characters</small></label>
        {error && <div className="form-error" role="alert">{error}</div>}<button className="primary-button full-button" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}<ArrowRight size={17} /></button>
        <p className="switch-auth">{mode === 'login' ? 'New to Study Hub?' : 'Already have an account?'} <button type="button" className="text-button" onClick={() => { setError(''); setMode(mode === 'login' ? 'register' : 'login'); }}> {mode === 'login' ? 'Create account' : 'Sign in'}</button></p>
      </form></section>
    </div>
  );
}

function PageTitle({ eyebrow, title, description, actions }) {
  return <div className="page-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="title-actions">{actions}</div>}</div>;
}

function DashboardPage({ user }) {
  const [dashboard, setDashboard] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [continueLecture, setContinueLecture] = useState(null);
  const [lectureProgress, setLectureProgress] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([api('/dashboard'), api('/catalog'), api('/lectures/continue'), api('/lectures/progress')])
      .then(([d, c, watching, progress]) => {
        setDashboard(d);
        setCatalog(c);
        setContinueLecture(watching.lecture);
        setLectureProgress(progress.subjects);
      }).catch((err) => setError(errorMessage(err)));
  }, []);
  const semesterOneSubjects = [...new Map((catalog?.tree || [])
    .filter((row) => row.subject_id &&
      /b\.sc/i.test(row.course_name || '') &&
      /first year/i.test(row.year_name || '') &&
      /semester\s*1/i.test(row.semester_name || '') &&
      /^(mathematics|chemistry)$/i.test(row.subject_name || ''))
    .map((row) => [row.subject_id, row])).values()];
  return (
    <>
      <PageTitle eyebrow="YOUR LEARNING SPACE" title={`Good to see you, ${user.name.split(' ')[0]}.`} description="A little progress today adds up to a lot tomorrow." />
      {error && <div className="form-error">{error}</div>}
      <section className="welcome-card"><div className="welcome-copy"><span className="welcome-pill"><Sparkles size={14} /> YOUR NEXT STEP</span><h2>Small steps.<br />Strong foundations.</h2><p>Pick up a topic, build your understanding, and keep your learning moving forward.</p><Link className="primary-button" to="/catalog">Explore study library <ArrowRight size={17} /></Link></div><div className="welcome-art" aria-hidden="true"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="book-art"><BookOpen size={76} strokeWidth={1.2} /></div><span className="art-star star-one">✦</span><span className="art-star star-two">✳</span><span className="formula-float">f : A → B</span><span className="formula-float second-formula">∑ xᵢ = ?</span></div></section>
      <section className="stats-grid">
        <StatCard label="Notes completed" value={dashboard?.summary.completed ?? '—'} icon={<Check />} note="Your finished lessons" color="mint" />
        <StatCard label="Available to explore" value={dashboard?.summary.available ?? '—'} icon={<BookOpen />} note="Published learning notes" color="lavender" />
        <StatCard label="Saved for later" value={dashboard?.summary.saved ?? '—'} icon={<Bookmark />} note="Your bookmarked notes" color="peach" />
        <StatCard label="Practice sessions" value={dashboard?.summary.quizzes ?? '—'} icon={<Target />} note="Quiz attempts so far" color="blue" />
      </section>
      {continueLecture && <section className="continue-watching-card"><div className="continue-watching-icon"><Clapperboard size={18} /></div><div><span className="eyebrow">CONTINUE WATCHING</span><h2>{continueLecture.title}</h2><p>{continueLecture.subject_name} · {continueLecture.semester_name} · {continueLecture.unit_title}</p></div><Link className="primary-button" to={`/lectures/units/${continueLecture.unit_id}?video=${continueLecture.id}`}>Resume <ArrowRight size={15} /></Link></section>}
      {lectureProgress.length > 0 && <section className="subject-lecture-progress"><div className="section-heading compact"><div><div className="eyebrow">VIDEO LEARNING</div><h2>Subject progress</h2></div></div><div>{lectureProgress.map((item) => <article key={item.subject_id}><strong>{item.semester_name} · {item.subject_name}</strong><span>{item.completed}/{item.total} lectures · {item.percent}%</span><div className="progress-track"><span style={{ width: `${item.percent}%` }} /></div></article>)}</div></section>}
      <section className="section-heading"><div><div className="eyebrow">MSU · B.SC. · FIRST YEAR</div><h2>Semester 1 learning path</h2></div><Link className="text-link" to="/catalog">Browse library <ArrowRight size={15} /></Link></section>
      <div className="semester-subjects">{semesterOneSubjects.map((item) => {
        const noteCount = (catalog?.units || []).filter((unit) => unit.subject_id === item.subject_id)
          .reduce((count, unit) => count + unit.note_count, 0);
        const icon = item.subject_name === 'Mathematics' ? '∑' : 'C';
        return <Link className="path-card" key={item.subject_id} to={`/catalog?subject=${item.subject_id}`}>
          <div className={`subject-icon ${item.subject_name === 'Chemistry' ? 'chemistry-icon' : ''}`}>{icon}</div>
          <div className="path-copy"><div className="path-meta">{item.university_name} · {item.year_name} · {item.semester_name}</div>
            <h3>{item.subject_name}</h3><p>{noteCount} published {noteCount === 1 ? 'note' : 'notes'} · Browse units and topics</p></div>
          <span className="round-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
        </Link>;
      })}</div>
      <div className="dashboard-bottom"><section className="progress-card"><div className="section-heading compact"><div><div className="eyebrow">YOUR MOMENTUM</div><h2>Keep showing up</h2></div><span className="small-icon"><Sparkles size={17} /></span></div><p>Every note you finish becomes part of a stronger foundation. Your completed lessons will show up here.</p><div className="progress-track"><span style={{ width: dashboard?.summary.available ? `${Math.min(100, dashboard.summary.completed / dashboard.summary.available * 100)}%` : '0%' }} /></div><div className="progress-label"><span>Overall study progress</span><strong>{dashboard?.summary.available ? Math.round(dashboard.summary.completed / dashboard.summary.available * 100) : 0}%</strong></div></section><section className="recent-card"><div className="section-heading compact"><div><div className="eyebrow">RECENTLY STUDIED</div><h2>Pick up the thread</h2></div></div>{dashboard?.recent.length ? dashboard.recent.map((item) => <Link className="recent-row" key={item.id} to={`/notes/${item.id}`}><span className="recent-dot"><BookOpen size={15} /></span><span>{item.title}</span><ArrowRight size={15} /></Link>) : <p className="empty-mini">Your completed notes will be waiting here.</p>}</section></div>
    </>
  );
}

function StatCard({ label, value, icon, note, color }) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div className="stat-value">{value}</div><strong>{label}</strong><small>{note}</small></div>;
}

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';
  const initialUniversity = searchParams.get('university') || '';
  const initialCourse = searchParams.get('course') || '';
  const initialYear = searchParams.get('year') || '';
  const initialSemester = searchParams.get('semester') || '';
  const [catalog, setCatalog] = useState(null);
  const [notes, setNotes] = useState([]);
  const [university, setUniversity] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');
  const [semester, setSemester] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [unit, setUnit] = useState(searchParams.get('unit') || '');
  const [topic, setTopic] = useState(searchParams.get('topic') || '');
  const [filtersInitialized, setFiltersInitialized] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => { api('/catalog').then(setCatalog).catch((err) => setError(errorMessage(err))); }, []);
  const tree = catalog?.tree || [];
  useEffect(() => {
    if (!tree.length || filtersInitialized) return;
    const active = tree.find((row) => row.subject_id && String(row.subject_id) === initialSubject) ||
      tree.find((row) =>
        (!initialUniversity || String(row.university_id) === initialUniversity) &&
        (!initialCourse || String(row.course_id) === initialCourse) &&
        (!initialYear || String(row.year_id) === initialYear) &&
        (!initialSemester || String(row.semester_id) === initialSemester)) || tree[0];
    const hasAcademicPath = Boolean(initialUniversity || initialCourse || initialYear || initialSemester);
    const preserveFullPath = !hasAcademicPath || Boolean(initialSubject);
    setUniversity(String(active.university_id));
    setCourse(initialCourse || (preserveFullPath && active.course_id ? String(active.course_id) : ''));
    setYear(initialYear || (preserveFullPath && active.year_id ? String(active.year_id) : ''));
    setSemester(initialSemester || (preserveFullPath && active.semester_id ? String(active.semester_id) : ''));
    setFiltersInitialized(true);
  }, [tree, filtersInitialized, initialSubject, initialUniversity, initialCourse, initialYear, initialSemester]);
  const matchingSubjectIds = tree.filter((row) =>
    (!university || String(row.university_id) === university) &&
    (!course || String(row.course_id) === course) &&
    (!year || String(row.year_id) === year) &&
    (!semester || String(row.semester_id) === semester) &&
    row.subject_id
  ).map((row) => row.subject_id);
  const scopeKey = matchingSubjectIds.join(',');
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => api(`/notes?${new URLSearchParams({ ...(subject ? { subjectId: subject } : {}), ...(search ? { search } : {}) })}`)
      .then(({ notes: results }) => { setNotes(results.filter((note) => matchingSubjectIds.includes(note.subject_id))); setError(''); }).catch((err) => setError(errorMessage(err))).finally(() => setLoading(false)), 200);
    return () => clearTimeout(timer);
  }, [subject, search, scopeKey]);
  const visibleNotes = notes.filter((note) =>
    (!unit || note.unit_name === unit) && (!topic || note.topic_name === topic));
  const groups = useMemo(() => {
    const subjectsByName = new Map();
    for (const note of visibleNotes) {
      if (!subjectsByName.has(note.subject_name)) subjectsByName.set(note.subject_name, new Map());
      const unitsByName = subjectsByName.get(note.subject_name);
      if (!unitsByName.has(note.unit_name)) unitsByName.set(note.unit_name, new Map());
      const topicsByName = unitsByName.get(note.unit_name);
      if (!topicsByName.has(note.topic_name)) topicsByName.set(note.topic_name, []);
      topicsByName.get(note.topic_name).push(note);
    }
    return [...subjectsByName.entries()].map(([subjectName, units]) => ({
      subjectName,
      units: [...units.entries()].map(([unitName, topics]) => ({
        unitName,
        topics: [...topics.entries()]
      }))
    }));
  }, [visibleNotes]);
  const distinct = (rows, key, label) => [...new Map(rows.filter((row) => row[key]).map((row) => [row[key], { id: String(row[key]), name: row[label] }])).values()];
  const universities = distinct(tree, 'university_id', 'university_name');
  const courses = distinct(tree.filter((row) => (!university || String(row.university_id) === university)), 'course_id', 'course_name');
  const years = distinct(tree.filter((row) => (!university || String(row.university_id) === university) && (!course || String(row.course_id) === course)), 'year_id', 'year_name');
  const semesters = distinct(tree.filter((row) => (!university || String(row.university_id) === university) && (!course || String(row.course_id) === course) && (!year || String(row.year_id) === year)), 'semester_id', 'semester_name');
  const subjects = distinct(tree.filter((row) => (!university || String(row.university_id) === university) && (!course || String(row.course_id) === course) && (!year || String(row.year_id) === year) && (!semester || String(row.semester_id) === semester)), 'subject_id', 'subject_name');
  const activeUniversity = universities.find((item) => item.id === university)?.name;
  const activeCourse = courses.find((item) => item.id === course)?.name;
  const activeYear = years.find((item) => item.id === year)?.name;
  const activeSemester = semesters.find((item) => item.id === semester)?.name;
  const unitOptions = [...new Set(notes.map((note) => note.unit_name).filter(Boolean))];
  const topicOptions = [...new Set(notes.filter((note) => !unit || note.unit_name === unit)
    .map((note) => note.topic_name).filter(Boolean))];
  return <>
    <PageTitle eyebrow="STUDY LIBRARY" title="Find your next idea." description="Choose a subject, explore a topic, and learn at your own pace." />
    <div className="library-toolbar"><label className="search-field"><Search size={18} /><input placeholder="Search notes, topics, or units…" value={search} onChange={(e) => setSearch(e.target.value)} /></label><div className="catalog-filters">
      <select aria-label="University" value={university} onChange={(e) => { setUniversity(e.target.value); setCourse(''); setYear(''); setSemester(''); setSubject(''); setUnit(''); setTopic(''); setSearchParams(e.target.value ? { university: e.target.value } : {}); }}><option value="">All universities</option>{universities.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select>
      <select aria-label="Course" value={course} onChange={(e) => { setCourse(e.target.value); setYear(''); setSemester(''); setSubject(''); setUnit(''); setTopic(''); setSearchParams({ ...(university ? { university } : {}), ...(e.target.value ? { course: e.target.value } : {}) }); }}><option value="">All courses</option>{courses.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select>
      <select aria-label="Year" value={year} onChange={(e) => { setYear(e.target.value); setSemester(''); setSubject(''); setUnit(''); setTopic(''); setSearchParams({ ...(university ? { university } : {}), ...(course ? { course } : {}), ...(e.target.value ? { year: e.target.value } : {}) }); }}><option value="">All years</option>{years.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select>
      <select aria-label="Semester" value={semester} onChange={(e) => { setSemester(e.target.value); setSubject(''); setUnit(''); setTopic(''); setSearchParams({ ...(university ? { university } : {}), ...(course ? { course } : {}), ...(year ? { year } : {}), ...(e.target.value ? { semester: e.target.value } : {}) }); }}><option value="">All semesters</option>{semesters.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select>
      <select aria-label="Subject" value={subject} onChange={(e) => { setSubject(e.target.value); setUnit(''); setTopic(''); setSearchParams(e.target.value ? { subject: e.target.value } : {}); }}><option value="">All subjects</option>{subjects.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select>
      <select aria-label="Unit" value={unit} onChange={(e) => { setUnit(e.target.value); setTopic(''); setSearchParams({ ...(subject ? { subject } : {}), ...(e.target.value ? { unit: e.target.value } : {}) }); }}><option value="">All units</option>{unitOptions.map((name) => <option value={name} key={name}>{name}</option>)}</select>
      <select aria-label="Topic" value={topic} onChange={(e) => { setTopic(e.target.value); setSearchParams({ ...(subject ? { subject } : {}), ...(unit ? { unit } : {}), ...(e.target.value ? { topic: e.target.value } : {}) }); }}><option value="">All topics</option>{topicOptions.map((name) => <option value={name} key={name}>{name}</option>)}</select>
    </div></div>
    {tree.length > 0 && <div className="catalog-trail"><GraduationCap size={15} /> {activeUniversity || 'All universities'} <span>›</span> {activeCourse || 'All courses'} <span>›</span> {activeYear || 'All years'} <span>›</span> {activeSemester || 'All semesters'}{subject && subjects.find((item) => item.id === subject) && <><span>›</span> {subjects.find((item) => item.id === subject).name}</>}{unit && <><span>›</span> {unit}</>}{topic && <><span>›</span> {topic}</>}</div>}
    {error && <div className="form-error">{error}</div>}
    <div className="unit-list">{loading ? <div className="loading-card">Finding your notes…</div> : groups.length ? groups.map((group) => <section className="subject-note-section" key={group.subjectName}>
      {!subject && <h2 className="subject-note-heading">{group.subjectName}</h2>}
      {group.units.map((unitGroup, unitIndex) => <section className="unit-section" key={`${group.subjectName}-${unitGroup.unitName}`}>
        <div className="unit-heading"><div className={`unit-number unit-color-${unitIndex % 4}`}>{String(unitIndex + 1).padStart(2, '0')}</div>
          <div><small>UNIT {String(unitIndex + 1).padStart(2, '0')}</small><h2>{unitGroup.unitName} · {group.subjectName}</h2></div>
          <span className="unit-count">{unitGroup.topics.reduce((count, [, list]) => count + list.length, 0)} published notes</span></div>
        {unitGroup.topics.map(([topicName, list]) => <section className="topic-section" key={topicName}>
          <div className="topic-heading"><h3>{topicName}</h3><span>{list.length} {list.length === 1 ? 'note' : 'notes'}</span></div>
          <div className="note-grid">{list.map((note) => <NoteCard key={note.id} note={note} />)}</div>
        </section>)}
      </section>)}
    </section>) : <EmptyState title={search ? 'No matching notes yet' : 'No published notes here yet'} text="Try another search, or check back when more course content is published." />}</div>
  </>;
}

function NoteCard({ note }) {
  return <Link className="note-card" to={`/notes/${note.id}`}><div className="note-card-art"><span>✦ &nbsp; STUDY NOTES</span><div className="mini-rule">A ∪ B = B ∪ A</div></div><div className="note-card-info"><div className="note-tags"><span>{note.subject_name}</span><span className="tag-published">Published</span>{note.syllabus_status === 'provisional' && <span className="tag-provisional">Provisional</span>}</div><h3>{note.title}</h3><p>{note.topic_name} · {note.unit_name}</p><div className="note-card-link">Read this note <ArrowRight size={15} /></div></div></Link>;
}

function NotePage() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [academicPath, setAcademicPath] = useState(null);
  const [topicNotes, setTopicNotes] = useState([]);
  const [displayLanguage, setDisplayLanguage] = useState('en');
  const [saved, setSaved] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setNote(null);
    setTopicNotes([]);
    setError('');
    Promise.all([api(`/notes/${id}`), api('/bookmarks'), api(`/progress/${id}`), api('/catalog')]).then(([n, b, p, catalog]) => {
      if (!active) return null;
      setNote(n.note);
      setDisplayLanguage(n.note.language === 'hi' ? 'hi' : 'en');
      setSaved(b.notes.some((item) => item.id === Number(id)));
      setCompleted(p.completed);
      setAcademicPath(catalog.tree.find((row) => row.subject_id === n.note.subject_id) || null);
      return api(`/notes?subjectId=${n.note.subject_id}`);
    }).then((result) => {
      if (active && result) setTopicNotes(result.notes);
    }).catch((err) => { if (active) setError(errorMessage(err)); });
    return () => { active = false; };
  }, [id]);
  async function toggleSaved() {
    try {
      await api(`/bookmarks/${id}`, { method: saved ? 'DELETE' : 'PUT' });
      setSaved(!saved);
    } catch (err) { setError(errorMessage(err)); }
  }
  async function toggleComplete() {
    try {
      const result = await api(`/progress/${id}`, { method: 'PUT', body: JSON.stringify({ completed: !completed }) });
      setCompleted(result.completed);
    } catch (err) { setError(errorMessage(err)); }
  }
  if (error && !note) return <><PageTitle eyebrow="STUDY NOTES" title="We couldn't open that note." /><div className="form-error">{error}</div><Link className="text-link" to="/catalog">Back to library</Link></>;
  if (!note) return <div className="loading-card">Opening your notebook…</div>;
  const adjacent = adjacentTopicNotes(topicNotes, note.id);
  const catalogUrl = (level = 7) => {
    const params = new URLSearchParams();
    if (level >= 1 && academicPath?.university_id) params.set('university', academicPath.university_id);
    if (level >= 2 && academicPath?.course_id) params.set('course', academicPath.course_id);
    if (level >= 3 && academicPath?.year_id) params.set('year', academicPath.year_id);
    if (level >= 4 && academicPath?.semester_id) params.set('semester', academicPath.semester_id);
    if (level >= 5) params.set('subject', note.subject_id);
    if (level >= 6) params.set('unit', note.unit_name);
    if (level >= 7) params.set('topic', note.topic_name);
    return `/catalog${params.size ? `?${params}` : ''}`;
  };
  return <>
    <nav className="reader-breadcrumbs" aria-label="Note location">
      <Link to={catalogUrl(1)}>{academicPath?.university_name || 'MSU'}</Link><span>›</span>
      <Link to={catalogUrl(2)}>{academicPath?.course_name || 'B.Sc.'}</Link><span>›</span>
      <Link to={catalogUrl(3)}>{academicPath?.year_name || 'First Year'}</Link><span>›</span>
      <Link to={catalogUrl(4)}>{academicPath?.semester_name || 'Semester 1'}</Link><span>›</span>
      <Link to={catalogUrl(5)}>{note.subject_name}</Link><span>›</span>
      <Link to={catalogUrl(6)}>{note.unit_name}</Link><span>›</span><Link to={catalogUrl(7)}>{note.topic_name}</Link>
    </nav>
    <div className="reader-toolbar"><Link to={catalogUrl(7)} className="back-link">← Back to {note.topic_name}</Link><div className="reader-actions">
      {note.language === 'both' && <div className="language-toggle" role="group" aria-label="Note language">
        <button type="button" aria-pressed={displayLanguage === 'en'} className={displayLanguage === 'en' ? 'active' : ''} onClick={() => setDisplayLanguage('en')}>English</button>
        <button type="button" aria-pressed={displayLanguage === 'hi'} className={displayLanguage === 'hi' ? 'active' : ''} onClick={() => setDisplayLanguage('hi')}>हिन्दी</button>
      </div>}
      <button className={`secondary-button ${saved ? 'is-saved' : ''}`} onClick={toggleSaved}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved' : 'Save note'}</button><button className="secondary-button print-button" onClick={() => window.print()}><Printer size={16} />Download PDF</button></div></div>
    {error && <div className="form-error">{error}</div>}
    <Notebook note={note} displayLanguage={displayLanguage} />
    <div className="reader-practice-link">
      <Link className="primary-button" to={`/practice?subjectId=${note.subject_id}&noteId=${note.id}`}>
        Open chapter question bank &amp; practice test <Target size={17} />
      </Link>
    </div>
    <nav className="topic-navigation" aria-label="Previous and next topic">
      {adjacent.previous ? <Link className="secondary-button" to={`/notes/${adjacent.previous.id}`}>← Previous topic<span>{adjacent.previous.topic_name}</span></Link> : <span />}
      {adjacent.next ? <Link className="secondary-button" to={`/notes/${adjacent.next.id}`}>Next topic →<span>{adjacent.next.topic_name}</span></Link> : <span />}
    </nav>
    <div className="reader-bottom"><div><h3>{completed ? 'This note is marked as read' : 'Finished reading?'}</h3><p>Your reading status is saved to your study progress.</p></div><button className={completed ? 'complete-button done' : 'complete-button'} onClick={toggleComplete}>{completed ? <><Check size={17} /> Read</> : 'Mark as read'}</button></div>
  </>;
}

function SavedPage() {
  const [notes, setNotes] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([api('/bookmarks'), api('/lecture-bookmarks')]).then(([savedNotes, savedLectures]) => {
      setNotes(savedNotes.notes);
      setLectures(savedLectures.lectures);
    }).catch((err) => setError(errorMessage(err)));
  }, []);
  return <><PageTitle eyebrow="YOUR COLLECTION" title="Saved for later." description="A little shelf of notes and lectures you want to return to." />{error && <div className="form-error">{error}</div>}{notes.length > 0 && <><div className="section-heading compact"><div><div className="eyebrow">STUDY NOTES</div><h2>Saved notes</h2></div></div><div className="note-grid">{notes.map((note) => <NoteCard key={note.id} note={note} />)}</div></>}{lectures.length > 0 && <><div className="section-heading compact"><div><div className="eyebrow">VIDEO LECTURES</div><h2>Saved lectures</h2></div></div><div className="saved-lecture-grid">{lectures.map((lecture) => <Link className="saved-lecture-card" key={lecture.id} to={`/lectures/units/${lecture.unit_id}?video=${lecture.id}`}><span className="eyebrow">{lecture.semester_name} · {lecture.subject_name}</span><strong>{lecture.title}</strong><small>{lecture.unit_title}{lecture.topic_title ? ` · ${lecture.topic_title}` : ''}</small><span>Open lecture <ArrowRight size={14} /></span></Link>)}</div></>}{!notes.length && !lectures.length && <EmptyState title="Your shelf is ready" text="Bookmark notes and lectures and they will be waiting here." />}</>;
}

function QuizPage() {
  const [searchParams] = useSearchParams();
  const requestedSubjectId = searchParams.get('subjectId');
  const requestedNoteId = searchParams.get('noteId');
  const [catalog, setCatalog] = useState(null);
  const [subjectId, setSubjectId] = useState(requestedSubjectId || '');
  const [questions, setQuestions] = useState([]);
  const [practiceNote, setPracticeNote] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    api('/catalog').then((data) => {
      setCatalog(data);
      const firstSubject = data.tree.find((row) => row.subject_id)?.subject_id;
      const requestedSubject = data.tree.find((row) => String(row.subject_id) === requestedSubjectId)?.subject_id;
      if (requestedSubject || firstSubject) setSubjectId(String(requestedSubject || firstSubject));
    }).catch((err) => setError(errorMessage(err)));
  }, [requestedSubjectId]);
  useEffect(() => {
    if (!requestedNoteId) {
      setPracticeNote(null);
      return;
    }
    let active = true;
    api(`/notes/${requestedNoteId}`)
      .then(({ note }) => { if (active) setPracticeNote(note); })
      .catch((err) => { if (active) setError(errorMessage(err)); });
    return () => { active = false; };
  }, [requestedNoteId]);
  useEffect(() => {
    if (!subjectId) return;
    setLoading(true);
    setResult(null);
    const noteFilter = requestedNoteId ? `?noteId=${encodeURIComponent(requestedNoteId)}` : '';
    api(`/subjects/${subjectId}/questions${noteFilter}`).then(({ questions: items }) => { setQuestions(items); setAnswers(Array(items.length).fill(-1)); }).catch((err) => setError(errorMessage(err))).finally(() => setLoading(false));
  }, [subjectId, requestedNoteId]);
  async function submit(event) {
    event.preventDefault();
    setError('');
    try {
      setResult(await api(`/subjects/${subjectId}/quiz-attempts`, { method: 'POST', body: JSON.stringify({ answers, ...(requestedNoteId ? { noteId: Number(requestedNoteId) } : {}) }) }));
    } catch (err) { setError(errorMessage(err)); }
  }
  const subjectNames = catalog?.tree.filter((row) => row.subject_id) || [];
  return <>
    <PageTitle eyebrow="PRACTICE & RECALL" title={requestedNoteId ? `${practiceNote?.title || 'Chapter'} practice test.` : 'A quick check-in.'} description={requestedNoteId ? `Question bank linked to ${practiceNote?.topic_name || 'this chapter'}.` : 'Low-pressure practice to help the ideas stick.'} actions={<div className="select-wrap"><select aria-label="Choose a subject" value={subjectId} disabled={Boolean(requestedNoteId)} onChange={(e) => setSubjectId(e.target.value)}>{subjectNames.map((row) => <option key={row.subject_id} value={row.subject_id}>{row.course_name} · {row.subject_name}</option>)}</select><ChevronDown size={16} /></div>} />
    {error && <div className="form-error">{error}</div>}
    {result && <div className="quiz-result"><div className="result-spark"><Sparkles /></div><div><span className="eyebrow">YOUR RESULT</span><h2>{result.score} out of {result.total} correct</h2><p>{result.score === result.total ? 'Wonderful work — you have this!' : 'Every try helps your understanding grow.'}</p></div><button className="secondary-button" onClick={() => { setResult(null); setAnswers(Array(questions.length).fill(-1)); }}>Try again</button></div>}
    {loading ? <div className="loading-card">Loading practice questions…</div> : questions.length ? <form className="quiz-form" onSubmit={submit}>{questions.map((question, index) => <fieldset className={`quiz-question ${result ? (result.results[index].correct ? 'answer-correct' : 'answer-wrong') : ''}`} key={question.id}><legend><span>QUESTION {String(index + 1).padStart(2, '0')}</span><strong>{question.prompt}</strong></legend><div className="quiz-options">{question.options.map((option, optionIndex) => <label className={answers[index] === optionIndex ? 'selected-option' : ''} key={optionIndex}><input type="radio" name={`q-${question.id}`} checked={answers[index] === optionIndex} disabled={Boolean(result)} onChange={() => setAnswers(answers.map((answer, i) => i === index ? optionIndex : answer))} /><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>{option}</label>)}</div>{result && <p className="answer-explanation">{result.results[index].correct ? 'Correct!' : `Review: option ${String.fromCharCode(65 + result.results[index].answerIndex)}.`} {result.results[index].explanation}</p>}</fieldset>)}{!result && <button className="primary-button submit-quiz" disabled={answers.some((answer) => answer < 0)}>Check my answers <ArrowRight size={17} /></button>}</form> : <EmptyState title="No practice questions yet" text="Your content editor can add questions as your course library grows." />}
  </>;
}

function AdminPage() {
  const [resource, setResource] = useState('notes');
  const [items, setItems] = useState([]);
  const [parents, setParents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [blocks, setBlocks] = useState([]);
  const [showPreview, setShowPreview] = useState(false);
  const [tab, setTab] = useState('content');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const info = resourceInfo[resource];

  async function loadContent() {
    const { items: currentItems } = await api(`/admin/content/${resource}`);
    setItems(currentItems);
  }
  useEffect(() => { loadContent().catch((err) => setNotice(errorMessage(err))); setEditing(null); setForm({}); setBlocks([]); }, [resource]);
  useEffect(() => {
    if (!info.parent) { setParents([]); return; }
    api(`/admin/content/${info.parent}`).then(({ items: parentItems }) => setParents(parentItems)).catch((err) => setNotice(errorMessage(err)));
  }, [resource]);

  function startNew() {
    setEditing('new');
    setShowPreview(false);
    setForm({ ...(info.parent ? { parentId: '' } : {}), ...(resource === 'notes' ? { title: '', language: 'en', status: 'draft', syllabus_status: 'provisional' } : { name: '', ...(resource === 'universities' ? { location: '' } : {}), ...(resource === 'subjects' ? { code: '' } : {}), ...(resource === 'units' || resource === 'topics' ? { position: 0 } : {}) }) });
    setBlocks([]);
    setNotice('');
  }
  function startEdit(item) {
    setEditing(item.id);
    setShowPreview(false);
    setForm({ ...item, ...(info.parent ? { parentId: item[`${info.parent === 'years' ? 'course' : info.parent.slice(0, -1)}_id`] || item.university_id || item.course_id || item.year_id || item.semester_id || item.subject_id || item.unit_id || item.topic_id } : {}) });
    if (resource === 'notes') {
      try { setBlocks(JSON.parse(item.content)); } catch { setBlocks([]); }
    } else setBlocks([]);
    setNotice('');
  }
  async function saveContent(event) {
    event.preventDefault();
    setBusy(true);
    setNotice('');
    const payload = { ...form, ...(resource === 'notes' ? { content: blocks } : {}) };
    try {
      await api(`/admin/content/${resource}${editing === 'new' ? '' : `/${editing}`}`, { method: editing === 'new' ? 'POST' : 'PUT', body: JSON.stringify(payload) });
      await loadContent();
      setEditing(null);
      setShowPreview(false);
      setNotice('Changes saved.');
    } catch (err) { setNotice(errorMessage(err)); }
    finally { setBusy(false); }
  }
  async function deleteItem(item) {
    if (!window.confirm(`Delete “${item.title || item.name}”? Related child content may also be removed.`)) return;
    try { await api(`/admin/content/${resource}/${item.id}`, { method: 'DELETE' }); await loadContent(); setNotice('Item deleted.'); }
    catch (err) { setNotice(errorMessage(err)); }
  }

  return <>
    <PageTitle eyebrow="CONTENT STUDIO" title="Build the learning path." description="Organize courses and create clear, notebook-style learning notes." actions={<button className="primary-button" onClick={startNew}><Plus size={17} /> Add {resource === 'notes' ? 'note' : resourceInfo[resource].label.slice(0, -1).toLowerCase()}</button>} />
    <div className="admin-tabs"><button className={tab === 'content' ? 'active' : ''} onClick={() => setTab('content')}>Course content</button><button className={tab === 'questions' ? 'active' : ''} onClick={() => setTab('questions')}>Practice questions</button><button className={tab === 'editorial' ? 'active' : ''} onClick={() => setTab('editorial')}>Notes review</button></div>
    {notice && <div className="admin-notice" role="status">{notice}<button onClick={() => setNotice('')}><X size={15} /></button></div>}
    {tab === 'content' ? <div className="admin-layout">
      <section className="admin-list-panel"><div className="admin-resource-select"><label htmlFor="resource">CONTENT TYPE</label><div className="select-wrap"><select id="resource" value={resource} onChange={(e) => setResource(e.target.value)}>{Object.entries(resourceInfo).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}</select><ChevronDown size={16} /></div></div>
        <div className="admin-list-heading"><strong>{info.label}</strong><span>{items.length}</span></div>
        {items.length ? items.map((item) => <div className={`admin-item ${editing === item.id ? 'chosen' : ''}`} key={item.id}><button className="admin-item-main" onClick={() => startEdit(item)}><span className="admin-item-title">{item.title || item.name}</span><small className={resource === 'notes' ? `admin-note-status ${item.status}` : ''}>{item.status || (item.code || item.location || (item.position !== undefined ? `Order ${item.position}` : 'Content item'))}</small></button><button className="text-button danger-text" onClick={() => deleteItem(item)}>Delete</button></div>) : <p className="empty-mini">Nothing here yet. Add the first item.</p>}
      </section>
      <section className="admin-editor-panel">
        {!editing ? <div className="editor-empty"><div className="editor-empty-icon"><BookOpen /></div><h3>Make room for a new idea.</h3><p>Select an item to edit or create a new {info.label.toLowerCase().replace(/s$/, '')}.</p><button className="secondary-button" onClick={startNew}><Plus size={16} /> Create new</button></div> :
          <form onSubmit={saveContent} className="admin-form"><div className="editor-form-header"><div><span className="eyebrow">{editing === 'new' ? 'NEW CONTENT' : 'EDIT CONTENT'}</span><h2>{editing === 'new' ? `Add ${info.label.toLowerCase().replace(/s$/, '')}` : `Edit ${form.title || form.name || 'item'}`}</h2></div><button type="button" className="icon-button" aria-label="Close editor" onClick={() => setEditing(null)}><X size={18} /></button></div>
            {info.parent && <label>{info.parentLabel}<select required value={form.parentId || ''} onChange={(e) => setForm({ ...form, parentId: e.target.value })}><option value="">Choose {info.parentLabel.toLowerCase()}…</option>{parents.map((parent) => <option key={parent.id} value={parent.id}>{parent.title || parent.name}</option>)}</select></label>}
            {info.fields.filter((field) => field !== 'content').map((field) => <label key={field}>{field === 'syllabus_status' ? 'Syllabus verification' : field.replaceAll('_', ' ').replace(/^\w/, (letter) => letter.toUpperCase())}
              {field === 'status' ? <select value={form[field] || 'draft'} onChange={(e) => setForm({ ...form, [field]: e.target.value })}><option value="draft">Draft — not visible to students</option><option value="published">Published</option></select>
                : field === 'language' ? <select value={form[field] || 'en'} onChange={(e) => setForm({ ...form, [field]: e.target.value })}><option value="en">English</option><option value="hi">Hindi</option><option value="both">Hindi + English</option></select>
                  : field === 'syllabus_status' ? <select value={form[field] || 'provisional'} onChange={(e) => setForm({ ...form, [field]: e.target.value })}><option value="provisional">Provisional — not yet verified</option><option value="verified">Verified against official syllabus</option></select>
                    : field === 'position' ? <input type="number" min="0" value={form[field] ?? 0} onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
                      : <input required value={form[field] || ''} onChange={(e) => setForm({ ...form, [field]: e.target.value })} />}</label>)}
            {resource === 'notes' && <><div className="editor-content-label"><div><strong>Notebook content</strong><p>Arrange explanations, formulas, examples, diagrams, and revision blocks.</p></div><div className="editor-content-actions"><span>{blocks.length} blocks</span><button type="button" className="text-button" onClick={() => setShowPreview(true)}>Preview note</button></div></div><BlockEditor blocks={blocks} onChange={setBlocks} /><div className="editor-preview"><span>LIVE NOTEBOOK PREVIEW</span><div className="preview-paper">{blocks.slice(0, 5).map((block, i) => <div className={block.type === 'heading' ? 'preview-heading' : block.type === 'formula' ? 'preview-formula' : ''} key={i}>{block.text || block.latex || block.title || block.label || '…'}</div>)}</div></div>{showPreview && <div className="preview-overlay" role="dialog" aria-modal="true" aria-label="Notebook preview"><div className="preview-dialog"><div className="preview-dialog-top"><strong>Notebook preview</strong><button type="button" className="secondary-button" onClick={() => setShowPreview(false)}>Back to editor</button></div><div className="preview-scroll"><Notebook note={{ title: form.title || 'Untitled note', language: form.language || 'en', subject_name: 'Content preview', unit_name: 'Notebook preview', syllabus_status: form.syllabus_status || 'provisional', content: blocks }} /></div></div></div>}</>}
            <div className="editor-actions"><button type="button" className="secondary-button" onClick={() => setEditing(null)}>Cancel</button><button className="primary-button" disabled={busy}>{busy ? 'Saving…' : editing === 'new' ? 'Create item' : 'Save changes'}<Check size={16} /></button></div>
          </form>}
      </section>
    </div> : tab === 'questions' ? <QuestionAdmin /> : <NoteEditorialReview />}
    <p className="admin-disclaimer">University syllabus status is editorial metadata. Do not mark material verified until checked against a current official syllabus document.</p>
  </>;
}

function NoteEditorialReview() {
  const [notes, setNotes] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [history, setHistory] = useState([]);
  const [editorialStatus, setEditorialStatus] = useState('draft');
  const [authoringMethod, setAuthoringMethod] = useState('unknown');
  const [reviewerNotes, setReviewerNotes] = useState('');
  const [checklist, setChecklist] = useState({});
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const checks = [
    ['academicAccuracy', 'Academic accuracy'],
    ['syllabusAlignment', 'Syllabus alignment'],
    ['naturalLanguage', 'Natural, understandable language'],
    ['bilingualParity', 'Hindi and English parity'],
    ['examplesAndSolutions', 'Worked examples and solutions'],
    ['formulasAndDerivations', 'Formulas and derivations'],
    ['diagramsAndLabels', 'Diagrams and labels'],
    ['examReadiness', 'Exam readiness'],
    ['sourceCitation', 'Source citations and page locators']
  ];
  const selected = notes.find((note) => String(note.id) === String(selectedId));

  async function loadNotes() {
    const query = filter === 'all' ? '' : `?status=${encodeURIComponent(filter)}`;
    const result = await api(`/admin/note-editorial${query}`);
    setNotes(result.notes);
    setSelectedId((current) => result.notes.some((note) => String(note.id) === String(current))
      ? current : String(result.notes[0]?.id || ''));
  }

  useEffect(() => { loadNotes().catch((err) => setNotice(errorMessage(err))); }, [filter]);
  useEffect(() => {
    if (!selected) {
      setHistory([]);
      setChecklist({});
      setEditorialStatus('draft');
      setAuthoringMethod('unknown');
      setReviewerNotes('');
      return;
    }
    setEditorialStatus(selected.editorial_status || 'draft');
    setAuthoringMethod(selected.authoring_method || 'unknown');
    setReviewerNotes(selected.reviewer_notes || '');
    setChecklist(selected.checklist || {});
    api(`/admin/note-editorial/${selected.id}/history`)
      .then(({ history: entries }) => setHistory(entries))
      .catch((err) => setNotice(errorMessage(err)));
  }, [selectedId, notes]);

  async function saveReview(event) {
    event.preventDefault();
    if (!selected) return;
    setBusy(true);
    setNotice('');
    try {
      await api(`/admin/notes/${selected.id}/editorial`, {
        method: 'PUT',
        body: JSON.stringify({ editorialStatus, authoringMethod, reviewerNotes, checklist })
      });
      await loadNotes();
      const result = await api(`/admin/note-editorial/${selected.id}/history`);
      setHistory(result.history);
      setNotice('Editorial review saved. Publication and syllabus verification remain separate.');
    } catch (err) { setNotice(errorMessage(err)); }
    finally { setBusy(false); }
  }

  return <div className="admin-layout">
    <section className="admin-list-panel">
      <div className="admin-resource-select"><label htmlFor="editorial-filter">REVIEW STATUS</label><div className="select-wrap"><select id="editorial-filter" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All notes</option><option value="draft">Draft</option><option value="reviewed">Reviewed</option><option value="approved">Approved</option></select><ChevronDown size={16} /></div></div>
      <div className="admin-list-heading"><strong>Notes awaiting or completing review</strong><span>{notes.length}</span></div>
      {notes.length ? notes.map((note) => <button type="button" className={`admin-item admin-item-main ${String(note.id) === String(selectedId) ? 'chosen' : ''}`} key={note.id} onClick={() => setSelectedId(String(note.id))}>
        <span className="admin-item-title">{note.title}</span>
        <small>{note.subject_name} · {note.unit_name} · {note.editorial_status}</small>
      </button>) : <p className="empty-mini">No notes match this filter.</p>}
    </section>
    <section className="admin-editor-panel">
      {!selected ? <div className="editor-empty"><div className="editor-empty-icon"><BookOpen /></div><h3>Select a note to review.</h3><p>Existing notes begin as editorial drafts until an administrator reviews them.</p></div> :
        <form onSubmit={saveReview} className="admin-form">
          <div className="editor-form-header"><div><span className="eyebrow">TEACHER-QUALITY REVIEW</span><h2>{selected.title}</h2><p>{selected.subject_name} · {selected.unit_name} · {selected.topic_name}</p></div></div>
          <label>Content provenance<select value={authoringMethod} onChange={(event) => setAuthoringMethod(event.target.value)}><option value="unknown">Unknown — not yet confirmed</option><option value="ai_assisted">AI-assisted draft</option><option value="mixed">Human and AI collaboration</option><option value="human_authored">Human-authored</option></select></label>
          <label>Editorial status<select value={editorialStatus} onChange={(event) => setEditorialStatus(event.target.value)}><option value="draft">Draft — not reviewed</option><option value="reviewed">Reviewed — all checks passed</option><option value="approved">Approved — all checks passed and reviewer note supplied</option></select></label>
          <div className="editor-content-label"><div><strong>Academic and editorial checklist</strong><p>Mark each item only after checking the actual note content and its source.</p></div><span>{checks.filter(([key]) => checklist[key] === true).length}/9</span></div>
          <div className="quiz-options">{checks.map(([key, label]) => <label key={key} className={checklist[key] ? 'selected-option' : ''}><input type="checkbox" checked={checklist[key] === true} onChange={(event) => setChecklist((current) => ({ ...current, [key]: event.target.checked }))} /><span>{label}</span></label>)}</div>
          <label>Reviewer notes<textarea rows="4" value={reviewerNotes} onChange={(event) => setReviewerNotes(event.target.value)} placeholder="Record what was checked, corrected or still needs attention." /></label>
          <div className="editor-actions"><button className="primary-button" disabled={busy}>{busy ? 'Saving…' : 'Save review'}<Check size={16} /></button></div>
          <div className="editor-content-label"><div><strong>Review history</strong><p>Previous review decisions and their provenance.</p></div><span>{history.length} entries</span></div>
          {history.length ? history.map((entry) => <div className="admin-item" key={entry.id}><span className="admin-item-title">{entry.new_status} · {entry.authoring_method}</span><small>{entry.reviewer_name || 'Administrator'} · {new Date(entry.created_at).toLocaleString()}</small>{entry.reviewer_notes && <p>{entry.reviewer_notes}</p>}</div>) : <p className="empty-mini">No review history yet.</p>}
        </form>}
    </section>
  </div>;
}

function QuestionAdmin() {
  const [items, setItems] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ subjectId: '', prompt: '', optionsText: '', answerIndex: 0, explanation: '', difficulty: 'medium' });
  const [notice, setNotice] = useState('');
  async function load() {
    const [{ questions }, catalog] = await Promise.all([api('/admin/questions'), api('/catalog')]);
    setItems(questions);
    setSubjects(catalog.tree.filter((row) => row.subject_id));
    if (!form.subjectId && catalog.tree.find((row) => row.subject_id)) setForm((old) => ({ ...old, subjectId: String(catalog.tree.find((row) => row.subject_id).subject_id) }));
  }
  useEffect(() => { load().catch((err) => setNotice(errorMessage(err))); }, []);
  async function submit(event) {
    event.preventDefault();
    try {
      await api(editingId ? `/admin/questions/${editingId}` : '/admin/questions', { method: editingId ? 'PUT' : 'POST', body: JSON.stringify({ subjectId: Number(form.subjectId), prompt: form.prompt, options: form.optionsText.split('\n').filter((x) => x.trim()), answerIndex: Number(form.answerIndex), explanation: form.explanation, difficulty: form.difficulty }) });
      const wasEditing = Boolean(editingId);
      setEditingId(null);
      setForm({ ...form, prompt: '', optionsText: '', answerIndex: 0, explanation: '' });
      await load();
      setNotice(wasEditing ? 'Practice question updated.' : 'Practice question added.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function deleteQuestion(id) {
    if (!window.confirm('Delete this practice question?')) return;
    try {
      await api(`/admin/questions/${id}`, { method: 'DELETE' });
      await load();
      setNotice('Question deleted.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  function editQuestion(item) {
    setEditingId(item.id);
    setForm({ subjectId: String(item.subject_id), prompt: item.prompt, optionsText: item.options.join('\n'), answerIndex: item.answer_index, explanation: item.explanation, difficulty: item.difficulty });
    setNotice('');
  }
  return <div className="question-admin"><form className="question-admin-form" onSubmit={submit}><div className="eyebrow">{editingId ? 'EDIT PRACTICE QUESTION' : 'CREATE A PRACTICE QUESTION'}</div><h2>{editingId ? 'Refine this question.' : 'Write a quick check.'}</h2><label>Subject<select required value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })}>{subjects.map((s) => <option key={s.subject_id} value={s.subject_id}>{s.course_name} · {s.subject_name}</option>)}</select></label><label>Question<textarea required rows="3" value={form.prompt} onChange={(e) => setForm({ ...form, prompt: e.target.value })} /></label><label>Answer options <small>Enter one option per line (at least two).</small><textarea required rows="4" value={form.optionsText} onChange={(e) => setForm({ ...form, optionsText: e.target.value })} /></label><label>Correct option number (starting at 1)<input type="number" min="1" value={Number(form.answerIndex) + 1} onChange={(e) => setForm({ ...form, answerIndex: Math.max(0, Number(e.target.value) - 1) })} /></label><label>Explanation<textarea rows="2" value={form.explanation} onChange={(e) => setForm({ ...form, explanation: e.target.value })} /></label><label>Difficulty<select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}><option>easy</option><option>medium</option><option>hard</option></select></label>{notice && <p className="admin-notice">{notice}</p>}<div className="question-form-actions"><button className="primary-button">{editingId ? 'Save question' : 'Add question'} <Plus size={16} /></button>{editingId && <button type="button" className="secondary-button" onClick={() => { setEditingId(null); setForm({ ...form, prompt: '', optionsText: '', answerIndex: 0, explanation: '' }); }}>Cancel</button>}</div></form><section className="question-admin-list"><div className="eyebrow">QUESTION BANK</div><h2>{items.length} {items.length === 1 ? 'question' : 'questions'}</h2>{items.map((item) => <article className="question-row" key={item.id}><div className="question-row-top"><span className="question-tag">{item.difficulty}</span><div className="question-row-actions"><button className="text-button" onClick={() => editQuestion(item)}>Edit</button><button className="text-button danger-text" onClick={() => deleteQuestion(item.id)}>Delete</button></div></div><p>{item.prompt}</p><small>{item.options.length} answer options · answer {String.fromCharCode(65 + item.answer_index)}</small></article>)}</section></div>;
}

function EmptyState({ title, text }) {
  return <div className="empty-state"><div><CircleHelp size={25} /></div><h3>{title}</h3><p>{text}</p></div>;
}

function AccessDenied() {
  return <EmptyState title="This space is for administrators" text="Your student account can explore courses and practice questions. Ask your administrator for content studio access." />;
}

export default App;
