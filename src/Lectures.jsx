import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, CirclePlay, ExternalLink, ListVideo, Pencil, Play, Plus, Save, Search, Trash2 } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api, errorMessage } from './api.js';

let youtubeApiPromise;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        resolve(window.YT);
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('The YouTube player could not be initialized. Use the YouTube player controls or open the video directly.'));
      document.head.appendChild(script);
    });
  }
  return youtubeApiPromise;
}

function VideoFrame({ video, onProgress, onComplete, speed }) {
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const lastSavedAt = useRef(0);
  const [playerError, setPlayerError] = useState('');

  useEffect(() => {
    setPlayerError('');
    if (video.source.kind === 'youtube' && containerRef.current) {
      let disposed = false;
      let timer;
      loadYouTubeApi().then((YT) => {
        if (disposed || !containerRef.current) return;
        const player = new YT.Player(containerRef.current, {
          videoId: video.source.embedUrl.split('/').pop().split('?')[0],
          playerVars: { playsinline: 1, origin: window.location.origin },
          events: {
            onReady: (event) => {
              playerRef.current = event.target;
              if (video.last_position_seconds > 0) event.target.seekTo(video.last_position_seconds, true);
              event.target.setPlaybackRate(Number(speed));
              timer = window.setInterval(() => {
                if (event.target.getPlayerState() !== YT.PlayerState.PLAYING) return;
                const current = Math.floor(event.target.getCurrentTime());
                if (Date.now() - lastSavedAt.current >= 5000) {
                  lastSavedAt.current = Date.now();
                  onProgress(current);
                }
              }, 3000);
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.ENDED) {
                const duration = Math.floor(event.target.getDuration());
                onComplete(duration);
              }
            }
          }
        });
        playerRef.current = player;
      }).catch((error) => {
        if (!disposed) setPlayerError(errorMessage(error));
      });
      return () => {
        disposed = true;
        window.clearInterval(timer);
        playerRef.current?.destroy?.();
        playerRef.current = null;
      };
    }
    return undefined;
  }, [video.id, video.source.kind, video.source.embedUrl]);

  useEffect(() => {
    playerRef.current?.setPlaybackRate?.(Number(speed));
    if (videoRef.current) videoRef.current.playbackRate = Number(speed);
  }, [speed]);

  if (video.source.kind === 'direct') {
    return <>
      <video
        ref={videoRef}
        className="lecture-video"
        src={video.video_url}
        poster={video.thumbnail_url || undefined}
        controls
        playsInline
        onLoadedMetadata={(event) => {
          if (video.last_position_seconds > 0) event.currentTarget.currentTime = video.last_position_seconds;
          event.currentTarget.playbackRate = Number(speed);
        }}
        onTimeUpdate={(event) => {
          const current = Math.floor(event.currentTarget.currentTime);
          if (Date.now() - lastSavedAt.current >= 5000) {
            lastSavedAt.current = Date.now();
            onProgress(current);
          }
        }}
        onEnded={(event) => onComplete(Math.floor(event.currentTarget.duration || 0))}
      />
      {playerError && <p className="lecture-player-error" role="alert">{playerError}</p>}
    </>;
  }
  if (video.source.embedUrl) {
    return <>
      <div className="lecture-player-frame">
        {playerError
          ? <iframe className="lecture-embed" src={video.source.embedUrl} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          : <div ref={containerRef} className="lecture-embed" title={video.title} />}
      </div>
      {playerError && <p className="lecture-player-error" role="alert">{playerError}</p>}
    </>;
  }
  return <div className="lecture-external-card">
    {video.thumbnail_url && <img src={video.thumbnail_url} alt="" />}
    <CirclePlay size={34} />
    <p>This video is hosted on an external player.</p>
    <a className="primary-button" href={video.video_url} target="_blank" rel="noreferrer">Open lecture <ExternalLink size={15} /></a>
  </div>;
}

function formatDuration(seconds) {
  if (!Number.isFinite(Number(seconds)) || Number(seconds) <= 0) return 'Duration not listed';
  const minutes = Math.floor(Number(seconds) / 60);
  const remainder = Number(seconds) % 60;
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
}

function videoPreviewSource(value) {
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    const id = host === 'youtu.be'
      ? url.pathname.split('/').filter(Boolean)[0]
      : ['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)
        ? url.searchParams.get('v') || url.pathname.match(/\/(?:embed|shorts)\/([^/]+)/)?.[1]
        : null;
    if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) return { kind: 'youtube', url: `https://www.youtube-nocookie.com/embed/${id}` };
    if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) return { kind: 'direct', url: url.href };
    return { kind: 'external', url: url.href };
  } catch {
    return null;
  }
}

function ResourceSection({ title, type, resources, emptyText }) {
  const matches = resources.filter((resource) => resource.resource_type === type);
  return <section className="lecture-resource-card">
    <h3>{title}</h3>
    {matches.length ? <ul>{matches.map((resource) => <li key={resource.id}>
      {resource.resource_url.startsWith('/notes/') ? <Link to={resource.resource_url}>{resource.label} <ArrowRight size={13} /></Link>
        : resource.resource_url ? <a href={resource.resource_url} target="_blank" rel="noreferrer">{resource.label} <ExternalLink size={13} /></a>
          : <span>{resource.label}</span>}
    </li>)}</ul> : <p>{emptyText}</p>}
  </section>;
}

export function LectureLibraryPage() {
  const [catalog, setCatalog] = useState(null);
  const [universityId, setUniversityId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [syllabus, setSyllabus] = useState(null);
  const [filters, setFilters] = useState({ yearId: '', semesterId: '', subjectId: '', paperId: '', unitId: '', topicId: '' });
  const [searchText, setSearchText] = useState('');
  const [search, setSearch] = useState('');
  const [view, setView] = useState('all');
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/catalog').then((result) => {
      setCatalog(result);
      const preferred = result.tree.find((row) => row.course_name === 'B.Sc.' && row.course_id);
      const first = result.tree.find((row) => row.course_id);
      const selected = preferred || first;
      if (selected) {
        setUniversityId(String(selected.university_id));
        setCourseId(String(selected.course_id));
      }
    }).catch((err) => setError(errorMessage(err)));
  }, []);

  useEffect(() => {
    let active = true;
    setSyllabus(null);
    setFilters({ yearId: '', semesterId: '', subjectId: '', paperId: '', unitId: '', topicId: '' });
    setError('');
    if (!courseId) return () => { active = false; };
    api(`/syllabus?courseId=${encodeURIComponent(courseId)}`)
      .then((result) => { if (active) setSyllabus(result); })
      .catch((err) => { if (active) setError(errorMessage(err)); });
    return () => { active = false; };
  }, [courseId]);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(searchText.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    if (!courseId) {
      setLectures([]);
      setLoading(false);
      return undefined;
    }
    let active = true;
    const query = new URLSearchParams({ courseId, view, ...(search ? { search } : {}) });
    for (const [key, value] of Object.entries(filters)) if (value) query.set(key, value);
    setLoading(true);
    api(`/lectures/library?${query}`)
      .then(({ lectures: results }) => {
        if (active) {
          setLectures(results);
          setError('');
        }
      })
      .catch((err) => { if (active) setError(errorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [courseId, filters, search, view]);

  const tree = catalog?.tree || [];
  const universities = [...new Map(tree.filter((row) => row.university_id).map((row) =>
    [String(row.university_id), { id: String(row.university_id), name: row.university_name }]
  )).values()];
  const courses = [...new Map(tree.filter((row) => row.course_id && (!universityId || String(row.university_id) === universityId)).map((row) =>
    [String(row.course_id), { id: String(row.course_id), name: row.course_name }]
  )).values()];
  const semesters = syllabus?.semesters || [];
  const years = [...new Map(semesters.map((item) => [String(item.year_id), { id: String(item.year_id), name: item.year_name }])).values()];
  const semesterOptions = semesters.filter((item) => !filters.yearId || String(item.year_id) === filters.yearId);
  const matchingSemesters = semesterOptions.filter((item) => !filters.semesterId || String(item.id) === filters.semesterId);
  const papers = matchingSemesters.flatMap((item) => item.papers)
    .filter((paper) => !filters.subjectId || String(paper.subject_id) === filters.subjectId)
    .filter((paper) => !filters.paperId || String(paper.id) === filters.paperId);
  const units = papers.flatMap((paper) => paper.units.map((unit) => ({
    ...unit,
    paper,
    semester_name: matchingSemesters.find((item) => item.id === paper.semester_id)?.name
  }))).filter((unit) => !filters.unitId || String(unit.id) === filters.unitId);
  const subjectOptions = [...new Map(matchingSemesters.flatMap((item) => item.papers).map((paper) =>
    [String(paper.subject_id), { id: String(paper.subject_id), name: paper.subject_name }]
  )).values()];
  const paperOptions = matchingSemesters.flatMap((item) => item.papers)
    .filter((paper) => !filters.subjectId || String(paper.subject_id) === filters.subjectId);
  const unitOptions = paperOptions.filter((paper) => !filters.paperId || String(paper.id) === filters.paperId)
    .flatMap((paper) => paper.units.map((unit) => ({ ...unit, paper })));
  const topicOptions = unitOptions.filter((unit) => !filters.unitId || String(unit.id) === filters.unitId)
    .flatMap((unit) => unit.topics);
  const visibleUnits = units.filter((unit) => !filters.topicId || unit.topics.some((topic) => String(topic.id) === filters.topicId));

  function updateFilter(key, value) {
    setFilters((current) => ({
      ...current,
      [key]: value,
      ...(key === 'yearId' ? { semesterId: '', subjectId: '', paperId: '', unitId: '', topicId: '' } : {}),
      ...(key === 'semesterId' ? { subjectId: '', paperId: '', unitId: '', topicId: '' } : {}),
      ...(key === 'subjectId' ? { paperId: '', unitId: '', topicId: '' } : {}),
      ...(key === 'paperId' ? { unitId: '', topicId: '' } : {}),
      ...(key === 'unitId' ? { topicId: '' } : {})
    }));
  }

  const views = [
    ['all', 'All lectures'],
    ['recent', 'Recently added'],
    ['continue', 'Continue watching'],
    ['completed', 'Completed'],
    ['bookmarked', 'Bookmarked']
  ];

  return <div className="lecture-library">
    <header className="lecture-library-hero"><div><div className="eyebrow">YOUR DEDICATED VIDEO LIBRARY</div><h1>Learn at your own pace.</h1><p>Find a lecture by course, paper, unit, or topic — then continue right where you left off.</p></div><div className="lecture-hero-icon"><Play size={27} fill="currentColor" /></div></header>
    {error && <div className="form-error">{error}</div>}
    <label className="lecture-search-field"><Search size={17} /><input type="search" placeholder="Search title, subject, unit, or topic…" value={searchText} onChange={(event) => setSearchText(event.target.value)} /></label>
    <div className="lecture-library-filters">
      <label>University<select value={universityId} onChange={(event) => {
        const nextUniversity = event.target.value;
        const nextCourse = tree.find((row) => String(row.university_id) === nextUniversity && row.course_id);
        setUniversityId(nextUniversity);
        setCourseId(nextCourse ? String(nextCourse.course_id) : '');
      }}><option value="">Choose university</option>{universities.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <label>Course<select value={courseId} onChange={(event) => setCourseId(event.target.value)}><option value="">Choose course</option>{courses.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <label>Year<select value={filters.yearId} onChange={(event) => updateFilter('yearId', event.target.value)}><option value="">All years</option>{years.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <label>Semester<select value={filters.semesterId} onChange={(event) => updateFilter('semesterId', event.target.value)}><option value="">All semesters</option>{semesterOptions.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <label>Subject<select value={filters.subjectId} onChange={(event) => updateFilter('subjectId', event.target.value)}><option value="">All subjects</option>{subjectOptions.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <label>Paper<select value={filters.paperId} onChange={(event) => updateFilter('paperId', event.target.value)}><option value="">All papers</option>{paperOptions.map((item) => <option value={item.id} key={item.id}>{item.paper_title || `${item.subject_name} paper`}</option>)}</select></label>
      <label>Unit<select value={filters.unitId} onChange={(event) => updateFilter('unitId', event.target.value)}><option value="">All units</option>{unitOptions.map((item) => <option value={item.id} key={item.id}>Unit {item.position} · {item.title}</option>)}</select></label>
      <label>Topic<select value={filters.topicId} onChange={(event) => updateFilter('topicId', event.target.value)}><option value="">All topics</option>{topicOptions.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label>
    </div>
    <nav className="lecture-library-tabs" aria-label="Lecture lists">{views.map(([key, label]) => <button key={key} className={view === key ? 'active' : ''} onClick={() => setView(key)}>{label}</button>)}</nav>
    {syllabus && <section className="lecture-unit-catalog"><div className="section-heading compact"><div><div className="eyebrow">UNIT-WISE PLAYLISTS</div><h2>Explore by syllabus unit</h2></div><span className="lecture-result-count">{visibleUnits.length} units</span></div>
      {visibleUnits.length ? <div className="lecture-library-grid">{visibleUnits.map((unit) => <Link className="lecture-library-card" to={`/lectures/units/${unit.id}`} key={unit.id}><span className="eyebrow">{unit.paper.subject_name} · {unit.semester_name}</span><h2>{unit.position ? `Unit ${unit.position}: ` : ''}{unit.title}</h2><p>{unit.paper.paper_title || 'Syllabus paper'} · {unit.topics.length} topics</p><span>{unit.lecture_count} published {unit.lecture_count === 1 ? 'lecture' : 'lectures'} <ArrowRight size={14} /></span></Link>)}</div> : <div className="lecture-empty"><ListVideo size={26} /><h2>No syllabus units match these filters</h2><p>Select another semester, subject, or paper to explore available playlists.</p></div>}
    </section>}
    <section className="lecture-results-section"><div className="section-heading compact"><div><div className="eyebrow">{views.find(([key]) => key === view)?.[1].toUpperCase()}</div><h2>Video lectures</h2></div><span className="lecture-result-count">{lectures.length} {lectures.length === 1 ? 'lecture' : 'lectures'}</span></div>
      {loading ? <div className="loading-card">Finding published lectures…</div> : lectures.length ? <div className="lecture-result-grid">{lectures.map((lecture) => {
        const percent = lecture.duration_seconds ? Math.min(100, Math.round(lecture.last_position_seconds / lecture.duration_seconds * 100)) : 0;
        return <article className="lecture-result-card" key={lecture.id}>
          <Link className="lecture-result-thumb" to={`/lectures/units/${lecture.unit_id}?video=${lecture.id}`} aria-label={`Watch ${lecture.title}`}>{lecture.thumbnail_url ? <img src={lecture.thumbnail_url} alt="" /> : <span><CirclePlay size={30} /></span>}<span className="lecture-duration">{formatDuration(lecture.duration_seconds)}</span></Link>
          <div className="lecture-result-copy"><div className="lecture-result-tags"><span>{lecture.subject_name}</span><span>{lecture.semester_name}</span></div><Link to={`/lectures/units/${lecture.unit_id}?video=${lecture.id}`}><h3>{lecture.title}</h3></Link><p>{lecture.unit_position ? `Unit ${lecture.unit_position}: ` : ''}{lecture.unit_title}{lecture.topic_title ? ` · ${lecture.topic_title}` : ''}</p>
            {lecture.last_position_seconds > 0 && !lecture.completed && <div className="lecture-card-progress"><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><small>Continue · {formatDuration(lecture.last_position_seconds)}</small></div>}
            <Link className="lecture-result-action" to={`/lectures/units/${lecture.unit_id}?video=${lecture.id}`}>{lecture.completed ? <><Check size={14} /> Watch again</> : lecture.last_position_seconds > 0 ? 'Continue watching' : 'Watch lecture'} <ArrowRight size={14} /></Link>
          </div>
        </article>;
      })}</div> : <div className="lecture-empty"><ListVideo size={28} /><h2>{view === 'all' || view === 'recent' ? 'No published lectures found' : `No ${views.find(([key]) => key === view)?.[1].toLowerCase()} lectures`}</h2><p>Try changing the filters or search. Published lectures added to the syllabus will appear here automatically.</p></div>}
    </section>
  </div>;
}

export function UnitLecturesPage() {
  const { unitId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [selectedId, setSelectedId] = useState('');
  const [speed, setSpeed] = useState('1');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api(`/syllabus/units/${unitId}/lectures`).then((result) => {
      setData(result);
      const requested = searchParams.get('video');
      const selected = result.videos.find((video) => String(video.id) === requested) || result.videos[0];
      setSelectedId(selected ? String(selected.id) : '');
    }).catch((err) => setError(errorMessage(err)));
  }, [unitId]);

  const selected = data?.videos.find((video) => String(video.id) === selectedId);
  const videoIndex = data?.videos.findIndex((video) => String(video.id) === selectedId) ?? -1;
  const topicGroups = useMemo(() => {
    const groups = new Map();
    for (const video of data?.videos || []) {
      const key = video.topic_id || 'unit';
      const label = video.topic_title || 'Unit overview';
      if (!groups.has(key)) groups.set(key, { key, label, videos: [] });
      groups.get(key).videos.push(video);
    }
    return [...groups.values()];
  }, [data]);

  function chooseVideo(id) {
    setSelectedId(String(id));
    setSearchParams({ video: String(id) }, { replace: true });
    setError('');
  }

  async function saveProgress(lastPositionSeconds, completed) {
    if (!selected) return;
    try {
      const progress = await api(`/lectures/${selected.id}/progress`, {
        method: 'PUT',
        body: JSON.stringify({ lastPositionSeconds, ...(completed === undefined ? {} : { completed }) })
      });
      setData((current) => ({ ...current, videos: current.videos.map((video) => video.id === selected.id
        ? { ...video, last_position_seconds: progress.lastPositionSeconds, completed: progress.completed }
        : video), progress: { ...current.progress,
        completed: current.videos.filter((video) => video.id === selected.id ? progress.completed : video.completed).length,
        percent: Math.round(current.videos.filter((video) => video.id === selected.id ? progress.completed : video.completed).length / current.videos.length * 100)
      } }));
      if (completed) setError('Lecture marked complete.');
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function toggleBookmark() {
    if (!selected) return;
    setBusy(true);
    try {
      await api(`/lecture-bookmarks/${selected.id}`, { method: selected.bookmarked ? 'DELETE' : 'PUT' });
      setData((current) => ({ ...current, videos: current.videos.map((video) => video.id === selected.id
        ? { ...video, bookmarked: !video.bookmarked } : video) }));
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }

  if (error && !data) return <><Link className="back-link" to="/syllabus"><ArrowLeft size={15} /> Syllabus</Link><div className="form-error">{error}</div></>;
  if (!data) return <div className="loading-card">Loading unit lectures…</div>;
  const resources = data.resources;

  return <div className="lecture-page">
    <Link className="back-link" to="/syllabus"><ArrowLeft size={15} /> Back to syllabus</Link>
    <header className="lecture-unit-heading">
      <div className="eyebrow">{data.unit.course_name} · {data.unit.semester_name} · {data.unit.subject_name}</div>
      <h1>{data.unit.position ? `Unit ${data.unit.position}: ` : ''}{data.unit.title}</h1>
      <p>{data.unit.paper_title || 'Syllabus paper'}{data.unit.paper_code ? ` · ${data.unit.paper_code}` : ''} · {data.unit.topics.length} topics</p>
      <div className="lecture-unit-progress"><span><strong>{data.progress.completed}/{data.progress.total}</strong> lectures completed</span><div className="progress-track"><span style={{ width: `${data.progress.percent}%` }} /></div><strong>{data.progress.percent}%</strong></div>
    </header>
    <section className="lecture-layout">
      <div className="lecture-main">
        {selected ? <>
          <VideoFrame key={selected.id} video={selected} speed={speed} onProgress={(position) => saveProgress(position)} onComplete={(position) => saveProgress(position, true)} />
          <div className="lecture-player-controls">{['youtube', 'direct'].includes(selected.source.kind) && <label>Playback speed<select aria-label="Playback speed" value={speed} onChange={(event) => setSpeed(event.target.value)}>{['0.5', '0.75', '1', '1.25', '1.5', '1.75', '2'].map((value) => <option key={value} value={value}>{value}×</option>)}</select></label>}<button className={`secondary-button ${selected.bookmarked ? 'is-saved' : ''}`} onClick={toggleBookmark} disabled={busy}><Bookmark size={15} fill={selected.bookmarked ? 'currentColor' : 'none'} />{selected.bookmarked ? 'Bookmarked' : 'Bookmark'}</button><button className={`complete-button ${selected.completed ? 'done' : ''}`} onClick={() => saveProgress(selected.last_position_seconds || 0, !selected.completed)}>{selected.completed ? <><Check size={15} /> Completed</> : 'Mark completed'}</button></div>
          <div className="lecture-title-row"><div><span className="eyebrow">{selected.topic_title || 'UNIT LECTURE'} · {selected.language === 'hi' ? 'हिंदी' : selected.language === 'both' ? 'Hindi + English' : selected.language === 'other' ? 'Other' : 'English'} · {formatDuration(selected.duration_seconds)}{selected.instructor_name ? ` · ${selected.instructor_name}` : ''}</span><h2>{selected.title}</h2><p>{selected.description || 'No description provided.'}</p></div><div className="lecture-next-actions"><button className="secondary-button" disabled={videoIndex <= 0} onClick={() => chooseVideo(data.videos[videoIndex - 1].id)}>Previous</button><button className="secondary-button" disabled={videoIndex < 0 || videoIndex >= data.videos.length - 1} onClick={() => chooseVideo(data.videos[videoIndex + 1].id)}>Next <ArrowRight size={14} /></button></div></div>
        </> : <div className="lecture-empty"><ListVideo size={28} /><h2>No published lectures yet</h2><p>Videos added by your administrator will appear here.</p></div>}
        {error && <div className={error === 'Lecture marked complete.' ? 'lecture-success' : 'form-error'} role="status">{error}</div>}
        <section className="lecture-section-card"><div className="eyebrow">UNIT OVERVIEW</div><h2>Topics in this unit</h2>{data.unit.topics.length ? <ol>{data.unit.topics.map((topic) => <li key={topic.id}>{topic.position ? `${topic.position}. ` : ''}{topic.title}</li>)}</ol> : <p>No topic titles have been transcribed for this unit.</p>}</section>
        <section className="lecture-resource-grid">
          <ResourceSection title="Handwritten notes" type="notes" resources={resources} emptyText="No notes are linked to this syllabus unit yet." />
          <ResourceSection title="Diagrams" type="diagram" resources={resources} emptyText="No diagrams are linked yet." />
          <ResourceSection title="Solved examples" type="notes" resources={resources} emptyText="Add solved examples within a linked note." />
          <ResourceSection title="Practice questions" type="quiz" resources={resources} emptyText="No practice resources are linked yet." />
          <ResourceSection title="MCQs" type="mcq" resources={resources} emptyText="No MCQ resources are linked yet." />
          <ResourceSection title="Revision summary" type="pdf" resources={resources} emptyText="No revision summary is linked yet." />
          <ResourceSection title="Audio learning" type="audio" resources={resources} emptyText="Audio learning is not available for this unit yet." />
        </section>
      </div>
      <aside className="lecture-playlist-panel">
        <div className="lecture-playlist-heading"><div><span className="eyebrow">LONG VIDEO LECTURES</span><h2>Unit playlist</h2></div><span>{data.videos.length}</span></div>
        {topicGroups.map((group) => <section className="lecture-topic-list" key={group.key}><h3>{group.label}</h3>{group.videos.map((video) => <button key={video.id} className={`lecture-list-item ${video.id === selected?.id ? 'active' : ''}`} onClick={() => chooseVideo(video.id)}><span className="lecture-list-thumb">{video.thumbnail_url ? <img src={video.thumbnail_url} alt="" /> : <CirclePlay size={20} />}</span>        <span className="lecture-list-copy"><strong>{video.title}</strong><small>{video.playlist_title || formatDuration(video.duration_seconds)}{video.completed ? ' · Completed' : ''}{video.last_position_seconds > 0 && !video.completed ? ` · resume at ${formatDuration(video.last_position_seconds)}` : ''}</small></span><CirclePlay size={15} /></button>)}</section>)}
      </aside>
    </section>
  </div>;
}

const blankLecture = () => ({ unitId: '', topicId: '', playlistId: '', title: '', description: '', instructorName: '', videoUrl: '', durationSeconds: '', language: 'en', position: 0, thumbnailUrl: '', status: 'draft' });

export function LectureManagerPage() {
  const [filters, setFilters] = useState({ semesterId: '', subjectId: '', unitId: '', topicId: '' });
  const [data, setData] = useState({ lectures: [], units: [], playlists: [], coverage: [], recent: [], summary: { total: 0, published: 0, draft: 0, subjects: [], semesters: [] }, filterOptions: { semesters: [], subjects: [] } });
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blankLecture());
  const [playlistTitle, setPlaylistTitle] = useState('');
  const [notice, setNotice] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function load() {
    const query = new URLSearchParams(Object.fromEntries(Object.entries(filters).filter(([, value]) => value)));
    const result = await api(`/admin/lectures${query.size ? `?${query}` : ''}`);
    setData(result);
    setLoading(false);
    return result;
  }
  useEffect(() => {
    setLoading(true);
    load().catch((err) => { setNotice(errorMessage(err)); setLoading(false); });
  }, [filters]);

  const semesters = data.filterOptions.semesters;
  const subjects = data.filterOptions.subjects.filter((item) => !filters.semesterId || String(item.semester_id) === filters.semesterId);
  const units = data.units;
  const selectedUnit = units.find((unit) => String(unit.unit_id) === String(form.unitId));
  const playlists = data.playlists.filter((item) => String(item.unit_id) === String(form.unitId));
  const previewSource = videoPreviewSource(form.videoUrl);
  const missingLectures = data.coverage.filter((item) => item.published_count === 0);

  function setFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value, ...(key === 'semesterId' ? { subjectId: '', unitId: '', topicId: '' } : {}), ...(key === 'subjectId' ? { unitId: '', topicId: '' } : {}), ...(key === 'unitId' ? { topicId: '' } : {}) }));
  }
  function editLecture(lecture) {
    setEditing(lecture.id);
    setForm({ unitId: String(lecture.unit_id), topicId: lecture.topic_id ? String(lecture.topic_id) : '',
      playlistId: lecture.playlist_id ? String(lecture.playlist_id) : '', title: lecture.title, description: lecture.description,
      instructorName: lecture.instructor_name || '', videoUrl: lecture.video_url, durationSeconds: lecture.duration_seconds ?? '', language: lecture.language,
      position: lecture.position, thumbnailUrl: lecture.thumbnail_url, status: lecture.status });
    setNotice('');
    setShowPreview(false);
  }
  function newLecture() {
    setEditing('new');
    setForm({ ...blankLecture(), unitId: filters.unitId || units[0]?.unit_id?.toString() || '' });
    setNotice('');
    setShowPreview(false);
  }
  async function saveLecture(event) {
    event.preventDefault();
    setBusy(true);
    setNotice('');
    try {
      const payload = { ...form, unitId: Number(form.unitId), topicId: form.topicId ? Number(form.topicId) : null,
        playlistId: form.playlistId ? Number(form.playlistId) : null,
        durationSeconds: form.durationSeconds === '' ? null : Number(form.durationSeconds), position: Number(form.position) };
      await api(editing === 'new' ? '/admin/lectures' : `/admin/lectures/${editing}`, {
        method: editing === 'new' ? 'POST' : 'PUT', body: JSON.stringify(payload)
      });
      await load();
      setEditing(null);
      setNotice('Video lecture saved.');
    } catch (err) { setNotice(errorMessage(err)); }
    finally { setBusy(false); }
  }
  async function deleteLecture(lecture) {
    if (!window.confirm(`Delete “${lecture.title}”? Student progress and bookmarks for this lecture will also be removed.`)) return;
    try {
      await api(`/admin/lectures/${lecture.id}`, { method: 'DELETE' });
      await load();
      setEditing(null);
      setNotice('Video lecture deleted.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function createPlaylist(event) {
    event?.preventDefault();
    if (!form.unitId) return setNotice('Choose a unit before creating a playlist.');
    try {
      const result = await api('/admin/lecture-playlists', { method: 'POST', body: JSON.stringify({ unitId: Number(form.unitId), title: playlistTitle }) });
      setData((current) => ({ ...current, playlists: [...current.playlists, { id: result.id, unit_id: Number(form.unitId), title: playlistTitle }] }));
      setForm((current) => ({ ...current, playlistId: String(result.id) }));
      setPlaylistTitle('');
      setNotice('Playlist created.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function deletePlaylist(playlist) {
    if (!window.confirm(`Delete playlist “${playlist.title}”? Its lectures will stay and become ungrouped.`)) return;
    try {
      await api(`/admin/lecture-playlists/${playlist.id}`, { method: 'DELETE' });
      await load();
      setNotice('Playlist deleted.');
    } catch (err) { setNotice(errorMessage(err)); }
  }

  return <div className="lecture-manager">
    <header className="syllabus-page-header"><div><div className="eyebrow">ADMIN · B.SC. VIDEO LIBRARY</div><h1>Video lecture manager</h1><p>Add external and YouTube lectures directly to existing syllabus units and topics.</p></div><button className="primary-button" onClick={newLecture}><Plus size={16} /> Add lecture</button></header>
    {notice && <div className="admin-notice" role="status">{notice}<button onClick={() => setNotice('')}>×</button></div>}
    <div className="lecture-manager-filters">
      <label>Semester<select value={filters.semesterId} onChange={(event) => setFilter('semesterId', event.target.value)}><option value="">All semesters</option>{semesters.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label>Subject<select value={filters.subjectId} onChange={(event) => setFilter('subjectId', event.target.value)}><option value="">All subjects</option>{subjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label>Unit<select value={filters.unitId} onChange={(event) => setFilter('unitId', event.target.value)}><option value="">All units</option>{units.map((item) => <option key={item.unit_id} value={item.unit_id}>{item.semester_name} · {item.subject_name} · {item.unit_title}</option>)}</select></label>
      <label>Topic<select value={filters.topicId} onChange={(event) => setFilter('topicId', event.target.value)}><option value="">All topics</option>{units.filter((item) => !filters.unitId || String(item.unit_id) === filters.unitId).flatMap((unit) => unit.topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>))}</select></label>
    </div>
    <section className="lecture-admin-overview">
      <div className="lecture-admin-stats"><article><strong>{data.summary.total}</strong><span>Total lectures</span></article><article><strong>{data.summary.published}</strong><span>Published</span></article><article><strong>{data.summary.draft}</strong><span>Drafts</span></article><article><strong>{missingLectures.length}</strong><span>Units with no published lectures</span></article></div>
      <div className="lecture-coverage-panel"><div><div className="eyebrow">SUBJECT COVERAGE</div><h2>Lectures by subject</h2></div><div className="lecture-subject-counts">{data.summary.subjects.map((item) => <span key={item.subject_id}>{item.subject_name}<strong>{item.published} / {item.total}</strong></span>)}</div></div>
      <div className="lecture-coverage-panel"><div><div className="eyebrow">SEMESTER COVERAGE</div><h2>Published lectures by semester</h2></div><div className="lecture-semester-counts">{data.summary.semesters.map((item) => <span key={item.semester_id}>{item.semester_name}<strong>{item.published}</strong></span>)}</div></div>
      <div className="lecture-coverage-panel"><div><div className="eyebrow">MISSING VIDEO COVERAGE</div><h2>Units needing published lectures</h2></div><span>{data.coverage.filter((item) => !item.hasCoverage).length} / {data.coverage.length}</span><div className="lecture-coverage-list">{data.coverage.length ? data.coverage.filter((item) => !item.hasCoverage).slice(0, 12).map((item) => <span key={item.unit_id}>{item.semester_name} · {item.subject_name} · {item.unit_title}{item.published_count === 0 ? ' (no published videos)' : item.missing_topics ? ` (${item.missing_topics} topics uncovered)` : ''}</span>) : <p>No syllabus units are available yet. <Link to="/admin/syllabus">Add official units/topics in the syllabus manager.</Link></p>}</div></div>
      <div className="lecture-coverage-panel"><div><div className="eyebrow">RECENTLY ADDED</div><h2>Latest lecture updates</h2></div><div className="lecture-recent-list">{data.recent.length ? data.recent.map((item) => <span key={item.id}><strong>{item.title}</strong>{item.semester_name} · {item.subject_name} · {item.unit_title} <em className={`lecture-status ${item.status}`}>{item.status}</em></span>) : <p>No lectures have been added yet.</p>}</div></div>
    </section>
    <div className="lecture-admin-layout">
      <section className="lecture-admin-list"><div className="lecture-list-title"><h2>Lectures</h2><span>{data.lectures.length}</span></div>{loading ? <p>Loading lectures…</p> : data.lectures.length ? data.lectures.map((lecture) => <article className={`lecture-admin-item ${editing === lecture.id ? 'active' : ''}`} key={lecture.id}><button onClick={() => editLecture(lecture)}><strong>{lecture.title}</strong><small>{lecture.semester_name} · {lecture.subject_name} · {lecture.unit_title}{lecture.topic_title ? ` · ${lecture.topic_title}` : ''}</small><span className={`lecture-status ${lecture.status}`}>{lecture.status}</span></button><button className="syllabus-icon-action danger" aria-label={`Delete ${lecture.title}`} onClick={() => deleteLecture(lecture)}><Trash2 size={14} /></button></article>) : <p className="empty-mini">No lectures match these filters.</p>}</section>
      <section className="lecture-admin-editor">{editing ? <form onSubmit={saveLecture}>
        <div className="lecture-list-title"><div><div className="eyebrow">{editing === 'new' ? 'NEW LECTURE' : 'EDIT LECTURE'}</div><h2>{editing === 'new' ? 'Lecture details' : form.title}</h2></div>{editing !== 'new' && <button type="button" className="syllabus-icon-action" aria-label="Delete lecture" onClick={() => deleteLecture({ id: editing, title: form.title })}><Trash2 size={14} /></button>}</div>
        <label>Unit<select required value={form.unitId} onChange={(event) => setForm({ ...form, unitId: event.target.value, topicId: '', playlistId: '' })}><option value="">Choose a syllabus unit</option>{units.map((unit) => <option key={unit.unit_id} value={unit.unit_id}>{unit.course_name} · {unit.semester_name} · {unit.subject_name} · {unit.unit_title}</option>)}</select></label>
        <label>Topic<select value={form.topicId} onChange={(event) => setForm({ ...form, topicId: event.target.value })}><option value="">Unit-level lecture</option>{selectedUnit?.topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}</select></label>
        <label>Playlist<select value={form.playlistId} onChange={(event) => setForm({ ...form, playlistId: event.target.value })}><option value="">No playlist</option>{playlists.map((playlist) => <option value={playlist.id} key={playlist.id}>{playlist.title}</option>)}</select></label>
        <div className="lecture-create-playlist"><input aria-label="New playlist title" placeholder="Create playlist for selected unit" value={playlistTitle} onChange={(event) => setPlaylistTitle(event.target.value)} required /><button className="secondary-button" type="button" onClick={() => createPlaylist()}><ListVideo size={14} /> Create</button></div>
        <label>Lecture title<input required maxLength="200" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
        <label>Description<textarea rows="3" maxLength="5000" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
        <label>Instructor (optional)<input maxLength="160" value={form.instructorName} onChange={(event) => setForm({ ...form, instructorName: event.target.value })} /></label>
        <label>YouTube or video URL<input required type="url" placeholder="https://youtu.be/…" value={form.videoUrl} onChange={(event) => setForm({ ...form, videoUrl: event.target.value })} /></label>
        <div className="lecture-form-grid"><label>Duration (seconds)<input type="number" min="0" value={form.durationSeconds} onChange={(event) => setForm({ ...form, durationSeconds: event.target.value })} /></label><label>Lecture sequence<input type="number" min="0" value={form.position} onChange={(event) => setForm({ ...form, position: event.target.value })} /></label></div>
        <div className="lecture-form-grid"><label>Language<select value={form.language} onChange={(event) => setForm({ ...form, language: event.target.value })}><option value="en">English</option><option value="hi">Hindi</option><option value="both">Hindi + English</option><option value="other">Other</option></select></label><label>Publication<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option value="draft">Unpublished draft</option><option value="published">Published</option></select></label></div>
        <label>Thumbnail URL (optional)<input type="url" value={form.thumbnailUrl} onChange={(event) => setForm({ ...form, thumbnailUrl: event.target.value })} /></label>
        {showPreview && <section className="lecture-admin-preview"><div className="eyebrow">PREVIEW</div><h3>{form.title || 'Untitled lecture'}</h3><p>{selectedUnit ? `${selectedUnit.semester_name} · ${selectedUnit.subject_name} · ${selectedUnit.unit_title}` : 'Choose a syllabus unit'}{form.topicId ? ` · ${selectedUnit?.topics.find((topic) => String(topic.id) === form.topicId)?.title || ''}` : ''}</p>{previewSource?.kind === 'youtube' ? <div className="lecture-player-frame"><iframe className="lecture-embed" src={previewSource.url} title={form.title || 'Lecture preview'} allowFullScreen /></div> : previewSource?.kind === 'direct' ? <video className="lecture-video" controls src={previewSource.url} poster={form.thumbnailUrl || undefined} /> : previewSource ? <a className="secondary-button" href={previewSource.url} target="_blank" rel="noreferrer">Open external video preview <ExternalLink size={14} /></a> : <p>Enter a valid HTTP(S) video URL to preview it.</p>}<p>{form.description || 'No description provided.'}</p></section>}
        <div className="editor-actions"><button type="button" className="secondary-button" onClick={() => setShowPreview((current) => !current)}>{showPreview ? 'Hide preview' : 'Preview lecture'}</button><button type="button" className="secondary-button" onClick={() => setEditing(null)}>Cancel</button><button className="primary-button" disabled={busy}><Save size={14} />{busy ? 'Saving…' : 'Save lecture'}</button></div>
      </form> : <div className="lecture-empty"><Pencil size={24} /><h2>Choose or add a lecture</h2><p>Lecture metadata and topic assignment will use existing syllabus records.</p><button className="secondary-button" onClick={newLecture}><Plus size={14} /> Add lecture</button></div>}</section>
    </div>
    <section className="lecture-playlist-admin"><div className="eyebrow">PLAYLISTS</div><h2>Unit playlists</h2>{data.playlists.length ? data.playlists.map((playlist) => <div key={playlist.id}><span>{playlist.title} · Unit {playlist.unit_id}</span><button className="text-button danger-text" onClick={() => deletePlaylist(playlist)}>Delete</button></div>) : <p>No playlists have been created yet. Create one from the lecture editor.</p>}</section>
  </div>;
}
